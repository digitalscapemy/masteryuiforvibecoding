import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Panel tebuk Terengganu: sulur awan larat tumbuh dari pangkal, daun dan bunga terbuka sebagai relief kayu; cahaya bengkel menyapu. */
type S = {pts: [number, number][]; o: number; w: number};
const spiral = (x: number, y: number, r: number, a0: number, dir: number, turns: number, o: number, w: number): S => ({o, w, pts: Array.from({length: 60}, (_, i) => { const k = i / 59, a = a0 + dir * k * turns * TAU, q = r * (1 - k * 0.86); return [x + Math.cos(a) * q, y + Math.sin(a) * q]; })});
const bez = (p: number[][], o: number, w: number): S => ({o, w, pts: Array.from({length: 60}, (_, i) => { const k = i / 59, m = 1 - k; return [m ** 3 * p[0][0] + 3 * m * m * k * p[1][0] + 3 * m * k * k * p[2][0] + k ** 3 * p[3][0], m ** 3 * p[0][1] + 3 * m * m * k * p[1][1] + 3 * m * k * k * p[2][1] + k ** 3 * p[3][1]]; })});
const STEMS: S[] = [
  bez([[620, 1010], [620, 820], [380, 800], [360, 640]], 0, 26), spiral(505, 640, 145, Math.PI, 1, 1.35, 0.17, 22),
  bez([[620, 1010], [620, 820], [860, 800], [880, 640]], 0.02, 26), spiral(735, 640, 145, 0, -1, 1.35, 0.19, 22),
  bez([[362, 660], [340, 480], [200, 520], [190, 380]], 0.3, 20), spiral(305, 380, 115, Math.PI, 1, 1.3, 0.44, 17), bez([[878, 660], [900, 480], [1040, 520], [1050, 380]], 0.32, 20), spiral(935, 380, 115, 0, -1, 1.3, 0.46, 17),
  bez([[610, 520], [600, 420], [470, 400], [480, 290]], 0.42, 18), spiral(560, 285, 80, Math.PI, 1, 1.2, 0.54, 14), bez([[630, 520], [640, 420], [770, 400], [760, 290]], 0.43, 18), spiral(680, 285, 80, 0, -1, 1.2, 0.55, 14),
  spiral(290, 830, 110, -0.5, 1, 1.25, 0.2, 16), spiral(950, 830, 110, Math.PI + 0.5, -1, 1.25, 0.22, 16),
];
const LEAF = 'M0 0C-34 -14 -44 -52 -26 -84C-20 -70 -12 -66 -4 -72C-10 -92 -2 -112 14 -128C16 -108 26 -100 34 -88C46 -56 34 -16 0 0Z';
type Lf = {x: number; y: number; a: number; s: number; o: number};
const LEAVES: Lf[] = [];
STEMS.forEach((s, si) => { const n = si < 4 ? [12, 24, 36, 50] : [14, 30, 46]; n.forEach((i, k) => { const p = s.pts[i], q = s.pts[Math.min(59, i + 1)], a = (Math.atan2(q[1] - p[1], q[0] - p[0]) * 180) / Math.PI + 90, side = (k + si) % 2 ? 1 : -1; LEAVES.push({x: p[0], y: p[1], a: a + side * 62, s: (s.w / 26) * (0.86 - k * 0.07), o: s.o + (i / 59) * 0.17}); }); });
const FLOW = [{x: 620, y: 150, s: 1.15, o: 0.62}, {x: 505, y: 640, s: 0.8, o: 0.36}, {x: 735, y: 640, s: 0.8, o: 0.38}, {x: 305, y: 380, s: 0.62, o: 0.6}, {x: 935, y: 380, s: 0.62, o: 0.62}, {x: 620, y: 860, s: 0.7, o: 0.1}];
const PETAL = 'M0 -10C-26 -24 -30 -58 0 -84C30 -58 26 -24 0 -10Z';
const r = mulberry32(15);
const GRAIN = Array.from({length: 70}, (_, i) => { const y = i * 16 + r() * 8; return {d: `M0 ${y}C300 ${y + (r() - 0.5) * 26} 700 ${y + (r() - 0.5) * 34} 1000 ${y + (r() - 0.5) * 20}S1600 ${y + (r() - 0.5) * 26} 1920 ${y}`, w: 0.8 + r() * 3, o: 0.08 + r() * 0.2}; });
const e = (x: number) => { const k = Math.min(1, Math.max(0, x)); return 1 - (1 - k) ** 3; };
const back = (x: number) => { const k = Math.min(1, Math.max(0, x)); return 1 + 2.1 * (k - 1) ** 3 + 1.1 * (k - 1) ** 2; };

export const M118WoodVineCarving: React.FC = () => {
  const t = (useT() + 0.55) % 1;
  // tumbuh 0..0.5, tahan, kembali ke kayu rata 0.8..1
  const g = t * 1.72, un = (() => { const k = Math.min(1, Math.max(0, (t - 0.8) / 0.18)); return k * k * (3 - 2 * k); })();
  const lx = -500 + t * 3000, D = 1 - un; // kedalaman relief
  const stem = (s: S) => { const k = e((g - s.o) / 0.2), n = Math.floor(k * 59); if (n < 1) return ''; return 'M' + s.pts.slice(0, n + 1).map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L'); };
  const sd = STEMS.map(stem);
  const Rel: React.FC<{dx: number; dy: number; c: string; o: number; grow?: number}> = ({dx, dy, c, o, grow = 0}) => (
    <g transform={`translate(${dx * D} ${dy * D})`} opacity={o * D} fill={c} stroke={c} strokeLinecap="round" strokeLinejoin="round">
      {STEMS.map((s, i) => sd[i] && <path key={i} d={sd[i]} fill="none" strokeWidth={s.w + grow} />)}
      {LEAVES.map((l, i) => { const k = back((g - l.o) / 0.13); return k > 0.02 ? <path key={i} d={LEAF} strokeWidth={grow} transform={`translate(${l.x} ${l.y}) rotate(${l.a + (1 - k) * 60}) scale(${l.s * k})`} /> : null; })}
      {FLOW.map((f, i) => { const k = back((g - f.o) / 0.18); return k > 0.02 ? <g key={i} transform={`translate(${f.x} ${f.y}) rotate(${(1 - k) * 90}) scale(${f.s * k})`}>{Array.from({length: 8}, (_, j) => <path key={j} d={PETAL} strokeWidth={grow} transform={`rotate(${j * 45})`} />)}<circle r={22} /></g> : null; })}
    </g>
  );
  return (
    <AbsoluteFill style={{background: '#7a4522'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="wd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#b9773c" /><stop offset="0.5" stopColor="#96582a" /><stop offset="1" stopColor="#5d3117" /></linearGradient>
          <linearGradient id="rel" x1="0" y1="0" x2="1" y2="1" gradientUnits="objectBoundingBox"><stop offset="0" stopColor="#e2a862" /><stop offset="1" stopColor="#b97638" /></linearGradient>
          <linearGradient id="deep" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4a260f" /><stop offset="1" stopColor="#6b3a1b" /></linearGradient>
          <radialGradient id="lt"><stop offset="0" stopColor="#ffe3a6" stopOpacity="0.6" /><stop offset="0.5" stopColor="#ffc873" stopOpacity="0.2" /><stop offset="1" stopColor="#ffc873" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#wd)" />
        {GRAIN.map((q, i) => <path key={i} d={q.d} fill="none" stroke={i % 3 ? '#4a240e' : '#e6ac6a'} strokeWidth={q.w} opacity={q.o} />)}
        {/* panel cekung */}
        <rect x={96} y={36} width={1048} height={1008} rx={14} fill="#2b1407" opacity={0.65} /><rect x={108} y={50} width={1028} height={984} rx={10} fill="url(#deep)" />
        <g opacity={0.5}>{GRAIN.slice(2, 66).map((q, i) => <path key={i} d={q.d} fill="none" stroke="#2b1407" strokeWidth={q.w} opacity={q.o * 1.4} clipPath="inset(0 776px 0 108px)" />)}</g>
        <path d="M108 1034V50H1136" fill="none" stroke="#1d0c03" strokeWidth={16} opacity={0.6} /><path d="M1140 46V1038H104" fill="none" stroke="#e9b473" strokeWidth={5} opacity={0.75} />
        <Rel dx={16} dy={20} c="#1d0c03" o={0.55} grow={8} /><Rel dx={7} dy={9} c="#5a2f14" o={1} grow={5} /><Rel dx={-2.5} dy={-3} c="#ffdc9c" o={1} grow={1} /><Rel dx={1.5} dy={2} c="#c98644" o={1} grow={-0.5} />
        {/* urat daun */}
        <g opacity={D} fill="none" strokeLinecap="round">
          {STEMS.map((s, i) => sd[i] && <g key={i}><path d={sd[i]} stroke="#8a5226" strokeWidth={s.w * 0.32} transform="translate(2 3)" /><path d={sd[i]} stroke="#f0bf7c" strokeWidth={s.w * 0.14} transform="translate(-2 -2)" /></g>)}
          {LEAVES.map((l, i) => { const k = back((g - l.o) / 0.13); return k > 0.02 ? <g key={i} transform={`translate(${l.x} ${l.y}) rotate(${l.a + (1 - k) * 60}) scale(${l.s * k})`}><path d="M0 -6C-6 -40 0 -80 12 -112M-3 -34L-24 -62M-2 -30L26 -58M0 -58L22 -84" stroke="#7a4520" strokeWidth={5} /><path d="M-3 -6C-9 -40 -3 -80 9 -112" stroke="#ffdc9c" strokeWidth={2.4} opacity={0.7} /></g> : null; })}
          {FLOW.map((f, i) => { const k = back((g - f.o) / 0.18); return k > 0.02 ? <g key={i} transform={`translate(${f.x} ${f.y}) rotate(${(1 - k) * 90}) scale(${f.s * k})`}>{Array.from({length: 8}, (_, j) => <path key={j} d="M0 -26V-66M0 -40L-9 -54M0 -40L9 -54" stroke="#7a4520" strokeWidth={5} transform={`rotate(${j * 45})`} />)}<circle r={21} fill="#d99a54" stroke="#7a4520" strokeWidth={5} /><path d="M-10 -8A14 14 0 0 1 8 -11" stroke="#fff0c4" strokeWidth={4} /></g> : null; })}
        </g>
        {/* habuk kayu halus dari pahat */}
        {Array.from({length: 30}, (_, i) => { const l = LEAVES[(i * 7) % LEAVES.length], q = (g - l.o) / 0.24; return q > 0 && q < 1 ? <path key={i} d="M0 0q8 -10 18 -4" stroke="#f3cf97" strokeWidth={4} fill="none" strokeLinecap="round" opacity={Math.sin(q * Math.PI)} transform={`translate(${l.x + Math.cos(i * 2.1) * q * 80} ${l.y - 60 * q + 170 * q * q}) rotate(${q * 400 + i * 30})`} /> : null; })}
        <g transform={`translate(${lx} 420)`}><ellipse rx={520} ry={760} fill="url(#lt)" transform="rotate(18)" /></g>
        <path d="M1216 36V1044" stroke="#2b1407" strokeWidth={7} opacity={0.7} /><path d="M1222 36V1044" stroke="#e9b473" strokeWidth={3} opacity={0.6} /><path d="M1872 36V1044" stroke="#2b1407" strokeWidth={7} opacity={0.7} /><path d="M1878 36V1044" stroke="#e9b473" strokeWidth={3} opacity={0.5} />
        <rect width={W} height={H} fill="#ffcf8a" opacity={0.03 + 0.02 * wave(t, 1)} />
      </svg>
    </AbsoluteFill>
  );
};
