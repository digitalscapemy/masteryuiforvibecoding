import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** kompas loyang, bingkai berayun, jarum tetap | bingkai putar */
const R = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
/** Lengkung licin (Catmull-Rom) melalui titik. */
const sm = (p: number[][], z = false) => {
  const n = p.length, g = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; }
  return d + (z ? 'Z' : '');
};
const blob = (x: number, y: number, rx: number, ry: number, seed: number, amp = 0.12, t = 0, n = 9) => { const r = mulberry32(seed); return sm(Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, k = 1 + amp * ((r() - 0.5) * 2 + wave(t, 1, r()) * 0.6); return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; }), true); };
const Bg: React.FC<{c: string[]; r?: [number, number, number]; id?: string; a?: number}> = ({c, r, id = 'bg', a = 0}) => (
  <>
    <defs>{r ? <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={r[0]} cy={r[1]} r={r[2]}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>
      : <linearGradient id={id} x1={0} y1={0} x2={a} y2={1}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>}</defs>
    <rect x={-5} y={-5} width={W + 10} height={H + 10} fill={`url(#${id})`} />
  </>
);
/** Bayang sentuh lembut. */
const Sd: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.4, c = '#000000'}) => {
  const id = `s${c.slice(1)}`;
  return <><defs><radialGradient id={id}><stop offset={0} stopColor={c} /><stop offset={0.5} stopColor={c} stopOpacity={0.55} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} opacity={o} /></>;
};
/** Tekstur butir kertas statik. */
const Gr: React.FC<{n?: number; c?: string; o?: number; s?: number}> = ({n = 420, c = '#000000', o = 0.07, s = 91}) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) d += `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}l${(1 + r() * 4).toFixed(1)} ${(r() * 3 - 1.5).toFixed(1)}`; return <path d={d} stroke={c} strokeWidth={2.4} strokeLinecap="round" opacity={o} fill="none" />; };

const CT = R(9, 7, (r, i) => ({x: 150 + i * 260 + r() * 120, y: 150 + r() * 780, r: 150 + r() * 190, s: 10 + i}));
const S0: React.FC = () => {
  const t = useT();
const CX = 1250 + 10 * wave(t, 1), CY = 540 + 8 * wave(t, 1, 0.25), a = 360 * t, tx = 12 * wave(t, 2), ty = 9 * wave(t, 2, 0.25), nd = -28 + 3.5 * wave(t, 5) * (0.5 + 0.5 * wave(t, 1));
return <>
  <Bg c={['#f2e2bd', '#e6cf9f', '#c9a869']} r={[1000, 460, 1300]} /><g fill="none" stroke="#a8824a" strokeWidth={4} opacity={0.55}>{CT.map((q, i) => N(3).map((j) => <path key={`${i}${j}`} d={blob(q.x, q.y, q.r * (1 - j * 0.27), q.r * 0.7 * (1 - j * 0.27), q.s, 0.3, 0, 12)} />))}</g><path d="M0 760Q260 690 420 790T760 700" stroke="#a8442a" strokeWidth={9} strokeDasharray="26 20" fill="none" /><path d="M736 676l46 46m0 -46l-46 46" stroke="#a8442a" strokeWidth={13} strokeLinecap="round" /><path d={N(9).map((i) => `M${i * 240} 0V1080`).join('') + N(5).map((i) => `M0 ${i * 240 + 60}H1920`).join('')} stroke="#a8824a" strokeWidth={2} opacity={0.4} /><Gr c="#6a4a1e" o={0.18} n={900} />
  <Sd x={CX + 40} y={CY + 60} rx={520} ry={490} c="#3a2208" o={0.75} />
  <defs><linearGradient id="br" x1={0} y1={0} x2={1} y2={1}><stop offset={0} stopColor="#fff0bd" /><stop offset={0.3} stopColor="#d9a441" /><stop offset={0.6} stopColor="#8f6420" /><stop offset={1} stopColor="#e9bd62" /></linearGradient><radialGradient id="fc" cx={0.4} cy={0.35} r={0.8}><stop offset={0} stopColor="#fffaf0" /><stop offset={1} stopColor="#e3d2ac" /></radialGradient></defs>
  <g transform={`translate(${CX} ${CY - 440}) rotate(${7 * wave(t, 2)})`}><circle cy={-30} r={52} fill="none" stroke="url(#br)" strokeWidth={20} /></g><rect x={CX - 36} y={CY - 450} width={72} height={70} rx={14} fill="url(#br)" />
  <circle cx={CX} cy={CY} r={402} fill="url(#br)" /><circle cx={CX} cy={CY} r={372} fill="#6a4712" /><circle cx={CX} cy={CY} r={362} fill="url(#br)" /><circle cx={CX} cy={CY} r={326} fill="#3a2808" /><g transform={`translate(${tx} ${ty})`}><circle cx={CX} cy={CY} r={318} fill="url(#fc)" />
    <g transform={`rotate(${a} ${CX} ${CY})`}>{N(72).map((i) => <path key={i} d={`M${CX} ${CY - 300}V${CY - (i % 6 ? 284 : i % 18 ? 270 : 256)}`} stroke={i % 18 ? '#4a3a1e' : '#a8342a'} strokeWidth={i % 6 ? 3 : 7} transform={`rotate(${i * 5} ${CX} ${CY})`} />)}{N(8).map((i) => <g key={i} transform={`rotate(${i * 45} ${CX} ${CY})`}><path d={`M${CX} ${CY - (i % 2 ? 150 : 232)}L${CX + 34} ${CY - 40}L${CX} ${CY}Z`} fill={i % 2 ? '#c9b07a' : '#1f5f66'} /><path d={`M${CX} ${CY - (i % 2 ? 150 : 232)}L${CX - 34} ${CY - 40}L${CX} ${CY}Z`} fill={i % 2 ? '#e0cc9c' : '#3f9a9e'} /></g>)}<circle cx={CX} cy={CY} r={190} fill="none" stroke="#8a7040" strokeWidth={3} /></g>
    <g transform={`rotate(${nd} ${CX} ${CY})`}><path d={`M${CX + 9} ${CY - 246}L${CX + 41} ${CY + 14}L${CX + 9} ${CY + 260}L${CX - 23} ${CY + 14}Z`} fill="#2a1a04" opacity={0.3} /><path d={`M${CX} ${CY - 258}L${CX + 32} ${CY}H${CX - 32}Z`} fill="#d8362a" /><path d={`M${CX} ${CY - 258}L${CX} ${CY}H${CX - 32}Z`} fill="#ff6a55" /><path d={`M${CX} ${CY + 246}L${CX + 32} ${CY}H${CX - 32}Z`} fill="#c3ccd2" /><path d={`M${CX} ${CY + 246}L${CX} ${CY}H${CX - 32}Z`} fill="#f2f6f8" /></g><circle cx={CX} cy={CY} r={27} fill="url(#br)" /><circle cx={CX - 6} cy={CY - 7} r={8} fill="#fff8de" /></g>
  <path d={`M${CX - 250 + tx * 2} ${CY - 90}A280 280 0 0 1 ${CX + 20 + tx * 2} ${CY - 274}Q${CX - 120 + tx * 2} ${CY - 190} ${CX - 250 + tx * 2} ${CY - 90}Z`} fill="#fff" opacity={0.3} /><circle cx={CX} cy={CY} r={322} fill="none" stroke="#fff" strokeWidth={5} opacity={0.35} />
</>;
};

export const Z0752SteadyNeedle: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
