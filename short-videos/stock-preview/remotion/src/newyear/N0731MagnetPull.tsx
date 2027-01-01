import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const md = (v: number, m = 1) => ((v % m) + m) % m;
const r = mulberry32(731);
const SPH = Array.from({length: 22}, (_, i) => ({p: i / 22, y: -360 + r() * 720, c: Math.floor(r() * 4), q: 24 + r() * 22, k: r(), tip: i % 2}));
/** Magnet ladam menarik sfera berwarna yang meluru dan melekat. */
export const N0731MagnetPull: React.FC = () => {
  const t = useT();
  const pw = 0.5 + 0.5 * wave(t, 4);
  const B = ({x, y, q, c}: any) => <g transform={`translate(${x} ${y})`}><circle r={q} fill={`url(#s${c})`} /><ellipse cx={-q * 0.34} cy={-q * 0.4} rx={q * 0.28} ry={q * 0.17} fill="#fff" opacity={0.85} transform={`rotate(-32 ${-q * 0.34} ${-q * 0.4})`} /></g>;
  const TIP = [[760, 330], [760, 750]];
  return (
    <AbsoluteFill style={{background: '#2b4fc2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><radialGradient id="g" cx="0.35" cy="0.5" r="0.9"><stop offset="0" stopColor="#5f8bff" /><stop offset="1" stopColor="#1c2f8c" /></radialGradient>{[['#ffe7a0', '#ffbe1a', '#b87400'], ['#b8fff0', '#2fd8b8', '#0c7a6c'], ['#ffd0e0', '#ff6a9c', '#a8245a'], ['#fff', '#d8e2f4', '#8fa2c8']].map((c, i) => <radialGradient key={i} id={'s' + i} cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor={c[0]} /><stop offset="0.5" stopColor={c[1]} /><stop offset="1" stopColor={c[2]} /></radialGradient>)}<linearGradient id="m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff8a80" /><stop offset="0.35" stopColor="#ef3b44" /><stop offset="1" stopColor="#9c1424" /></linearGradient><linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#a9b6cc" /></linearGradient></defs>
<rect width={W} height={H} fill="url(#g)" /><ellipse cx={480} cy={1000} rx={420} ry={34} fill="#0c1850" opacity={0.45} />
{TIP.map(([x, y], k) => [0, 1, 2, 3, 4].map((i) => { const u = md(i / 5 - t * 4); return <path key={k + '-' + i} d={`M${x + 30 + u * 330} ${y - 60 - u * 150}Q${x + 110 + u * 470} ${y} ${x + 30 + u * 330} ${y + 60 + u * 150}`} stroke="#bcd0ff" strokeWidth={10 - u * 5} fill="none" strokeLinecap="round" opacity={Math.sin(Math.PI * u) * 0.45} />; }))}
<g transform={`translate(${wave(t, 4, 0.1) * 5} ${wave(t, 2) * 6})`}><path d="M760 250H480C300 250 170 380 170 540C170 700 300 830 480 830H760V670H490C410 670 340 620 340 540C340 460 410 410 490 410H760Z" fill="#0c1850" opacity={0.35} transform="translate(20 34)" /><path d="M760 250H480C300 250 170 380 170 540C170 700 300 830 480 830H760V670H490C410 670 340 620 340 540C340 460 410 410 490 410H760Z" fill="url(#m)" /><path d="M640 250H760V410H640ZM640 670H760V830H640Z" fill="url(#w)" /><path d="M600 282H480C340 282 230 370 206 480" stroke="#fff" strokeWidth={20} fill="none" strokeLinecap="round" opacity={0.5} /><path d="M640 250V410M640 670V830" stroke="#7a0f1c" strokeWidth={5} opacity={0.4} /></g>
{[[796, 290, 34, 0], [800, 366, 40, 1], [790, 436, 26, 2], [866, 320, 30, 3], [800, 700, 38, 2], [794, 782, 36, 0], [868, 742, 32, 1], [790, 846, 24, 3]].map(([x, y, q, c], i) => <B key={i} x={x + wave(t, 12, i * 0.3) * 2} y={y + wave(t, 2) * 6} q={q} c={c} />)}
{SPH.map((s, i) => { const u = md(s.p + t * 1), v = u ** 2.4, T = TIP[s.tip], x = 1990 - (1990 - T[0] - 70) * v, y0 = 540 + s.y, y = y0 + (T[1] + s.y * 0.08 - y0) * v + wave(t, 2, s.k) * 20 * (1 - v), fd = cl((1 - u) * 24) * cl(u * 20); return <g key={i} opacity={fd}>{[1, 2, 3].map((k) => <circle key={k} cx={x + k * 26 * v * 2} cy={y + (y0 - y) * 0.04 * k} r={s.q * (1 - k * 0.2)} fill="#fff" opacity={0.1 * v * 2} />)}<B x={x} y={y} q={s.q * (1 - 0.2 * v)} c={s.c} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
