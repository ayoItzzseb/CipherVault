import { readFileSync, existsSync, mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';

const root = resolve(import.meta.dirname, '..');
const html = readFileSync(join(root, 'index.html'), 'utf8');
const readme = readFileSync(join(root, 'README.md'), 'utf8');

const errors = [];
const pass = (message) => console.log('PASS  ' + message);
const fail = (message) => errors.push(message);

const stylesheet = html.match(/<link\b[^>]*href=["']([^"']+\.css)["']/i)?.[1];
if (!stylesheet) fail('Local stylesheet link is missing');
else if (stylesheet.startsWith('//') || /^https?:/i.test(stylesheet)) fail('Stylesheet must be self-hosted');
else if (!existsSync(join(root, stylesheet))) fail('Local stylesheet file is missing: ' + stylesheet);
else {
  const css = readFileSync(join(root, stylesheet), 'utf8');
  if (css.length < 1000 || !css.includes('.flex')) fail('Generated stylesheet appears incomplete');
  else pass('Self-hosted stylesheet exists and contains generated utilities (' + stylesheet + ')');
}

const externalScripts = [...html.matchAll(/<script\b[^>]*src=["']([^"']+)["']/gi)].map((match) => match[1]);
if (externalScripts.length) fail('External runtime scripts are not allowed: ' + externalScripts.join(', '));
else pass('No external runtime scripts found');

const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map((match) => match[1]);
const seen = new Set();
const duplicates = new Set();
for (const id of ids) {
  if (seen.has(id)) duplicates.add(id);
  seen.add(id);
}
if (duplicates.size) fail('Duplicate HTML IDs: ' + [...duplicates].join(', '));
else pass('HTML IDs are unique (' + ids.length + ' found)');

const idSet = new Set(ids);
const references = [
  ...[...html.matchAll(/\$\(['"]([^'"]+)['"]\)/g)].map((match) => match[1]),
  ...[...html.matchAll(/getElementById\(['"]([^'"]+)['"]\)/g)].map((match) => match[1]),
];
const missing = [...new Set(references.filter((id) => !idSet.has(id)))];
if (missing.length) fail('Unresolved static DOM ID references: ' + missing.join(', '));
else pass('Static DOM ID references resolve (' + references.length + ' checked)');

const scriptBlocks = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)]
  .filter((match) => !/\bsrc\s*=/.test(match[1]) && match[2].trim());
if (!scriptBlocks.length) fail('No inline JavaScript blocks found');
else {
  const tempDir = mkdtempSync(join(tmpdir(), 'ciphervault-check-'));
  let syntaxFailed = false;
  try {
    for (let i = 0; i < scriptBlocks.length; i++) {
      const file = join(tempDir, 'inline-' + (i + 1) + '.js');
      writeFileSync(file, scriptBlocks[i][2], 'utf8');
      const result = spawnSync(process.execPath, ['--check', file], { encoding: 'utf8' });
      if (result.status !== 0) {
        syntaxFailed = true;
        fail('Inline script ' + (i + 1) + ' has a JavaScript syntax error: ' + (result.stderr || result.stdout));
      }
    }
  } finally {
    rmSync(tempDir, { recursive: true, force: true });
  }
  if (!syntaxFailed) pass('Inline JavaScript syntax is valid (' + scriptBlocks.length + ' blocks checked)');
}

const screenshotPaths = [...readme.matchAll(/<img\b[^>]*src=["']([^"']+)["']/gi)]
  .map((match) => match[1])
  .filter((src) => !/^(?:https?:|data:|\/)/i.test(src));
const missingScreenshots = screenshotPaths.filter((src) => !existsSync(join(root, src)));
if (missingScreenshots.length) fail('README screenshot files are missing: ' + missingScreenshots.join(', '));
else pass('README screenshot paths resolve (' + screenshotPaths.length + ' checked)');

if (!existsSync(join(root, 'SECURITY.md'))) fail('SECURITY.md is missing');
else pass('SECURITY.md exists');

if (errors.length) {
  console.error('\nValidation failed:');
  for (const error of errors) console.error('- ' + error);
  process.exitCode = 1;
} else {
  console.log('\nCipherVault repository validation passed.');
}
