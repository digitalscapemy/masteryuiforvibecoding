import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Rumah teduh orkid vanda: bakul kayu bergantung, akar udara berayun, kabus disembur berkala. */
const PET = 'M0 0C-34 -14 -52 -52 -42 -84C-32 -112 32 -112 42 -84C52 -52 34 -14 0 0Z';
const Fl: React.FC<{x: number; y: number; s: number; r: number; c: number; t: number; p: number}> = ({x, y, s, r, c, t, p}) => { const [a, b, d] = [['#e0409a', '#ff8cc6', '#7d1258'], ['#8a5ad6', '#c5a4ff', '#4a2494'], ['#ff7a4d', '#ffc08c', '#a8330f']][c]; return (
  <g transform={`translate(${x} ${y}) rotate(${r + wave(t, 2, p) * 4}) scale(${s})`}>{[180, 128, -128, 58, -58].map((q, i) => <g key={i} transform={`rotate(${q})${i ? '' : ''}`}><path d={PET} fill={i === 0 ? a : i < 3 ? a : b} transform={i > 2 ? 'scale(1.1)' : ''} /><path d="M0 -8V-80M-9 -12Q-24 -44 -22 -80M9 -12Q24 -44 22 -80M-4 -10Q-12 -50 -11 -90M4 -10Q12 -50 11 -90" stroke={d} strokeWidth={2.6} fill="none" opacity={0.55} /></g>)}
    <path d="M-14 -4C-26 14 -18 40 0 46C18 40 26 14 14 -4Z" fill={d} /><path d="M-9 -12C-12 4 12 4 9 -12C6 -22 -6 -22 -9 -12Z" fill="#fff4d0" /><circle cy={22} r={5} fill="#ffd34d" /></g>
); };
type B = {x: number; y: number; s: number; c: number; p: number; z: number};
const BK: B[] = [{x: 1010, y: 350, s: 0.52, c: 1, p: 0.6, z: 0}, {x: 1270, y: 290, s: 0.55, c: 2, p: 0.2, z: 0}, {x: 1560, y: 330, s: 0.52, c: 0, p: 0.85, z: 0}, {x: 1840, y: 310, s: 0.55, c: 1, p: 0.4, z: 0}, {x: 1130, y: 590, s: 0.98, c: 0, p: 0, z: 1}, {x: 1640, y: 540, s: 1.06, c: 1, p: 0.35, z: 1}];
const ROOT = Array.from({length: 6}, (_, k) => { const r = mulberry32(k * 9 + 4); return Array.from({length: 17}, () => ({x: (r() - 0.5) * 170, l: 210 + r() * 330, b: (r() - 0.5) * 130, w: 4 + r() * 5, p: r(), g: r()})); });
const LEAVES = [-78, 74, -58, 56, -92, 94, -38, 34];
const Basket: React.FC<{b: B; i: number; t: number}> = ({b, i, t}) => { const a = wave(t, 1, b.p) * 2.6; return (
  <g transform={`translate(${b.x} -20) rotate(${a})`}><g transform={`translate(0 ${b.y + 20}) scale(${b.s})`}>
    <path d={`M0 ${(-b.y - 40) / b.s}V-300M0 -300L-104 0M0 -300L104 0M0 -300L-40 -20M0 -300L40 -20`} stroke="#c9b691" strokeWidth={4} fill="none" /><circle cy={-300} r={9} fill="none" stroke="#c9b691" strokeWidth={5} />
    {ROOT[i].map((q, k) => { const s1 = wave(t, 1, b.p + 0.12 + q.p * 0.12) * 16, s2 = wave(t, 1, b.p + 0.22 + q.p * 0.14) * 42; const d = `M${q.x * 0.8} 50C${q.x} ${q.l * 0.4} ${q.x + q.b * 0.5 + s1} ${q.l * 0.6} ${q.x + q.b + s2} ${q.l + 60}`; return <g key={k} fill="none" strokeLinecap="round"><path d={d} stroke={q.g > 0.5 ? '#9fb6a0' : '#c9d2bd'} strokeWidth={q.w} /><path d={d} stroke="#fff" strokeWidth={q.w * 0.3} opacity={0.5} transform="translate(-1.5 0)" /><path d={`M${q.x + q.b + s2} ${q.l + 60}l${s2 * 0.12} 16`} stroke="#7dbb52" strokeWidth={q.w} /></g>; })}
    {LEAVES.map((q, k) => <g key={k} transform={`translate(0 ${-20 - (k >> 1) * 30}) rotate(${q + wave(t, 1, k * 0.11) * 2.4})`}><path d="M-15 0C-24 -90 -20 -190 6 -286C26 -190 24 -90 15 0Z" fill={k % 2 ? '#2c7a45' : '#3f9a52'} /><path d="M0 -4C-4 -90 -2 -190 6 -270" stroke="#a9db7c" strokeWidth={4} fill="none" opacity={0.6} /></g>)}
    {[-1, 1].map((d) => { const sw = wave(t, 1, b.p + (d > 0 ? 0.1 : 0.2)) * 8; return <g key={d}><path d={`M0 -70C${d * 40} -200 ${d * 110 + sw} -270 ${d * 236 + sw} -232`} stroke="#5c8a3e" strokeWidth={8} fill="none" strokeLinecap="round" />{[[42, -176, 0.72], [92, -238, 0.86], [152, -262, 0.94], [214, -238, 0.8], [130, -186, 0.76], [58, -258, 0.62]].map(([x, y, s], k) => <Fl key={k} x={d * x + sw * (x / 236)} y={y} s={s} r={d * (k * 9 - 12)} c={b.c} t={t} p={b.p + k * 0.13} />)}</g>; })}
    {[0, 1, 2].map((k) => <g key={k}><rect x={-112 + k * 5} y={-8 + k * 26} width={224 - k * 10} height={18} rx={3} fill={['#a8693a', '#8d5329', '#a8693a'][k]} /><rect x={-112 + k * 5} y={-8 + k * 26} width={224 - k * 10} height={5} rx={2} fill="#d99a62" /></g>)}{[-94, -32, 32, 94].map((x) => <rect key={x} x={x - 8} y={-16} width={16} height={86} rx={3} fill="#6d3d1d" />)}
    {Array.from({length: 11}, (_, k) => <path key={k} d={`M${-90 + k * 18} -8q${(k % 3 - 1) * 9} -14 ${(k % 2 ? 5 : -5)} -24`} stroke="#7a4a2a" strokeWidth={5} fill="none" strokeLinecap="round" />)}
  </g></g>
); };
const mist = (() => { const r = mulberry32(81); return Array.from({length: 150}, () => ({n: Math.floor(r() * 3), a: (r() - 0.5) * 1.15, d: 240 + r() * 460, p: r(), s: 1.4 + r() * 3.4})); })();
const palm = (() => { const r = mulberry32(6); return Array.from({length: 24}, (_, i) => ({x: r() * W, y: 760 + r() * 320, s: 0.8 + r() * 0.9, p: r(), z: i % 2})); })();

export const F192OrchidNursery: React.FC = () => {
  const t = useT(), NZ = [900, 1390, 1880];
  const Bush: React.FC<{z: number; c: string}> = ({z, c}) => <g>{palm.filter((q) => q.z === z).map((q, i) => <g key={i} transform={`translate(${q.x} ${q.y + z * 250}) scale(${q.s})`}>{[-74, -46, -20, 6, 32, 60].map((a, k) => <g key={k} transform={`rotate(${a + wave(t, 1, q.p + k * 0.05) * 3})`}><path d="M0 0C-16 -90 -10 -190 0 -280C10 -190 16 -90 0 0Z" fill={c} />{Array.from({length: 8}, (_, m) => <path key={m} d={`M0 ${-50 - m * 26}L-42 ${-84 - m * 25}M0 ${-50 - m * 26}L42 ${-84 - m * 25}`} stroke={c} strokeWidth={11} strokeLinecap="round" />)}</g>)}</g>)}</g>;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#0e3b33" /><stop offset="0.5" stopColor="#1b6450" /><stop offset="1" stopColor="#0b2d28" /></linearGradient><radialGradient id="gl"><stop offset="0" stopColor="#c9f3cf" stopOpacity="0.6" /><stop offset="1" stopColor="#c9f3cf" stopOpacity="0" /></radialGradient><radialGradient id="ft"><stop offset="0" stopColor="#eafff6" stopOpacity="0.38" /><stop offset="1" stopColor="#eafff6" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" /><ellipse cx={1330} cy={430} rx={860} ry={560} fill="url(#gl)" />
        {Array.from({length: 26}, (_, i) => <path key={i} d={`M${i * 90 - 260} -20L${i * 90 + 60} ${H + 20}`} stroke="#d7f5d8" strokeWidth={i % 3 ? 10 : 24} opacity={0.045 + 0.025 * wave(t, 1, i * 0.17)} />)}
        <Bush z={0} c="#1a5a48" />
        {[60, 96].map((y, i) => <rect key={i} y={y} width={W} height={i ? 5 : 10} fill="#0a2722" />)}
        {BK.map((b, i) => (b.z ? null : <g key={i} opacity={0.62}><Basket b={b} i={i} t={t} /></g>))}
        <rect width={W} height={H} fill="#1b6450" opacity={0.26} />
        <rect y={-8} width={W} height={40} fill="#0a231f" /><rect y={26} width={W} height={5} fill="#3c7f69" />
        {NZ.map((x, n) => { const on = Math.pow(0.5 + 0.5 * wave(t, 2, n * 0.17), 2); return <g key={n}><path d={`M${x} 26V66M${x - 13} 66H${x + 13}L${x + 7} 84H${x - 7}Z`} stroke="#0a231f" strokeWidth={8} fill="#c98a3a" />{[0, 1, 2].map((k) => { const u = (t * 2 + n * 0.17 + k / 3) % 1; return <circle key={k} cx={x} cy={90 + u * 420} r={70 + u * 250} fill="url(#ft)" opacity={Math.sin(Math.PI * u) * (0.35 + 0.65 * on)} />; })}{mist.filter((m) => m.n === n).map((m, k) => { const u = (m.p + t * 4) % 1; return <circle key={k} cx={x + Math.sin(m.a) * m.d * u * 1.1} cy={88 + Math.cos(m.a) * m.d * u + 90 * u * u} r={m.s} fill="#f2fffa" opacity={Math.sin(Math.PI * u) * (0.25 + 0.75 * on)} />; })}</g>; })}
        {BK.map((b, i) => (b.z ? <Basket key={i} b={b} i={i} t={t} /> : null))}
        <Bush z={1} c="#0c332b" />
      </svg>
    </AbsoluteFill>
  );
};
void TAU;
