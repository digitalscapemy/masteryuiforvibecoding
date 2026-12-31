import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Manik makro: dua tali bermanik berpilin sebagai DNA atas linen; manik meluncur sepanjang tali, anak tangga daripada tiub kaca. */
const r = mulberry32(396), CX = 1210, AMP = 190, N = 30, STP = 47, PIT = 12; // 12 manik setiap pilin, simetri 180° = 6
const WV = Array.from({length: 97}, (_, i) => ({o: 0.1 + r() * 0.22, w: 1.5 + r() * 3})), LS = Array.from({length: 26}, (_, i) => ({x: 90 + r() * 640, y: 640 + r() * 400, s: 17 + r() * 13, c: i % 3, a: r() * 180}));
const Bead: React.FC<{x: number; y: number; s: number; c: number; d?: number; a?: number}> = ({x, y, s, c, d = 1, a = 0}) => <g transform={`translate(${x} ${y}) rotate(${a})`}><circle r={s} fill={`url(#b${c})`} />{c === 2 && <path d={`M${-s * 0.9} ${s * 0.1}Q0 ${s * 0.5} ${s * 0.9} ${s * 0.1}`} stroke="#c9a56b" strokeWidth={s * 0.13} fill="none" />}<circle r={s} fill="#1f140c" opacity={(1 - d) * 0.5} /><ellipse cx={-s * 0.34} cy={-s * 0.4} rx={s * 0.24} ry={s * 0.15} fill="#fff" opacity={0.9 * d} transform="rotate(-35)" /></g>;

export const D396BeadHelix: React.FC = () => {
  const t = useT(), g = t * PIT, k = Math.floor(g), f = g - k; // satu pilin penuh setiap loop
  const B = Array.from({length: N}, (_, i) => { const id = i - k, u = i + f - 3, y = -90 + u * STP * 1.0, ph = (u / PIT) * TAU * 1.0; return {id, y, ph, i}; });
  const X = (ph: number) => CX + AMP * Math.sin(ph) + 0;
  const el: {z: number; e: React.ReactNode}[] = [];
  B.forEach((b) => {
    const m = ((b.id % PIT) + PIT) % PIT, z = Math.cos(b.ph), x1 = X(b.ph), x2 = X(b.ph + Math.PI), big = m % 3 === 0, tx = 7 * wave(t, 1, b.y / 1400);
    // tali
    const dn = (b.ph + TAU / PIT), xx1 = X(dn), xx2 = X(dn + Math.PI);
    el.push({z: z - 1.2, e: <path key={`s${b.i}`} d={`M${x1 + tx} ${b.y}L${xx1 + tx} ${b.y + STP}`} stroke="#7a4a26" strokeWidth={9} strokeLinecap="round" />}, {z: -z - 1.2, e: <path key={`t${b.i}`} d={`M${x2 + tx} ${b.y}L${xx2 + tx} ${b.y + STP}`} stroke="#7a4a26" strokeWidth={9} strokeLinecap="round" />});
    // anak tangga: manik kecil setiap 2
    if (m % 2 === 0) { const w = x2 - x1; if (Math.abs(w) > 40) { const n = 7; for (let j = 1; j <= n; j++) { const q = j / (n + 1), zz = z * (1 - 2 * q); el.push({z: zz * 0.9, e: <Bead key={`r${b.i}${j}`} x={x1 + w * q + tx} y={b.y + 3} s={11.5} c={m % 4 === 0 ? (q < 0.5 ? 3 : 4) : q < 0.5 ? 2 : 1} d={0.72 + 0.28 * zz} />}); } el.push({z: -1.6, e: <path key={`w${b.i}`} d={`M${x1 + tx} ${b.y + 3}L${x2 + tx} ${b.y + 3}`} stroke="#8a7a66" strokeWidth={4} />}); } }
    el.push({z: z + 0.2, e: <Bead key={`a${b.i}`} x={x1 + tx} y={b.y} s={(big ? 31 : 25) * (1 + 0.08 * z)} c={big ? 2 : 0} d={0.7 + 0.3 * z} a={0} />}, {z: -z + 0.2, e: <Bead key={`b${b.i}`} x={x2 + tx} y={b.y} s={(big ? 31 : 25) * (1 - 0.08 * z)} c={big ? 2 : 1} d={0.7 - 0.3 * z} />});
  });
  el.sort((a, b) => a.z - b.z);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>{[['#ffd0a0', '#c9713a', '#5a2a10'], ['#a9d8f5', '#2f78b8', '#0f2f58'], ['#ffffff', '#efe3cc', '#a8946f'], ['#ffc4c4', '#c94f56', '#5f1420'], ['#c9f0dc', '#4fa58a', '#17493c']].map((c, i) => <radialGradient key={i} id={`b${i}`} cx="0.36" cy="0.3" r="0.8"><stop offset="0" stopColor={c[0]} /><stop offset="0.5" stopColor={c[1]} /><stop offset="1" stopColor={c[2]} /></radialGradient>)}<radialGradient id="li" cx="0.35" cy="0.3" r="1"><stop offset="0" stopColor="#fff" stopOpacity="0.45" /><stop offset="1" stopColor="#5a4a38" stopOpacity="0.35" /></radialGradient><radialGradient id="sh"><stop offset="0" stopColor="#2f2214" stopOpacity="0.5" /><stop offset="1" stopColor="#2f2214" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="#dccfb8" />{WV.map((w, i) => <path key={i} d={`M${i * 20} 0V${H}`} stroke={i % 2 ? '#fff8ea' : '#b5a382'} strokeWidth={w.w + 3} opacity={w.o} />)}{WV.slice(0, 55).map((w, i) => <path key={i} d={`M0 ${i * 20}H${W}`} stroke={i % 2 ? '#fff8ea' : '#b5a382'} strokeWidth={w.w + 3} opacity={w.o} />)}
      <path d="M-20 300C400 240 700 380 760 1100" stroke="#fff" strokeWidth={60} opacity={0.12} fill="none" /><path d="M20 340C420 290 670 420 720 1100" stroke="#5a4a38" strokeWidth={30} opacity={0.08} fill="none" /><rect width={W} height={H} fill="url(#li)" />
      {/* bayang heliks */}
      {B.map((b) => <g key={b.i}><ellipse cx={X(b.ph) + 34} cy={b.y + 32} rx={44} ry={34} fill="url(#sh)" /><ellipse cx={X(b.ph + Math.PI) + 34} cy={b.y + 32} rx={44} ry={34} fill="url(#sh)" /></g>)}
      <g>{el.map((e) => e.e)}</g>
      {/* mangkuk manik longgar */}
      <g transform="translate(330 880)"><ellipse cx={24} cy={30} rx={270} ry={210} fill="url(#sh)" /><circle r={196} fill="#b98552" /><circle r={176} fill="#7a4f2a" /><circle r={168} fill="#94643a" />{Array.from({length: 44}, (_, i) => { const a = i * 2.4 + 0.1 * wave(t, 1, i * 0.1), d = 24 * Math.sqrt(i); return <Bead key={i} x={Math.cos(a) * d} y={Math.sin(a) * d} s={22 + (i % 3) * 3} c={i % 5} d={0.94} a={0} />; })}<path d="M-176 -62A186 186 0 0 1 -62 -176" stroke="#ffdcae" strokeWidth={11} strokeLinecap="round" fill="none" opacity={0.7} /></g>
      {LS.slice(0, 7).map((l, i) => <g key={i}><ellipse cx={l.x + 330} cy={l.y * 0.4 + 640} rx={l.s * 1.3} ry={l.s * 0.8} fill="url(#sh)" /></g>)}
    </svg>
  );
};
