// Finds and reads UI source files for the scripts beside it.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { extname, join, relative } from 'node:path';

const FAMILY = {
  '.dart': 'dart',
  '.css': 'css', '.scss': 'css', '.sass': 'css', '.less': 'css', '.pcss': 'css',
  '.js': 'js', '.jsx': 'js', '.ts': 'js', '.tsx': 'js', '.mjs': 'js', '.cjs': 'js',
  '.vue': 'js', '.svelte': 'js', '.astro': 'js', '.html': 'js',
  '.swift': 'swift',
  '.kt': 'kotlin', '.kts': 'kotlin',
};
// Markup files carry both style declarations and script.
const ALSO_CSS = new Set(['.vue', '.svelte', '.astro', '.html']);
const SKIP_DIR = new Set([
  'node_modules', 'build', 'dist', 'out', 'vendor', 'third_party', 'Pods', 'DerivedData', 'target',
  'coverage', 'test', 'tests', '__tests__', 'integration_test', 'e2e', 'generated',
]);
const SKIP_FILE = /(\.g\.dart|\.freezed\.dart|\.gen\.\w+|\.min\.\w+|\.d\.ts|\.(test|spec|stories)\.\w+|_test\.dart|Tests?\.swift|Test\.kt)$/;

// The source files under [roots], relative to the working directory; test, build and hidden folders inside a
// root are left out. Empty when there are none.
export function listFiles(roots) {
  return [...new Set(roots.flatMap(filesUnder))].sort();
}

function filesUnder(root) {
  if (statSync(root).isFile()) return FAMILY[extname(root)] ? [relative(process.cwd(), root)] : [];
  let listed;
  try {
    listed = execFileSync('git', ['-C', root, 'ls-files', '-co', '--exclude-standard', '-z'], { encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'ignore'] })
      .split('\0').filter((file) => file && existsSync(join(root, file)));   // git still lists a file deleted but not staged
  } catch {
    // Not a git work tree: walk the directory.
    listed = walk(root, '');
  }
  return listed
    .filter((file) => FAMILY[extname(file)] && !SKIP_FILE.test(file) && !file.split(/[\\/]/).some((part) => SKIP_DIR.has(part) || part.startsWith('.')))
    .map((file) => relative(process.cwd(), join(root, file)));
}

function walk(root, below) {
  return readdirSync(join(root, below), { withFileTypes: true }).flatMap((entry) => {
    const path = join(below, entry.name);
    if (entry.isDirectory()) return SKIP_DIR.has(entry.name) || entry.name.startsWith('.') ? [] : walk(root, path);
    return entry.isFile() ? [path] : [];
  });
}

// Blank out comments but keep every newline, so match offsets still map to line numbers.
function withoutComments(text) {
  const blank = (match) => match.replace(/[^\n]/g, ' ');
  return text.replace(/\/\*[\s\S]*?\*\//g, blank).replace(/(^|\s)\/\/[^\n]*/g, (match, lead) => lead + blank(match.slice(lead.length)));
}

// The text of [file] as written and, at the same offsets, without its comments; its language; and the line of
// an offset in it.
export function readSource(file) {
  const extension = extname(file);
  const raw = readFileSync(file, 'utf8');
  const text = withoutComments(raw);
  const lineStarts = [0];
  for (let i = 0; i < text.length; i += 1) if (text[i] === '\n') lineStarts.push(i + 1);
  const lineOf = (index) => {
    let low = 0;
    let high = lineStarts.length - 1;
    while (low < high) {
      const middle = (low + high + 1) >> 1;
      if (lineStarts[middle] <= index) low = middle;
      else high = middle - 1;
    }
    return low + 1;
  };
  return { family: FAMILY[extension], stylesheet: ALSO_CSS.has(extension), raw, text, lineOf };
}
