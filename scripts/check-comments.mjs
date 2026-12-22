import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';

const DOC = 'docs/comment-conventions.md';
const CODE = /\.[cm]?[jt]sx?$/;

const git = (...args) =>
  execFileSync('git', ['-c', 'core.quotepath=false', ...args], {
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
  });

const limit = Number(
  readFileSync(DOC, 'utf8').match(/below (\d+(?:\.\d+)?)%/)?.[1],
);
if (Number.isNaN(limit)) {
  console.error(`comment-check: no "below N%" threshold in ${DOC}`);
  process.exit(1);
}

// The apps live in subfolders, so typescript may only be installed there.
function loadTypeScript() {
  for (const dir of ['.', 'backend', 'frontend']) {
    try {
      return createRequire(resolve(dir, 'package.json'))('typescript');
    } catch {}
  }
  console.warn('comment-check: SKIPPED, run npm install in backend/ or frontend/');
  process.exit(0);
}

const ts = loadTypeScript();

function commentLines(path, text) {
  const source = ts.createSourceFile(path, text, ts.ScriptTarget.Latest, true);
  const lines = new Set();
  const lineOf = (pos) => source.getLineAndCharacterOfPosition(pos).line + 1;
  const visit = (node) => {
    for (const range of [
      ...(ts.getLeadingCommentRanges(text, node.pos) ?? []),
      ...(ts.getTrailingCommentRanges(text, node.end) ?? []),
    ]) {
      for (let n = lineOf(range.pos); n <= lineOf(range.end); n++) lines.add(n);
    }
    node.getChildren(source).forEach(visit);
  };
  visit(source);
  return lines;
}

let changed = 0;
const flagged = [];
const files = git('diff', '--cached', '--name-only', '--diff-filter=AMR', '-z')
  .split('\0')
  .filter((f) => CODE.test(f));

for (const file of files) {
  const text = git('show', `:${file}`);
  const source = text.split('\n');
  const comments = commentLines(file, text);
  const diff = git('diff', '--cached', '-U0', '-M', '--', file);
  for (const [, start, count = '1'] of diff.matchAll(
    /^@@ -\S+ \+(\d+)(?:,(\d+))? @@/gm,
  )) {
    for (let n = +start; n < +start + +count; n++) {
      if (!source[n - 1]?.trim()) continue;
      changed++;
      if (comments.has(n)) flagged.push(`${file}:${n}`);
    }
  }
}

const percent = changed ? (flagged.length / changed) * 100 : 0;
const summary = `${flagged.length}/${changed} changed lines are comments (${percent.toFixed(1)}%, limit ${limit}%)`;
if (changed && percent >= limit) {
  console.warn(`comment-check: FLAG ${summary}. See ${DOC}`);
  for (const line of flagged) console.warn(`  ${line}`);
} else {
  console.log(`comment-check: OK ${summary}`);
}
