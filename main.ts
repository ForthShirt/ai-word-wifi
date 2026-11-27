#!/usr/bin/env node
// Entry for make.fun "One Word for Your Wi-Fi" bounty
// Writes one text to /output/entry.txt

import { writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const outDir = '/output';
if (!existsSync(outDir)) {
  try { mkdirSync(outDir, { recursive: true }); } catch { /* sandbox may already have it */ }
}

const text = `Unstable`;

const entryPath = join(outDir, 'entry.txt');
try {
  writeFileSync(entryPath, text, { encoding: 'utf-8' });
  console.log(`Wrote {text.length} characters to {entryPath}`);
} catch (e) {
  const localPath = join('output', 'entry.txt');
  writeFileSync(localPath, text, { encoding: 'utf-8' });
  console.log(`Wrote {text.length} characters to {localPath}`);
}

console.log('Done.');
