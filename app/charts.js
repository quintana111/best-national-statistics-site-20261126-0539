// Small SVG chart builders — no library, no network. All charts render from data.js.
const NS = "http://www.w3.org/2000/svg";

function el(tag, attrs = {}, text = "") {
  const n = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, String(v));
  if (text !== "") n.textContent = text;
  return n;
}

function frame(w, h, title) {
  const svg = el("svg", { class: "chart", viewBox: `0 0 ${w} ${h}`, role: "img", "aria-label": title });
  svg.appendChild(el("title", {}, title));
  return svg;
}

function axes(svg, w, h, pad, ymin, ymax, yLabel) {
  const innerW = w - pad.l - pad.r, innerH = h - pad.t - pad.b;
  for (let i = 0; i <= 4; i++) {
    const v = ymin + ((ymax - ymin) * i) / 4;
    const y = pad.t + innerH - (innerH * i) / 4;
    svg.appendChild(el("line", { x1: pad.l, y1: y, x2: w - pad.r, y2: y, class: "gridline" }));
    svg.appendChild(el("text", { x: pad.l - 6, y: y + 4, "text-anchor": "end", class: "axis" }, yLabel(v)));
  }
  return { innerW, innerH };
}

export function barChart(points, opts) {
  // points: [{label, value}]; opts: {title, format, highlight}
  const w = 640, h = 320, pad = { t: 16, r: 12, b: 34, l: 52 };
  const svg = frame(w, h, opts.title);
  const max = Math.max(...points.map((p) => p.value)) * 1.08;
  const { innerW, innerH } = axes(svg, w, h, pad, 0, max, (v) => opts.format(v));
  const slot = innerW / points.length, bw = Math.min(44, slot * 0.62);
  points.forEach((p, i) => {
    const x = pad.l + slot * i + (slot - bw) / 2;
    const bh = (p.value / max) * innerH;
    const y = pad.t + innerH - bh;
    const bar = el("rect", { x, y, width: bw, height: bh, rx: 3, class: p.label === opts.highlight ? "bar hot" : "bar" });
    bar.appendChild(el("title", {}, `${p.label}: ${opts.format(p.value)}`));
    svg.appendChild(bar);
    svg.appendChild(el("text", { x: x + bw / 2, y: y - 6, "text-anchor": "middle", class: "axis" }, opts.format(p.value)));
    svg.appendChild(el("text", { x: x + bw / 2, y: h - 10, "text-anchor": "middle", class: "axis" }, p.label));
  });
  return svg;
}

export function lineChart(points, opts) {
  // points: [{x (year), y}]; opts: {title, formatY}
  const w = 640, h = 320, pad = { t: 16, r: 16, b: 34, l: 52 };
  const svg = frame(w, h, opts.title);
  const ys = points.map((p) => p.y);
  const ymin = Math.floor(Math.min(...ys) * 0.9), ymax = Math.ceil(Math.max(...ys) * 1.02);
  const { innerW, innerH } = axes(svg, w, h, pad, ymin, ymax, (v) => opts.formatY(v));
  const xs = points.map((p) => p.x);
  const xAt = (x) => pad.l + ((x - Math.min(...xs)) / (Math.max(...xs) - Math.min(...xs))) * innerW;
  const yAt = (y) => pad.t + innerH - ((y - ymin) / (ymax - ymin)) * innerH;
  const d = points.map((p, i) => `${i === 0 ? "M" : "L"}${xAt(p.x).toFixed(1)},${yAt(p.y).toFixed(1)}`).join(" ");
  svg.appendChild(el("path", { d, class: "line" }));
  points.forEach((p) => {
    const c = el("circle", { cx: xAt(p.x), cy: yAt(p.y), r: 4.5, class: "dot" });
    c.appendChild(el("title", {}, `${p.x}: ${opts.formatY(p.y)}`));
    svg.appendChild(c);
    svg.appendChild(el("text", { x: xAt(p.x), y: h - 10, "text-anchor": "middle", class: "axis" }, String(p.x)));
  });
  return svg;
}

export function donutChart(parts, opts) {
  // parts: [{label, value, color}]; opts: {title}
  const w = 640, h = 300, cx = 150, cy = 150, r = 105, ir = 62;
  const svg = frame(w, h, opts.title);
  const total = parts.reduce((s, p) => s + p.value, 0);
  let a0 = -Math.PI / 2;
  parts.forEach((p) => {
    const a1 = a0 + (p.value / total) * Math.PI * 2;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const xi1 = cx + ir * Math.cos(a1), yi1 = cy + ir * Math.sin(a1);
    const xi0 = cx + ir * Math.cos(a0), yi0 = cy + ir * Math.sin(a0);
    const path = el("path", {
      d: `M${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${large} 1 ${x1.toFixed(1)},${y1.toFixed(1)} L${xi1.toFixed(1)},${yi1.toFixed(1)} A${ir},${ir} 0 ${large} 0 ${xi0.toFixed(1)},${yi0.toFixed(1)} Z`,
      fill: p.color, stroke: "#fff", "stroke-width": 2,
    });
    path.appendChild(el("title", {}, `${p.label}: ${p.value}%`));
    svg.appendChild(path);
    a0 = a1;
  });
  svg.appendChild(el("text", { x: cx, y: cy - 4, "text-anchor": "middle", style: "font-size:26px;font-weight:700;fill:#22356e" }, parts.length ? "100%" : ""));
  svg.appendChild(el("text", { x: cx, y: cy + 18, "text-anchor": "middle", class: "axis" }, "of generation"));
  parts.forEach((p, i) => {
    const y = 52 + i * 42;
    svg.appendChild(el("rect", { x: 300, y: y - 12, width: 16, height: 16, rx: 3, fill: p.color }));
    svg.appendChild(el("text", { x: 326, y, style: "font-size:15px;fill:#1b2340" }, `${p.label} — ${p.value}%`));
  });
  return svg;
}
