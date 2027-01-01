import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Digit bitmap 5×7. */
const BM: Record<number, string[]> = {2: ['01110', '10001', '00001', '00110', '01000', '10000', '11111'], 0: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'], 8: ['01110', '10001', '10001', '01110', '10001', '10001', '01110']};
/** Sel "2028": [lajur 0..22, baris 0..6, digit]. */
const CELLS = [2, 0, 2, 8].flatMap((d, n) => BM[d].flatMap((row, j) => row.split('').flatMap((v, i) => (v === '1' ? [[n * 6 + i, j, n]] : []))));
const CW = 66, CH = 80, ENV = CELLS.map(([i, j, n], k) => ({i: i as number, j: j as number, n: n as number, a: ((i as number) * 0.6 + (j as number) * 1.3) % 20, k}));
const C = ['#ffd24a', '#ff8a6b', '#ffd24a', '#ff8a6b'];
const P = (x: number, y: number) => [180 + x * 0.985, 60 + y + x * -0.0 + 0];
/** Kabinet petak surat isometrik dengan surat terbang masuk membentuk 2028. */
export const N0713MailSorter: React.FC = () => {
  const t = useT();
  const T = md(t + 0.5), ox = 190, oy = 200;
  return (
    <AbsoluteFill style={{background: '#2f5fa0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4c86cf" /><stop offset="1" stopColor="#1f4580" /></linearGradient><linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e8c79a" /><stop offset="1" stopColor="#c99c66" /></linearGradient></defs>
<rect width={W} height={H} fill="url(#g)" /><path d="M0 900L1920 820V1080H0Z" fill="#1a3a6c" />
<g transform="matrix(1 -0.045 0 1 0 70)"><path d={`M${ox - 30} ${oy - 30}l60 -70H${ox + 23 * CW + 90}l-60 70Z`} fill="#f4dcb4" /><path d={`M${ox + 23 * CW + 30} ${oy - 30}l60 -70V${oy + 7 * CH - 40}l-60 70Z`} fill="#8f6436" /><rect x={ox - 30} y={oy - 30} width={23 * CW + 60} height={7 * CH + 60} fill="url(#w)" /><rect x={ox - 30} y={oy + 7 * CH + 30} width={23 * CW + 60} height={26} fill="#a87a48" />
  {Array.from({length: 23 * 7}, (_, k) => { const i = k % 23, j = Math.floor(k / 23), x = ox + i * CW, y = oy + j * CH; return <g key={k}><rect x={x + 4} y={y + 4} width={CW - 8} height={CH - 8} fill="#6b4522" /><path d={`M${x + 4} ${y + 4}H${x + CW - 4}L${x + CW - 14} ${y + 16}H${x + 14}V${y + CH - 14}L${x + 4} ${y + CH - 4}Z`} fill="#4a2c12" /><path d={`M${x + 4} ${y + CH - 4}L${x + 14} ${y + CH - 14}H${x + CW - 4}V${y + CH - 4}Z`} fill="#b5854e" /></g>; })}
  {ENV.map((e) => { const a0 = 0.02 + (e.a / 20) * 0.34, g = ss(a0, a0 + 0.1, T), o = ss(0.84 + (e.a / 20) * 0.06, 0.92 + (e.a / 20) * 0.06, T), x = ox + e.i * CW, y = oy + e.j * CH, v = 1 - g, dx = v * (700 - e.i * 30) + o * 0, dy = v * 620 - Math.sin(g * Math.PI) * 160 + o * 26, tp = ss(0.96, 1, g); return g > 0.01 && o < 0.99 && <g key={e.k} transform={`translate(${x + CW / 2 + dx} ${y + CH / 2 + dy}) rotate(${v * 260}) scale(${1 + v * 0.7})`} opacity={1 - o}><rect x={-27} y={-34} width={54} height={68} rx={4} fill={C[e.n]} /><path d="M-27 -34L0 -2L27 -34" fill="#fff" opacity={0.55} /><path d="M-27 -34L0 -2L27 -34M-27 34L-7 6M27 34L7 6" stroke="#8a4a1c" strokeWidth={3} fill="none" opacity={0.5} /><circle cy={2} r={7} fill="#d83c3c" opacity={tp} /></g>; })}</g>
<g transform="translate(1560 930)"><path d="M-150 -40L0 -90L150 -40V60L0 110L-150 60Z" fill="#12294e" opacity={0.5} transform="translate(10 20)" /><path d="M-150 -40L0 10V110L-150 60Z" fill="#c98f4e" /><path d="M150 -40L0 10V110L150 60Z" fill="#a8743a" /><path d="M-150 -40L0 -90L150 -40L0 10Z" fill="#5a3a18" />{[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${-80 + i * 38} ${-40 - (i % 2) * 14 + wave(t, 6, i * 0.2) * 3}) rotate(${-14 + i * 8})`}><rect x={-27} y={-40} width={54} height={60} rx={4} fill={C[i % 2]} /><path d="M-27 -40L0 -10L27 -40" fill="#fff" opacity={0.5} /></g>)}<path d="M-150 -40L0 10V60L-150 14ZM150 -40L0 10V60L150 14Z" fill="#dba761" /></g>
      </svg>
    </AbsoluteFill>
  );
};
