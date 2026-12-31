import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tiga rama-rama kaca berwarna; sayap membuka dan menutup, cahaya menyuluh menembusi panel. */
const LEAD = '#1a1420';
type P = [number, number];
const Pane: React.FC<{d: string; c: string; w?: number}> = ({d, c, w = 7}) => <><path d={d} fill={c} /><path d={d} fill="url(#gl)" opacity={0.55} /><path d={d} fill="none" stroke={LEAD} strokeWidth={w} strokeLinejoin="round" /></>;
const Wing: React.FC<{p: string[]; s: number}> = ({p, s}) => (
  <g transform={`scale(${s} 1)`}>
    <Pane d="M12 -40C40 -150 140 -290 280 -330C360 -350 400 -300 384 -220C360 -110 200 -20 14 10Z" c={p[0]} />
    <Pane d="M14 -20C60 -110 130 -190 220 -230C260 -240 280 -200 256 -160C210 -90 110 -30 14 -6Z" c={p[1]} />
    <Pane d="M220 -230C240 -270 260 -300 280 -330M256 -160C300 -170 350 -190 384 -220M120 -158L150 -240M176 -84L240 -60" c="none" />
    <path d="M60 -78C100 -130 150 -170 200 -196C196 -150 140 -90 60 -50Z" fill={p[2]} stroke={LEAD} strokeWidth={6} />
    {[[310, -276, 20], [352, -246, 14], [276, -290, 11]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} fill={p[3]} stroke={LEAD} strokeWidth={5} />)}
    <Pane d="M12 6C120 0 250 30 290 100C320 160 270 230 200 226C170 260 150 300 120 296C80 280 30 130 10 50Z" c={p[2]} />
    <Pane d="M16 20C100 26 180 60 200 110C210 150 170 180 130 168C80 150 36 90 16 20Z" c={p[3]} />
    <Pane d="M200 110L290 100M130 168L120 296M178 158L200 226" c="none" /><circle cx={138} cy={108} r={27} fill={p[0]} stroke={LEAD} strokeWidth={6} /><circle cx={138} cy={108} r={11} fill="#fff3c4" />
    <path d="M12 -40C40 -150 140 -290 280 -330C360 -350 400 -300 384 -220C360 -110 200 -20 14 10ZM12 6C120 0 250 30 290 100C320 160 270 230 200 226C170 260 150 300 120 296C80 280 30 130 10 50Z" fill="none" stroke={LEAD} strokeWidth={12} strokeLinejoin="round" />
  </g>
);
const Fly: React.FC<{x: number; y: number; s: number; a: number; k: number; ph: number; t: number; p: string[]}> = ({x, y, s, a, k, ph, t, p}) => { const o = 0.64 + 0.36 * wave(t, k, ph), b = wave(t, k, ph + 0.2); return (
  <g transform={`translate(${x + wave(t, 1, ph) * 26} ${y + wave(t, 1, ph + 0.3) * 20 - b * 8}) rotate(${a + wave(t, 1, ph + 0.1) * 5}) scale(${s})`}>
    <Wing p={p} s={o} /><Wing p={p} s={-o * (0.97 + 0.03 * b)} />
    <path d="M0 -70C-14 -60 -17 -20 -12 30C-10 90 -5 130 0 170C5 130 10 90 12 30C17 -20 14 -60 0 -70Z" fill="#3b2440" stroke={LEAD} strokeWidth={6} /><path d="M-9 10H9M-9 40H9M-7 70H7M-5 100H5" stroke="#d9a441" strokeWidth={5} /><circle cy={-82} r={15} fill="#3b2440" stroke={LEAD} strokeWidth={5} />
    {[-1, 1].map((q) => <path key={q} d={`M${q * 5} -94C${q * 14} -140 ${q * 44} -170 ${q * (70 + b * 4)} -172`} stroke={LEAD} strokeWidth={6} fill="none" strokeLinecap="round" />)}{[-1, 1].map((q) => <circle key={q} cx={q * (70 + b * 4)} cy={-172} r={8} fill="#d9a441" stroke={LEAD} strokeWidth={4} />)}
  </g>); };
export const M336ButterflyGlass: React.FC = () => {
  const t = useT(), r = mulberry32(6);
  // latar: kaca gelang memancar dari kanan atas, dibelah jejari
  const O: P = [1380, 160], RR = [0, 170, 330, 520, 740, 990, 1270, 1580, 1900], cells: {d: string; c: number[]; m: P; k: number}[] = [];
  for (let i = 0; i < 8; i++) { const n = [8, 12, 16, 20, 24, 28, 32, 36][i], off = (i % 2) * 0.5; for (let j = 0; j < n; j++) { const a0 = ((j + off) / n) * TAU, a1 = ((j + 1 + off) / n) * TAU, am = (a0 + a1) / 2, pt = (R: number, a: number) => `${(O[0] + R * Math.cos(a)).toFixed(1)} ${(O[1] + R * Math.sin(a)).toFixed(1)}`, m: P = [O[0] + ((RR[i] + RR[i + 1]) / 2) * Math.cos(am), O[1] + ((RR[i] + RR[i + 1]) / 2) * Math.sin(am)]; const q = r(); if (m[0] < -160 || m[0] > W + 160 || m[1] < -160 || m[1] > H + 160) continue; const base = [[255, 236, 170], [255, 214, 140], [252, 196, 140], [236, 190, 170], [178, 214, 206], [132, 192, 200], [96, 160, 188], [74, 128, 172]][i]; cells.push({d: `M${pt(RR[i], a0)}A${RR[i]} ${RR[i]} 0 0 1 ${pt(RR[i], a1)}L${pt(RR[i + 1], a1)}A${RR[i + 1]} ${RR[i + 1]} 0 0 0 ${pt(RR[i + 1], a0)}Z`, c: base.map((v) => v + (q - 0.5) * 34), m, k: i}); } }
  const vy = (x: number) => 950 + 34 * Math.sin(x / 150 + 0.6) - x * 0.018, vine = 'M' + Array.from({length: 99}, (_, i) => `${i * 20 - 20} ${vy(i * 20 - 20).toFixed(1)}`).join('L');
  return (
    <AbsoluteFill style={{background: LEAD}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.75" /><stop offset="0.45" stopColor="#fff" stopOpacity="0.05" /><stop offset="1" stopColor="#1a0a30" stopOpacity="0.4" /></linearGradient><radialGradient id="li"><stop offset="0" stopColor="#fffbe0" stopOpacity="0.8" /><stop offset="1" stopColor="#fff3c4" stopOpacity="0" /></radialGradient>
          <filter id="tx" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.014 0.03" numOctaves="2" seed="5" /><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  1.6 0 0 0 -0.78" /></filter></defs>
        {cells.map((q, i) => { const l = 24 * wave(t, 1, -q.k * 0.13) + 16 * wave(t, 2, i * 0.37); return <path key={i} d={q.d} fill={`rgb(${q.c.map((v) => Math.round(Math.max(0, Math.min(255, v + l)))).join(',')})`} stroke={LEAD} strokeWidth={6} />; })}
        <rect width={W} height={H} filter="url(#tx)" opacity={0.28} />
        <circle cx={O[0]} cy={O[1]} r={700 + 40 * wave(t, 1)} fill="url(#li)" />
        <g transform={`translate(${O[0]} ${O[1]})`}><Pane d="M44 -104A112 112 0 1 0 104 46A90 90 0 1 1 44 -104Z" c="#ffc94a" w={9} /></g>
        {/* sulur bunga bawah */}
        <path d={vine} stroke={LEAD} strokeWidth={26} fill="none" /><path d={vine} stroke="#4f9a5c" strokeWidth={13} fill="none" />
        {Array.from({length: 22}, (_, i) => { const x = 30 + i * 88, y = vy(x), u = i % 2 ? 1 : -1; return <g key={i} transform={`translate(${x} ${y}) rotate(${u * 58 + wave(t, 1, i * 0.09) * 6})`}><Pane d="M0 0C-34 -34 -34 -96 0 -132C34 -96 34 -34 0 0Z" c={['#3f9a5a', '#7cbf5a', '#2f7f6a'][i % 3]} /><path d="M0 -4V-118" stroke={LEAD} strokeWidth={5} /></g>; })}
        {[[250, 960, 1.1, '#e8485a', '#ff9a8a'], [820, 950, 0.95, '#8a5ad0', '#d3b0ff'], [1230, 985, 1.15, '#f08a2c', '#ffd070'], [1720, 930, 1.05, '#e8485a', '#ff9a8a']].map(([x, y, s, a, b], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${wave(t, 1, i * 0.23) * 8})`}>{Array.from({length: 8}, (_, k) => <g key={k} transform={`rotate(${k * 45})`}><Pane d="M0 -18C-38 -40 -34 -92 0 -112C34 -92 38 -40 0 -18Z" c={k % 2 ? (a as string) : (b as string)} /></g>)}<circle r={26} fill="#ffd84f" stroke={LEAD} strokeWidth={7} /></g>)}
        <Fly x={640} y={520} s={1.12} a={-16} k={4} ph={0} t={t} p={['#f2782c', '#ffb43c', '#e23a4e', '#ffd95a']} />
        <Fly x={1240} y={530} s={0.82} a={22} k={5} ph={0.35} t={t} p={['#2f7fe0', '#5fc6f0', '#5a4ad0', '#a9ecff']} />
        <Fly x={1735} y={690} s={0.5} a={-8} k={6} ph={0.7} t={t} p={['#c23a9a', '#ff86c0', '#7a3ac0', '#ffd0ea']} />
        <rect x={12} y={12} width={W - 24} height={H - 24} fill="none" stroke={LEAD} strokeWidth={26} />
      </svg>
    </AbsoluteFill>
  );
};
