#!/usr/bin/env node
/* FOUNDRY-BUILT · Avatar — terminal surface. Zero deps.
     node cli.js "ross@ross.dev"            # SVG to stdout
     node cli.js -o me.svg "ross" --size 256 */
const fs = require("fs");
const core = require("./core.js");
const a = process.argv.slice(2);
const oi = a.indexOf("-o"); const out = oi >= 0 ? a[oi + 1] : null;
const si = a.indexOf("--size"); const size = si >= 0 ? +a[si + 1] : 120;
const skip = new Set(); [oi, si].forEach(i => { if (i >= 0) { skip.add(i); skip.add(i + 1); } });
const seed = a.filter((_, i) => !skip.has(i)).join(" ");
if (!seed) { console.error('Usage: avatar [-o file.svg] [--size N] "seed"'); process.exit(1); }
const svg = core.toSvg(seed, size);
if (out) { fs.writeFileSync(out, svg); console.error("Wrote " + out); } else process.stdout.write(svg + "\n");
