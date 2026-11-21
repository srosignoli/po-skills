import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { validateAllSkills } from "./check-frontmatter.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));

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

test("all 6 productivity skills exist with correct invocation flags", () => {
  const expected = [
    { name: "grilling", userOnly: false },
    { name: "writing-for-agents", userOnly: false },
    { name: "grill-me", userOnly: true },
    { name: "to-questionnaire", userOnly: true },
    { name: "wait-what", userOnly: true },
    { name: "handoff", userOnly: true },
  ];
  for (const item of expected) {
    const p = join(root, "skills", "productivity", item.name, "SKILL.md");
    assert.ok(existsSync(p), `Missing ${p}`);
    const text = readFileSync(p, "utf8");
    if (item.userOnly) {
      assert.match(text, /disable-model-invocation:\s*true/);
    } else {
      assert.doesNotMatch(text, /disable-model-invocation:\s*true/);
    }
  }
});

test("all 7 model-invoked product skills exist and cover stream-aligned and platform modes", () => {
  const skills = [
    "domain-modeling",
    "architecture-seams",
    "vertical-slicing",
    "acceptance-criteria",
    "prototype",
    "research",
    "wizard",
  ];
  for (const name of skills) {
    const p = join(root, "skills", "product", name, "SKILL.md");
    assert.ok(existsSync(p), `Missing ${p}`);
    const text = readFileSync(p, "utf8");
    assert.doesNotMatch(text, /disable-model-invocation:\s*true/);
  }
  const archText = readFileSync(join(root, "skills/product/architecture-seams/SKILL.md"), "utf8");
  assert.match(archText, /One-Way Door/i);
  assert.match(archText, /Expand.Contract/i);
  assert.match(archText, /Upstream OSS/i);

  const sliceText = readFileSync(join(root, "skills/product/vertical-slicing/SKILL.md"), "utf8");
  assert.match(sliceText, /Enabler/i);
  assert.match(sliceText, /Platform/i);
});

test("setup-po-skills, ask-po, wayfind-feature, and grill-feature exist with tracker references", () => {
  const userSkills = ["setup-po-skills", "ask-po", "wayfind-feature", "grill-feature"];
  for (const name of userSkills) {
    const p = join(root, "skills", "product", name, "SKILL.md");
    assert.ok(existsSync(p), `Missing ${p}`);
    const text = readFileSync(p, "utf8");
    assert.match(text, /disable-model-invocation:\s*true/);
  }
  const refs = [
    "jira.md",
    "azure-devops.md",
    "github-issues.md",
    "local-markdown.md",
    "triage-states.md",
    "domain-and-nfr.md",
  ];
  for (const r of refs) {
    const rp = join(root, "skills", "product", "setup-po-skills", "references", r);
    assert.ok(existsSync(rp), `Missing reference template ${rp}`);
  }
});

test("to-feature-spec, to-stories, triage-backlog, and accept-story exist with required templates", () => {
  const userSkills = ["to-feature-spec", "to-stories", "triage-backlog", "accept-story"];
  for (const name of userSkills) {
    const p = join(root, "skills", "product", name, "SKILL.md");
    assert.ok(existsSync(p), `Missing ${p}`);
    const text = readFileSync(p, "utf8");
    assert.match(text, /disable-model-invocation:\s*true/);
  }
  assert.ok(existsSync(join(root, "skills/product/triage-backlog/AGENT-BRIEF.md")));
  assert.ok(existsSync(join(root, "skills/product/triage-backlog/OUT-OF-SCOPE.md")));
});

test("all 21 skills in plugin.json exist on disk and are linked in root README.md and bucket READMEs", () => {
  const plugin = JSON.parse(readFileSync(join(root, ".claude-plugin/plugin.json"), "utf8"));
  const rootReadme = readFileSync(join(root, "README.md"), "utf8");
  const productReadme = readFileSync(join(root, "skills/product/README.md"), "utf8");
  const productivityReadme = readFileSync(join(root, "skills/productivity/README.md"), "utf8");

  const { files } = validateAllSkills(root);
  assert.equal(files.length, 21);

  for (const relPath of plugin.skills) {
    const skillMdPath = join(root, relPath, "SKILL.md");
    assert.ok(existsSync(skillMdPath), `Plugin skill path missing on disk: ${skillMdPath}`);
    assert.ok(
      rootReadme.includes(`${relPath}/SKILL.md`),
      `Root README.md missing link to ${relPath}/SKILL.md`
    );
    const skillName = relPath.split("/").pop();
    if (relPath.startsWith("./skills/product/")) {
      assert.ok(
        productReadme.includes(`./${skillName}/SKILL.md`),
        `skills/product/README.md missing link to ./${skillName}/SKILL.md`
      );
    } else if (relPath.startsWith("./skills/productivity/")) {
      assert.ok(
        productivityReadme.includes(`./${skillName}/SKILL.md`),
        `skills/productivity/README.md missing link to ./${skillName}/SKILL.md`
      );
    }
  }
});

