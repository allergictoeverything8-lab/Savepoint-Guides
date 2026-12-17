import { useCallback, useState, useSyncExternalStore, type Dispatch, type SetStateAction } from "react";

// Only these play data fields ever leave the device. SDK tokens, account IDs,
// preferences and unrelated sites' localStorage are deliberately excluded.
type Slot = "progress" | "reading" | "profiles" | "tasks" | "atlas" | "collection";
type Field = [number, unknown];
export type Archive = { format: "savepoint/2"; fields: Record<string, Field> };
const archiveKey = "savepoint-store-v2";
const legacyProgress = "savepoint-progress-v1";
const legacyChapter = "savepoint-last-chapter-v1";
const empty = (): Archive => ({ format: "savepoint/2", fields: {} });
const okKey = (s: string) => !!s && s.length <= 400 && !["__proto__", "constructor", "prototype"].includes(s);
const isRecord = (v: unknown): v is Record<string, unknown> =>
  v !== null && typeof v === "object" && !Array.isArray(v);
const isName = (v: unknown) => typeof v === "string" && okKey(v);
const names = (v: unknown) => Array.isArray(v) && v.length <= 500 && v.every(isName);
const isCount = (v: unknown, max: number) =>
  typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= max;

function validField(path: string[], v: unknown): boolean {
  if (!Array.isArray(path) || !path.every((s) => typeof s === "string" && okKey(s))) return false;
  const [slot, key, field] = path;
  const len = path.length;
  if (slot === "reading")
    return len === 1 && (v === null || (typeof v === "string" && /^\/game\/[a-z0-9-]+\/[a-z0-9-]+$/.test(v)));
  if (slot === "progress" || slot === "atlas") return len === 2 && (v === null || typeof v === "boolean");
  if (slot === "tasks")
    return (
      len === 2 && (v === null || (["done", "active", "skip"].includes(String(v)) && typeof v === "string"))
    );
  if (slot === "profiles" && len === 3) {
    if (field === "level" || field === "stage") return v === null || isCount(v, 999);
    if (field === "vocation" || field === "goal") return v === null || isName(v);
    if (field === "equipped" || field === "owned") return v === null || names(v);
    if (field === "dlc") return v === null || typeof v === "boolean";
  }
  if (slot === "collection") {
    if (key === "target") return len === 2 && (v === null || v === "" || isName(v));
    if (key === "packs") return len === 2 && (v === null || names(v));
    if (key === "custom")
      return (
        len === 2 &&
        (v === null ||
          (Array.isArray(v) &&
            v.length <= 500 &&
            v.every(
              (item) =>
                isRecord(item) &&
                isName(item.name) &&
                isCount(item.count, 99) &&
                item.count !== 0 &&
                typeof item.zone === "string" &&
                ["main", "extra", "side"].includes(item.zone) &&
                Object.keys(item).every((k) => ["name", "count", "zone"].includes(k)),
            )))
      );
    if (key === "counts" || key === "overrides") return len === 3 && (v === null || isCount(v, 3));
  }
  return false;
}

export function validateArchive(raw: unknown): Archive {
  if (!isRecord(raw) || raw.format !== "savepoint/2" || !isRecord(raw.fields))
    throw Error("Choose a Savepoint backup.");
  const result = empty();
  for (const [key, field] of Object.entries(raw.fields)) {
    const path = JSON.parse(key);
    if (
      JSON.stringify(path) !== key ||
      !Array.isArray(field) ||
      field.length !== 2 ||
      !isCount(field[0], Date.now() + 86_400_000) ||
      !validField(path, field[1])
    ) {
      throw Error("This backup contains an unsupported field.");
    }
    result.fields[key] = [field[0], field[1]];
  }
  return result;
}

// Each counter, milestone and planner property has its own timestamp.
// A null value records a removal, so a reset survives an offline device.
export function mergeArchives(...versions: Archive[]): Archive {
  const result = empty();
  for (const source of versions) {
    for (const [key, field] of Object.entries(source.fields)) {
      const old = result.fields[key];
      if (
        !old ||
        field[0] > old[0] ||
        (field[0] === old[0] && JSON.stringify(field[1]) > JSON.stringify(old[1]))
      ) {
        result.fields[key] = field;
      }
    }
  }
  return result;
}

function flatten(value: unknown, path: string[], out: Map<string, unknown>) {
  if (isRecord(value)) {
    for (const [key, child] of Object.entries(value)) flatten(child, [...path, key], out);
  } else if (value !== undefined && validField(path, value)) out.set(JSON.stringify(path), value);
}

export function unpack(data: Archive) {
  const values: Record<string, unknown> = {};
  for (const [key, [, v]] of Object.entries(data.fields)) {
    if (v === null) continue;
    const path: string[] = JSON.parse(key);
    let node = values;
    for (const segment of path.slice(0, -1)) {
      if (!Object.hasOwn(node, segment)) node[segment] = {};
      node = node[segment] as Record<string, unknown>;
    }
    node[path[path.length - 1]] = v;
  }
  return values;
}

let storageFailed = false;
function load() {
  const initial = empty();
  try {
    if (typeof localStorage === "undefined") return initial;
    const stored = localStorage.getItem(archiveKey);
    if (stored) return validateArchive(JSON.parse(stored));
    const old = new Map<string, unknown>();
    flatten(JSON.parse(localStorage.getItem(legacyProgress) || "{}"), ["progress"], old);
    flatten(localStorage.getItem(legacyChapter) || undefined, ["reading"], old);
    old.forEach((v, k) => {
      initial.fields[k] = [1, v];
    });
  } catch {
    storageFailed = true;
  }
  return initial;
}

let current = load();
let values = unpack(current);
const listeners = new Set<() => void>();
export const snapshot = () => current;
export const localFailure = () => storageFailed;
export const subscribe = (fn: () => void) => {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
};
export function readSlot<T>(key: Slot): T | undefined {
  return values[key] as T | undefined;
}

function commit(next: Archive) {
  if (JSON.stringify(next) === JSON.stringify(current)) return;
  current = next;
  values = unpack(current);
  try {
    localStorage.setItem(archiveKey, JSON.stringify(next));
    localStorage.setItem(legacyProgress, JSON.stringify(values.progress ?? {}));
    if (typeof values.reading === "string") localStorage.setItem(legacyChapter, values.reading);
    storageFailed = false;
  } catch {
    storageFailed = true;
  }
  listeners.forEach((fn) => fn());
}
export const applyArchive = (data: Archive) => commit(mergeArchives(current, validateArchive(data)));

export function saveSlot(key: Slot, next: unknown) {
  const before = new Map<string, unknown>(),
    after = new Map<string, unknown>();
  flatten(values[key], [key], before);
  flatten(next, [key], after);
  const out = { ...current.fields };
  for (const field of new Set([...before.keys(), ...after.keys()])) {
    if (JSON.stringify(before.get(field)) === JSON.stringify(after.get(field))) continue;
    out[field] = [Math.max(Date.now(), (out[field]?.[0] ?? 0) + 1), after.get(field) ?? null];
  }
  commit({ format: "savepoint/2", fields: out });
}
if (typeof window !== "undefined")
  window.addEventListener("storage", (event) => {
    if (event.key !== archiveKey || !event.newValue) return;
    try {
      applyArchive(JSON.parse(event.newValue));
    } catch {
      /* leave current progress intact */
    }
  });

export function useSavedState<T>(key: Slot, initial: T | (() => T)): [T, Dispatch<SetStateAction<T>>] {
  const [fallback] = useState<T>(initial);
  const read = useCallback((): T => {
    const saved = readSlot<T>(key);
    if (!saved) return fallback;
    return saved;
  }, [key, fallback]);
  const saved = useSyncExternalStore(subscribe, read, read);
  const set = useCallback<Dispatch<SetStateAction<T>>>(
    (action) => {
      const previous = read();
      const next = typeof action === "function" ? (action as (prev: T) => T)(previous) : action;
      saveSlot(key, next);
    },
    [key, read],
  );
  return [saved, set];
}
