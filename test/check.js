const assert = require('assert'), fs = require('fs'), J = require('../jangdan.js');
const R = Object.fromEntries(J.RHYTHMS.map(r => [r.name, r.g])), page = fs.readFileSync(__dirname + '/../index.html', 'utf8');
assert.equal(R['길군악칠채'].join('·'), '3·2·3·2·3·3·3·2·3·2·2·3·3·2');
assert.equal(R['좌질굿'].join('·'), '2·3·3·2');
assert.deepEqual([J.total(R['길군악칠채']), R['길군악칠채'].length, J.meet(R['길군악칠채'])], [36, 14, 4]);
assert.equal(J.total(R['자진모리']) * 3, 36);
assert.ok(page.includes('열네 묶음 가운데 네 번만') && page.includes('서른여섯 박'));
// 3박 둘과 2박 둘의 모든 순서 가운데 가장 고른 것은 엇모리와 그 돌림뿐
const all = []; for (let m = 0; m < 16; m++) { const g = [0, 1, 2, 3].map(i => m >> i & 1 ? 3 : 2); if (J.total(g) === 10) all.push(g); }
assert.equal(all.length, 6);
assert.deepEqual(all.filter(J.even).map(g => g.join('')).sort(), ['2323', '3232']);
assert.ok(J.even(R['엇모리']) && !J.even(R['좌질굿']) && !J.even(R['길군악칠채']));
// 소리 나는 때
const s = J.sounds(R['엇모리'], 300, true);
assert.deepEqual(s.filter(x => x[1] !== 'tick' && x[1] !== 'pulse').map(x => Math.round(x[0] * 10) / 10), [0, .6, 1, 1.6]);
assert.equal(s.filter(x => x[1] === 'pulse').length, 4);
// 10박 장단의 고른 3박은 바퀴를 넘어 이어진다
assert.deepEqual([0, 10, 20].flatMap(b => J.sounds(R['엇모리'], 60, true, b).filter(x => x[1] === 'pulse').map(x => x[0] + b)), [0, 3, 6, 9, 12, 15, 18, 21, 24, 27]);
console.log('모두 맞음');
