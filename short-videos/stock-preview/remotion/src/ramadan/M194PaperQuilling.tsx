import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Paper quilling: jalur kertas bergulung rapat dan mengendur bergelombang, membentuk bulan sabit dan bunga timbul. */
const CX = 700, CY = 545;
type C = {x: number; y: number; r: number; c: string; a: number; p: number; dir: number; tear?: number};
const PAL = ['#f7b733', '#fbd05f', '#f58f3c', '#ffdf8f'];
const COILS: C[] = (() => { const r = mulberry32(17), o: C[] = [], inside = (x: number, y: number, q: number) => Math.hypot(x, y) < 368 - q && Math.hypot(x - 128, y + 62) > 308 + q; let tries = 0; for (const q of [42, 34, 26, 19, 13]) for (let k = 0; k < 5000; k++) { tries++; const x = (r() * 2 - 1) * 370, y = (r() * 2 - 1) * 370; if (!inside(x, y, q)) continue; if (o.every((c) => Math.hypot(c.x - x, c.y - y) > c.r + q + 1.5)) o.push({x, y, r: q, c: PAL[Math.floor(r() * 4)], a: r() * TAU, p: (Math.atan2(y, x) / TAU + 1) % 1, dir: r() > 0.5 ? 1 : -1}); } return o; })();
const coil = (c: C, k: number) => { const turns = 1.6 + k * (1.6 + c.r / 13), n = Math.round(24 + turns * 14); let d = ''; for (let i = 0; i <= n; i++) { const p = i / n, a = c.a + c.dir * p * turns * TAU, q = c.r * (1 - p * (0.55 + 0.38 * k)), z = c.tear ? 1 + c.tear * Math.pow(Math.max(0, Math.cos(a)), 8) * (1 - p * 0.4) : 1; d += `${i ? 'L' : 'M'}${(Math.cos(a) * q * z).toFixed(1)} ${(Math.sin(a) * q * (c.tear ? 0.72 : 1)).toFixed(1)}`; } return d; };
const Q: React.FC<{d: string; c: string; w?: number}> = ({d, c, w = 5.5}) => <><path d={d} stroke="#6b4a52" strokeOpacity={0.26} strokeWidth={w + 2} fill="none" transform="translate(7 10)" /><path d={d} stroke="#3a2030" strokeOpacity={0.3} strokeWidth={w} fill="none" transform="translate(1.6 2.4)" /><path d={d} stroke={c} strokeWidth={w} fill="none" /><path d={d} stroke="#fff" strokeOpacity={0.45} strokeWidth={1.5} fill="none" transform="translate(-1 -1.2)" /></>;
const FLW: {x: number; y: number; s: number; c: string[]; n: number}[] = [{x: 872, y: 470, s: 1.12, c: ['#f0567e', '#ff9ab4'], n: 8}, {x: 1010, y: 690, s: 0.82, c: ['#4aa7d8', '#a2dcf5'], n: 7}, {x: 1050, y: 340, s: 0.72, c: ['#9a6bd0', '#d2b4f2'], n: 7}];

export const M194PaperQuilling: React.FC = () => {
  const t = useT(), k = (p: number) => 0.5 + 0.5 * Math.cos(TAU * (t - p));
  return (
    <AbsoluteFill style={{background: '#fdf6f0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#f6dfd8" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect x={44} y={44} width={W - 88} height={H - 88} fill="none" stroke="#f2c9c0" strokeWidth={5} /><rect x={62} y={62} width={W - 124} height={H - 124} fill="none" stroke="#f2c9c0" strokeWidth={2} />
        <g transform={`translate(${CX} ${CY})`}>
          <Q d="M104.7 -361.1A376 376 0 1 0 348.3 141.7A300 300 0 1 1 104.7 -361.1Z" c="#e2882a" w={9} />
          {COILS.map((c, i) => <g key={i} transform={`translate(${c.x} ${c.y})`}><Q d={coil(c, k(c.p))} c={c.c} w={c.r > 24 ? 5.5 : 4.2} /></g>)}
        </g>
        {/* tangkai + daun */}
        <Q d={`M872 470C940 560 960 620 1010 690M872 470C930 420 990 380 1050 340M1010 690C1080 740 1130 790 1120 860M1050 340C1120 300 1150 250 1140 190`} c="#5fae6b" w={6} />
        {[[950, 602, 20, 0.1], [936, 590, 150, 0.3], [970, 400, -100, 0.5], [1088, 770, -30, 0.2], [1112, 800, 120, 0.7], [1118, 278, 20, 0.6], [1132, 262, -140, 0.9]].map(([x, y, a, p], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a}) translate(30 0)`}><Q d={coil({x: 0, y: 0, r: 26, c: '', a: 0, p, dir: i % 2 ? 1 : -1, tear: 0.75}, k(p))} c={i % 2 ? '#7cc487' : '#4d9a5c'} w={4.6} /></g>)}
        {FLW.map((f, j) => <g key={j} transform={`translate(${f.x} ${f.y}) rotate(${wave(t, 1, j / 3) * 9}) scale(${f.s})`}>{Array.from({length: f.n}, (_, i) => <g key={i} transform={`rotate(${(i * 360) / f.n}) translate(74 0)`}><Q d={coil({x: 0, y: 0, r: 35, c: '', a: 0, p: 0, dir: 1, tear: 0.5}, k(i / f.n + j * 0.2))} c={f.c[i % 2]} /></g>)}<Q d={coil({x: 0, y: 0, r: 28, c: '', a: 1, p: 0, dir: -1}, 0.55 + 0.45 * k(j / 3))} c="#f7b733" /></g>)}
        {/* bintang gulung kecil kanan */}
        {[[1330, 210, 26], [1500, 880, 24], [1680, 200, 20], [1780, 760, 28]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${wave(t, 1, i / 4) * 20})`}><Q d={coil({x: 0, y: 0, r, c: '', a: 0, p: 0, dir: 1}, k(i / 4))} c={['#f0567e', '#4aa7d8', '#f7b733', '#7cc487'][i]} w={4.6} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
