#!/usr/bin/env node
// Gap scan: find places in UI code where an element's life is probably unfinished (no press feedback, a control
// that does nothing, an image that will push the page) and signs of generated design. Regular expressions over
// source text: every line is a candidate to open, not a verdict.
import { statSync } from 'node:fs';
import { relative, resolve } from 'node:path';
import { listFiles, readSource } from './source.mjs';

const USAGE = `Usage: gaps.mjs [path...] [--only <rule>...] [--top <n>] [--json]

  path    Source directories or files to scan, before any option (default: current directory).
  --only  Limit the report to these rules.
  --top   How many places to list per rule (default 6).
  --json  Print every place as JSON.`;

const HYPE = 'seamless(?:ly)?|supercharge|effortless(?:ly)?|unleash|elevate your|empower(?:s|ing)?|revolutioni[sz]e|next-level|cutting-edge|game-chang\\w+|unlock the';
const PLACEHOLDER = 'lorem ipsum|john doe|jane doe|acme(?: inc| corp)?|coming soon|placeholder text|your text here';
const PURPLE = '#(?:6366f1|667eea|764ba2|7c3aed|8b5cf6|a855f7|4f46e5)|purple|violet|indigo';

const find = (re, keep = () => true) => (text, raw) => [...text.matchAll(re)].filter((m) => keep(m, text, raw)).map((m) => m.index);
// A comment in an empty handler says why nothing is done there.
const unexplained = (m, text, raw) => raw.slice(m.index, m.index + m[0].length) === m[0];
const strings = (test) => find(/(['"`])((?:(?!\1)[^\\\n]|\\.)*)\1/g, (m) => test(m[2]));
const has = (...res) => (text) => res.every((re) => re.test(text));
// The arguments of a call or the attributes of a tag that opens at [from].
const body = (text, from, open = '(', close = ')') => {
  let depth = 0;
  for (let i = from; i < text.length; i += 1) {
    if (text[i] === open) depth += 1;
    else if (text[i] === close && (depth -= 1) === 0) return text.slice(from, i + 1);
  }
  return text.slice(from);
};
const calls = (name, test) => find(new RegExp(`\\b${name}\\(`, 'g'), (m, text) => test(body(text, m.index)));
const tags = (name, test) => (text) =>
  [...text.matchAll(new RegExp(`<(?:${name})\\b`, 'g'))].filter((m) => test(tag(text, m.index))).map((m) => m.index);
// A tag up to its closing >, skipping any > inside {…} or quotes.
const tag = (text, from) => {
  let [braces, quote] = [0, ''];
  for (let i = from; i < text.length; i += 1) {
    const c = text[i];
    if (quote) quote = c === quote ? '' : quote;
    else if (c === '"' || c === "'") quote = c;
    else if (c === '{') braces += 1;
    else if (c === '}') braces -= 1;
    else if (c === '>' && !braces && text[i - 1] !== '=') return text.slice(from, i + 1);
  }
  return text.slice(from);
};

const RULES = {
  'no-press': {
    family: 'unfinished',
    note: 'answers the pointer but not the press: give it the press feedback of its class',
    js: [strings(has(/(?:^|\s)hover:/, /^(?![\s\S]*(?:^|\s)(?:active:|data-\[pressed\]|group-hover:))/))],
    dart: [calls('GestureDetector', has(/\bonTap\s*:/)), calls('InkWell', has(/splashColor\s*:\s*Colors\.transparent/, /highlightColor\s*:\s*Colors\.transparent/))],
    swift: [find(/\.onTapGesture\b/g)],
    kotlin: [find(/\bindication\s*=\s*null\b/g)],
  },
  'no-focus': {
    family: 'unfinished',
    note: 'removes the focus outline and puts nothing in its place',
    js: [strings(has(/(?:^|\s)(?:focus:)?outline-none(?:\s|$)/, /^(?![\s\S]*(?:focus-visible:(?!outline-none)|focus:(?!outline-none)|focus-within:))/))],
    css: [find(/\boutline\s*:\s*(?:none|0)\b/g, (m, text) => !/:focus(?:-visible|-within)?[^{}]*\{[^}]*(?:outline\s*:\s*(?!none|0)|box-shadow|border)/.test(text))],
  },
  'no-keyboard': {
    family: 'unfinished',
    note: 'a click target the keyboard cannot reach: use a button or a link',
    js: [tags('div|span|li|td|tr|img|p', has(/(?:\bonClick|@click|on:click|\bonclick)\b/, /^(?![\s\S]*(?:\brole=|\btabIndex|\btabindex|onKeyDown|@keydown|on:keydown))/))],
  },
  'dead-control': {
    family: 'unfinished',
    note: 'does nothing when used: wire it to its effect or leave it out',
    js: [
      find(/\bhref=(?:["']#["']|["']javascript:)/g),
      find(/\bon[A-Z]\w*=\{\s*\(?\w*\)?\s*=>\s*(?:\{\s*\}|undefined|null|console\.\w+\([^)]*\))\s*\}/g),
    ],
    dart: [find(/\bon(?:Pressed|Tap|Changed|Selected|LongPress)\s*:\s*\(\w*(?:,\s*\w+)*\)\s*(?:\{\s*\}|=>\s*(?:null|print\([^)]*\)|debugPrint\([^)]*\)))/g)],
    swift: [find(/\bButton\([^{}\n]*\)?\s*\{\s*\}/g), find(/\baction\s*:\s*\{\s*\}/g)],
    kotlin: [find(/\bonClick\s*=\s*\{\s*\}/g)],
  },
  'silent-failure': {
    family: 'unfinished',
    note: 'drops an error: say what failed where the person is looking',
    js: [find(/\bcatch\s*(?:\([^)]*\))?\s*\{\s*(?:console\.\w+\([^)]*\);?\s*)?\}/g, unexplained), find(/\.catch\(\s*\(?\w*\)?\s*=>\s*(?:\{\s*\}|null|undefined|console\.\w+\([^)]*\))\s*\)/g, unexplained)],
    dart: [find(/\bcatch\s*\([^)]*\)\s*\{\s*(?:(?:debugP|p)rint\([^;]*\);\s*)?\}/g, unexplained)],
    kotlin: [find(/\bcatch\s*\([^)]*\)\s*\{\s*\}/g, unexplained)],
    swift: [find(/\bcatch\s*\{\s*(?:print\([^)]*\)\s*)?\}/g, unexplained)],
  },
  'native-dialog': {
    family: 'unfinished',
    note: "the browser's own dialog: use the product's, or an undo",
    js: [find(/(?<![\w.$])(?:window\.)?(?:alert|confirm|prompt)\(\s*[^)\s]/g)],
  },
  'image-room': {
    family: 'unfinished',
    note: 'no size or no failed state: reserve the room and draw what shows when it cannot load',
    js: [tags('img', has(/^(?![\s\S]*(?:\bwidth=[\s\S]*\bheight=|\bheight=[\s\S]*\bwidth=|aspect-|aspectRatio|(?:^|[\s"'`])(?:size-|h-)\S+|\{\.\.\.))/))],
    dart: [calls('Image\\.network', has(/^(?![\s\S]*\berrorBuilder\s*:)/))],
    swift: [find(/\bAsyncImage\(\s*url\s*:[^{}\n]*\)\s*$/gm)],
  },
  'no-name': {
    family: 'unfinished',
    note: 'an icon with no words: give it a name for assistive technology and a tooltip',
    js: [(text) => [...text.matchAll(/<(button|Button|IconButton)\b/g)].filter((m) => {
      const open = tag(text, m.index);
      if (/aria-label|aria-labelledby|\btitle=|\blabel=|\{\.\.\./.test(open)) return false;
      const inside = text.slice(m.index + open.length).split(`</${m[1]}>`)[0];
      return !open.endsWith('/>') && /^\s*<(?:svg\b[\s\S]*<\/svg>|(?:\w*Icon|Icon\w*)\b[^<>]*\/>)\s*$/.test(inside);
    }).map((m) => m.index)],
    dart: [find(/\bIconButton\(/g, (m, text) =>
      !/\b(?:tooltip|semanticLabel|label)\s*:/.test(body(text, m.index)) && !/\bSemantics\((?:(?!\bchild\b)[\s\S])*\bchild\s*:\s*$/.test(text.slice(Math.max(0, m.index - 200), m.index)))],
  },
  'transition-all': {
    family: 'unfinished',
    note: 'animates whatever changes, layout and focus ring included: name the properties',
    js: [strings(has(/(?:^|\s)transition-all(?:\s|$)/)), find(/\btransition\w*\s*:\s*['"`]all\b/g)],
    css: [find(/\btransition(?:-property)?\s*:\s*all\b/g)],
  },
  'from-nothing': {
    family: 'unfinished',
    note: 'grows from a point: start at 0.95 or more and fade',
    js: [find(/\bscale\s*:\s*0\s*[,}]/g), strings(has(/(?:^|[\s:])scale-0(?:\s|$)/))],
    css: [find(/\bscale(?:\(\s*0\s*\)|\s*:\s*0\s*[;}])/g)],
  },
  'placeholder': {
    family: 'unfinished',
    note: 'invented content: use the real thing, a labelled sample, or an honest empty state',
    all: [find(new RegExp(`(?<=['"\`>][^'"\`<>\\n]*)\\b(?:${PLACEHOLDER})\\b`, 'gi'))],
  },
  'gradient-text': {
    family: 'generated',
    note: 'gradient text: one ink; size and weight carry the rank',
    js: [strings(has(/\bbg-clip-text\b/))],
    css: [find(/background-clip\s*:\s*text/g)],
    dart: [calls('ShaderMask', has(/Gradient/, /\bText\(/))],
  },
  'purple-gradient': {
    family: 'generated',
    note: 'the stock gradient: a flat surface, and one accent that means something',
    js: [strings(has(/\bbg-(?:gradient|linear)-to-/, /\b(?:from|via|to)-(?:purple|violet|indigo|fuchsia)-/))],
    css: [find(new RegExp(`gradient\\([^;{}]*(?:${PURPLE})`, 'gi'))],
  },
  'side-stripe': {
    family: 'generated',
    note: 'a coloured stripe down one side: a fill for selection, a word for status',
    js: [strings(has(/(?:^|\s)border-[lt]-(?:[2-8]|\[[2-8]px\])(?:\s|$)/))],
    css: [find(/\bborder-(?:left|top|inline-start)\s*:\s*[2-8]px\s+solid/g)],
  },
  'emoji': {
    family: 'generated',
    note: 'emoji as an icon: one icon set, or no icon',
    all: [strings((s) => /\p{Emoji_Presentation}|\p{Emoji}\uFE0F/u.test(s))],
    js: [find(/>[^<>{}\n]*(?:\p{Emoji_Presentation}|\p{Emoji}\uFE0F)/gu)],
  },
  'sparkle': {
    family: 'generated',
    note: 'a sparkle for anything new or clever: an icon that says what it does',
    js: [find(/<(?:Sparkles?|WandSparkles|Wand2?|StarsIcon|SparklesIcon)\b/g)],
    dart: [find(/\bIcons\.auto_(?:awesome|fix)\w*/g)],
    swift: [find(/["']sparkles?["']/g)],
    kotlin: [find(/\bIcons\.\w+\.Auto(?:Awesome|Fix)\w*/g)],
  },
  'eyebrow': {
    family: 'generated',
    note: 'a small spaced all-caps line: the heading alone, in sentence case',
    js: [strings(has(/(?:^|\s)uppercase(?:\s|$)/, /(?:^|\s)tracking-/))],
    css: [find(/\{[^{}]*text-transform\s*:\s*uppercase[^{}]*\}/g, (m) => /letter-spacing/.test(m[0]))],
  },
  'pulse': {
    family: 'generated',
    note: 'something that blinks without being live: keep it still',
    js: [strings(has(/(?:^|\s)animate-(?:ping|pulse|bounce)(?:\s|$)/, /\brounded-full\b/))],
  },
  'glass': {
    family: 'generated',
    note: 'blurred glass: only over content that moves or shows through, else a plain fill',
    js: [strings(has(/(?:^|\s)backdrop-blur/))],
    css: [find(/(?<!-webkit-)backdrop-filter\s*:\s*[^;{}]*blur/g)],
  },
  'hype': {
    family: 'generated',
    note: 'advertising words in a tool: name the thing or the number',
    all: [strings((s) => new RegExp(`\\b(?:${HYPE})\\b`, 'i').test(s) && /\s/.test(s))],
    js: [find(new RegExp(`>[^<>{}\\n]*\\b(?:${HYPE})\\b`, 'gi'))],
  },
};
const FAMILIES = { unfinished: 'Unfinished', generated: 'Generated look' };
const MOVES = /\btransition\b|\banimation\b|@keyframes|\banimate-|framer-motion|AnimationController|Animated[A-Z]\w+\(|withAnimation|animate\w*AsState|\btween\(/;
const REDUCES = /prefers-reduced-motion|motion-(?:reduce|safe):|[rR]educed?Motion|disableAnimations|ANIMATOR_DURATION_SCALE|MotionDurationScale/;

function parseArgs(argv) {
  const options = { dirs: [], only: [], top: 6, json: false };
  let list = options.dirs;
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--help' || arg === '-h') {
      console.log(USAGE);
      process.exit(0);
    } else if (arg === '--only') list = options.only;
    else if (arg === '--json') [options.json, list] = [true, null];
    else if (arg === '--top') {
      options.top = Number(argv[(i += 1)]);
      list = null;
    } else if (arg.startsWith('--')) fail(`Unknown option ${arg}`);
    else if (list) list.push(arg);
    else fail(`Unexpected argument ${arg}: the paths to scan come before the options`);
  }
  if (!options.dirs.length) options.dirs.push('.');
  if (!Number.isInteger(options.top) || options.top < 1) fail('--top needs a positive integer');
  for (const name of options.only) if (!RULES[name]) fail(`Unknown rule ${name}. Rules: ${Object.keys(RULES).join(', ')}`);
  for (const dir of options.dirs) if (!statSync(dir, { throwIfNoEntry: false })) fail(`No such file or directory: ${dir}`);
  return options;
}

function fail(message) {
  console.error(`${message}\n\n${USAGE}`);
  process.exit(2);
}

// A stylesheet's rule and its :active often sit in different files, so they are matched after all are read.
function pressless(sheets) {
  const PSEUDO = /::?[\w-]+(?:\([^()]*(?:\([^()]*\)[^()]*)*\))?/g;
  const [hovered, pressed] = [new Map(), new Set()];
  for (const { file, text, lineOf } of sheets) {
    for (const m of text.matchAll(/([^{};]+)\{/g)) {
      if (!/:(?:hover|active)\b/.test(m[1])) continue;
      const nested = m[1].includes('&') ? `${file} ${enclosing(text, m.index)}` : '';
      for (const selector of m[1].split(/,(?![^()]*\))/)) {
        const base = nested + selector.replace(PSEUDO, '').replace(/\s+/g, ' ').trim();
        const last = selector.trim().split(/[\s>+~]+(?![^()]*\))/).pop();
        if (/:active\b/.test(last)) pressed.add(base);
        else if (/:hover\b/.test(last) && !hovered.has(base)) hovered.set(base, { file, line: lineOf(m.index + m[1].search(/\S/)) });
      }
    }
  }
  return [...hovered].filter(([base]) => !pressed.has(base)).map(([, place]) => place);
}

// Where the block around [index] opens: tells two nested & selectors of one file apart.
function enclosing(text, index) {
  let depth = 0;
  for (let i = index - 1; i >= 0; i -= 1) {
    if (text[i] === '}') depth += 1;
    else if (text[i] === '{' && (depth -= 1) < 0) return i;
  }
  return -1;
}

function scan(roots, names) {
  const places = Object.fromEntries(names.map((name) => [name, []]));
  const sheets = [];
  let [moves, reduces] = [false, false];
  const files = listFiles(roots);
  if (!files.length) fail(`No UI source files (Dart, CSS, JS, TS, HTML, Vue, Svelte, Astro, Swift, Kotlin) under ${roots.join(', ')}`);
  for (const file of files) {
    const source = readSource(file);
    const { family, stylesheet, raw, text, lineOf } = source;
    if (family === 'css' || stylesheet) sheets.push({ file, ...source });
    moves ||= MOVES.test(text);
    reduces ||= REDUCES.test(text);
    for (const name of names) {
      const rule = RULES[name];
      const finders = [...(rule.all && family !== 'css' ? rule.all : []), ...(rule[family] ?? []), ...(stylesheet ? rule.css ?? [] : [])];
      const lines = new Set(finders.flatMap((finder) => finder(text, raw)).map(lineOf));
      for (const line of [...lines].sort((a, b) => a - b)) places[name].push({ file, line });
    }
  }
  if (names.includes('no-press')) places['no-press'].push(...pressless(sheets));
  return { roots: roots.map((root) => relative(process.cwd(), root) || '.'), files: files.length, reducedMotion: !moves || reduces, places };
}

function report(result, options) {
  const names = Object.keys(result.places);
  const lines = [`Gap scan · ${result.roots.join(', ')} · ${result.files} files`, 'Candidates, not verdicts: open each line before acting on it.'];
  for (const [family, title] of Object.entries(FAMILIES)) {
    const found = names.filter((name) => RULES[name].family === family && result.places[name].length);
    const motion = family === 'unfinished' && !result.reducedMotion && !options.only.length;
    if (!found.length && !motion) continue;
    lines.push('', title);
    for (const name of found) {
      const places = result.places[name];
      lines.push(`  ${name} ×${places.length}: ${RULES[name].note}`);
      for (const place of places.slice(0, options.top)) lines.push(`    ${place.file}:${place.line}`);
      if (places.length > options.top) lines.push(`    … +${places.length - options.top} more (--only ${name} --top <n>)`);
    }
    if (motion) lines.push('  reduced-motion: things move and nothing here asks whether the person wants less motion');
  }
  if (lines.length === 2) lines.push('', 'Nothing found. That says nothing about what is missing from every file: walk each element through its life.');
  return lines.join('\n');
}

const options = parseArgs(process.argv.slice(2));
const result = scan(options.dirs.map((dir) => resolve(dir)), options.only.length ? options.only : Object.keys(RULES));
console.log(options.json ? JSON.stringify(result) : report(result, options));
