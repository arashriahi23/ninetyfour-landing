import { readFile, writeFile } from "node:fs/promises";
import { beverages, media } from "../public/in-good-taste/content.js";

const page = new URL("../public/in-good-taste/index.html", import.meta.url);
const escape = value => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
function photo(asset, hero = false) {
  const srcset = [640, 1024, asset.width].map(width => {
    const url = width === asset.width ? asset.src : asset.src.replace(".webp", `-${width}.webp`);
    return `${url} ${width}w`;
  }).join(", ");
  const sizes = hero ? "min(83vw, 1315px)" : "auto, (max-width: 830px) 82vw, min(40vw, 650px)";
  const loading = hero ? 'fetchpriority="high"' : 'loading="lazy"';
  return `<img class="taste-media" src="${asset.src}" srcset="${srcset}" sizes="${sizes}" width="${asset.width}" height="${asset.height}" alt="${escape(asset.alt)}" ${loading} decoding="async" />`;
}
const articles = beverages.map((beverage, index) => `
            <article class="taste-drink">
              <figure data-beverage="${index}">${photo(beverage.media)}</figure>
              <h3>${escape(beverage.name)}</h3>
              <p class="taste-ingredients-label">${escape(beverage.ingredients)}</p>
              <p>${escape(beverage.description)}</p>
              <p class="taste-serving">${escape(beverage.serving)}</p>
            </article>`).join("");
const html = await readFile(page, "utf8");
await writeFile(page, html.replace(/<figure data-media="hero">[\s\S]*?<\/figure>/, `<figure data-media="hero">${photo(media.hero,true)}</figure>`).replace(
  /<!-- beverage-lineup:start -->[\s\S]*?<!-- beverage-lineup:end -->/,
  `<!-- beverage-lineup:start -->\n          <div class="taste-lineup" id="taste-lineup">${articles}\n          </div>\n          <!-- beverage-lineup:end -->`
));
