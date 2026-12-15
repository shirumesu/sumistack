// Memory is Markdown files under <store>/context (every project) and <store>/projects/<name>.
// This module finds them, reads the one line that says when to read each, and builds what a
// session start hands the agent: both scopes' MEMORY.md and a map of every other file.
import fs from "node:fs";
import path from "node:path";
import { storeDir } from "./store.mjs";

// The mechanical limits, in characters unless said otherwise. check.mjs enforces them.
export const LIMITS = {
  index: 3000,       // one scope's MEMORY.md
  entry: 300,        // one entry line
  sentence: 25,      // words in one sentence of an entry; a CJK character counts as half a word
  notes: 8000,       // a file of entries under notes/
  file: 16000,       // any other memory file
  description: 160,  // a file's description line
  folder: 12,        // memory files directly in one folder
  map: 2500,         // the file map a session start hands over
};

export const INDEX = "MEMORY.md";
export const SHARED = "context";
export const projectScope = name => `projects/${name}`;
export const scopeDir = (scope, dir = storeDir()) => path.join(dir, ...scope.split("/"));

// Every Markdown file of a scope except its MEMORY.md, as paths relative to the scope with "/"
// separators, sorted. Session archives and dot-directories are not memory.
export function memoryFiles(root, rel = "") {
  if (!fs.existsSync(path.join(root, rel))) return [];
  const found = [];
  for (const item of fs.readdirSync(path.join(root, rel), { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    const child = rel ? `${rel}/${item.name}` : item.name;
    if (item.name.startsWith(".") || child === "sessions") continue;
    if (item.isDirectory()) found.push(...memoryFiles(root, child));
    else if (item.name.endsWith(".md") && child !== INDEX) found.push(child);
  }
  return found;
}

// A file opens with a frontmatter block whose `description` says when to read it.
// Returns { description, body } with description null when the block or the key is missing.
export function parse(text) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/u.exec(text);
  if (!match) return { description: null, body: text };
  const line = match[1].split(/\r?\n/u).find(item => /^description\s*:/u.test(item));
  const value = line ? line.replace(/^description\s*:\s*/u, "").trim().replace(/^(["'])(.*)\1$/u, "$2") : "";
  return { description: value || null, body: text.slice(match[0].length) };
}

export const describe = file => parse(fs.readFileSync(file, "utf8")).description;

// A folder's index is the file named after it (design/design.md for design/): it is listed first,
// and its description stands for the folder when the folder is collapsed.
const indexOf = folder => `${folder}/${folder.split("/").at(-1)}.md`;

// The map of one scope: folders and files, each file with its description. When it runs past the
// limit, folders collapse to one line, largest first; `collapsed` says how many did.
export function scopeMap(scope, limit, dir = storeDir()) {
  const root = scopeDir(scope, dir);
  const files = memoryFiles(root);
  const folders = [...new Set(files.flatMap(file => {
    const parts = file.split("/").slice(0, -1);
    return parts.map((_, index) => parts.slice(0, index + 1).join("/"));
  }))].sort();
  const collapsed = new Set();
  const render = () => {
    const lines = [];
    const visit = (folder, depth) => {
      const within = file => (folder ? file.startsWith(`${folder}/`) : true) && file.split("/").length === depth + 1;
      for (const sub of folders.filter(item => item.split("/").length === depth + 1 && (folder ? item.startsWith(`${folder}/`) : true))) {
        const index = indexOf(sub);
        const note = files.includes(index) ? describe(path.join(root, index)) : null;
        const inside = files.filter(file => file.startsWith(`${sub}/`)).length;
        if (collapsed.has(sub)) {
          lines.push(`${"  ".repeat(depth)}${sub.split("/").at(-1)}/ (${inside} files${files.includes(index) ? `, listed in ${index}` : ""})${note ? ` — ${note}` : ""}`);
          continue;
        }
        lines.push(`${"  ".repeat(depth)}${sub.split("/").at(-1)}/`);
        visit(sub, depth + 1);
      }
      const index = folder ? indexOf(folder) : null;
      for (const file of files.filter(within).sort((a, b) => (b === index) - (a === index))) {
        const note = describe(path.join(root, file));
        lines.push(`${"  ".repeat(depth)}${file.split("/").at(-1)}${note ? ` — ${note}` : " — (no description)"}`);
      }
    };
    visit("", 0);
    return lines.join("\n");
  };
  let text = render();
  const bySize = [...folders].sort((a, b) => files.filter(file => file.startsWith(`${b}/`)).length - files.filter(file => file.startsWith(`${a}/`)).length);
  for (const folder of bySize) {
    if (text.length <= limit) break;
    collapsed.add(folder);
    text = render();
  }
  return { text, files: files.length, collapsed: collapsed.size, over: text.length > limit };
}

const indexBody = (scope, dir) => {
  const file = path.join(scopeDir(scope, dir), INDEX);
  return fs.existsSync(file) ? fs.readFileSync(file, "utf8").replace(/^#[^\n]*\n+/u, "").trim() : "";
};

// What a session start hands the agent for a project: how memory works in three lines, the rules
// of both scopes, and the map. Bounded by LIMITS: two indexes and one map.
export function context(projectId, dir = storeDir()) {
  const scopes = [[SHARED, "Every project"], [projectScope(projectId), `Project ${projectId}`]];
  const parts = [
    `# Sumistack memory`,
    `Plain Markdown under ${dir}. The rules below hold for this session. Each file listed under Files has one line saying when to read it: read it with your file tools when that line fits the task. \`memo search <words>\` finds lines across memory; add \`--sessions\` for past sessions. Load the memo skill before you write memory.`,
  ];
  for (const [scope, title] of scopes) {
    const body = indexBody(scope, dir);
    parts.push(`## ${title} (${scope}/${INDEX})\n${body || "No rules yet."}`);
  }
  const half = Math.floor(LIMITS.map / 2);
  const shared = scopeMap(SHARED, half, dir);
  const project = scopeMap(projectScope(projectId), LIMITS.map - Math.min(shared.text.length, half), dir);
  const maps = [[SHARED, shared], [projectScope(projectId), project]].filter(([, map]) => map.files);
  if (maps.length) parts.push(`## Files\n${maps.map(([scope, map]) => `${scope}/\n${map.text.replace(/^/gmu, "  ")}`).join("\n")}`);
  return parts.join("\n\n");
}
