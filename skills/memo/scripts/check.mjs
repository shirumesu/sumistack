// The mechanical gate on memory files: sizes, the entry line format, descriptions, folder width.
// `check` returns one line per problem; an empty list means the files pass. The Stop hook runs it
// on what a turn changed, and `memo check` on a whole scope.
import fs from "node:fs";
import path from "node:path";
import { INDEX, LIMITS, memoryFiles, parse, scopeDir, scopeMap } from "./files.mjs";
import { hasKey } from "./secrets.mjs";
import { storeDir } from "./store.mjs";

const TAG = /\s\[(user|agent) \d{4}-\d{2}-\d{2}\]$/u;
const CJK = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/gu;

// Words in a sentence: runs of non-space text between CJK characters, plus half a word per CJK
// character. A path or a command in backticks is one word.
export function wordCount(sentence) {
  const cjk = (sentence.match(CJK) || []).length;
  const words = sentence.replace(/`[^`]*`/gu, " code ").replace(CJK, " ").split(/[\s，、：:（）()"“”'‘’《》<>/]+/u).filter(part => /[\p{Letter}\p{Number}]/u.test(part)).length;
  return words + cjk / 2;
}

const sentences = text => text.replace(/`[^`]*`/gu, match => match.replace(/[.;!?]/gu, "_")).split(/[。；！？]|[.;!?](?=\s|$)/u).map(part => part.trim()).filter(Boolean);

// Files of entries hold nothing but headings and one-line entries.
function entryProblems(lines, startLine) {
  const problems = [];
  lines.forEach((line, index) => {
    const at = startLine + index;
    if (!line.trim() || /^#{1,3} \S/u.test(line)) return;
    if (!line.startsWith("- ")) { problems.push(`line ${at}: only headings and one-line entries ("- ...") belong here; move longer text to a file under docs/`); return; }
    if (line.length > LIMITS.entry) problems.push(`line ${at}: the entry has ${line.length} characters (limit ${LIMITS.entry}); cut it, or move the detail to a file under docs/ and keep a one-line pointer`);
    const tag = TAG.exec(line);
    if (!tag) { problems.push(`line ${at}: the entry must end with [user YYYY-MM-DD] or [agent YYYY-MM-DD]`); return; }
    const text = line.slice(2, tag.index);
    if (tag[1] === "agent" && !/\bWhy: \S/u.test(text)) problems.push(`line ${at}: an [agent] entry needs "Why: <the failure or evidence seen>" before the tag`);
    for (const sentence of sentences(text.replace(/\bWhy: /u, ""))) {
      const words = wordCount(sentence);
      if (words > LIMITS.sentence) problems.push(`line ${at}: a sentence has about ${Math.ceil(words)} words (limit ${LIMITS.sentence}; a CJK character counts as half): "${sentence.slice(0, 40)}…"; split it, one instruction per sentence`);
    }
  });
  return problems;
}

// One file's problems. `rel` is its path inside the scope.
export function fileProblems(file, rel) {
  const text = fs.readFileSync(file, "utf8");
  const problems = [];
  if (hasKey(text)) problems.push("it holds what looks like a key or token; remove it");
  if (rel === INDEX) {
    if (text.length > LIMITS.index) problems.push(`it has ${text.length} characters (limit ${LIMITS.index}); keep only what applies to most tasks here and move the rest to a topic file under notes/`);
    return [...problems, ...entryProblems(text.split(/\r?\n/u), 1)];
  }
  const { description, body } = parse(text);
  const isNotes = rel.split("/")[0] === "notes";
  const limit = isNotes ? LIMITS.notes : LIMITS.file;
  if (description === null) problems.push('it must open with a frontmatter block that has `description: <when to read this file>`');
  else if (description.length > LIMITS.description) problems.push(`its description has ${description.length} characters (limit ${LIMITS.description})`);
  if (text.length > limit) problems.push(`it has ${text.length} characters (limit ${limit}); split it by topic into files in one folder${isNotes ? "" : ", with an index file named after the folder"}`);
  if (isNotes) problems.push(...entryProblems(body.split(/\r?\n/u), text.slice(0, text.length - body.length).split(/\r?\n/u).length));
  return problems;
}

// Problems in a scope ("context" or "projects/<name>"). With `only` (paths relative to the scope),
// just those files and the folders they sit in; without it, everything.
export function check(scope, only = null, dir = storeDir()) {
  const root = scopeDir(scope, dir);
  const lines = [];
  const files = [...(fs.existsSync(path.join(root, INDEX)) ? [INDEX] : []), ...memoryFiles(root)];
  const label = rel => (rel === "." ? `${scope}/` : `${scope}/${rel}`);
  for (const rel of files) {
    if (only && !only.includes(rel)) continue;
    for (const problem of fileProblems(path.join(root, rel), rel)) lines.push(`${label(rel)}: ${problem}`);
  }
  const folders = new Map();
  for (const rel of files) {
    const folder = rel.includes("/") ? rel.slice(0, rel.lastIndexOf("/")) : "";
    folders.set(folder, (folders.get(folder) || 0) + 1);
  }
  for (const [folder, count] of folders) {
    if (count <= LIMITS.folder || (only && !only.some(rel => (rel.includes("/") ? rel.slice(0, rel.lastIndexOf("/")) : "") === folder))) continue;
    lines.push(`${label(folder || ".")}: ${count} files in one folder (limit ${LIMITS.folder}); group related files into a subfolder with an index file named after it`);
  }
  if (scopeMap(scope, LIMITS.map, dir).over) {
    lines.push(`${label(".")}: the file map does not fit ${LIMITS.map} characters even with every folder collapsed; shorten descriptions or merge top-level folders`);
  }
  return lines;
}
