import { Cloud, CloudOff, Download, HardDrive, RefreshCw, Upload } from "lucide-react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  applyArchive,
  localFailure,
  snapshot,
  subscribe,
  validateArchive,
  type Archive,
} from "./saved-state";
import {
  accountKey,
  deviceId,
  loadCloud,
  savedAccount,
  syncOnce,
  type Account,
  type Cloud as Client,
} from "./sync";

function useCloud() {
  const [uid, setUid] = useState(savedAccount);
  const [client, setClient] = useState<Client>();
  const [account, setAccount] = useState<Account>();
  const [last, setLast] = useState<Date>();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [pending, setPending] = useState(false);
  const failed = useSyncExternalStore(subscribe, localFailure, localFailure);
  const running = useRef(false);
  const generation = useRef(0);
  const queued = useRef(false);
  const run = useCallback(
    async (mode: "load" | "login" | "sync") => {
      if (running.current) {
        if (mode === "sync") queued.current = true;
        return;
      }
      const token = generation.current;
      const active = () => token === generation.current && (!uid || savedAccount() === uid);
      running.current = true;
      setBusy(true);
      setError("");
      try {
        const api = client ?? (await loadCloud());
        if (!active()) return;
        setClient(api);
        if (mode === "login") await api.auth.signIn();
        if (!active()) return;
        if (mode === "sync") {
          const user = await syncOnce(api, uid, deviceId(), active);
          if (user && active()) {
            setLast(new Date());
            setAccount(user);
            setPending(queued.current);
          }
        } else {
          const user = api.auth.isSignedIn() ? await api.auth.getUser() : undefined;
          if (active()) setAccount(user);
        }
      } catch (e) {
        if (active())
          setError(
            e instanceof Error && /^(Sign in|The account|A cloud|This save|Puter did)/.test(e.message)
              ? e.message
              : "Couldn’t connect to Puter. Check your connection and allow the sign-in popup, then try again.",
          );
      } finally {
        if (token === generation.current) {
          running.current = false;
          setBusy(false);
          if (queued.current && uid) {
            queued.current = false;
            window.setTimeout(() => {
              if (active()) void run("sync");
            }, 1200);
          }
        }
      }
    },
    [uid, client],
  );

  useEffect(() => {
    const changed = (e: StorageEvent) => {
      if (e.key !== accountKey && e.key !== null) return;
      generation.current++;
      running.current = queued.current = false;
      setBusy(false);
      setUid(savedAccount());
      setAccount(undefined);
      setLast(undefined);
      setError("");
    };
    window.addEventListener("storage", changed);
    return () => window.removeEventListener("storage", changed);
  }, []);

  useEffect(() => {
    if (!uid) return;
    const refresh = () => {
      if (document.visibilityState === "visible") void run("sync");
    };
    const immediate = window.setTimeout(refresh, 0);
    let delayed = 0;
    const off = subscribe(() => {
      setPending(true);
      window.clearTimeout(delayed);
      delayed = window.setTimeout(refresh, 1800);
    });
    const poll = window.setInterval(refresh, 90000);
    window.addEventListener("online", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      off();
      window.clearTimeout(delayed);
      window.clearTimeout(immediate);
      window.clearInterval(poll);
      window.removeEventListener("online", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [uid, run]);

  function enable() {
    if (!account?.uuid) return;
    try {
      deviceId();
      localStorage.setItem(accountKey, account.uuid);
      setUid(account.uuid);
    } catch {
      setError("Enable browser storage to use sync.");
    }
  }
  function disconnect() {
    generation.current++;
    running.current = queued.current = false;
    setBusy(false);
    setUid("");
    setError("");
    setAccount(undefined);
    setLast(undefined);
    setPending(false);
    try {
      localStorage.removeItem(accountKey);
    } catch {
      setError("Clear site data to remove this device’s connection.");
    }
    client?.auth.signOut();
  }
  const label = failed
    ? "Local save failed"
    : !uid
      ? "Saved locally"
      : error
        ? "Sync paused"
        : busy
          ? "Syncing…"
          : pending || !last
            ? "Sync pending"
            : "Synced";
  return { uid, client, account, error, busy, last, failed, label, run, enable, disconnect };
}

const SyncContext = createContext<ReturnType<typeof useCloud> | null>(null);
export function SyncProvider({ children }: { children: ReactNode }) {
  const sync = useCloud();
  return <SyncContext.Provider value={sync}>{children}</SyncContext.Provider>;
}
export function useSync() {
  const ctx = useContext(SyncContext);
  if (!ctx) throw Error("Missing SyncProvider");
  return ctx;
}

function download() {
  const a = document.createElement("a");
  a.download = "savepoint-" + new Date().toISOString().slice(0, 10) + ".json";
  a.href = URL.createObjectURL(new Blob([JSON.stringify(snapshot())], { type: "application/json" }));
  a.click();
  window.setTimeout(() => URL.revokeObjectURL(a.href), 60000);
}

export function SyncPage() {
  const { uid, client, account, last, failed, label, error, busy, run, enable, disconnect } = useSync();
  const [file, setFile] = useState<Archive>();
  const [notice, setNotice] = useState("");
  async function preview(input: File) {
    setFile(undefined);
    try {
      if (input.size > 5_000_000) throw Error();
      const archive = validateArchive(JSON.parse(await input.text()));
      setFile(archive);
      setNotice(input.name + " · " + Object.keys(archive.fields).length + " saved fields including removals");
    } catch {
      setNotice("Choose a valid Savepoint JSON backup under 5 MB. Your current progress is unchanged.");
    }
  }
  return (
    <div className="sp-work page-enter">
      <p className="eyebrow">Your library · All games</p>
      <h1>Sync &amp; backup</h1>
      <div className="sp-panel">
        <div className="sp-row">
          <h2>
            {uid ? <Cloud /> : <HardDrive />} {label}
          </h2>
          {last && <small>Last sync {last.toLocaleString()}</small>}
        </div>
        {failed && (
          <p role="alert" className="sp-warn">
            Your browser could not save changes. Download a backup before leaving.
          </p>
        )}
        <p>
          Progress lives in this browser. To sync your iPhone and Mac, connect the same Puter account on both.
          Keep this site open while syncing.
        </p>
        <p>
          Enabling sync merges your checklists, last chapter, planner, gear, map and card data with private
          copies in Puter. The newest change to each field wins, including removals. Keep both device clocks
          accurate.
        </p>
        <p>
          <small>
            Puter account storage and usage limits apply. Sync checks for updates when you make changes,
            return to this tab and every 90 seconds while it’s visible.
          </small>
        </p>
        <div className="sp-row">
          {uid ? (
            <>
              {account && <strong>@{account.username}</strong>}
              <button className="sp-go" disabled={busy} onClick={() => run("sync")}>
                <RefreshCw size={16} /> Sync now
              </button>
              <button className="sp-btn" onClick={disconnect}>
                <CloudOff size={16} /> Disconnect
              </button>
            </>
          ) : !client ? (
            <button className="sp-go" disabled={busy} onClick={() => run("load")}>
              Connect to Puter
            </button>
          ) : account ? (
            <>
              <button className="sp-go" disabled={busy} onClick={enable}>
                Enable sync for @{account.username}
              </button>
              <button className="sp-btn" onClick={disconnect}>
                Sign out
              </button>
            </>
          ) : (
            <button className="sp-go" disabled={busy} onClick={() => run("login")}>
              Sign in with Puter
            </button>
          )}
          <a className="sp-link" href="https://puter.com/privacy" target="_blank" rel="noreferrer">
            Puter privacy policy ↗
          </a>
        </div>
        {busy && <p role="status">Connecting…</p>}
        {error && (
          <p role="alert" className="sp-warn">
            {error}
          </p>
        )}
        <p>
          <small>
            {uid
              ? "Disconnecting stops future sync on this browser. Local and cloud copies remain."
              : "Connecting loads Puter. Game progress is shared only after you enable sync."}
          </small>
        </p>
      </div>
      <div className="sp-panel">
        <h2>File backup</h2>
        <p>
          Save a copy before merging. You can transfer the JSON file to another browser without an account.
          Merging keeps newer edits on this device.
        </p>
        <div className="sp-row">
          <button className="sp-btn" onClick={download}>
            <Download size={16} /> Download backup
          </button>
          <label className="sp-btn sp-upload">
            <Upload size={16} /> Choose backup
            <input
              type="file"
              accept=".json,application/json"
              onChange={(e) => {
                const input = e.target.files?.[0];
                e.target.value = "";
                if (input) void preview(input);
              }}
            />
          </label>
        </div>
        <p role="status">{notice}</p>
        {file && (
          <div className="sp-row">
            <button
              className="sp-go"
              onClick={() => {
                applyArchive(file);
                setNotice(
                  localFailure() ? "Merged in memory. Download a backup before leaving." : "Backup merged.",
                );
                setFile(undefined);
              }}
            >
              Merge backup
            </button>
            <button
              className="sp-btn"
              onClick={() => {
                setFile(undefined);
                setNotice("");
              }}
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
