import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (v: number) => ((v % 1) + 1) % 1;
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Titik bintang: n bucu, jejari luar/dalam, putaran rad. */
const star = (x: number, y: number, r: number, q: number, n = 5, a = 0) => N(n * 2).map((i) => { const w = a - Math.PI / 2 + (i * Math.PI) / n, k = i % 2 ? q : r; return [x + k * Math.cos(w), y + k * Math.sin(w)]; });
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;

/** kotak dalam kotak tanpa penghujung | zum masuk berterusan | terowong kotak | tepat atas | zum rekursif | merah, emas, hijau | tengah */
export const X0291InfiniteGiftBoxes: React.FC = () => {
  const t = useT();
  const Q = 1.9, n = 9, cs = [['#c8202f', '#f2c14e'], ['#1f7a55', '#fff3df'], ['#f2c14e', '#c8202f'], ['#fff3df', '#1f7a55']], z = fr(t * 4);
  return <Sv bg="#7a0f1c">{N(n).map((i) => { const k = i - 2, s = Math.pow(Q, 4.6 - k + z), idx = (i + Math.floor(t * 4)) % 4, [c, r] = cs[idx], a = (k - z) * 14, in0 = 1 / Q; if (s > 40) return null; return <g key={i} transform={`translate(960 540) rotate(${a}) scale(${s * 0.36})`}>
      <rect x={-112} y={-112} width={224} height={224} fill="#1a0508" opacity={0.3} transform="translate(5 7)" /><rect x={-110} y={-110} width={220} height={220} fill={c} /><path d="M-110 -110H110L64 -64H-64Z" fill="#fff" opacity={0.18} /><path d="M110 -110V110L64 64V-64Z" fill="#000" opacity={0.12} /><path d="M-110 110H110L64 64H-64Z" fill="#000" opacity={0.26} /><path d="M-110 -110V110L-64 64V-64Z" fill="#000" opacity={0.05} />
      <path d="M-16 -110H16L9 -64H-9ZM-16 110H16L9 64H-9ZM-110 -16V16L-64 9V-9ZM110 -16V16L64 9V-9Z" fill={r} />{N(12).map((q) => <g key={q} transform={rot(Math.floor(q / 3) * 90)}><path d={q % 3 === 1 ? 'M0 0' : P(star((q % 3 - 1) * 58, -88, 8, 3.6, 5))} fill={r} /></g>)}<rect x={-64} y={-64} width={128} height={128} fill="#1a0508" opacity={0.55} /><rect x={-110} y={-110} width={220} height={220} fill="none" stroke="#fff" strokeWidth={1.6} opacity={0.4} /></g>; })}
    <circle cx={960} cy={540} r={60} fill="#fff6d8" opacity={0.12 + 0.05 * wave(t, 4)} />
  </Sv>;
};
