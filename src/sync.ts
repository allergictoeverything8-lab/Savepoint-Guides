import { applyArchive, mergeArchives, snapshot, validateArchive, type Archive } from "./saved-state";

export type Account = { uuid: string; username: string };
export type Cloud = {
  auth: {
    isSignedIn(): boolean;
    getUser(): Promise<Account>;
    signIn(): Promise<unknown>;
    signOut(): unknown;
  };
  kv: {
    list(pattern: string, values: true): Promise<{ key: string; value: unknown }[]>;
    set(key: string, value: string, config: { disableSharing: boolean }): Promise<boolean>;
  };
};
export async function loadCloud() {
  const { puter } = await import("@heyputer/puter.js");
  return puter as unknown as Cloud;
}

const prefix = "savepoint-guides-v2-";
export const accountKey = "savepoint-guides-sync-account";
const deviceKey = "savepoint-guides-device";

export function deviceId() {
  const existing = localStorage.getItem(deviceKey);
  if (existing) return existing;
  const id = crypto.randomUUID();
  localStorage.setItem(deviceKey, id);
  return id;
}

export function savedAccount() {
  try {
    return localStorage.getItem(accountKey) || "";
  } catch {
    return "";
  }
}

// Larger inventories can exceed the provider's per-value limit. Compress
// only those archives. The portable file backup always stays plain JSON.
export async function encodeCopy(data: Archive) {
  const text = JSON.stringify(data);
  if (new Blob([JSON.stringify(text)]).size <= 390_000) return text;
  if (typeof CompressionStream !== "undefined") {
    const bytes = new Blob([text]).stream().pipeThrough(new CompressionStream("gzip"));
    const zipped = new Uint8Array(await new Response(bytes).arrayBuffer());
    if (zipped.length < 290_000) {
      let binary = "";
      for (const byte of zipped) binary += String.fromCharCode(byte);
      return "gzip:" + btoa(binary);
    }
  }
  throw Error("This save exceeds the sync size limit. Use a file backup.");
}
export async function decodeCopy(value: unknown) {
  if (typeof value !== "string") return validateArchive(value);
  if (!value.startsWith("gzip:")) return validateArchive(JSON.parse(value));
  const bytes = Uint8Array.from(atob(value.slice(5)), (c) => c.charCodeAt(0));
  const reader = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip")).getReader();
  let total = 0;
  const decoder = new TextDecoder();
  const chunks: string[] = [];
  while (true) {
    const part = await reader.read();
    if (part.done) break;
    total += part.value.byteLength;
    if (total > 5_000_000) {
      await reader.cancel();
      throw Error("Invalid archive size.");
    }
    chunks.push(decoder.decode(part.value, { stream: true }));
  }
  return validateArchive(JSON.parse(chunks.join("") + decoder.decode()));
}

// Each browser owns one key, so an offline save cannot replace another browser's
// edits. Validate every replica before making any changes. Merge again after the
// I/O so edits during a slow request are also included.
export async function syncOnce(cloud: Cloud, uid: string, device: string, enabled: () => boolean) {
  if (!uid || !cloud.auth.isSignedIn()) throw Error("Sign in again to resume sync.");
  const account = await cloud.auth.getUser();
  if (account.uuid !== uid) throw Error("The account has changed. Disconnect and select your account again.");
  if (!enabled()) return;
  const copies = await cloud.kv.list(prefix + "*", true);
  if (!enabled()) return;
  const archives = [];
  for (const { key, value } of copies) {
    if (!key.startsWith(prefix)) continue;
    try {
      archives.push(await decodeCopy(value));
    } catch {
      throw Error("A cloud copy could not be validated. No data was sent. Export a backup before retrying.");
    }
  }
  if (!enabled()) return;
  applyArchive(mergeArchives(...archives));
  const encoded = await encodeCopy(snapshot());
  const key = prefix + device;
  if (copies.find((row) => row.key === key)?.value !== encoded) {
    if (!enabled() || !cloud.auth.isSignedIn() || (await cloud.auth.getUser()).uuid !== uid || !enabled())
      return;
    const ok = await cloud.kv.set(key, encoded, { disableSharing: true });
    if (!ok) throw Error("Puter did not confirm the save. Try again.");
  }
  return account;
}
