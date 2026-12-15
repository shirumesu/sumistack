// Sync the store with its remote: commit what changed here, rebase onto the remote, push.
// Memory files are plain text, so git does the merging. When this machine and the remote changed
// the same lines, the rebase is aborted and the message names the files (store.mjs).
import fs from "node:fs";
import path from "node:path";
import { commitAndPull, count, git, isSessions, stateDir, storeDir, storeKind, unfinished } from "./store.mjs";

export const ATTEMPTS = 3;
// Session archives change every turn; alone they wait this long before a sync.
export const ARCHIVE_DELAY = 30 * 60 * 1000;

const stampFile = () => path.join(stateDir(), "synced");
const syncedAt = () => (fs.existsSync(stampFile()) ? Date.parse(fs.readFileSync(stampFile(), "utf8").trim()) : null);
function stamp() {
  fs.mkdirSync(stateDir(), { recursive: true });
  fs.writeFileSync(stampFile(), `${new Date().toISOString()}\n`);
}

// Whether a file outside the session archives changed after `since` (ms). No git: this runs every turn.
function memoryChangedSince(dir, since, rel = "") {
  for (const item of fs.readdirSync(path.join(dir, rel), { withFileTypes: true })) {
    const child = path.join(rel, item.name);
    if (child === ".git" || isSessions(child)) continue;
    const stat = fs.lstatSync(path.join(dir, child));
    if (stat.mtimeMs > since) return true;
    if (item.isDirectory() && memoryChangedSince(dir, since, child)) return true;
  }
  return false;
}

// The end-of-turn rule: sync when memory changed since the last sync, or when only session
// archives did and the last sync is more than 30 minutes old.
export function syncDue() {
  const synced = syncedAt();
  if (synced === null || Number.isNaN(synced)) return true;
  if (memoryChangedSince(storeDir(), synced)) return true;
  return Date.now() - synced > ARCHIVE_DELAY && git(["status", "--porcelain"]) !== "";
}

// Returns what was done, for the caller to show. Throws on failure with what already happened.
export function sync() {
  const dir = storeDir();
  const kind = storeKind(dir);
  if (kind === "missing") throw new Error(`${dir} does not exist. Run \`sumistack memo setup\`.`);
  if (kind === "plain") return { kind, done: [] };
  if (unfinished(dir)) throw new Error(`${dir} has an unfinished merge or rebase. Finish or abort it there by hand.`);
  const done = [];
  for (let attempt = 1; ; attempt += 1) {
    const remoteBranch = commitAndPull(dir, done);
    if (!remoteBranch || count(dir, "@{u}..HEAD") === 0) { stamp(); return { kind, done }; }
    try {
      git(["push", "-q"], { cwd: dir, timeout: 25000 });
      done.push(`pushed to ${remoteBranch}`);
      stamp();
      return { kind, done };
    } catch (error) {
      git(["fetch", "-q"], { cwd: dir, timeout: 25000 });
      const moved = count(dir, "HEAD..@{u}") > 0;
      if (moved && attempt < ATTEMPTS) { done.push("push rejected because the remote moved; retrying"); continue; }
      throw new Error(`${done.length ? done.join(", ") + "; then " : ""}push failed${moved ? ` ${ATTEMPTS} times while the remote kept moving` : ""}; the commits stay local until the next sync. ${error.message}`);
    }
  }
}
