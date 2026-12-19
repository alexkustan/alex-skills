#!/usr/bin/env node

import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";

const root = new URL("../", import.meta.url);
const skillsDir = new URL("../skills/", import.meta.url);
const errors = [];

function fail(file, message) {
  errors.push(`${file}: ${message}`);
}

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const found = [];
  for (const entry of entries) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) found.push(...await walk(path));
    else if (entry.name === "SKILL.md") found.push(path);
  }
  return found;
}

const skillFiles = await walk(skillsDir);
if (skillFiles.length === 0) errors.push("No skills/*/SKILL.md files found.");

const names = new Set();
for (const file of skillFiles) {
  const content = await readFile(file, "utf8");
  const relative = file.replace(fileURLToPath(root), "");
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);

  if (!match) {
    fail(relative, "missing YAML frontmatter delimiters");
    continue;
  }

  const name = match[1].match(/^name:\s*([a-z0-9-]+)\s*$/m)?.[1];
  const description = match[1].match(/^description:\s*(.+)\s*$/m)?.[1];

  if (!name) fail(relative, "frontmatter must contain a kebab-case name");
  if (!description) fail(relative, "frontmatter must contain a one-line description");
  if (name) {
    if (names.has(name)) fail(relative, `duplicate skill name "${name}"`);
    names.add(name);
    const expectedDir = join("skills", name);
    if (!relative.startsWith(expectedDir + "/")) {
      fail(relative, `skill directory should be "${expectedDir}"`);
    }
  }

  if (content.trim().length < 300) fail(relative, "skill content is unexpectedly short");
}

if (errors.length) {
  console.error("Skill validation failed:");
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log(`Validated ${skillFiles.length} skill(s).`);
}

// Kept local to avoid external dependencies.
function fileURLToPath(url) {
  return decodeURIComponent(url.pathname);
}
