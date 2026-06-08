import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const C = require('./core.js');
let fails = 0;
const ok = (n, c) => { if (!c) { fails++; console.error('  FAIL: ' + n); } };
const approx = (a, b) => Math.abs(a - b) < 1e-9;

ok('deterministic', JSON.stringify(C.generate('ross'))===JSON.stringify(C.generate('ross')));ok('differs', JSON.stringify(C.generate('ross'))!==JSON.stringify(C.generate('jane')));const g=C.generate('x'); ok('mirrored', g.grid.every(r=>r[0]===r[4]&&r[1]===r[3]));

if (fails) { console.error('image-tools/avatar-generator: ' + fails + ' failed'); process.exit(1); }
else console.log('image-tools/avatar-generator: ok');
