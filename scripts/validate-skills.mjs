#!/usr/bin/env node

import { readdir, readFile } from "node:fs/promises";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = fileURLToPath(new URL("../", import.meta.url));
const skillsDir = join(repoRoot, "skills");
const errors = [];

function fail(file, message) {
  errors.push(file + ": " + message);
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
  const pathFromRoot = relative(repoRoot, file).split("\\\\").join("/");
  const match = content.match(/^---\\r?\\n([\\s\\S]*?)\\r?\\n---(?:\\r?\\n|$)/);

  if (!match) {
    fail(pathFromRoot, "missing YAML frontmatter delimiters");
    continue;
  }

  const name = match[1].match(/^name:\\s*([a-z0-9-]+)\\s*$/m)?.[1];
  const description = match[1].match(/^description:\\s*(.+)\\s*$/m)?.[1];

  if (!name) fail(pathFromRoot, "frontmatter must contain a kebab-case name");
  if (!description) fail(pathFromRoot, "frontmatter must contain a one-line description");
  if (name) {
    if (names.has(name)) fail(pathFromRoot, "duplicate skill name " + name);
    names.add(name);
    const expectedDir = "skills/" + name;
    if (!pathFromRoot.startsWith(expectedDir + "/")) {
      fail(pathFromRoot, "skill directory should be " + expectedDir);
    }
  }

  if (content.trim().length < 300) fail(pathFromRoot, "skill content is unexpectedly short");
}

if (errors.length) {
  console.error("Skill validation failed:");
  for (const error of errors) console.error("- " + error);
  process.exitCode = 1;
} else {
  console.log("Validated " + skillFiles.length + " skill(s).");
}
