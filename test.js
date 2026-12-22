const assert = require('assert');
const t = require('./transform');
const p = t.apply(t.compose(t.translate(10, 0), t.rotate(90)), [1, 0]);
assert(Math.abs(p[0] - 10) < 1e-9 && Math.abs(p[1] - 1) < 1e-9);
console.log('ok');
