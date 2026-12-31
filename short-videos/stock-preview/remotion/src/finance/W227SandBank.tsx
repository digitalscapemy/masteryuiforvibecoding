import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Istana pasir berbentuk bank: ombak naik menghakis dinding, butir runtuh, kemudian pasir terbentuk semula. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const GR = many(3, 1000, (r) => ({x: r() * W, y: 600 + r() * 480, s: 1 + r() * 2.2, k: r()}));
const GB = many(7, 420, (r) => ({x: 640 + r() * 640, y: 300 + r() * 500, s: 1 + r() * 2.4, k: r()}));
const FALL = many(12, 60, (r) => ({x: 650 + r() * 620, y: 470 + r() * 200, p: r(), k: 2 + Math.floor(r() * 3), s: 2 + r() * 4}));
const edge = (t: number, y: number, a: number, ph: number) => { let s = `M-10 1090V${y}`; for (let x = -10; x <= 1960; x += 30) s += `L${x} ${(y + Math.sin(TAU * (x / 1920 * 2 + t + ph)) * a + Math.sin(TAU * (x / 1920 * 5 - t + ph)) * a * 0.4 + Math.sin(TAU * (x / 1920 * 11 + 2 * t)) * a * 0.15).toFixed(1)}`; return s + 'V1090Z'; };

export const W227SandBank: React.FC = () => {
  const t = useT();
  const er = ss(0.28, 0.56, t) - ss(0.72, 0.96, t), tide = 0.5 - 0.5 * Math.cos(TAU * (t - 0.02) * 1), ty = 1030 - tide * 250;
  const m = (i: number) => er * (30 + ((i * 53) % 70));
  return (
    <AbsoluteFill style={{background: '#a6dfe6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('sk', 1, '#7fcfe0', '#d8f1ea .7', '#fdeac6')}{L('se', 1, '#2fa9b5', '#7fd8d2')}{L('sd', 1, '#f4d9a0', '#e0b26c')}{L('bk', 0, '#f3d597', '#e2b872 .55', '#c08d4a')}{L('wt', 1, '#8fe3dc 0 .75', '#2fa9b5 1 .92')}{G('sh', '#8a5a28 0 .5', '#8a5a28 1 0')}
        </defs>
        <rect width={W} height={H} fill="url(#sk)" /><circle cx={1530} cy={190} r={84} fill="#fff6d8" />
        <rect y={500} width={W} height={150} fill="url(#se)" />{seq(26).map((i) => <path key={i} d={`M${(i * 211) % 1920 + wave(t, 1, i * 0.17) * 26} ${512 + (i * 37) % 100}h${40 + (i % 4) * 30}`} stroke="#e3fffb" strokeWidth={4} opacity={0.45 + 0.35 * wave(t, 2, i * 0.21)} strokeLinecap="round" />)}
        <path d="M0 640Q480 590 960 616T1920 600V1080H0Z" fill="url(#sd)" />{GR.map((g, i) => <circle key={i} cx={g.x} cy={g.y + 40} r={g.s} fill={g.k > 0.5 ? '#fff3cf' : '#a8742f'} opacity={0.25 + g.k * 0.3} />)}
        <g transform="translate(250 940) rotate(-14)"><path d="M0 -46L11 -14L46 -14L18 7L28 42L0 21L-28 42L-18 7L-46 -14L-11 -14Z" fill="#f08a5c" stroke="#d9693a" strokeWidth={6} strokeLinejoin="round" /></g>
        <ellipse cx={980} cy={858} rx={520} ry={56} fill="url(#sh)" />
        <path d={`M560 862Q${590 + er * 10} ${790 + er * 10} 660 780H1260Q1330 ${790 + er * 10} 1360 862Q960 906 560 862Z`} fill="url(#bk)" />
        <path d={`M640 800V${476 + m(1)}Q700 ${462 + m(2) * 1.4} 760 ${474 + m(3) * 1.2}T960 ${470 + m(4)}T1160 ${474 + m(5) * 1.3}T1280 ${476 + m(6) * 1.7}V800Z`} fill="#b98645" />
        {[660, 780, 900, 1020, 1140, 1220].map((x, i) => { const y = 478 + m(i + 2) * 1.9 * (1 + (i % 2) * 0.6); return <g key={x}><path d={`M${x - 10 - er * 12} 806Q${x + 2} 700 ${x} ${y}Q${x + 27} ${y - 14 * er} ${x + 54} ${y + er * 16}Q${x + 52} 700 ${x + 64 + er * 14} 806Z`} fill="url(#bk)" /><path d={`M${x + 16} 790V${y + 16}M${x + 32} 790V${y + 18}`} stroke="#b07c38" strokeWidth={4} opacity={0.5} /></g>; })}
        <path d={`M622 ${480 + er * 74}Q800 ${470 + er * 120} 960 ${476 + er * 96}T1298 ${480 + er * 82}V${428 + er * 90}Q1130 ${424 + er * 118} 960 ${426 + er * 104}T622 ${428 + er * 92}Z`} fill="#edc988" /><path d={`M622 ${480 + er * 74}Q800 ${470 + er * 120} 960 ${476 + er * 96}T1298 ${480 + er * 82}v-14Q1130 ${458 + er * 122} 960 ${462 + er * 98}T622 ${466 + er * 74}Z`} fill="#b98645" opacity={0.6} />
        <path d={`M596 ${430 + er * 92}Q${780 + er * 20} ${340 + er * 130} ${960 - er * 30} ${268 + er * 176}Q${1140 - er * 20} ${340 + er * 124} 1324 ${430 + er * 92}Q960 ${440 + er * 110} 596 ${430 + er * 92}Z`} fill="url(#bk)" /><path d={`M720 ${412 + er * 96}Q840 ${350 + er * 134} ${960 - er * 24} ${308 + er * 158}Q1080 ${350 + er * 130} 1200 ${412 + er * 96}Z`} fill="#c99a56" /><circle cx={960 - er * 14} cy={376 + er * 120} r={24 * (1 - er * 0.5)} fill="#f6dfa8" />
        {GB.map((g, i) => { const lim = g.y > 480 ? 1 : Math.abs(g.x - 960) < (g.y - 300) * 1.9 ? 1 : 0; return lim && er < 0.98 ? <circle key={i} cx={g.x} cy={g.y + er * 90 * Math.max(0, (800 - g.y) / 500)} r={g.s} fill={g.k > 0.5 ? '#fff0c4' : '#8f5f26'} opacity={0.4} /> : null; })}
        <g transform={`translate(960 ${268 + er * 176}) rotate(${er * 24})`}><path d="M0 6V-116" stroke="#8a5a3a" strokeWidth={8} strokeLinecap="round" /><path d={`M4 -114Q40 ${-126 + wave(t, 4) * 9} 92 ${-92 + wave(t, 4, 0.2) * 9}Q50 -84 4 -66Z`} fill="#ff7a5c" /></g>
        {FALL.map((f, i) => { const u = fr(f.p + t * f.k), v = (t > 0.26 && t < 0.62 ? 1 : 0) * er; return <circle key={i} cx={f.x + wave(u, 1, f.p) * 10} cy={f.y + 60 * er + u * u * 260} r={f.s * Math.min(1, v * 3) * (1 - u * 0.4)} fill="#d9a85c" />; })}
        <path d={edge(t, ty - 26, 16, 0.1)} fill="#fff" opacity={0.55} /><path d={edge(t, ty - 8, 16, 0.12)} fill="url(#wt)" />
        {seq(46).map((i) => <ellipse key={i} cx={(i * 43.7) % 1920} cy={ty - 4 + wave(t, 1, (i * 43.7 % 1920) / 960 + 0.1) * 16 + (i % 3) * 9} rx={12 + (i % 5) * 7} ry={5 + (i % 3) * 2} fill="#fff" opacity={0.8} />)}
        
      </svg>
    </AbsoluteFill>
  );
};
