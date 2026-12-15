// node geo.test.mjs
import assert from 'node:assert/strict';
import { area, inside, cut, minWidth, centroid } from './geo.js';

const sq = [[0, -2], [4, -2], [4, 2], [0, 2]];
assert.equal(area(sq), 16);
assert.ok(inside(sq, [1, 1]) && !inside(sq, [5, 0]));
assert.equal(minWidth(sq), 4);
assert.deepEqual(centroid(sq), [2, 0]);

const c = cut(sq, [3, 0], Math.PI / 2); // вертикальный разрез на x=3
assert.equal(area(c.keep), 12);
assert.equal(area(c.lost), 4);
assert.equal(minWidth(c.keep), 3);
assert.equal(cut(sq, [0, 0], Math.PI / 2), null); // по краю — ничего не отрезано
console.log('geo ok');
