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

// A folder with a file named after it (design/design.md) is entered through that file.
const indexOf = folder => `${folder}/${path.posix.basename(folder)}.md`;

// Every Markdown file of a project, as sorted paths with "/" relative to its folder. Session
// archives and dot-directories are not memory. With `indexed`, a folder that has an index file
// is that file alone.
export function memoryFiles(root, { indexed = false } = {}, rel = "") {
  if (rel && indexed && isFile(path.join(root, indexOf(rel)))) return [indexOf(rel)];
  if (!fs.existsSync(path.join(root, rel))) return [];
  return fs.readdirSync(path.join(root, rel), { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name)).flatMap(item => {
    const child = rel ? `${rel}/${item.name}` : item.name;
    if (item.name.startsWith(".") || child === "sessions") return [];
    if (item.isDirectory()) return memoryFiles(root, { indexed }, child);
    return item.name.endsWith(".md") ? [child] : [];
  });
}

// Frontmatter is the only structure memory files have; of it, only `description` is used.
export function parse(text) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/u.exec(text);
  if (!match) return { description: null, body: text };
  const line = match[1].split(/\r?\n/u).find(item => /^description\s*:/u.test(item));
  const value = line ? line.replace(/^description\s*:\s*/u, "").trim().replace(/^(["'])(.*)\1$/u, "$2") : "";
  return { description: value || null, body: text.slice(match[0].length) };
}

// List items that are not checked off, at the left margin.
const openItems = text => (text.match(/^(?:[-*+]|\d+\.)\s+(?!\[[xX]\])\S/gmu) || []).length;

// One line per file or indexed folder, for the agent to decide whether to open it.
export function readingList(projectId, dir = storeDir()) {
  const root = projectDir(projectId, dir);
  return memoryFiles(root, { indexed: true }).filter(rel => rel !== INSTRUCTION).flatMap(rel => {
    const text = fs.readFileSync(path.join(root, rel), "utf8");
    if (rel === TODO) return openItems(text) ? [`- ${rel}: ${openItems(text)} open`] : [];
    return [`- ${rel}: ${parse(text).description ?? "(no description)"}`];
  });
}

// What a session starts with: the project's instruction whole, and the reading list. Empty for a
// project without memory. It is computed every time and stored nowhere.
export function context(projectId, dir = storeDir()) {
  const root = projectDir(projectId, dir);
  const file = path.join(root, INSTRUCTION);
  const instruction = isFile(file) ? parse(fs.readFileSync(file, "utf8")).body.replace(/^\s*#[^\n]*\n+/u, "").trim() : "";
  const list = readingList(projectId, dir);
  if (!instruction && !list.length) return "";
  return [
    `# Project memory: ${projectId}`,
    `Folder: ${root}. Where memory and the code disagree, trust the code and say so.`,
    ...(instruction ? [instruction] : []),
    ...(list.length ? [`Open a file when its line fits the task:\n${list.join("\n")}`] : []),
  ].join("\n\n");
}
