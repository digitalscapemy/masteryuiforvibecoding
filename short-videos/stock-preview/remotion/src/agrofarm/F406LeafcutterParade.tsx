import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Papercut berlapis: semut pemotong daun berarak atas dahan melengkung, setiap satu membawa layar daun atau kelopak. */
const by = (x: number) => 770 + 0.000145 * (x - 980) ** 2 - 40 * Math.sin(x / 420);
const ang = (x: number) => (Math.atan2(by(x + 6) - by(x - 6), 12) * 180) / Math.PI;
const N = 10, GAP = 330;
const LEAVES = [
  {d: 'M0 0C-60 -40 -96 -130 -50 -196C10 -236 96 -200 110 -130C84 -120 90 -86 118 -78C104 -30 50 6 0 0Z', c: '#6fbf4b', v: '#4a9236'},
  {d: 'M0 0C-70 -20 -110 -90 -84 -160C-40 -160 -44 -196 -10 -214C60 -210 112 -140 96 -70C80 -24 40 4 0 0Z', c: '#e23d86', v: '#a81f5e'},
  {d: 'M0 0C-50 -50 -70 -130 -30 -190C-4 -180 14 -206 40 -204C100 -170 124 -96 84 -36C60 -8 26 6 0 0Z', c: '#a3d552', v: '#6fa52f'},
];
const r = mulberry32(406);
const veg = (n: number, y: number, dir: number, s0: number, s1: number) => Array.from({length: n}, (_, i) => ({x: ((i + 0.5 + (r() - 0.5) * 0.7) / n) * (W + 200) - 100, y: y + (r() - 0.5) * 60, s: s0 + r() * (s1 - s0), a: (r() - 0.5) * 50 + (dir > 0 ? 0 : 180), k: Math.floor(r() * 3), p: r()}));
const SETS = [
  {l: veg(12, 1010, 1, 1.5, 2.1), c: '#8fd0a4', o: 1}, {l: veg(11, -10, -1, 1.1, 1.7), c: '#9ddab0', o: 1},
  {l: veg(11, 1060, 1, 1.3, 1.9), c: '#4fa67c', o: 1}, {l: veg(9, -60, -1, 1.0, 1.4), c: '#66b98d', o: 1},
];
const FRONT = [{x: -30, y: 1120, s: 2.6, a: 24, k: 0, p: 0.1}, {x: 190, y: 1150, s: 2.0, a: 8, k: 1, p: 0.4}, {x: 1960, y: 1120, s: 2.7, a: -26, k: 0, p: 0.7}, {x: 1740, y: 1160, s: 2.1, a: -8, k: 2, p: 0.2}, {x: -40, y: -60, s: 2.0, a: 142, k: 0, p: 0.5}, {x: 1970, y: -70, s: 2.1, a: -140, k: 1, p: 0.8}, {x: 960, y: 1200, s: 1.7, a: 2, k: 1, p: 0.9}];
const SH = [
  'M0 0C-14 -60 -70 -110 -54 -200C-44 -254 -16 -286 0 -310C16 -286 44 -254 54 -200C70 -110 14 -60 0 0Z',
  'M0 0C-6 -30 -8 -40 -10 -56L-76 -84L-14 -92L-90 -146L-12 -136L-76 -206L-6 -184L-34 -270L0 -300L34 -270L6 -184L76 -206L12 -136L90 -146L14 -92L76 -84L10 -56C8 -40 6 -30 0 0Z',
  'M0 0C-4 -40 -40 -60 -60 -110C-30 -100 -20 -106 -14 -112C-50 -150 -56 -190 -44 -226C-24 -206 -14 -204 -8 -206C-22 -250 -10 -280 0 -306C10 -280 22 -250 8 -206C14 -204 24 -206 44 -226C56 -190 50 -150 14 -112C20 -106 30 -100 60 -110C40 -60 4 -40 0 0Z',
];

const Plant: React.FC<{p: {x: number; y: number; s: number; a: number; k: number; p: number}; c: string; t: number}> = ({p, c, t}) => {
  const tr = `rotate(${p.a + wave(t, 1 + (p.k % 2), p.p) * 4}) scale(${p.s})`;
  return <g><g transform={`translate(${p.x + 9} ${p.y + 13})`} opacity={0.24}><path d={SH[p.k]} transform={tr} fill="#0a2e2c" /></g><g transform={`translate(${p.x} ${p.y})`}><g transform={tr}><path d={SH[p.k]} fill={c} /><path d="M0 -6L0 -280" stroke="#fff" strokeOpacity={0.22} strokeWidth={3} /><path d={SH[p.k]} fill="none" stroke="#fff" strokeOpacity={0.25} strokeWidth={1.4} transform="translate(-1.5 -1.5)" /></g></g></g>;
};

const Ant: React.FC<{t: number; k: number; shadow?: boolean}> = ({t, k, shadow}) => {
  const L = LEAVES[k % 3], c = shadow ? '#0a2e2c' : '#b2432c', d = shadow ? '#0a2e2c' : '#7e2a20', w = 14, ph = k * 0.29, sw = wave(t, 5, ph) * 5;
  return (
    <g transform={`translate(0 ${-Math.abs(wave(t, 14, ph)) * 4})`}>
      {[[-14, -56, -78], [4, -58, 6], [20, -56, 84]].map(([hx, hy, fx], i) => [0, 0.5].map((q) => {
        const s = wave(t, w, q + i * 0.5 + ph) * 18, l = Math.max(0, wave(t, w, q + i * 0.5 + ph + 0.25)) * 14;
        return <path key={`${i}${q}`} d={`M${hx} ${hy}L${hx + (fx - hx) * 0.62 + s * 0.4} ${-88 - l * 0.5}L${fx + s} ${4 - l}`} stroke={q ? d : c} strokeWidth={7} fill="none" strokeLinejoin="round" strokeLinecap="round" />;
      }))}
      <path d="M-40 -58C-60 -100 -124 -104 -142 -70C-146 -42 -96 -24 -40 -52Z" fill={d} /><circle cx={-34} cy={-60} r={11} fill={c} />
      <path d="M-28 -62C-20 -88 26 -90 40 -66C30 -44 -10 -42 -28 -56Z" fill={c} />
      <g transform={`rotate(${sw * 0.6} 40 -66)`}>
        <path d="M36 -68C44 -104 92 -108 106 -76C104 -50 60 -40 38 -58Z" fill={d} />{!shadow && <circle cx={80} cy={-80} r={6} fill="#ffe7c2" />}
        <path d={`M92 -98L${112 + sw} -132L${146 + sw * 2} -128M84 -102L${96 + sw} -142L${128 + sw * 2} -148`} stroke={d} strokeWidth={5} fill="none" strokeLinejoin="round" />
        <path d="M102 -70L122 -84M102 -66L124 -70" stroke={d} strokeWidth={7} strokeLinecap="round" />
        <g transform={`translate(112 -80) rotate(${-22 + sw * 1.3}) scale(1.06)`}><path d={L.d} fill={shadow ? '#0a2e2c' : L.c} />{!shadow && <><path d="M0 0C10 -70 10 -130 14 -190M8 -60L-54 -110M10 -90L82 -120M12 -130L-40 -172M12 -140L62 -178" stroke={L.v} strokeWidth={5} fill="none" strokeLinecap="round" /><path d={L.d} fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={2} transform="translate(-2 -2)" /></>}</g>
      </g>
    </g>
  );
};

const branch = (up: number, lo: number, j: number) => { let a = '', b = ''; for (let x = -60; x <= W + 60; x += 40) { const n = Math.sin(x / 90 + j) * 5; a += `${a ? 'L' : 'M'}${x} ${(by(x) + up + n * 0.3).toFixed(1)}`; b = `L${x} ${(by(x) + lo + n + 14 * Math.sin(x / 230)).toFixed(1)}` + b; } return a + b + 'Z'; };
const B1 = branch(-2, 84, 0), B2 = branch(22, 84, 0), B3 = branch(48, 84, 0);

export const F406LeafcutterParade: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.5" cy="0.38" r="0.75"><stop offset="0" stopColor="#fffbe2" /><stop offset="0.6" stopColor="#dcf3d2" /><stop offset="1" stopColor="#acdcb9" /></radialGradient>
          <pattern id="pp" width="64" height="64" patternUnits="userSpaceOnUse">{Array.from({length: 40}, (_, i) => <path key={i} d={`M${(i * 37) % 64} ${(i * 23) % 64}l${3 + (i % 4)} ${(i % 3) - 1}`} stroke={i % 2 ? '#fff' : '#23443a'} strokeOpacity={0.09} strokeWidth={1.2} />)}</pattern>
          <radialGradient id="vg" cx="0.5" cy="0.45" r="0.75"><stop offset="0.6" stopColor="#063029" stopOpacity="0" /><stop offset="1" stopColor="#063029" stopOpacity="0.4" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <circle cx={960} cy={380} r={430} fill="#fffef0" opacity={0.6} /><circle cx={960} cy={380} r={330} fill="#fffef6" opacity={0.7} />
        {SETS.map((s, i) => <g key={i}>{s.l.map((p, j) => <Plant key={j} p={p} c={s.c} t={t} />)}</g>)}
        <path d={B1} transform="translate(12 24)" fill="#0a2e2c" opacity={0.28} />
        <path d={B1} fill="#8a5a3a" /><path d={B2} fill="#6f4530" /><path d={B3} fill="#553326" /><path d={B1} fill="none" stroke="#e0b083" strokeOpacity={0.5} strokeWidth={2.5} />
        {[250, 610, 1240, 1560].map((x, i) => <g key={x} transform={`translate(${x} ${by(x) + 34}) rotate(${ang(x)})`}><ellipse rx={34 - i * 3} ry={13} fill="#3d241c" /><ellipse rx={18} ry={6} fill="#8a5a3a" /></g>)}
        {Array.from({length: N}, (_, i) => ({i, x: (i - 3 + t * 3) * GAP - 60})).map(({x, i}) => <g key={i}><g transform={`translate(${x + 14} ${by(x) + 18}) rotate(${ang(x)}) scale(1.12)`} opacity={0.26}><Ant t={t} k={i % 3} shadow /></g><g transform={`translate(${x} ${by(x)}) rotate(${ang(x)}) scale(1.12)`}><Ant t={t} k={i % 3} /></g></g>)}
        {FRONT.map((p, i) => <Plant key={i} p={p} c={['#1d6a5b', '#c22a6e', '#17584d'][i % 3]} t={t} />)}
        <rect width={W} height={H} fill="url(#pp)" /><rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
