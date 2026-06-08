/* FOUNDRY-BUILT · Avatar — shared core engine (pure, zero dependencies).
   Deterministic procedural identicon from any seed string: our own FNV-1a hash drives
   a mirrored 5×5 cell grid + a hue. Same seed → same avatar. UMD: window.AvatarCore / require. */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.AvatarCore = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";
  function fnv1a(str) {
    let h = 0x811c9dc5;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = (h + ((h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24))) >>> 0; }
    return h >>> 0;
  }

  // returns { grid:[5][5] bool (mirrored), color:"#hex", bg:"#hex" }
  function generate(seed) {
    const h = fnv1a(String(seed));
    const hue = h % 360;
    const color = hsl(hue, 62, 48);
    const bg = hsl(hue, 25, 94);
    // 15 bits drive the left 3 columns of a 5×5 grid, then mirror
    const grid = [];
    let bits = h;
    for (let y = 0; y < 5; y++) {
      const row = [false, false, false, false, false];
      for (let x = 0; x < 3; x++) { const on = (bits & 1) === 1; bits = Math.floor(bits / 2); row[x] = on; row[4 - x] = on; }
      // reseed each row for more variety
      if (y % 2 === 1) bits ^= fnv1a(seed + ":" + y);
      grid.push(row);
    }
    return { grid, color, bg, hash: h };
  }
  function hsl(h, s, l) {
    s /= 100; l /= 100;
    const a = s * Math.min(l, 1 - l);
    const f = n => { const k = (n + h / 30) % 12; const c = l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)); return Math.round(255 * c); };
    const hex = v => (v + 0x100).toString(16).slice(1);
    return "#" + hex(f(0)) + hex(f(8)) + hex(f(4));
  }

  function toSvg(seed, size) {
    size = size || 120;
    const { grid, color, bg } = generate(seed);
    const cell = size / 5;
    let rects = `<rect width="${size}" height="${size}" fill="${bg}"/>`;
    for (let y = 0; y < 5; y++) for (let x = 0; x < 5; x++) if (grid[y][x]) rects += `<rect x="${x * cell}" y="${y * cell}" width="${cell}" height="${cell}" fill="${color}"/>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">${rects}</svg>`;
  }

  return { generate, toSvg, fnv1a };
});
