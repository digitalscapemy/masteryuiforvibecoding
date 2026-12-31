import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tingkap kaca warna: beruang menuruni bar menurun; jalur cahaya matahari menyapu kepingan dan memantul di lantai batu. */
const r = mulberry32(44), CX = 640, TOP = 330, RX = 360;
type P = {p: number[][]; h: number; s: number; l: number};
const BGP: P[] = (() => { const o: P[] = [], C = [640, 420], RR = [0, 120, 230, 350, 480, 640, 860], n = 18; for (let k = 0; k < RR.length - 1; k++) for (let i = 0; i < n; i++) { const a = (i / n) * TAU + (k % 2) * 0.17, b = ((i + 1) / n) * TAU + (k % 2) * 0.17, q = (R: number, x: number) => [C[0] + R * Math.cos(x), C[1] + R * Math.sin(x)]; o.push({p: [q(RR[k], a), q(RR[k + 1], a), q(RR[k + 1], b), q(RR[k], b)], h: k < 1 ? 46 : k < 2 ? 36 : k < 3 ? 24 : 205 + r() * 30, s: 70 + r() * 20, l: (k < 3 ? 56 : 32) + r() * 14}); } return o; })();
// beruang dari sisi menghala ke kanan, 13 keping
const B: P[] = [
  [[-250, -60], [-170, -150], [-120, -40], [-190, 40]], [[-170, -150], [-50, -190], [-30, -60], [-120, -40]], [[-50, -190], [70, -170], [60, -50], [-30, -60]], [[70, -170], [130, -130], [140, -30], [60, -50]],
  [[-190, 40], [-120, -40], [-30, -60], [-50, 60]], [[-30, -60], [60, -50], [140, -30], [110, 60], [-50, 60]], [[-250, -60], [-190, 40], [-230, 190], [-310, 190], [-280, 40]], [[-190, 40], [-50, 60], [-100, 130], [-130, 190], [-190, 190], [-200, 110]],
  [[110, 60], [140, -30], [190, 60], [210, 250], [130, 250]], [[-50, 60], [110, 60], [70, 160], [80, 250], [10, 250], [-10, 140]],
  [[130, -130], [200, -152], [272, -84], [244, 6], [140, -30]], [[176, -145], [168, -190], [202, -212], [234, -186], [226, -128]], [[272, -84], [328, -52], [326, -4], [244, 6]],
].map((p, i) => ({p: p.map(([x, y]) => [CX - 20 + x * 0.94, 560 + y * 0.94 + x * 0.1]), h: [2, 8, 356, 12, 4, 0, 350, 6, 2, 10, 14, 356, 22][i], s: 78, l: [38, 46, 40, 50, 34, 42, 32, 38, 42, 34, 48, 54, 58][i]}));
const BAR: P[] = [[280, 755], [400, 755], [520, 790], [640, 790], [760, 830], [880, 865]].flatMap(([x, y], i) => [0, 1].map((k) => ({p: [[x, y + k * 90 + (k ? 0 : 0)], [x + 120, y + k * 90], [x + 120, k ? 1000 : y + 90], [x, k ? 1000 : y + 90]], h: 42 - i * 4, s: 86, l: 58 - i * 4 - k * 9})));
const ALL = [...BGP, ...BAR, ...B], d = (p: number[][]) => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + 'Z';
const ARCH = `M${CX - RX} 980V${TOP + 60}A${RX} ${RX - 20} 0 0 1 ${CX + RX} ${TOP + 60}V980Z`;
const BR = Array.from({length: 15}, (_, j) => Array.from({length: 12}, (_, i) => ({x: i * 180 - (j % 2) * 90, y: j * 74, l: 12 + r() * 5}))).flat();
export const W024GlassBear: React.FC = () => {
  const t = useT(), sw = (x: number, y: number) => 0.5 + 0.5 * Math.sin(TAU * (t - (x + y * 0.6) / 1500));
  return (
    <AbsoluteFill style={{background: '#1b1920'}}>
      <svg width={W} height={H}>
        <defs><clipPath id="w24c"><path d={ARCH} /></clipPath><radialGradient id="w24v" cx=".34" cy=".5" r=".72"><stop offset="0" stopColor="#ffce8a" stopOpacity=".2" /><stop offset=".5" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".6" /></radialGradient>
          <linearGradient id="w24r" x1="0" y1="0" x2="1" y2=".5"><stop offset="0" stopColor="#ffd9a0" stopOpacity=".3" /><stop offset="1" stopColor="#ffd9a0" stopOpacity="0" /></linearGradient></defs>
        {BR.map((b, i) => <rect key={i} x={b.x + 3} y={b.y + 3} width={174} height={68} rx={6} fill={`hsl(268 8% ${b.l}%)`} />)}
        <path d={ARCH} fill="none" stroke="#0c0b10" strokeWidth={96} transform="translate(8 12)" opacity={0.5} /><path d={ARCH} fill="none" stroke="#55505c" strokeWidth={84} /><path d={ARCH} fill="none" stroke="#746e7c" strokeWidth={10} transform={`translate(${CX} 560) scale(1.1 1.055) translate(${-CX} -560)`} /><path d={ARCH} fill="none" stroke="#2a2730" strokeWidth={30} />
        <g clipPath="url(#w24c)">
          {ALL.map((q, i) => { const x = q.p.reduce((a, b) => a + b[0], 0) / q.p.length, y = q.p.reduce((a, b) => a + b[1], 0) / q.p.length, v = sw(x, y) ** 2; const [a, b, c] = q.p, h = sw(a[0], a[1]) ** 6; return <g key={i}><path d={d(q.p)} fill={`hsl(${q.h} ${q.s}% ${q.l * (0.78 + 0.5 * v)}%)`} stroke="#14121a" strokeWidth={i >= BGP.length ? 11 : 8} strokeLinejoin="round" /><path d={`M${a[0] * 0.75 + b[0] * 0.1 + c[0] * 0.15} ${a[1] * 0.75 + b[1] * 0.1 + c[1] * 0.15}L${a[0] * 0.3 + b[0] * 0.55 + c[0] * 0.15} ${a[1] * 0.3 + b[1] * 0.55 + c[1] * 0.15}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.1 + h * 0.5} /></g>; })}
          <circle cx={CX - 20 + 232 * 0.94} cy={560 - 88 * 0.94 + 23} r={9} fill="#ffe27a" stroke="#14121a" strokeWidth={6} />
        </g>
        <path d={ARCH} fill="none" stroke="#14121a" strokeWidth={16} />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${CX + 200} ${200 + i * 160}L1960 ${620 + i * 190}V${770 + i * 190}L${CX + 200} ${300 + i * 160}Z`} fill="url(#w24r)" opacity={0.5 + 0.4 * wave(t, 1, i * 0.12)} />)}
        {[['#e23a34', 0], ['#ffb43a', 1], ['#3f7fe0', 2], ['#e2603a', 3], ['#3aa0d8', 4]].map(([c, i]: any) => <path key={i} d={`M${1210 + i * 126} 1080l${60 + i * 6} -70h110l-${46 - i * 4} 70Z`} fill={c} opacity={0.2 + 0.2 * sw(900 + i * 120, 900)} />)}
        {Array.from({length: 30}, (_, i) => { const u = (t + i * 0.381) % 1; return <circle key={i} cx={1000 + (i * 211) % 820 + 30 * wave(t, 1, i * 0.13)} cy={980 - u * 800} r={3.6 * Math.sin(u * Math.PI)} fill="#ffe6b8" opacity={0.5} />; })}
        <rect width={W} height={H} fill="url(#w24v)" />
      </svg>
    </AbsoluteFill>
  );
};
