import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { beverages, media } from "../public/in-good-taste/content.js";
import { rugPaths } from "../public/assets/in-good-taste/rug-paths.js";

test("editorial route contains three chapters and one primary heading", async () => {
  const html = await readFile(new URL("../public/in-good-taste/index.html", import.meta.url), "utf8");
  assert.equal((html.match(/<section\b/g) || []).length, 3);
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  assert.ok(html.includes('href="/#collaboration-inquiry"'));
  assert.ok(!html.includes("<form"));
  assert.equal((html.match(/data-media="hero"/g) || []).length, 1);
  assert.ok(html.indexOf('data-media="hero"') > html.indexOf('id="taste-title"'));
  assert.ok(!html.includes('aria-label="Chapters"'));
  assert.ok(html.includes('href="/#chapter-04"'));
  assert.equal((html.match(/class="taste-rug"/g) || []).length, 1);
  assert.ok(!html.includes('/assets/in-good-taste/basketball-court.svg'));
  assert.equal((html.match(/<figure\b/g) || []).length, 5);
  for (const beverage of beverages) {
    assert.ok(html.includes(beverage.name));
    assert.ok(html.includes(beverage.description));
    assert.ok(html.includes(beverage.ingredients));
    assert.ok(html.includes(beverage.serving));
  }
});

test("rug ornament groups preserve complete supplied vector paths", async () => {
  const source = await readFile(new URL("../public/assets/in-good-taste/rug-frame-source.svg", import.meta.url), "utf8");
  for (const paths of Object.values(rugPaths)) {
    assert.ok(paths.length > 0);
    for (const path of paths) assert.ok(source.includes(path));
  }
  assert.equal(rugPaths.leftFirst.length, 1);
  assert.equal(rugPaths.rightFirst.length, 1);
});

test("editorial media configuration references approved WebP photographs", async () => {
  for (const asset of [...Object.values(media), ...beverages.map(drink => drink.media)]) {
    assert.ok(asset.width > asset.height);
    assert.equal(typeof asset.alt, "string");
    assert.ok(asset.alt.length > 0);
    const file = await readFile(new URL(`../public${asset.src}`, import.meta.url));
    assert.equal(file.toString("ascii", 8, 12), "WEBP");
  }
});
