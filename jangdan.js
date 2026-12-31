// 3박과 2박 묶음으로 된 장단. 한국민족문화대백과사전 '장단'(이보형)에 적힌 순서 그대로다
const RHYTHMS = [
  { name: '자진모리', g: [3, 3, 3, 3], say: '견주기 위한 고른 장단입니다. 3박 묶음이 네 번 나옵니다.' },
  { name: '엇모리', g: [3, 2, 3, 2], say: '3박과 2박이 번갈아 나옵니다. 판소리에서 신비한 인물이 나올 때 씁니다.' },
  { name: '좌질굿', g: [2, 3, 3, 2], say: '호남농악의 장단입니다. 경기농악의 마당일채와 영남농악의 길군악도 묶음이 같습니다.' },
  { name: '길군악칠채', g: [3, 2, 3, 2, 3, 3, 3, 2, 3, 2, 2, 3, 3, 2], say: '경기농악의 장단입니다. 열네 묶음을 지나야 처음으로 돌아옵니다.' }
];
const total = g => g.reduce((a, b) => a + b, 0);
const starts = g => g.map((_, i) => total(g.slice(0, i)));
// 고른 3박과 함께 시작했을 때 겹치는 묶음의 수
const meet = g => starts(g).filter(x => x % 3 === 0).length;
// 3과 2를 가장 고르게 섞은 것인지: 이어진 k묶음의 길이가 자리에 따라 1 넘게 다르면 아니다
function even(g) {
  for (let k = 1; k < g.length; k++) { const s = g.map((_, i) => total(Array.from({ length: k }, (_, j) => g[(i + j) % g.length]))); if (Math.max(...s) - Math.min(...s) > 1) return false; }
  return true;
}
// 한 바퀴의 소리: [시각(초), 종류]. first 첫 묶음, group 묶음의 시작, tick 나머지 박, pulse 고른 3박. before는 앞 바퀴들에서 지나온 박의 수
function sounds(g, bpm, pulse, before = 0) {
  const u = 60 / bpm, st = new Map(starts(g).map((x, i) => [x, i])), n = total(g), out = [];
  for (let i = 0; i < n; i++) { out.push([i * u, st.get(i) === 0 ? 'first' : st.has(i) ? 'group' : 'tick']); if (pulse && (before + i) % 3 === 0) out.push([i * u, 'pulse']); }
  return out;
}
function hit(ctx, out, at, kind) {
  const [f, end, vol, len] = { first: [150, 62, .9, .32], group: [120, 60, .6, .24], tick: [1500, 1200, .07, .03], pulse: [820, 780, .22, .06] }[kind];
  const o = ctx.createOscillator(), v = ctx.createGain();
  o.frequency.setValueAtTime(f, at); o.frequency.exponentialRampToValueAtTime(end, at + len);
  v.gain.setValueAtTime(vol, at); v.gain.exponentialRampToValueAtTime(.001, at + len);
  o.connect(v).connect(out); o.start(at); o.stop(at + len);
  return o;
}
if (typeof module !== 'undefined') module.exports = { RHYTHMS, total, starts, meet, even, sounds };
