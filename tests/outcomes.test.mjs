import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const home = readFileSync(new URL("../out/index.html", import.meta.url), "utf8");
const main = home.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? "";
const outcomes = main.match(/<section\b[^>]*\bid="outcomes"[^>]*>([\s\S]*?)<\/section>/)?.[1] ?? "";

test("business outcomes have an accessible section name and unique headings", () => {
  assert.match(main, /<section\b[^>]*id="outcomes"[^>]*aria-labelledby="outcomes-title"/);
  assert.match(outcomes, /<h2\b[^>]*id="outcomes-title"[^>]*>[^<]+<\/h2>/);
  const cards = [...outcomes.matchAll(/<article\b[^>]*>([\s\S]*?)<\/article>/g)];
  assert.equal(cards.length, 8);
  const titles = new Set();
  for (const [, card] of cards) {
    const title = card.match(/<h3>([^<]+)<\/h3>/)?.[1]?.trim();
    const description = card.match(/<p>([^<]+)<\/p>/)?.[1]?.trim();
    assert.ok(title && description, "each benefit has a visible heading and explanation");
    assert.ok(!titles.has(title), "benefit titles are unique");
    titles.add(title);
    assert.doesNotMatch(card, /<(?:a|button|input)\b|\btabindex=/i, "informational cards are not controls");
    assert.match(card, /<svg\b[^>]*focusable="false"/);
    assert.match(card, /<path\b[^>]*\bd="[^"]+"/);
  }
});

test("both outcomes calls to action lead to existing sections with meaningful labels", () => {
  for (const [target, label] of [["contact", "Discuss your business goals"], ["selected-work", "See the results in practice"]]) {
    const link = [...outcomes.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)].find(([, attrs]) => attrs.includes('href="#' + target + '"'));
    assert.ok(link, "missing CTA to " + target);
    assert.ok(link[2].includes(label));
    assert.equal([...main.matchAll(new RegExp('<section\\b[^>]*\\bid="' + target + '"', 'g'))].length, 1);
  }
});

test("outcome section remains after hero and before supporting evidence", () => {
  const ids = [...main.matchAll(/<section\b[^>]*\bid="([^"]+)"/g)].map(([, id]) => id);
  assert.deepEqual(ids.slice(0, 4), ["top", "outcomes", "selected-work", "work"]);
});
