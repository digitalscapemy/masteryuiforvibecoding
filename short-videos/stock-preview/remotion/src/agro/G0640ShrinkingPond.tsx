import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const pa = (p: number[][], z = 'Z') => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + z;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Gelang kontur: tepi kolam organik mengecut melalui gelang paras, kemudian penuh semula. */
const CX = 860, CY = 560, r = mulberry32(72), NR = 13;
const rad = (a: number, k: number) => (70 + 400 * k) * (1 + 0.2 * Math.sin(2 * a + 0.6) + 0.1 * Math.sin(3 * a + 2) * (0.4 + k) + 0.06 * Math.sin(5 * a + 1 + k * 2) + 0.03 * Math.sin(9 * a + k * 5));
const ring = (k: number, w = 0, t = 0) => pa(R(96, (i) => { const a = (i / 96) * TAU, q = rad(a, k) + w * Math.sin(a * 11 + TAU * 2 * t); return [CX + Math.cos(a) * q * 1.32, CY + Math.sin(a) * q * 0.86]; }));
const CK = R(150, () => { const a = r() * TAU, k = 0.95 + r() * 1.5, q = rad(a, 1) * k; let x = CX + Math.cos(a) * q * 1.32, y = CY + Math.sin(a) * q * 0.86, b = r() * TAU, d = `M${x.toFixed(0)} ${y.toFixed(0)}`; for (let i = 0; i < 4; i++) { b += (r() - 0.5) * 1.8; x += Math.cos(b) * 30; y += Math.sin(b) * 30; d += `L${x.toFixed(0)} ${y.toFixed(0)}`; } return d; });
const SH = R(90, () => { const a = r() * TAU, q = rad(a, 1) * (1.22 + r() * 1.3); return {x: CX + Math.cos(a) * q * 1.32, y: CY + Math.sin(a) * q * 0.86, s: 9 + r() * 22}; }).filter((p) => p.x > -30 && p.x < 1960 && p.y > -30 && p.y < 1110);
export const G0640ShrinkingPond: React.FC = () => {
  const t = useT();
  const k = 0.5 + 0.46 * Math.cos(TAU * t);
  return (
    <Sv bg="#c98f5c">
      <defs><G id="b" r c={['#e9d2ad', '#d6a672', '#a8663a']} u="0.45 0.5 0.75" /><G id="wa" r c={['#0d5f7a', '#1f9aa8 1 .6', '#7fe0d2']} u="0.5 0.5 0.55" /></defs>
      <rect width={W} height={H} fill="url(#b)" />
      {CK.map((d, i) => <path key={i} d={d} fill="none" stroke="#7d4424" strokeWidth={3.4} strokeLinejoin="round" opacity={0.4} />)}
      {R(4, (i) => <path key={i} d={ring(1.32 - i * 0.09)} fill={['#d9b488', '#e6c9a0', '#efdcba', '#f7ecd6'][i]} stroke="#a8764a" strokeWidth={2.5} />)}
      {R(NR, (i) => { const q = 1 - i / NR, wet = ss(0.12, 0, Math.abs(q - k) - 0.02); return <g key={i}><path d={ring(q)} fill={i % 2 ? '#fbf6ea' : '#eadfc8'} stroke="#9a7a58" strokeWidth={2.6} /><path d={ring(q)} fill="#7a5a3c" opacity={q > k ? 0.42 * wet : 0} /></g>; })}
      {R(70, (i) => { const a = i * 2.4, q = rad(a, fr(i * 0.618)) ; return <circle key={i} cx={CX + Math.cos(a) * q * 1.32} cy={CY + Math.sin(a) * q * 0.86} r={3 + (i % 4)} fill="#b9946a" opacity={0.5} />; })}
      <path d={ring(k + 0.02, 2, t)} fill="#5f4630" opacity={0.35} /><path d={ring(k, 2.4, t)} fill="url(#wa)" /><clipPath id="w"><path d={ring(k, 2.4, t)} /></clipPath>
      <g clipPath="url(#w)">{R(7, (i) => { const u = (i + fr(t * 3)) / 7; return <path key={i} d={ring(k * u, 3, t)} fill="none" stroke="#c9fff2" strokeWidth={4} strokeDasharray="44 50" opacity={0.55 * hp(u)} />; })}{R(16, (i) => <path key={i} d={`M${CX - 420 + ((i * 167) % 840)} ${CY - 230 + ((i * 89) % 460)}q22 -9 44 0`} stroke="#eafffa" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.3 + 0.3 * wave(t, 3, i * 0.17)} />)}</g>
      <path d={ring(k, 2.4, t)} fill="none" stroke="#eafff8" strokeWidth={7} />
      {/* jeti terdampar */}
      <g transform={`translate(${CX + 560} ${CY - 70}) rotate(14)`}><path d="M-210 14H70V44H-210Z" fill="#5a341c" opacity={0.4} /><rect x={-216} y={-16} width={290} height={34} fill="#9a6338" />{R(12, (i) => <path key={i} d={`M${-204 + i * 24} -16V18`} stroke="#5f3a1e" strokeWidth={4} />)}{[-190, -80, 30].map((x) => <g key={x}><circle cx={x} cy={-18} r={8} fill="#4a2a16" /><circle cx={x} cy={20} r={8} fill="#4a2a16" /></g>)}</g>
      {(() => { const a = 2.7, q = rad(a, k) * 0.84; return <g transform={`translate(${CX + Math.cos(a) * q * 1.32} ${CY + Math.sin(a) * q * 0.86}) rotate(${-36 + 8 * wave(t, 2)}) scale(${0.95})`}><path d="M6 -48Q36 0 12 52H-8Q-26 0 6 -48Z" fill="#3a2414" opacity={0.3} /><path d="M0 -54Q28 -6 16 46H-16Q-28 -6 0 -54Z" fill="#e8593a" stroke="#7a2415" strokeWidth={4} /><path d="M0 -36Q16 -2 9 36H-9Q-16 -2 0 -36Z" fill="#f7d9a8" /><path d="M-13 4H13M-11 24H11" stroke="#7a2415" strokeWidth={5} /></g>; })()}
      {SH.map((s, i) => <g key={i} transform={`translate(${s.x} ${s.y})`}><ellipse cx={s.s * 0.5} cy={s.s * 0.5} rx={s.s} ry={s.s * 0.8} fill="#6b3a1e" opacity={0.3} />{R(5, (q) => <circle key={q} cx={Math.cos(q * 1.257 + i) * s.s * 0.5} cy={Math.sin(q * 1.257 + i) * s.s * 0.5} r={s.s * 0.5} fill={['#7d8a4a', '#96a25a', '#66743c'][(q + i) % 3]} />)}</g>)}
    </Sv>
  );
};
