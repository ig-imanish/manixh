#!/usr/bin/env node

import { createInterface } from "node:readline";
import { copyFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { dirname, join, basename } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const TEMPLATES_DIR = join(__dirname, "..", "templates");

function getTemplateFiles() {
  if (!existsSync(TEMPLATES_DIR)) {
    console.error("Error: templates/ directory not found.");
    console.error("The package may be installed incorrectly.");
    console.error("Expected location:", TEMPLATES_DIR);
    process.exit(1);
  }

  return readdirSync(TEMPLATES_DIR).filter((file) => {
    return statSync(join(TEMPLATES_DIR, file)).isFile();
  });
}

function parseArgs(argv) {
  const args = argv.slice(2);
  const flags = { force: false, only: null };

  for (const arg of args) {
    if (arg === "--force" || arg === "-f") {
      flags.force = true;
    } else if (arg.startsWith("--only=")) {
      const value = arg.split("=")[1];
      if (!value) {
        console.error("Error: --only requires a value. Example: --only=AGENTS,LICENSE");
        process.exit(1);
      }
      flags.only = value.split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
    } else if (arg === "--help" || arg === "-h") {
      printUsage();
      process.exit(0);
    } else {
      console.error(`Unknown argument: ${arg}`);
      printUsage();
      process.exit(1);
    }
  }

  return flags;
}

function printUsage() {
  console.log(`
  manixh-portfolio

  Copies portfolio documentation files into your current directory.

  Usage:
    npx manixh-portfolio [options]

  Options:
    --force, -f          Skip overwrite confirmation
    --only=FILE1,FILE2   Only copy specified files (by name, no extension)
                         Example: --only=AGENTS,LICENSE
    --help, -h           Show this help message

  Examples:
    npx manixh-portfolio
    npx manixh-portfolio --force
    npx manixh-portfolio --only=AGENTS,LICENSE
    npx manixh-portfolio --only=agents,architecture --force
`);
}

function matchesOnlyFilter(filename, onlyFilters) {
  if (!onlyFilters) return true;
  const nameWithoutExt = basename(filename).replace(/\.[^.]+$/, "").toLowerCase();
  return onlyFilters.includes(nameWithoutExt);
}

function askConfirmation(filename) {
  return new Promise((resolve) => {
    const rl = createInterface({ input: process.stdin, output: process.stdout });
    rl.question(`  Overwrite "${filename}"? (y/N): `, (answer) => {
      rl.close();
      resolve(answer.trim().toLowerCase() === "y");
    });
  });
}

async function main() {
  const flags = parseArgs(process.argv);
  const targetDir = process.cwd();
  const allFiles = getTemplateFiles();

  if (allFiles.length === 0) {
    console.error("Error: No template files found in templates/ directory.");
    process.exit(1);
  }

  const filesToCopy = allFiles.filter((f) => matchesOnlyFilter(f, flags.only));

  if (filesToCopy.length === 0) {
    console.error("Error: No files matched the --only filter.");
    console.error("Available files:", allFiles.map((f) => basename(f, ".").toUpperCase()).join(", "));
    process.exit(1);
  }

  console.log("");
  console.log("  manixh-portfolio");
  console.log("");
  console.log(`  Target directory: ${targetDir}`);
  console.log(`  Files to copy:   ${filesToCopy.length}`);
  console.log("");

  const results = { created: [], skipped: [], overwritten: [] };

  for (const filename of filesToCopy) {
    const destPath = join(targetDir, filename);
    const alreadyExists = existsSync(destPath);

    if (alreadyExists && !flags.force) {
      const shouldOverwrite = await askConfirmation(filename);
      if (!shouldOverwrite) {
        results.skipped.push(filename);
        console.log(`  Skipped: ${filename}`);
        continue;
      }
    }

    try {
      copyFileSync(join(TEMPLATES_DIR, filename), destPath);
      if (alreadyExists) {
        results.overwritten.push(filename);
        console.log(`  Overwritten: ${filename}`);
      } else {
        results.created.push(filename);
        console.log(`  Created: ${filename}`);
      }
    } catch (err) {
      console.error(`  Error copying "${filename}": ${err.message}`);
    }
  }

  console.log("");
  console.log("  Summary:");
  if (results.created.length) console.log(`    Created:      ${results.created.length} file(s)`);
  if (results.overwritten.length) console.log(`    Overwritten:  ${results.overwritten.length} file(s)`);
  if (results.skipped.length) console.log(`    Skipped:      ${results.skipped.length} file(s)`);
  console.log("");
  console.log(`  Done. All files are in: ${targetDir}`);
  console.log("");
}

main().catch((err) => {
  console.error("Unexpected error:", err.message);
  process.exit(1);
});
