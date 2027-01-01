// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const col = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join()})`; };

/** kepingan kayu rak disusun atas tikar potong | kepingan bergelongsor ke tempat, lampu pin | meja kraf | atas | kayu skeumorf | hijau tikar, kayu | kanan */
export const U0546CuttingMatRack: React.FC = () => {
  const t = (useT() + 0.6) % 1;
  const X = 760, Y = 110, w = 440, h = 860, P = [[0, 0, w, 60], [0, h - 60, w, 60], [0, 60, 46, h - 120], [w - 46, 60, 46, h - 120], ...A(6, (i) => [58, 78 + i * 118, w - 116, 104])], kk = (i) => { const a = 0.05 + i * 0.045; return ss(a, a + 0.14, t) - ss(0.78 + (9 - i) * 0.008, 0.9 + (9 - i) * 0.008, t); }, OF = [[-420, -60, -12], [480, 60, 14], [-560, 120, 24], [640, -80, -20], [620, -40, 16], [-600, 40, -14], [680, 90, 22], [-540, -60, 18], [600, 30, -18], [-620, 100, 12]], WC = ['#d9a566', '#d9a566', '#c98f50', '#c98f50', '#e6bd84', '#d3995a', '#e6bd84', '#d3995a', '#e6bd84', '#d3995a'];
  return (
    <AbsoluteFill style={{background: '#2f6b57'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><pattern id="gr" width="300" height="26" patternUnits="userSpaceOnUse"><path d="M0 7Q75 2 150 8T300 7M0 19Q75 24 150 18T300 19" stroke="#7a4c1e" strokeWidth="2.4" fill="none" opacity=".28" /></pattern></defs>
        <rect width={W} height={H} fill="#a9754a" /><rect x={40} y={36} width={1840} height={1008} rx={34} fill="#3a2410" opacity={0.4} transform="translate(10 14)" /><rect x={40} y={36} width={1840} height={1008} rx={34} fill="#2f6b57" /><g stroke="#8fd0b4" strokeWidth={2} opacity={0.35}>{A(45, (i) => <path key={i} d={`M${80 + i * 40} 76V1004`} strokeWidth={i % 5 ? 1.5 : 3.5} />)}{A(24, (i) => <path key={i} d={`M80 ${76 + i * 40}H1840`} strokeWidth={i % 5 ? 1.5 : 3.5} />)}<path d="M80 1004L1008 76M560 1004L1488 76" strokeWidth={3} /></g>{A(45, (i) => <path key={i} d={`M${80 + i * 40} 76v${i % 5 ? 10 : 22}`} stroke="#d9f2e4" strokeWidth={3} opacity={0.7} />)}
        <rect x={X - 6} y={Y - 6} width={w + 12} height={h + 12} rx={10} fill="none" stroke="#d9f2e4" strokeWidth={4} strokeDasharray="14 12" opacity={0.7} />
        {P.map(([x, y, a, b], i) => { const k = kk(i), o = OF[i], z = 4 * k * (1 - k), lx = X + x + o[0] * (1 - k), ly = Y + y + o[1] * (1 - k), on = ss(0.97, 1, k); return <g key={i} transform={`translate(${lx + a / 2} ${ly + b / 2}) rotate(${o[2] * (1 - k)}) scale(${1 + 0.05 * z})`}><rect x={-a / 2} y={-b / 2} width={a} height={b} rx={7} fill="#0e2a20" opacity={0.4} transform={`translate(${6 + 16 * z} ${8 + 22 * z})`} /><rect x={-a / 2} y={-b / 2} width={a} height={b} rx={7} fill={WC[i]} /><rect x={-a / 2} y={-b / 2} width={a} height={b} rx={7} fill="url(#gr)" /><path d={`M${-a / 2 + 4} ${b / 2 - 4}V${-b / 2 + 4}H${a / 2 - 4}`} stroke="#fff3d6" strokeWidth={4} fill="none" opacity={0.6} />
          {i > 3 && <g>{A(6, (j) => <rect key={j} x={-a / 2 + 24 + j * 24} y={-26} width={12} height={52} rx={6} fill="#7a4c1e" opacity={0.75} />)}{[0, 1, 2].map((j) => <g key={j}><circle cx={54 + j * 36 + 3} cy={5} r={12} fill="#4a2c0e" opacity={0.4} /><circle cx={54 + j * 36} r={12} fill={col('#8a6a44', ['#e5484d', '#f5c02f', '#3fb27a'][j], on * (0.7 + 0.3 * wave(t, 3, i * 0.2 + j * 0.3)))} /><circle cx={50 + j * 36} cy={-4} r={4} fill="#fff" opacity={0.7} /></g>)}</g>}{i < 2 && [-a / 2 + 26, a / 2 - 26].map((q) => <circle key={q} cx={q} r={9} fill="#7a4c1e" />)}</g>; })}
        <g transform="translate(1560 560) rotate(8)"><rect x={-46} y={-400} width={92} height={760} rx={6} fill="#0e2a20" opacity={0.35} transform="translate(12 16)" /><rect x={-46} y={-400} width={92} height={760} rx={6} fill="#dfe6ea" /><rect x={-46} y={-400} width={22} height={760} fill="#b9c5cc" />{A(37, (i) => <path key={i} d={`M46 ${-390 + i * 20}h${i % 5 ? -18 : -34}`} stroke="#3d4a52" strokeWidth={3} />)}<circle cy={-366} r={12} fill="#2f6b57" /></g>
        <g transform="translate(320 820) rotate(-62)"><rect x={-26} y={-200} width={52} height={330} rx={22} fill="#0e2a20" opacity={0.35} transform="translate(14 8)" /><rect x={-26} y={-120} width={52} height={250} rx={22} fill="#f0722c" /><rect x={-14} y={-90} width={28} height={110} rx={10} fill="#3a2a20" /><path d="M-18 -120H18V-180L-18 -236Z" fill="#cfd8dd" /><path d="M-18 -144L18 -156M-18 -168L18 -180" stroke="#8b989f" strokeWidth={3} /></g>
      </svg>
    </AbsoluteFill>
  );
};
