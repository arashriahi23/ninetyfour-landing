import { rugPaths } from "../assets/in-good-taste/rug-paths.js";

const namespace = "http://www.w3.org/2000/svg";
const rug = document.querySelector(".taste-court");
const content = document.querySelector(".taste-content");
const frame = document.querySelector(".taste-rug");

function element(tag, attributes) {
  const node = document.createElementNS(namespace, tag);
  for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, String(value));
  return node;
}

function drawFrame(height) {
  const svg = element("svg", { viewBox: `0 0 828 ${height}`, "aria-hidden": "true", focusable: "false" });
  svg.append(element("rect", { width: 828, height, fill: "#e5d6b1" }));
  // Extend only the straight frame rails. All ornamental paths retain their source coordinates.
  for (const [outer, inner] of [[0, 7.16], [41.19, 46.57]]) {
    svg.append(element("path", {
      d: `M${outer} ${outer}H${828 - outer}V${height - outer}H${outer}Z M${inner} ${inner}V${height - inner}H${828 - inner}V${inner}Z`,
      fill: "#a58b49", "fill-rule": "evenodd"
    }));
  }
  svg.append(element("rect", { x: 46.57, y: 46.57, width: 734.86, height: height - 93.14, fill: "#a58b49" }));
  const add = (name, offset) => {
    const group = element("g", { transform: `translate(0 ${offset})`, fill: "#a58b49" });
    for (const d of rugPaths[name]) group.append(element("path", { d }));
    svg.append(group);
  };
  const extra = Math.round((height - 502.56) / 52);
  add("top", 0);
  add("bottom", extra * 52);
  for (const side of ["left", "right"]) {
    add(side + "First", 0);
    for (let index = 0; index < 6 + extra; index++) add(side + "Repeat", index * 52);
    add(side + "Last", extra * 52);
  }
  frame.replaceChildren(svg);
}

let previousHeight;
function fitRug() {
  const scale = rug.getBoundingClientRect().width / 828;
  if (!scale) return;
  const needed = content.getBoundingClientRect().height / scale + 128;
  const height = 502.56 + Math.max(0, Math.ceil((needed - 502.56) / 52)) * 52;
  rug.style.setProperty("--rug-inset", `${64 * scale}px`);
  rug.style.minHeight = `${height * scale}px`;
  if (height !== previousHeight) {
    drawFrame(height);
    previousHeight = height;
  }
}

new ResizeObserver(fitRug).observe(content);
window.addEventListener("resize", fitRug);
document.fonts.ready.then(fitRug);
fitRug();
