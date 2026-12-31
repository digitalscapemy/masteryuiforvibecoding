import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cat air: pokok musim luruh yang daunnya helaian dokumen; rekod gugur satu demi satu. */
const R = mulberry32(244);
const wash = (seed: number, cx: number, cy: number, rx: number, ry: number, j: number) => { const r = mulberry32(seed), n = 24, p = Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, q = 1 + (r() - 0.5) * j * 2; return [cx + Math.cos(a) * rx * q, cy + Math.sin(a) * ry * q]; }); let d = `M${(p[0][0] + p[n - 1][0]) / 2} ${(p[0][1] + p[n - 1][1]) / 2}`; p.forEach((q, i) => { const m = p[(i + 1) % n]; d += `Q${q[0].toFixed(0)} ${q[1].toFixed(0)} ${((q[0] + m[0]) / 2).toFixed(0)} ${((q[1] + m[1]) / 2).toFixed(0)}`; }); return d + 'Z'; };
const CXX = 1290, CYY = 400;
const BLB = [[1290, 330, 330, 210], [1060, 420, 210, 150], [1520, 420, 220, 160], [1180, 250, 200, 130], [1420, 240, 210, 130], [1290, 480, 300, 120]].flatMap(([x, y, a, b], i) => [0, 1].map((k) => ({d: wash(i * 7 + k * 50 + 3, x + k * 22, y + k * 14, a * (1 - k * 0.24), b * (1 - k * 0.24), 0.16), c: ['#e88a5a', '#d9614a', '#f0b063', '#e2764e', '#c94f45', '#f2c27c'][(i + k * 2) % 6], p: i / 6})));
const LV = Array.from({length: 150}, () => { const a = R() * TAU, r = Math.sqrt(R()); return {x: CXX + Math.cos(a) * r * 440, y: CYY - 10 + Math.sin(a) * r * 260, r: R() * 360, s: 0.55 + R() * 0.55, c: Math.floor(R() * 5), p: R()}; }).sort((a, b) => a.s - b.s);
const FALL = Array.from({length: 26}, () => ({x: CXX + (R() - 0.5) * 760, y: 300 + R() * 300, p: R(), k: 1, dx: -140 - R() * 620, s: 0.7 + R() * 0.5, c: Math.floor(R() * 5), q: R(), v: R() > 0.5 ? 1 : -1}));
const GR = Array.from({length: 46}, () => ({x: 380 + R() * 1450, y: 905 + R() * 120, r: R() * 360, s: 0.6 + R() * 0.5, c: Math.floor(R() * 5)})).sort((a, b) => a.y - b.y);
const LC = ['#fff6e2', '#fbe3bd', '#f3b27a', '#e58a62', '#fffaf0'];
const Leaf: React.FC<{c: number}> = ({c}) => <g><path d="M-24 -32C-8 -36 10 -34 16 -32L26 -20C28 0 26 20 24 32C8 36 -10 34 -25 31C-28 10 -27 -12 -24 -32Z" fill={LC[c]} opacity={0.93} /><path d="M-24 -32C-8 -36 10 -34 16 -32L26 -20C28 0 26 20 24 32C8 36 -10 34 -25 31C-28 10 -27 -12 -24 -32Z" fill="none" stroke="#a8553a" strokeWidth={1.8} opacity={0.5} /><path d="M-14 -16H8M-15 -2H15M-14 12H12" stroke="#9a5a44" strokeWidth={3.4} opacity={0.55} strokeLinecap="round" /></g>;
const BG = Array.from({length: 16}, (_, i) => ({d: wash(400 + i, R() * W, R() * 780, 200 + R() * 300, 90 + R() * 160, 0.2), c: ['#bcd6d9', '#f6d8b8', '#d9e3d2', '#f3c4ac'][i % 4]}));

export const Y244PaperLeafTree: React.FC = () => {
  const t = useT(), sw = (x: number, y: number) => 12 * wave(t, 1, -x / 2600) * ((900 - y) / 700) + 4 * wave(t, 3, -x / 900);
  const br = (d: string, w: number) => <path d={d} stroke="#5d3d35" strokeWidth={w} fill="none" strokeLinecap="round" opacity={0.88} />;
  const s1 = 9 * wave(t, 1), s2 = 9 * wave(t, 1, -0.1);
  return (
    <AbsoluteFill style={{background: '#fbf4e6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#fbf4e6" />
        {BG.map((b, i) => <path key={i} d={b.d} fill={b.c} opacity={0.24} />)}
        <path d={wash(70, 400, 900, 760, 160, 0.06)} fill="#a9bfae" opacity={0.4} /><path d={wash(71, 1700, 890, 640, 150, 0.06)} fill="#9bb5ae" opacity={0.38} />
        <path d="M0 890C360 820 760 850 1290 838C1600 832 1800 860 1920 876V1080H0Z" fill="#d9b67a" opacity={0.75} /><path d="M0 940C500 880 900 930 1300 894C1600 880 1800 920 1920 930V1080H0Z" fill="#c98f58" opacity={0.5} /><path d="M0 1010C400 970 1000 1020 1920 980V1080H0Z" fill="#a86a48" opacity={0.4} />
        <path d={wash(9, 1290, 912, 380, 34, 0.1)} fill="#6b3f38" opacity={0.35} />
        {BLB.filter((_, i) => i % 2 === 0).map((b, i) => <path key={i} d={b.d} fill={b.c} opacity={0.42} transform={`translate(${8 * wave(t, 1, -b.p * 0.3)} ${3 * wave(t, 2, b.p)})`} />)}
        {/* batang dan dahan */}
        <path d={`M1210 912C1250 860 1256 780 1262 700C1264 620 ${1250 + s1 * 0.4} 560 ${1240 + s1} 470L${1300 + s1} 470C1312 560 1318 640 1326 710C1334 790 1346 860 1392 912C1340 896 1330 906 1300 912C1270 900 1246 904 1210 912Z`} fill="#6b483c" opacity={0.92} /><path d={`M1286 900C1290 800 1296 660 ${1284 + s1 * 0.6} 500`} stroke="#3f2a28" strokeWidth={15} fill="none" opacity={0.45} /><path d={`M1252 880C1268 800 1272 700 ${1262 + s1 * 0.5} 560`} stroke="#b98a68" strokeWidth={9} fill="none" opacity={0.6} />
        {br(`M1272 640C1220 560 ${1150 + s2} 520 ${1050 + s2} 440`, 27)}{br(`M1300 610C1370 540 ${1430 + s2} 500 ${1530 + s2} 420`, 25)}{br(`M1270 520C1260 440 ${1220 + s1} 360 ${1160 + s1} 260`, 21)}{br(`M1294 520C1320 430 ${1370 + s1} 340 ${1430 + s1} 230`, 21)}{br(`M${1150 + s2} 520C1120 500 ${1060 + s2} 520 ${980 + s2} 510`, 13)}{br(`M${1430 + s2} 500C1480 500 ${1540 + s2} 530 ${1610 + s2} 510`, 13)}
        {BLB.filter((_, i) => i % 2).map((b, i) => <path key={i} d={b.d} fill={b.c} opacity={0.3} transform={`translate(${11 * wave(t, 1, -b.p * 0.3)} ${4 * wave(t, 2, b.p)})`} />)}
        {LV.map((l, i) => <g key={i} transform={`translate(${l.x + sw(l.x, l.y)} ${l.y}) rotate(${l.r + 11 * wave(t, 3, l.p)}) scale(${l.s})`}><Leaf c={l.c} /></g>)}
        {GR.map((l, i) => <g key={i} transform={`translate(${l.x} ${l.y}) scale(${l.s} ${l.s * 0.5}) rotate(${l.r})`}><Leaf c={l.c} /></g>)}
        {FALL.map((f, i) => { const u = (f.p + t * f.k) % 1, x = f.x + f.dx * u + 70 * Math.sin(TAU * (u * 2.5 + f.q)), y = f.y + (980 - f.y) * (0.3 * u + 0.7 * u * u), s = f.s * Math.min(1, u * 8, (1 - u) * 9), fl = Math.cos(TAU * (u * 3 + f.q)); return <g key={i} transform={`translate(${x} ${y}) rotate(${f.q * 360 + 220 * f.v * u + 28 * Math.sin(TAU * (u * 2.5 + f.q))}) scale(${s} ${s * (0.4 + 0.6 * Math.abs(fl))})`}><Leaf c={f.c} /></g>; })}
        {Array.from({length: 44}, (_, i) => <circle key={i} cx={(i * 433) % 1920} cy={(i * 271) % 1000} r={2 + (i % 5) * 1.7} fill={['#e2764e', '#f0b063', '#8fb0ae'][i % 3]} opacity={0.22} />)}
      </svg>
    </AbsoluteFill>
  );
};
