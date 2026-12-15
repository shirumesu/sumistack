// Text search over memory files and, when asked, over past sessions. Two steps, both bounded:
// `search` returns matching lines with where they are; the agent then reads the file, or a part
// of a session with `session`. No index is kept: the files are small and few.
import fs from "node:fs";
import path from "node:path";
import { sessionFiles } from "./archive.mjs";
import { INDEX, SHARED, memoryFiles, parse, projectScope, scopeDir } from "./files.mjs";
import { storeDir } from "./store.mjs";

export const DEFAULT_LINES = 20;
export const DEFAULT_SESSIONS = 10;
export const MAX_RESULTS = 50;
const SNIPPET = 160;
const TURN = 1500;

const fold = text => text.normalize("NFKC").toLowerCase();
// How many of the words a text holds. Latin words match as substrings too, so "deploy" finds "deployment".
const hits = (text, words) => words.filter(word => text.includes(word)).length;

function snippet(text, words) {
  const flat = text.replace(/\s+/gu, " ").trim();
  if (flat.length <= SNIPPET) return flat;
  const first = Math.min(...words.map(word => fold(flat).indexOf(word)).filter(index => index >= 0));
  const start = Math.max(0, Math.min(first - 40, flat.length - SNIPPET));
  return `${start ? "…" : ""}${flat.slice(start, start + SNIPPET)}${start + SNIPPET < flat.length ? "…" : ""}`;
}

// Lines of the project's and the shared memory that hold the words: all of them first, then the
// lines that hold most of them. A file whose path or description matches is listed as a file.
export function searchMemory(projectId, query, limit = DEFAULT_LINES, dir = storeDir()) {
  const words = [...new Set(query.map(fold).filter(Boolean))];
  if (!words.length) throw new Error("Usage: memo search <word> [word...] [--sessions] [--limit <n>]");
  const found = [];
  for (const scope of [projectScope(projectId), SHARED]) {
    const root = scopeDir(scope, dir);
    for (const rel of [...(fs.existsSync(path.join(root, INDEX)) ? [INDEX] : []), ...memoryFiles(root)]) {
      const text = fs.readFileSync(path.join(root, rel), "utf8");
      const { description } = parse(text);
      const header = hits(fold(`${rel} ${description || ""}`), words);
      if (header) found.push({ score: header, file: `${scope}/${rel}`, line: 0, text: description || "(no description)" });
      text.split(/\r?\n/u).forEach((line, index) => {
        if (/^(description\s*:|#|---)/u.test(line) || !line.trim()) return;
        const score = hits(fold(line), words);
        if (score) found.push({ score, file: `${scope}/${rel}`, line: index + 1, text: line.trim() });
      });
    }
  }
  const best = Math.max(0, ...found.map(item => item.score));
  const ranked = found.filter(item => item.score === best || item.score >= Math.ceil(words.length / 2)).sort((a, b) => b.score - a.score);
  const shown = ranked.slice(0, Math.min(limit, MAX_RESULTS));
  if (!shown.length) return `Nothing in memory matches ${words.join(", ")}. Try another word (a tool, file, error text), or add --sessions to search past sessions.`;
  const lines = shown.map(item => `${item.file}${item.line ? `:${item.line}` : ""}: ${snippet(item.text, words)}`);
  if (ranked.length > shown.length) lines.push(`+${ranked.length - shown.length} more lines; add a word to narrow, or --limit ${Math.min(ranked.length, MAX_RESULTS)}.`);
  return `${lines.join("\n")}\nPaths are relative to ${dir}.`;
}

const load = file => JSON.parse(fs.readFileSync(file, "utf8"));
const short = id => id.slice(0, 8);

// Turns of the project's archived sessions that hold every word, newest session first.
export function searchSessions(projectId, query, limit = DEFAULT_SESSIONS, dir = storeDir()) {
  const words = [...new Set(query.map(fold).filter(Boolean))];
  const found = [];
  let searched = 0;
  for (const file of sessionFiles(projectId, dir)) {
    const record = load(file);
    if (!record.turns) continue;
    searched += 1;
    record.turns.forEach((turn, index) => {
      if (turn.role === "tool" || hits(fold(turn.text), words) < words.length) return;
      found.push(`${record.started.slice(0, 10)} ${short(record.session)} #${index + 1} ${turn.role}: ${snippet(turn.text, words)}`);
    });
  }
  if (!searched) return `No archived conversation for ${projectId} (the store's sessions.json decides which projects keep theirs).`;
  if (!found.length) return `No turn in ${searched} past sessions of ${projectId} holds all of ${words.join(", ")}.`;
  const shown = found.slice(0, Math.min(limit, MAX_RESULTS));
  return [
    ...shown,
    ...(found.length > shown.length ? [`+${found.length - shown.length} more turns; add a word to narrow.`] : []),
    "A past session shows what was true on its date: check the code before you rely on it. Read around a hit with `memo session <id> --turn <n>`.",
  ].join("\n");
}

export function listSessions(projectId, limit = DEFAULT_SESSIONS, dir = storeDir()) {
  const files = sessionFiles(projectId, dir).slice(0, Math.min(limit, MAX_RESULTS));
  if (!files.length) return `No archived sessions for ${projectId}.`;
  return files.map(file => {
    const record = load(file);
    const first = record.turns?.find(turn => turn.role === "user")?.text.replace(/\s+/gu, " ").trim().slice(0, 80);
    return `${record.started.slice(0, 10)} ${short(record.session)} ${record.agent} ${record.counts.user} prompts${first ? `: ${first}` : " (conversation not archived)"}`;
  }).join("\n");
}

// Part of one session as text: the turns around `turn` (1-based), or the first ones.
export function readSession(projectId, id, turn = null, dir = storeDir()) {
  const matches = sessionFiles(projectId, dir).filter(file => path.basename(file).replace(/^\d{4}-\d{2}-\d{2}-/u, "").startsWith(id));
  if (matches.length !== 1) throw new Error(matches.length ? `${matches.length} sessions of ${projectId} start with ${id}; give more of the id.` : `No session of ${projectId} starts with ${id}. \`memo sessions\` lists them.`);
  const record = load(matches[0]);
  if (!record.turns) throw new Error(`The conversation of session ${short(record.session)} was not archived.`);
  const total = record.turns.length;
  const from = turn === null ? 1 : Math.max(1, turn - 5);
  const to = Math.min(total, turn === null ? 12 : turn + 6);
  const body = record.turns.slice(from - 1, to).map((item, index) => {
    const text = item.text.length > TURN ? `${item.text.slice(0, TURN)}… (+${item.text.length - TURN} characters; the file has the rest)` : item.text;
    return `#${from + index} ${item.role} ${item.at.slice(11, 16)}\n${text}`;
  });
  return [`Session ${record.session} · ${record.project} · ${record.agent} · ${record.started.slice(0, 10)} · turns ${from}-${to} of ${total}`, ...body, `File: ${matches[0]}`].join("\n\n");
}
