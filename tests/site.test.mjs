import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { filterProjects, getTerminalReply, projects, skills, terminalCommands } from "../app.js";

const root = new URL("../", import.meta.url);
const html = await readFile(new URL("index.html", root), "utf8");
const appSource = await readFile(new URL("app.js", root), "utf8");

test("portfolio lists the 13 reviewed independent projects exactly once", () => {
  const expected = [
    "exposure-claim-review", "synthetic-ioc-normalizer", "soc-health-board", "explainable-alert-triage",
    "event-timeline-analyzer", "security-review-note-builder", "capacity-threshold-calculator",
    "jsonrpc-interface-lab", "local-report-summarizer", "generic-threshold-evaluator",
    "detection-draft-validator", "detection-metadata-linter", "synthetic-alert-pipeline"
  ];
  assert.equal(projects.length, 13);
  assert.deepEqual(projects.map((project) => project.slug), expected);
  assert.equal(new Set(projects.map((project) => project.slug)).size, 13);
});

test("all project cards state private status and no public demo is claimed", () => {
  assert.ok(projects.every((project) => project.detail.length > 20 && project.architecture.length > 15));
  assert.match(appSource, /PRIVATE REPOSITORY · OFFLINE PROTOTYPE · NO PUBLIC DEMO/);
  assert.doesNotMatch(html, /github\.com\/MrSoNi05\/(?:exposure-claim-review|synthetic-ioc-normalizer|soc-health-board)/);
});

test("filters return matching categories and keep all projects on All", () => {
  assert.equal(filterProjects("all").length, 13);
  assert.ok(filterProjects("detection").length >= 3);
  assert.ok(filterProjects("operations").every((project) => project.category === "operations"));
  assert.equal(filterProjects("all", "JSON-RPC")[0].slug, "jsonrpc-interface-lab");
});

test("terminal accepts only the documented safe commands", () => {
  assert.deepEqual(terminalCommands, ["help", "whoami", "about", "skills", "projects", "experience", "contact", "clear"]);
  assert.match(getTerminalReply("help"), /Available commands/);
  assert.match(getTerminalReply("projects"), /repositories are private/);
  assert.equal(getTerminalReply("clear"), "");
  assert.match(getTerminalReply("whoami && process.exit()"), /Unknown command/);
});

test("skills and professional sections are present with truthful contact placeholders", () => {
  assert.equal(skills.length, 8);
  for (const id of ["about", "experience", "projects", "skills", "education", "contact"]) assert.match(html, new RegExp(`id="${id}"`));
  assert.match(html, /Profile link not supplied/);
  assert.match(html, /Address not supplied/);
  assert.match(html, /No public file supplied/);
  assert.match(html, /Training course/);
});

test("SEO metadata and sitemap are included", async () => {
  assert.match(html, /property="og:title"/);
  assert.match(html, /property="og:image" content="https:\/\/mrsoni05\.github\.io\/social-card\.png"/);
  assert.match(html, /name="description"/);
  assert.match(html, /rel="canonical"/);
  const sitemap = await readFile(new URL("sitemap.xml", root), "utf8");
  assert.match(sitemap, /https:\/\/mrsoni05\.github\.io\//);
});

test("combined search and category filtering remains consistent", () => {
  assert.equal(filterProjects("detection", "JSON-RPC").length, 0);
  assert.equal(filterProjects("all", "not-a-real-project-xyz").length, 0);
  assert.match(html, /id="project-reset"/);
  assert.match(html, /id="terminal-keyboard"/);
});
