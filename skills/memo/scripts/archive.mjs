// The session archive: one JSON file per session in the store, rewritten at the end of every
// turn, for `memo search --sessions` and looking back. It always says when the session ran and how
// many turns it had. The conversation itself (the user's and the agent's text, one line per tool
// call, secrets masked) is added only for projects listed in the store's sessions.json, so work
// that must not leave the machine stays out of git. A session without a project has no archive.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { resolveProject } from "./project.mjs";
import { redact } from "./secrets.mjs";
import { storeDir } from "./store.mjs";
import { readTranscript } from "./transcript.mjs";

const CONFIG = "sessions.json";

// sessions.json: {"dialogue": ["project", ...]}, or {"dialogue": "*", "except": ["project", ...]}
// for every project but some. No file means no project shares its conversation.
const names = value => Array.isArray(value) && value.every(name => typeof name === "string");
function sharesDialogue(project, dir = storeDir()) {
  const file = path.join(dir, CONFIG);
  if (!fs.existsSync(file)) return false;
  const { dialogue, except = [] } = JSON.parse(fs.readFileSync(file, "utf8"));
  if (!(dialogue === "*" || names(dialogue)) || !names(except) || (except.length && dialogue !== "*")) {
    throw new Error(`${file}: "dialogue" must be a list of project names, or "*" with an optional "except" list.`);
  }
  return dialogue === "*" ? !except.includes(project) : dialogue.includes(project);
}

const sessionsDir = (dir, project) => path.join(dir, "projects", project, "sessions");

// Every archive of a project, newest first by file name (which starts with the date).
export function sessionFiles(project, dir = storeDir()) {
  const root = sessionsDir(dir, project);
  if (!fs.existsSync(root)) return [];
  return fs.readdirSync(root, { withFileTypes: true }).filter(item => item.isDirectory())
    .flatMap(month => fs.readdirSync(path.join(root, month.name)).filter(name => name.endsWith(".json")).map(name => path.join(root, month.name, name)))
    .sort((a, b) => path.basename(b).localeCompare(path.basename(a)));
}

// A session keeps the file it was first archived to, whatever its first turn's date says later.
const sessionFile = (dir, project, started, session) =>
  sessionFiles(project, dir).find(file => path.basename(file).endsWith(`-${session}.json`))
  || path.join(sessionsDir(dir, project), started.slice(0, 7), `${started.slice(0, 10)}-${session}.json`);

// Builds and writes one session's file; returns its path when the content changed, else null.
// The project is the one the session started in, read from the transcript; `cwd` is the fallback.
export function archive({ session, transcript, cwd, dir = storeDir() }) {
  const { agent, cwd: startedIn, turns } = readTranscript(transcript, session);
  const started = turns[0]?.at;
  if (!started) return null;
  const project = resolveProject(startedIn || cwd).projectId;
  if (!project) return null;
  const dialogue = sharesDialogue(project, dir);
  const count = role => turns.filter(turn => turn.role === role).length;
  const record = {
    v: 4, session, project, agent, host: os.hostname(), started, updated: turns.at(-1).at, dialogue,
    counts: { user: count("user"), assistant: count("assistant"), tool: count("tool") },
    ...(dialogue ? { cwd: startedIn, turns: turns.map(turn => ({ ...turn, text: redact(turn.text) })) } : {}),
  };
  const file = sessionFile(dir, project, started, session);
  const text = `${JSON.stringify(record, null, 2)}\n`;
  if (fs.existsSync(file) && fs.readFileSync(file, "utf8") === text) return null;
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text);
  return file;
}
