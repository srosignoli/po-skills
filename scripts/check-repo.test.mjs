import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { validateAllSkills } from "./check-frontmatter.mjs";

const root = new URL("..", import.meta.url).pathname;

test("all present SKILL.md files have valid YAML frontmatter matching folder names", () => {
  const { failures } = validateAllSkills(root);
  assert.deepEqual(failures, []);
});

test("plugin.json and marketplace.json exist and are valid JSON", () => {
  const pluginPath = join(root, ".claude-plugin", "plugin.json");
  const marketPath = join(root, ".claude-plugin", "marketplace.json");
  assert.ok(existsSync(pluginPath), "Missing .claude-plugin/plugin.json");
  assert.ok(existsSync(marketPath), "Missing .claude-plugin/marketplace.json");

  const plugin = JSON.parse(readFileSync(pluginPath, "utf8"));
  const market = JSON.parse(readFileSync(marketPath, "utf8"));
  assert.equal(plugin.name, "po-skills");
  assert.equal(market.plugins[0].name, "po-skills");
  assert.equal(plugin.skills.length, 21);
});
