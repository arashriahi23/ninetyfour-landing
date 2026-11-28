import { beverages, media } from "./content.js";

function mediaElement(asset, key) {
  const placeholder = () => {
    const element = document.createElement("div");
    element.className = "taste-media taste-media-placeholder";
    element.style.setProperty("--media-ratio", asset.ratio);
    element.dataset.mediaSlot = key;
    element.setAttribute("aria-hidden", "true");
    return element;
  };

  if (!asset.src) return placeholder();
  const image = document.createElement("img");
  image.className = "taste-media";
  image.style.setProperty("--media-ratio", asset.ratio);
  image.src = new URL(asset.src, import.meta.url);
  image.alt = asset.alt;
  image.loading = key === "hero" ? "eager" : "lazy";
  image.decoding = "async";
  image.addEventListener("error", () => image.replaceWith(placeholder()), { once: true });

  if (!asset.video) return image;
  const frame = document.createElement("div");
  frame.append(image);
  const play = document.createElement("button");
  play.type = "button";
  play.className = "text-link";
  play.textContent = "Play preparation film";
  play.addEventListener("click", () => {
    const video = document.createElement("video");
    video.className = "taste-media";
    video.style.setProperty("--media-ratio", asset.ratio);
    video.src = new URL(asset.video, import.meta.url);
    video.poster = image.src;
    video.controls = true;
    video.muted = true;
    video.playsInline = true;
    video.preload = "none";
    video.addEventListener("error", () => video.replaceWith(image), { once: true });
    frame.replaceChildren(video);
    video.play().catch(() => {});
  });
  frame.append(play);
  return frame;
}

document.querySelectorAll("[data-media]").forEach(figure => {
  const key = figure.dataset.media;
  figure.prepend(mediaElement(media[key], key));
});

document.querySelectorAll("[data-beverage]").forEach(figure => {
  const index = Number(figure.dataset.beverage);
  figure.append(mediaElement(beverages[index].media, `beverage-${index + 1}`));
});
