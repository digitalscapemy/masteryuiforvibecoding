import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

/** Papan flip-dot: cakera hitam berpusing menjadi lime dan putih, membentuk palang kemudian hati. Ruang teks kanan (cakera hitam). */
const P = 45, NX = 43, NY = 24, CX = 14, CY = 11.5;
const inC = (i: number, j: number) => { const x = Math.abs(i - CX), y = Math.abs(j - CY); return (x < 2.8 && y < 8.2) || (y < 2.8 && x < 8.2); }, inH = (i: number, j: number) => { const X = (i - CX) / 6.6, Y = -(j - CY) / 6.6 + 0.12; return (X * X + Y * Y - 1) ** 3 - X * X * Y ** 3 < 0; };
const ez = (u: number) => { const v = Math.max(0, Math.min(1, u)); return v * v * (3 - 2 * v); };
export const D494FlipDots: React.FC = () => {
  const t = (useT() + 0.26) % 1, R = P * 0.43;
  return (
    <AbsoluteFill style={{background: '#0b0c0b'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="lm" cx=".38" cy=".32" r=".9"><stop offset="0" stopColor="#efff9a" /><stop offset=".5" stopColor="#bdf21c" /><stop offset="1" stopColor="#86b800" /></radialGradient><radialGradient id="wt" cx=".38" cy=".32" r=".9"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#cfd6cf" /></radialGradient><radialGradient id="bk" cx=".36" cy=".3" r=".9"><stop offset="0" stopColor="#34382f" /><stop offset="1" stopColor="#171915" /></radialGradient><radialGradient id="gl"><stop offset="0" stopColor="#bdf21c" stopOpacity=".2" /><stop offset="1" stopColor="#bdf21c" stopOpacity="0" /></radialGradient></defs>
      {Array.from({length: NY}, (_, j) => Array.from({length: NX}, (_, i) => { const x = (i + 0.5) * P - 7, y = (j + 0.5) * P, dl = (i * 0.62 + j * 0.38) / 60, c = inC(i, j), h = inH(i, j), d = Math.hypot(i - CX, j - CY);
        // setiap cakera: jumlah keadaan hidup 0..1 mengikut fasa; riak putih lalu di antara
        const f = (a: number, b: number) => ez((t - a - dl * 0.5) / 0.045) * (1 - ez((t - b - dl * 0.5) / 0.045)); let v = 0; if (c) v += f(0.02, 0.44); if (h) v += f(0.48, 0.92 - dl * 0.5); if (c && h) v = Math.max(v, 0);
        const rp = [0.22, 0.7].map((a) => { const q = (t - a) * 90 - d; return q > 0 && q < 3.2 && d < 34 && d > 7 ? Math.sin(Math.PI * q / 3.2) * Math.max(0, 1 - d / 26) : 0; }).reduce((a, b) => Math.max(a, b), 0); const w = !c && !h && rp > v, a = Math.max(v, rp > 0.05 ? rp : 0), ang = a * Math.PI, k = Math.cos(ang), on = k < 0; return <g key={`${i}-${j}`} transform={`translate(${x.toFixed(1)} ${y})`}><rect x={-P * 0.475} y={-P * 0.475} width={P * 0.95} height={P * 0.95} rx={4} fill="#121311" /><circle r={R + 1.6} fill="#050605" /><g transform={`rotate(-45) scale(1 ${Math.max(0.05, Math.abs(k)).toFixed(3)}) rotate(45)`}><circle r={R} fill={on ? (w ? 'url(#wt)' : 'url(#lm)') : 'url(#bk)'} /></g></g>; }))}
      <circle cx={(CX + 0.5) * P - 7} cy={(CY + 0.5) * P} r={620} fill="url(#gl)" />
    </svg></AbsoluteFill>
  );
};
