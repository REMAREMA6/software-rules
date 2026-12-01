import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const root = process.cwd();
const skillPath = path.join(root, "skills/software-rules/SKILL.md");
const bundlePath = path.join(root, "SOFTWARE-RULES-REPOMIX.md");
const skill = fs.readFileSync(skillPath, "utf8");
const bundle = fs.readFileSync(bundlePath, "utf8");
const errors = [];

function requireCondition(condition, message) {
  if (!condition) errors.push(message);
}

const facetPrompts = [
  "Interface", "Behaviour", "Business rules", "Data", "Persistence", "API",
  "Messaging", "Identity and authentication", "Authorization and permissions",
  "Security controls", "Background processing", "Errors and recovery",
  "Integrations", "Configuration", "Performance and resource behaviour",
];

requireCondition(
  skill.includes("## 2. Software Rules is the only system"),
  "Skill must explicitly establish Software Rules as the sole active system",
);
requireCondition(
  skill.includes("### 6.9 Facet-by-facet inventory prompts"),
  "Skill is missing the facet-by-facet inventory section",
);
for (const [index, facet] of facetPrompts.entries()) {
  requireCondition(
    skill.includes(`${index + 1}. **${facet}**`),
    `Skill is missing the ${facet} facet inventory prompt`,
  );
}
requireCondition(
  !/Runtime Parity is retained as a useful capability|line-by-line legacy audit remains pending|original uploaded Runtime Parity RepoMix still requires/i.test(skill),
  "Skill contains a superseded Runtime Parity dependency or audit requirement",
);

const manifestMatch = bundle.match(/<source_files>\s*([\s\S]*?)\s*<\/source_files>/);
requireCondition(Boolean(manifestMatch), "RepoMix source manifest is missing");
const manifestPaths = manifestMatch
  ? [...manifestMatch[1].matchAll(/<file>([^<]+)<\/file>/g)].map((match) => match[1])
  : [];
const embeddedFilesSection = bundle.match(/<files>\s*([\s\S]*?)\s*<\/files>/);
const blockTagPattern = "^" + "<file path=" + '"([^"]+)"' + ">$";
const bundlePaths = embeddedFilesSection
  ? [...embeddedFilesSection[1].matchAll(new RegExp(blockTagPattern, "gm"))].map((match) => match[1])
  : [];
requireCondition(manifestPaths.length > 0, "RepoMix source manifest is empty");
requireCondition(
  manifestPaths.length === bundlePaths.length,
  `Manifest has ${manifestPaths.length} files but RepoMix contains ${bundlePaths.length} file blocks; unexpected tags: ${bundlePaths.filter((item) => !manifestPaths.includes(item)).join(", ")}`,
);
requireCondition(
  new Set(manifestPaths).size === manifestPaths.length,
  "RepoMix source manifest contains duplicate paths",
);
requireCondition(
  new Set(bundlePaths).size === bundlePaths.length,
  "RepoMix contains duplicate source-file blocks",
);
requireCondition(
  manifestPaths.every((sourcePath) => bundlePaths.includes(sourcePath)),
  "One or more manifest paths do not have a matching embedded source block",
);

function readEmbeddedFile(sourcePath) {
  const opening = "<file path=" + JSON.stringify(sourcePath) + ">\n";
  const start = bundle.indexOf(opening);
  if (start < 0) return null;
  const bodyStart = start + opening.length;
  const end = bundle.indexOf("\n</file>", bodyStart);
  if (end < 0) return null;
  return bundle.slice(bodyStart, end);
}

for (const sourcePath of manifestPaths) {
  const body = readEmbeddedFile(sourcePath);
  requireCondition(body !== null, `Could not extract embedded source: ${sourcePath}`);
  if (body !== null && sourcePath.endsWith(".schema.json")) {
    try {
      JSON.parse(body);
    } catch (error) {
      errors.push(`Embedded JSON schema is invalid (${sourcePath}): ${error.message}`);
    }
  }
}

requireCondition(
  readEmbeddedFile("skills/software-rules/SKILL.md")?.trimEnd() === skill.trimEnd(),
  "RepoMix skill copy is stale; regenerate the bundle from the current SKILL.md",
);
requireCondition(
  Boolean(bundle.match(/<bundle_note>[\s\S]*?Runtime Parity is not an active system or dependency[\s\S]*?<\/bundle_note>/)),
  "RepoMix bundle note must identify the current Software Rules-only direction",
);

const schemaCount = manifestPaths.filter((sourcePath) => sourcePath.endsWith(".schema.json")).length;
requireCondition(schemaCount === 19, `Expected 19 embedded JSON schemas; found ${schemaCount}`);

if (errors.length) {
  console.error(errors.map((error) => `FAIL ${error}`).join("\n"));
  process.exit(1);
}

console.log(`PASS Software Rules skill and RepoMix: ${facetPrompts.length} facets, ${manifestPaths.length} files, ${schemaCount} JSON schemas`);
