#!/usr/bin/env node
// Design census: count the design literals written at use sites (durations, easings, colors, radii,
// spacing, font sizes and weights, shadows, opacities, scales, z-index) so drift shows up as numbers.
// Heuristic by design: it reads source text with regular expressions, so open the cited lines before
// acting on a finding.
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { extname, join, relative, resolve, sep } from 'node:path';

const USAGE = `Usage: census.mjs [path...] [--tokens <path>...] [--only <category>...] [--top <n>] [--json] [--compare <census.json>]

  path       Source directories or files to scan, before any option (default: current directory).
             Pass the UI code only: timers in network or storage code are not design values.
  --tokens   Files or directories that define tokens; literals there count as definitions, not use sites.
             Without it, token files are guessed by name and listed in the report.
  --only     Limit the report to these categories.
  --top      How many values, strays and files to list per category (default 8).
  --json     Print the full result as JSON (save it to compare later).
  --compare  A saved --json result for the same paths: print the change per category and exit 1 if any use-site
             count rose.`;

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
const TOKEN_NAME = /(^|[._-])(themes?|tokens?|palette|colou?rs?|typography|motion|spacing|dimens?|variables|design[-_]?tokens|tailwind\.config)([._-]|$)/i;
const BASIC_COLOR = 'red|orange|yellow|green|mint|teal|cyan|blue|indigo|purple|pink|brown|gray|grey|black|white|magenta';

const num = (text) => [...text.matchAll(/(?<![\w.#])(\d*\.?\d+)(?![\w.]*\()/g)].map((m) => trim(m[1]));
const trim = (value) => String(Number(value));
const lengths = (text) =>
  [...text.matchAll(/(?<![\w.#-])(\d*\.?\d+)(px|rem|em)\b/g)].filter((m) => Number(m[1]) !== 0).map((m) => trim(m[1]) + m[2]);
const times = (text) => [...text.matchAll(/(?<![\w.#-])(\d*\.?\d+)(ms|s)\b/g)].map((m) => ms(m[1], m[2]));
const ms = (value, unit) => String(Math.round(Number(value) * (unit === 's' ? 1000 : 1)));
const easings = (text) => [
  ...[...text.matchAll(/cubic-bezier\(([^)]*)\)/g)].map((m) => `cubic-bezier(${m[1].replace(/\s+/g, '')})`),
  ...[...text.replace(/cubic-bezier\([^)]*\)/g, '').matchAll(/(?<![\w-])(ease-in-out|ease-in|ease-out|ease|linear|step-start|step-end)(?![\w-])/g)].map((m) => m[1]),
];
// A bare number is seconds in motion libraries that take seconds and milliseconds everywhere else.
const jsTime = (value) => (Number(value) < 20 ? ms(value, 's') : ms(value, 'ms'));
const each = (re, pick) => (text) => [...text.matchAll(re)].flatMap((m) => [pick(m)].flat().map((value) => [m.index, value]));
const nonEndpoint = (m) => (Number(m[1]) === 0 || Number(m[1]) === 1 ? [] : trim(m[1]));

const RULES = {
  duration: {
    note: 'ms, up to 1000: motion and short delays',
    dart: [each(/Duration\(([^()]*)\)/g, (m) => {
      const part = (name) => Number((m[1].match(new RegExp(`\\b${name}:\\s*(\\d+)\\s*(?:,|$)`)) ?? [])[1] ?? NaN);
      const total = [part('milliseconds'), part('seconds') * 1000].filter((n) => !Number.isNaN(n));
      return total.length ? String(total.reduce((a, b) => a + b, 0)) : [];
    })],
    css: [each(/(?:transition|animation)(?:-(?:duration|delay))?\s*:\s*([^;{}]+)/g, (m) => times(m[1]))],
    js: [
      each(/\b(?:duration|delay)\s*:\s*(\d*\.?\d+)\s*[,}\n]/g, (m) => jsTime(m[1])),
      each(/(?<![\w-])(?:duration|delay)-(\d+)(?![\w-])/g, (m) => m[1]),
      each(/(?<![\w-])(?:duration|delay)-\[(\d*\.?\d+)(ms|s)\]/g, (m) => ms(m[1], m[2])),
      each(/\btransition\w*\s*:\s*(['"`])([^'"`]+)\1/g, (m) => times(m[2])),
    ],
    swift: [each(/\b(?:duration|delay)\s*:\s*(\d*\.?\d+)/g, (m) => ms(m[1], 's'))],
    kotlin: [each(/\b(?:durationMillis|delayMillis)\s*=\s*(\d+)|\b(?:tween|snap)\(\s*(\d+)/g, (m) => m[1] ?? m[2])],
    keep: (value) => Number(value) > 0 && Number(value) <= 1000,
  },
  easing: {
    dart: [
      each(/\bCurves\.(\w+)/g, (m) => `Curves.${m[1]}`),
      each(/\bCubic\(([^)]*)\)/g, (m) => `Cubic(${m[1].replace(/\s+/g, '')})`),
      each(/\bSpringDescription\(/g, () => 'SpringDescription'),
    ],
    css: [each(/(?:transition|animation)(?:-timing-function)?\s*:\s*([^;{}]+)/g, (m) => easings(m[1]))],
    js: [
      each(/\btransition\w*\s*:\s*(['"`])([^'"`]+)\1/g, (m) => easings(m[2])),
      each(/\bease\s*:\s*(['"])([\w-]+)\1/g, (m) => m[2]),
      each(/\bease\s*:\s*\[([^\]]+)\]/g, (m) => `[${m[1].replace(/\s+/g, '')}]`),
      each(/\btype\s*:\s*(['"])spring\1/g, () => 'spring'),
      each(/(?<![\w-])ease-(linear|in-out|in|out)(?![\w-])/g, (m) => `ease-${m[1]}`),
      each(/(?<![\w-])ease-\[([^\]]+)\]/g, (m) => m[1]),
    ],
    swift: [
      each(/\.(easeInOut|easeIn|easeOut|linear|spring|bouncy|snappy|smooth|interactiveSpring|interpolatingSpring)\b/g, (m) => m[1]),
      each(/\btimingCurve\(([^)]*)\)/g, (m) => `timingCurve(${m[1].replace(/\s+/g, '')})`),
    ],
    kotlin: [each(/\b(FastOutSlowInEasing|LinearOutSlowInEasing|FastOutLinearInEasing|LinearEasing|Ease\w+|CubicBezierEasing\([^)]*\)|spring\()/g, (m) => m[1].replace(/\s+/g, '').replace(/\($/, ''))],
  },
  color: {
    dart: [
      each(/\bColor\(\s*(0x[0-9a-fA-F]{6,8})\s*\)/g, (m) => m[1].toLowerCase()),
      each(/\bColor\.from(?:ARGB|RGBO)\(([^)]*)\)/g, (m) => `from(${m[1].replace(/\s+/g, '')})`),
      each(/\bColors\.(\w+)/g, (m) => (m[1] === 'transparent' ? [] : `Colors.${m[1]}`)),
    ],
    css: [
      each(/#([0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})(?![\w-])/g, (m) => `#${m[1].toLowerCase()}`),
      each(/\b(rgba?|hsla?|oklch|oklab|lch|lab|hwb)\(\s*([\d.][^)]*)\)/g, (m) => `${m[1]}(${m[2].replace(/\s+/g, ' ').trim()})`),
    ],
    js: [
      each(/(?<!\b(?:href|to|id|for|src)\s*=\s*\{?)(['"`\[])#([0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})(?=['"`\]\s;,)])/g, (m) => `#${m[2].toLowerCase()}`),
      each(/\b(rgba?|hsla?|oklch|oklab)\(\s*([\d.][^)]*)\)/g, (m) => `${m[1]}(${m[2].replace(/\s+/g, ' ').trim()})`),
    ],
    swift: [
      each(/\b(?:Color|UIColor|NSColor)\(\s*(?:\.\w+\s*,\s*)?(red|white|hue|hex|displayP3Red|srgbRed)\b[^)]*\)/g, (m) => m[0].replace(/\s+/g, '')),
      each(new RegExp(`\\b(?:Color|UIColor|NSColor)\\.(${BASIC_COLOR})\\b`, 'g'), (m) => `Color.${m[1]}`),
      each(/#colorLiteral\(/g, () => '#colorLiteral'),
    ],
    kotlin: [
      each(/\bColor\(\s*(0x[0-9a-fA-F]{6,8})\s*\)/g, (m) => m[1].toLowerCase()),
      each(new RegExp(`\\bColor\\.(${BASIC_COLOR}|LightGray|DarkGray)\\b`, 'gi'), (m) => `Color.${m[1]}`),
    ],
  },
  radius: {
    dart: [each(/\b(?:BorderRadius|Radius)\.circular\(\s*(\d*\.?\d+)\s*\)/g, (m) => trim(m[1]))],
    css: [each(/border(?:-[\w-]+)?-radius\s*:\s*([^;{}]+)/g, (m) => lengths(m[1]))],
    js: [
      each(/\bborder\w*Radius\s*:\s*['"]?(\d*\.?\d+)/g, (m) => trim(m[1])),
      each(/(?<![\w-])rounded(?:-[a-z]{1,2})?-\[([^\]]+)\]/g, (m) => m[1]),
    ],
    swift: [each(/\bcornerRadius(?:\(|:)\s*(\d*\.?\d+)/g, (m) => trim(m[1]))],
    kotlin: [each(/\bRoundedCornerShape\(\s*(\d*\.?\d+)\.dp/g, (m) => trim(m[1]))],
  },
  space: {
    note: 'padding, margin, gap',
    dart: [
      each(/\bEdgeInsets(?:Directional)?\.\w+\(([^()]*)\)/g, (m) => num(m[1]).filter((v) => v !== '0')),
      each(/\bSizedBox\(\s*(?:width|height):\s*(\d*\.?\d+)\s*\)/g, (m) => trim(m[1])),
      each(/\b(?:spacing|runSpacing|mainAxisSpacing|crossAxisSpacing|gap)\s*:\s*(\d*\.?\d+)\s*[,)]/g, (m) => trim(m[1])),
      each(/\bGap\(\s*(\d*\.?\d+)\s*\)/g, (m) => trim(m[1])),
    ],
    css: [each(/(?<![\w-])(?:padding|margin|gap|row-gap|column-gap)(?:-[\w-]+)?\s*:\s*([^;{}]+)/g, (m) => lengths(m[1]))],
    js: [
      each(/\b(?:padding|margin|gap)\w*\s*:\s*['"]?(\d*\.?\d+)(?:px)?['"]?\s*[,}\n]/g, (m) => (Number(m[1]) === 0 ? [] : trim(m[1]))),
      each(/(?<![\w-])-?(?:[pm][trblxyse]?|gap(?:-[xy])?|space-[xy])-\[([^\]]+)\]/g, (m) => m[1]),
    ],
    swift: [
      each(/\.padding\(\s*(?:\.\w+\s*,\s*|\[[^\]]*\]\s*,\s*)?(\d*\.?\d+)\s*\)/g, (m) => trim(m[1])),
      each(/\bspacing\s*:\s*(\d*\.?\d+)/g, (m) => trim(m[1])),
    ],
    kotlin: [
      each(/\b(?:padding|spacedBy|absolutePadding)\(([^()]*)\)/g, (m) => [...m[1].matchAll(/(\d*\.?\d+)\.dp/g)].map((x) => trim(x[1])).filter((v) => v !== '0')),
      each(/\bSpacer\([^()]*\b(?:height|width|size)\(\s*(\d*\.?\d+)\.dp/g, (m) => trim(m[1])),
    ],
  },
  'font-size': {
    dart: [each(/\bfontSize\s*:\s*(\d*\.?\d+)/g, (m) => trim(m[1]))],
    css: [each(/font-size\s*:\s*([^;{}]+)/g, (m) => lengths(m[1]))],
    js: [
      each(/\bfontSize\s*:\s*['"]?(\d*\.?\d+)/g, (m) => trim(m[1])),
      each(/(?<![\w-])text-\[(\d*\.?\d+(?:px|rem|em))\]/g, (m) => m[1]),
    ],
    swift: [each(/\b(?:font|Font)\b[^\n]*?\bsize\s*:\s*(\d*\.?\d+)/g, (m) => trim(m[1]))],
    kotlin: [each(/(\d*\.?\d+)\.sp\b/g, (m) => trim(m[1]))],
  },
  'font-weight': {
    dart: [each(/\bFontWeight\.(\w+)/g, (m) => m[1])],
    css: [each(/font-weight\s*:\s*(\w+)/g, (m) => m[1])],
    js: [
      each(/\bfontWeight\s*:\s*['"]?(\w+)/g, (m) => m[1]),
      each(/(?<![\w-])font-(thin|extralight|light|normal|medium|semibold|bold|extrabold|black)(?![\w-])/g, (m) => m[1]),
    ],
    swift: [each(/\.fontWeight\(\s*\.(\w+)|\bweight\s*:\s*\.(\w+)/g, (m) => m[1] ?? m[2])],
    kotlin: [each(/\bFontWeight\.(\w+)/g, (m) => m[1])],
  },
  shadow: {
    dart: [
      each(/\bBoxShadow\(/g, () => 'BoxShadow'),
      each(/\belevation\s*:\s*(\d*\.?\d+)/g, (m) => `elevation ${trim(m[1])}`),
    ],
    css: [each(/box-shadow\s*:\s*([^;{}]+)/g, (m) => (/^\s*(none|var\(|inherit|unset)/.test(m[1]) ? [] : m[1].replace(/\s+/g, ' ').trim()))],
    js: [
      each(/\bboxShadow\s*:\s*(['"`])([^'"`]+)\1/g, (m) => (/^(none|var\()/.test(m[2]) ? [] : m[2].replace(/\s+/g, ' ').trim())),
      each(/(?<![\w-])shadow-\[([^\]]+)\]/g, (m) => m[1]),
    ],
    swift: [each(/\.shadow\(([^()]*(?:\([^()]*\)[^()]*)*)\)/g, (m) => `shadow(radius ${(m[1].match(/radius\s*:\s*(\d*\.?\d+)/) ?? [])[1] ?? '?'})`)],
    kotlin: [each(/\b(?:elevation|shadowElevation|tonalElevation)\s*=\s*(\d*\.?\d+)\.dp|\.shadow\(\s*(\d*\.?\d+)\.dp/g, (m) => `elevation ${trim(m[1] ?? m[2])}`)],
  },
  opacity: {
    note: '0 and 1 are left out',
    dart: [each(/\b(?:withOpacity\(|withValues\(\s*alpha:|opacity:)\s*(\d*\.?\d+)\s*[,)]/g, nonEndpoint)],
    css: [each(/(?<![\w-])opacity\s*:\s*(\d*\.?\d+)\s*[;}\n]/g, nonEndpoint)],
    js: [
      each(/\bopacity\s*:\s*(\d*\.?\d+)\s*[,}\n]/g, nonEndpoint),
      each(/(?<![\w-])opacity-\[(\d*\.?\d+)\]/g, nonEndpoint),
    ],
    swift: [each(/\.opacity\(\s*(\d*\.?\d+)\s*\)/g, nonEndpoint)],
    kotlin: [each(/\balpha\s*=\s*(\d*\.?\d+)f?\b|\.alpha\(\s*(\d*\.?\d+)f?\s*\)/g, (m) => nonEndpoint([null, m[1] ?? m[2]]))],
  },
  scale: {
    note: '1 is left out; 0 means something grows from nothing',
    dart: [each(/\bscale\s*:\s*(\d*\.?\d+)\s*[,)]/g, (m) => (Number(m[1]) === 1 ? [] : trim(m[1])))],
    css: [each(/\bscale(?:\(|\s*:)\s*(\d*\.?\d+)/g, (m) => (Number(m[1]) === 1 ? [] : trim(m[1])))],
    js: [
      each(/\bscale\s*:\s*(\d*\.?\d+)\s*[,}\n]/g, (m) => (Number(m[1]) === 1 ? [] : trim(m[1]))),
      each(/\bscale\(\s*(\d*\.?\d+)\s*\)/g, (m) => (Number(m[1]) === 1 ? [] : trim(m[1]))),
      each(/(?<![\w-])scale-\[(\d*\.?\d+)\]/g, (m) => trim(m[1])),
    ],
    swift: [each(/\.scaleEffect\(\s*(\d*\.?\d+)\s*[,)]/g, (m) => (Number(m[1]) === 1 ? [] : trim(m[1])))],
    kotlin: [each(/\bscale[XY]?\s*=\s*(\d*\.?\d+)f\b|\.scale\(\s*(\d*\.?\d+)f\s*\)/g, (m) => (Number(m[1] ?? m[2]) === 1 ? [] : trim(m[1] ?? m[2])))],
  },
  'z-index': {
    css: [each(/z-index\s*:\s*(-?\d+)/g, (m) => m[1])],
    js: [
      each(/\bzIndex\s*:\s*(-?\d+)/g, (m) => m[1]),
      each(/(?<![\w-])z-\[(-?\d+)\]/g, (m) => m[1]),
    ],
  },
};

// The same literals, the long ones: how long something stays, hides after, or repeats.
RULES.wait = { ...RULES.duration, note: 'ms, over 1000: dwell, auto-hide and repeat times; timers in non-UI code are noise', keep: (value) => Number(value) > 1000 };
const ORDER = ['duration', 'wait', ...Object.keys(RULES).filter((name) => name !== 'duration' && name !== 'wait')];

function parseArgs(argv) {
  const options = { dirs: [], tokens: [], only: [], top: 8, json: false, compare: null };
  let list = options.dirs;
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--help' || arg === '-h') {
      console.log(USAGE);
      process.exit(0);
    } else if (arg === '--tokens' || arg === '--only') list = options[arg.slice(2)];
    else if (arg === '--json') [options.json, list] = [true, null];
    else if (arg === '--top' || arg === '--compare') {
      i += 1;
      if (argv[i] === undefined) fail(`${arg} needs a value`);
      options[arg.slice(2)] = arg === '--top' ? Number(argv[i]) : argv[i];
      list = null;
    } else if (arg.startsWith('--')) fail(`Unknown option ${arg}`);
    else if (list) list.push(arg);
    else fail(`Unexpected argument ${arg}: the paths to scan come before the options`);
  }
  if (!options.dirs.length) options.dirs.push('.');
  if (!Number.isInteger(options.top) || options.top < 1) fail('--top needs a positive integer');
  for (const name of options.only) if (!RULES[name]) fail(`Unknown category ${name}. Categories: ${ORDER.join(', ')}`);
  return options;
}

function fail(message) {
  console.error(`${message}\n\n${USAGE}`);
  process.exit(2);
}

function listFiles(root) {
  if (statSync(root).isFile()) return FAMILY[extname(root)] ? [relative(process.cwd(), root)] : [];
  let listed;
  try {
    listed = execFileSync('git', ['-C', root, 'ls-files', '-co', '--exclude-standard', '-z'], { encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'ignore'] })
      .split('\0').filter(Boolean);
  } catch {
    // Not a git work tree: walk the directory.
    listed = walk(root, '');
  }
  return listed.map((file) => relative(process.cwd(), join(root, file))).filter((file) => FAMILY[extname(file)] && !SKIP_FILE.test(file) && !file.split(/[\\/]/).some((part) => SKIP_DIR.has(part) || (part.startsWith('.') && part.length > 1)));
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

function scan(roots, options) {
  const tokenPaths = options.tokens.map((path) => resolve(path));
  const isToken = (file) =>
    tokenPaths.length
      ? tokenPaths.some((path) => resolve(file) === path || resolve(file).startsWith(path + sep))
      : TOKEN_NAME.test(file.split(/[\\/]/).pop());
  const categories = Object.fromEntries(Object.keys(RULES).map((name) => [name, { sites: [], defined: 0 }]));
  const files = [...new Set(roots.flatMap(listFiles))].sort();
  const families = {};
  const tokenFiles = [];
  for (const file of files) {
    const extension = extname(file);
    const family = FAMILY[extension];
    families[family] = (families[family] ?? 0) + 1;
    const token = isToken(file);
    if (token) tokenFiles.push(file);
    const text = withoutComments(readFileSync(file, 'utf8'));
    // A custom property or preprocessor variable is a definition wherever it is declared.
    const declared = family === 'css' || ALSO_CSS.has(extension)
      ? [...text.matchAll(/(?:^|[\s;{])(?:--|\$|@)[\w-]+\s*:\s*[^;{}]+/g)].map((m) => [m.index, m.index + m[0].length])
      : [];
    const inDeclaration = (index) => declared.some(([start, end]) => index >= start && index < end);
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
    for (const [name, rule] of Object.entries(RULES)) {
      const extractors = [...(rule[family] ?? []), ...(ALSO_CSS.has(extension) ? rule.css ?? [] : [])];
      const seen = new Set();
      for (const extract of extractors) {
        for (const [index, value] of extract(text)) {
          if (rule.keep && !rule.keep(value)) continue;
          const key = `${index}:${value}`;
          if (seen.has(key)) continue;
          seen.add(key);
          if (token || inDeclaration(index)) categories[name].defined += 1;
          else categories[name].sites.push({ file, line: lineOf(index), value });
        }
      }
    }
  }
  return { roots: roots.map((root) => relative(process.cwd(), root) || '.'), files: files.length, families, tokenFiles, tokensGuessed: tokenPaths.length === 0, categories };
}

function summarize(category) {
  const counts = new Map();
  const first = new Map();
  const perFile = new Map();
  for (const site of category.sites) {
    counts.set(site.value, (counts.get(site.value) ?? 0) + 1);
    if (!first.has(site.value)) first.set(site.value, site);
    perFile.set(site.file, (perFile.get(site.file) ?? 0) + 1);
  }
  const byCount = (a, b) => b[1] - a[1] || String(a[0]).localeCompare(String(b[0]), undefined, { numeric: true });
  return {
    useSites: category.sites.length,
    files: perFile.size,
    distinct: counts.size,
    defined: category.defined,
    values: [...counts].sort(byCount),
    strays: [...counts].filter(([, count]) => count <= 2).sort(byCount).map(([value, count]) => ({ value, count, at: first.get(value) })),
    topFiles: [...perFile].sort(byCount),
  };
}

function report(result, options) {
  const names = options.only.length ? options.only : ORDER;
  const lines = [];
  const families = Object.entries(result.families).map(([family, count]) => `${family} ${count}`).join(', ');
  lines.push(`Design census · ${result.roots.join(', ')} · ${result.files} files (${families || 'none'})`);
  lines.push(
    result.tokenFiles.length
      ? `Token files${result.tokensGuessed ? ' (guessed by name; pass --tokens to set them)' : ''}: ${result.tokenFiles.join(', ')}`
      : 'Token files: none found, so every literal counts as a use site (pass --tokens)',
  );
  let total = 0;
  for (const name of names) {
    const summary = summarize(result.categories[name]);
    total += summary.useSites;
    if (!summary.useSites && !summary.defined) continue;
    const note = RULES[name].note ? ` (${RULES[name].note})` : '';
    lines.push('');
    const defined = summary.defined ? `; ${summary.defined} more in token definitions` : '';
    lines.push(`${name}${note}: ${summary.useSites} use sites in ${summary.files} files, ${summary.distinct} distinct values${defined}`);
    if (!summary.useSites) continue;
    const more = (list) => (list.length > options.top ? `  … +${list.length - options.top} more` : '');
    lines.push(`  values  ${summary.values.slice(0, options.top).map(([value, count]) => `${value} ×${count}`).join('   ')}${more(summary.values)}`);
    if (summary.strays.length) {
      lines.push(`  strays (used once or twice): ${summary.strays.length}`);
      for (const stray of summary.strays.slice(0, options.top)) lines.push(`    ${stray.value} ×${stray.count}  ${stray.at.file}:${stray.at.line}`);
      if (summary.strays.length > options.top) lines.push(`    … +${summary.strays.length - options.top} more (use --only ${name} --top <n>)`);
    }
    lines.push(`  files   ${summary.topFiles.slice(0, options.top).map(([file, count]) => `${file} ${count}`).join('   ')}${more(summary.topFiles)}`);
  }
  lines.push('');
  lines.push(`Total use-site literals: ${total}`);
  return lines.join('\n');
}

function compare(result, baselinePath, options) {
  const baseline = JSON.parse(readFileSync(baselinePath, 'utf8'));
  const names = options.only.length ? options.only : ORDER;
  // Another set of paths would show moved scope as drift.
  const scope = (roots) => [...roots].sort().join(' ');
  if (scope(baseline.roots) !== scope(result.roots)) {
    fail(`${baselinePath} covers ${scope(baseline.roots)}; this run covers ${scope(result.roots)}. Compare the same paths, from the same directory, or save a new baseline`);
  }
  const lines = [`Compared with ${baselinePath}`];
  let rose = false;
  let [totalBefore, totalAfter] = [0, 0];
  for (const name of names) {
    if (!baseline.categories[name]) throw new Error(`${baselinePath} has no category ${name}; save a new baseline with --json`);
    const before = baseline.categories[name].sites;
    const after = result.categories[name].sites;
    const delta = after.length - before.length;
    totalBefore += before.length;
    totalAfter += after.length;
    const key = (site) => `${site.file}\u0000${site.value}`;
    const had = new Map();
    for (const site of before) had.set(key(site), (had.get(key(site)) ?? 0) + 1);
    const added = after.filter((site) => {
      const left = had.get(key(site)) ?? 0;
      if (left) had.set(key(site), left - 1);
      return !left;
    });
    if (!delta && !added.length) continue;
    lines.push(`${name}: ${before.length} → ${after.length} (${delta > 0 ? '+' : ''}${delta})`);
    for (const site of added.slice(0, options.top)) lines.push(`  new  ${site.value}  ${site.file}:${site.line}`);
    if (added.length > options.top) lines.push(`  … +${added.length - options.top} more`);
    if (delta > 0) rose = true;
  }
  lines.push(`Total use-site literals: ${totalBefore} → ${totalAfter}`);
  lines.push(rose ? 'At least one category rose.' : 'No category rose.');
  return { text: lines.join('\n'), rose };
}

const options = parseArgs(process.argv.slice(2));
for (const dir of options.dirs) if (!statSync(dir, { throwIfNoEntry: false })) fail(`No such file or directory: ${dir}`);
for (const path of options.tokens) if (!statSync(path, { throwIfNoEntry: false })) fail(`No such token file or directory: ${path}`);
const result = scan(options.dirs.map((dir) => resolve(dir)), options);
if (options.compare) {
  const outcome = compare(result, options.compare, options);
  console.log(outcome.text);
  process.exit(outcome.rose ? 1 : 0);
}
console.log(options.json ? JSON.stringify(result) : report(result, options));
