// 3x3 homogeneous matrices for 2D points.
const translate = (x, y) => [[1, 0, x], [0, 1, y], [0, 0, 1]];
const scale = (x, y) => [[x, 0, 0], [0, y, 0], [0, 0, 1]];
const shear = k => [[1, k, 0], [0, 1, 0], [0, 0, 1]];
const rotate = deg => {
  const a = deg * Math.PI / 180;
  return [[Math.cos(a), -Math.sin(a), 0], [Math.sin(a), Math.cos(a), 0], [0, 0, 1]];
};
const multiply = (a, b) => a.map(row => b[0].map((_, j) => row.reduce((s, v, k) => s + v * b[k][j], 0)));
const compose = (...ms) => ms.reduce(multiply);
const apply = (m, [x, y]) => [m[0][0] * x + m[0][1] * y + m[0][2], m[1][0] * x + m[1][1] * y + m[1][2]];
if (typeof module !== 'undefined') module.exports = { translate, scale, shear, rotate, compose, apply };
