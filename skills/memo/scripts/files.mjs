// Memory is Markdown under <store>/projects/<name>. This module finds a project's files, reads the
// one line that says when to read each, and builds the text a session starts with.
import fs from "node:fs";
import path from "node:path";
import { storeDir } from "./store.mjs";

// In characters. A read returns a file of this size whole; the instruction is paid for in every session.
export const LIMITS = { instruction: 3000, file: 16000, description: 160, list: 2500 };

export const INSTRUCTION = "instruction.md";
export const TODO = "TODO.md";
export const projectDir = (projectId, dir = storeDir()) => path.join(dir, "projects", projectId);

const isFile = file => fs.statSync(file, { throwIfNoEntry: false })?.isFile() ?? false;

// A folder with a file named after it (design/design.md) is entered through that file. Not the
// folders every project has: a note that happens to be called memory/memory.md must not hide the rest.
const indexOf = folder => ["memory", "skills"].includes(folder) ? null : `${folder}/${path.posix.basename(folder)}.md`;

// Every file of a project, as sorted paths with "/" relative to its folder. Session archives and
// dot-files are not memory. With `indexed`, a folder that has an index file is that file alone.
export function allFiles(root, { indexed = false } = {}, rel = "") {
  const index = rel && indexed ? indexOf(rel) : null;
  if (index && isFile(path.join(root, index))) return [index];
  if (!fs.existsSync(path.join(root, rel))) return [];
  return fs.readdirSync(path.join(root, rel), { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name)).flatMap(item => {
    const child = rel ? `${rel}/${item.name}` : item.name;
    if (item.name.startsWith(".") || child === "sessions") return [];
    return item.isDirectory() ? allFiles(root, { indexed }, child) : [child];
  });
}
export const memoryFiles = (root, options) => allFiles(root, options).filter(rel => /\.md$/iu.test(rel));

// Agents write these files by hand, and `description` is all that is read out of them. So every way
// YAML has to write one text is accepted, and a file without it is still listed.
const FRONTMATTER = /^\s*---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/u;
export function descriptionOf(text) {
  const field = /^description[ \t]*:(.*(?:\r?\n[ \t]+\S.*)*)/imu.exec(FRONTMATTER.exec(text)?.[1] ?? "");
  if (!field) return null;
  return field[1].trim().replace(/^[>|][-+\d]*(?=\s|$)/u, "").replace(/\s+/gu, " ").trim().replace(/^(["'])(.*)\1$/u, "$2") || null;
}

// TODO.md in one line: its list items at the left margin that are not checked off. Text in any
// other shape cannot be counted, and is said to be there. Null when nothing is left.
function openWork(text) {
  const open = text.match(/^(?:[-*+]|\d+[.)])\s+(?!\[[xX]\])\S/gmu)?.length;
  if (open) return `${open} open`;
  const rest = text.replace(FRONTMATTER, "").replace(/^(?:[-*+]|\d+[.)])\s+\[[xX]\].*(?:\r?\n[ \t]+.*)*/gmu, "").replace(/^#.*/gmu, "");
  return rest.trim() ? "open notes" : null;
}

// One line per file or indexed folder, for the agent to decide whether to open it.
export function readingList(projectId, dir = storeDir()) {
  const root = projectDir(projectId, dir);
  return memoryFiles(root, { indexed: true }).filter(rel => rel !== INSTRUCTION).flatMap(rel => {
    const text = fs.readFileSync(path.join(root, rel), "utf8");
    if (rel === TODO) return openWork(text) ? [`- ${rel}: ${openWork(text)}`] : [];
    const description = descriptionOf(text) ?? "(no description)";
    return [`- ${rel}: ${description.length > LIMITS.description ? `${description.slice(0, LIMITS.description)}…` : description}`];
  });
}

// What a session starts with: the project's instruction as it stands in the file, and the reading
// list. Empty for a project without memory. It is computed every time and stored nowhere.
export function context(projectId, dir = storeDir()) {
  const root = projectDir(projectId, dir);
  const file = path.join(root, INSTRUCTION);
  const instruction = isFile(file) ? fs.readFileSync(file, "utf8").trim() : "";
  const list = readingList(projectId, dir);
  if (!instruction && !list.length) return "";
  return [
    `# Project memory: ${projectId}`,
    `Folder: ${root}. Where memory and the code disagree, trust the code and say so.`,
    ...(instruction ? [instruction] : []),
    ...(list.length ? [`Open a file when its line fits the task:\n${list.join("\n")}`] : []),
  ].join("\n\n");
}
