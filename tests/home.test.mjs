import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

const home = readFileSync(new URL("../out/index.html", import.meta.url), "utf8");

test("visitors can contact John Mark on WhatsApp or by email", () => {
  const contact = home.match(/<section\b[^>]*\bid="contact"[^>]*>([\s\S]*?)<\/section>/)?.[1];
  assert.ok(contact, "the homepage has a Contact section");
  assert.match(contact, /<a\b[^>]*\bhref="https:\/\/wa\.me\/639103394419"[^>]*>\s*Chat on WhatsApp\s*<\/a>/);
  assert.match(contact, /<a\b[^>]*\bhref="mailto:johnmarkbodegas041095@gmail\.com"[^>]*>\s*Email me\b/);
});

test("the hero leads to both case studies before experience", () => {
  const main = home.match(/<main\b[^>]*>([\s\S]+?)<\/main>/)?.[1];
  assert.ok(main, "the portfolio has a main landmark");

  const sections = [...main.matchAll(/<section\b([^>]*)>([\s\S]+?)<\/section>/g)];
  assert.ok(sections.length >= 4, "the page includes the hero, business outcomes, selected work, and experience");
  const [, firstSectionAttributes, hero] = sections[0];
  assert.match(firstSectionAttributes, /\bid="top"/);
  assert.match(hero, /<a\b[^>]*href="#selected-work"[^>]*>\s*See selected work\s*<\/a>/);

  const [, outcomesAttributes, outcomes] = sections[1];
  assert.match(outcomesAttributes, /\bid="outcomes"/);
  assert.match(outcomes, /What you can expect when working with me\./);
  assert.ok(outcomes.includes("Faster product delivery"));
  assert.ok(outcomes.includes("Operational efficiency"));
  assert.ok(outcomes.includes("Business growth"));
  assert.ok(outcomes.includes("Cost optimization"));
  assert.ok(outcomes.includes("Intelligent automation"));
  assert.ok(outcomes.includes("Long-term scalability"));
  assert.ok(outcomes.includes("Reduced technical risk"));
  assert.ok(outcomes.includes("End-to-end ownership"));
  assert.match(outcomes, /href="#contact"/);
  assert.match(outcomes, /href="#selected-work"/);
  assert.equal([...outcomes.matchAll(/<article\b[^>]*class="outcome-card"/g)].length, 8);
  assert.equal([...outcomes.matchAll(/<span\b[^>]*class="outcome-icon"[^>]*aria-hidden="true"/g)].length, 8);
  assert.doesNotMatch(outcomes, /<img\b/);

  const [, secondSectionAttributes, selectedWork] = sections[2];
  assert.match(secondSectionAttributes, /\bid="selected-work"/);
  assert.match(selectedWork, /N-LITE Sports/);
  assert.match(selectedWork, /15 sports organizations/);
  assert.match(selectedWork, /Assembled Systems/);
  assert.match(selectedWork, /up to 50 files per batch/);
  assert.match(sections[3][1], /\bid="work"/);
});

test("every tool has a local mark and the new marks identify the right products", () => {
  const frontend = home.match(/<h3>Frontend<\/h3><ul>([\s\S]*?)<\/ul>/)?.[1] ?? "";
  const dataAndEnterprise = home.match(/<h3>Data &amp; enterprise<\/h3><ul>([\s\S]*?)<\/ul>/)?.[1] ?? "";
  assert.match(frontend, /\/tech\/vite\.svg[^>]*>\s*<span>Vite<\/span>/);
  assert.match(dataAndEnterprise, /\/tech\/highlevel\.svg[^>]*>\s*<span>HighLevel \(GoHighLevel\)<\/span>/);
  assert.equal(home.match(/<span>Vite<\/span>/g)?.length, 1);
  assert.equal(home.match(/<span>HighLevel \(GoHighLevel\)<\/span>/g)?.length, 1);

  const tools = home.match(/class="tool-groups">([\s\S]*?)<\/section>/)?.[1] ?? "";
  const rows = [...tools.matchAll(/<li>([\s\S]*?)<\/li>/g)].map(([, row]) => row);
  assert.ok(rows.length > 0, "the homepage has a tools list");
  const marks = new Map();
  for (const row of rows) {
    const label = row.match(/<span>([^<]+)<\/span>/)?.[1];
    assert.ok(label, "each tool has a visible label");
    const icon = row.match(/<img\b[^>]*\bsrc="\/tech\/([^"/]+\.(?:svg|png))"/)?.[1];
    assert.ok(icon, `${label} has a local mark`);
    assert.ok(existsSync(new URL(`../out/tech/${icon}`, import.meta.url)), `${icon} exists in the static export`);
    assert.ok(!marks.has(label), `${label} appears only once`);
    marks.set(label, icon);
  }

  assert.equal(marks.get("BullMQ"), "bullmq.png");
  assert.equal(marks.get("Redis"), "redis.png");
  assert.equal(marks.get("Dynamics 365 Business Central"), "dynamics-business-central.svg");
  assert.equal(marks.get("Rust"), "rust.svg");
  assert.equal(marks.get("Internet Computer (ICP)"), "internet-computer.svg");
  assert.equal(marks.get("DFX (Internet Computer CLI)"), "internet-computer.svg");
  assert.equal(marks.get("Codex"), "codex.png");
  assert.doesNotMatch(tools, /\/tech\/(?:ai-integration|coding-assistant|microsoft)\.svg/);
});

test("the case studies show excerpts with the original scoring and report order", () => {
  const reports = [...home.matchAll(/<figure\b[^>]*>([\s\S]*?)<\/figure>/g)].map(([, report]) => report);
  const participantSummary = reports.find((report) => report.includes("Participant Summary"));
  const qaAnalysis = reports.find((report) => report.includes("Quality Analytics"));

  assert.ok(participantSummary, "the N-LITE report is available to read on the homepage");
  assert.match(participantSummary, /Excerpt from a generated report\. Identifying details removed\./);
  assert.match(participantSummary, /Soccer assessment/);
  assert.match(participantSummary, /Selected KPI Average Scores[\s\S]*Performance Analysis[\s\S]*Individual Development Plan/);
  assert.match(participantSummary, /Working as a team in defense<\/th>\s*<td>8\.56\/10\s*<span>Advanced/);
  assert.match(participantSummary, /Reading the best passing option<\/th>\s*<td>3\.76\/10\s*<span>Needs Improvement/);
  assert.match(participantSummary, /To improve passing decisions, use 3v2 or 4v3[\s\S]*within two touches/);

  assert.ok(qaAnalysis, "the Assembled Systems report is available to read on the homepage");
  assert.match(qaAnalysis, /Excerpt from a generated report\. Identifying details removed\./);
  assert.match(qaAnalysis, /Email support evaluation[\s\S]*Reported overall score: <strong>75%<\/strong>[^<]*Passed \(75% or higher\)[\s\S]*Selected Metric Scores[\s\S]*Coaching Priorities/);
  assert.match(qaAnalysis, /Professionalism<\/th>\s*<td>20%<\/td>\s*<td>80%/);
  assert.match(qaAnalysis, /Resolution Effectiveness<\/th>\s*<td>9%<\/td>\s*<td>0%/);
  assert.match(qaAnalysis, /Hold Etiquette<\/th>\s*<td\b[^>]*>Not applicable/);
  assert.match(qaAnalysis, /full evaluation[\s\S]*weights in whole percentages/);
  assert.match(qaAnalysis, /Resolution Effectiveness received 0% because the customer had already accepted the automated solution before the human agent took over/);
  assert.doesNotMatch(qaAnalysis, /Audio recording workflow/);
  assert.match(home, /<\/figure>\s*<div class="qa-workflow">\s*<p id="qa-workflow-title">Audio recording workflow/);
});
