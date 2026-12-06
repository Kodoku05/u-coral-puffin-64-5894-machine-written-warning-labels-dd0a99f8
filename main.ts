const { mkdirSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');

const label = "WARNING: This human says 'quick question' before 40-minute monologues; if cornered, fake a system update.";

try {
  const characters = [...label].length;
  if (characters < 1 || characters > 200 || !label.trim()) {
    throw new Error('Label must contain 1–200 characters and non-whitespace text.');
  }
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, 'entry.txt'), label, 'utf8');
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`Failed to write entry: ${message}`);
  process.exitCode = 1;
}
