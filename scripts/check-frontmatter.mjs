import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, relative, basename, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { parseDocument } from "yaml";

const root = fileURLToPath(new URL("..", import.meta.url));

export function* skillFiles(dir) {
  if (!existsSync(dir)) return;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const fullPath = join(dir, entry.name);
    if (entry.isDirectory()) yield* skillFiles(fullPath);
    else if (entry.name === "SKILL.md") yield fullPath;
  }
}

export function validateAllSkills(repoRoot = root) {
  const failures = [];
  const files = [...skillFiles(join(repoRoot, "skills"))];

  for (const file of files) {
    const where = relative(repoRoot, file);
    const folderName = basename(dirname(file));
    const content = readFileSync(file, "utf8");
    const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (!match) {
      failures.push(`${where}: no frontmatter block`);
      continue;
    }
    const doc = parseDocument(match[1], { strict: true, uniqueKeys: true });
    if (doc.errors.length > 0) {
      failures.push(`${where}: ${doc.errors[0].message.split("\n")[0]}`);
      continue;
    }
    const data = doc.toJS();
    for (const key of ["name", "description"]) {
      if (typeof data?.[key] !== "string" || data[key].trim() === "") {
        failures.push(`${where}: missing \`${key}\``);
      }
    }
    if (data?.name && data.name !== folderName) {
      failures.push(`${where}: frontmatter name \`${data.name}\` does not match folder \`${folderName}\``);
    }
  }

  return { files, failures };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const { files, failures } = validateAllSkills();
  if (failures.length > 0) {
    console.error(failures.join("\n"));
    console.error(`\n${failures.length} SKILL.md frontmatter error(s).`);
    process.exit(1);
  }
  console.log(`All ${files.length} SKILL.md frontmatter blocks parsed cleanly.`);
}
