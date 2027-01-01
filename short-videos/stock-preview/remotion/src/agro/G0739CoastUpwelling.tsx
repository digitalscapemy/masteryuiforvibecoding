import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Blok keratan: angin menolak air permukaan, arus sejuk memanjat cerun, plankton mekar, ikan berkumpul. */
const r = mulberry32(39), PK = R(110, () => [r(), r(), r()]), FI = R(38, () => [r(), r(), r()]);
const BZ = (p: number[][], u: number) => { const v = 1 - u; return [0, 1].map((i) => v * v * v * p[0][i] + 3 * v * v * u * p[1][i] + 3 * v * u * u * p[2][i] + u * u * u * p[3][i]); };
export const G0739CoastUpwelling: React.FC = () => {
  const t = useT();
  const sl = (x: number) => x < 900 ? 940 - 16 * Math.sin(x / 90) : 940 - 520 * ss(900, 1560, x) - 14 * Math.sin(x / 50), top = (x: number) => 400 + 5 * Math.sin(TAU * (x / 250 + 2 * t)), D = [230, -130];
  const FL = R(7, (i) => [[250, 860 - i * 22], [980 + i * 10, 900 - i * 34], [1130 + i * 14, 560 - i * 12], [1290 - i * 20, 452 + i * 3]]), BK = R(4, (i) => [[1230 - i * 30, 442 + i * 20], [900, 430 + i * 20], [600, 436 + i * 26], [280, 470 + i * 30]]);
  return (
    <Sv bg="#f3f7ee">
      <defs><G id="w" c={['#3fbf9a', '#1f8fae 1 .3', '#12529a 1 .65', '#0a2a5e']} /><G id="bl" r c={['#a9f07a .95', '#5fd47a .5 .5', '#5fd47a 0']} /><G id="tp" h c={['#4fa8d9', '#5fcfc0 1 .6', '#8fe08a']} /><G id="ld" c={['#e0b06a', '#a8703c 1 .5', '#6f4526']} /></defs>
      {R(5, (i) => <rect key={i} x={180 + i * 330 + 24 * wave(t, 1, i * 0.2)} y={60 + (i % 2) * 66} width={190} height={20} rx={10} fill="#dfe8d3" />)}
      {/* muka atas laut + darat */}
      <path d={`M200 400L${200 + D[0]} ${400 + D[1]}H${1480 + D[0] - 60}L1480 400Z`} fill="url(#tp)" />{R(20, (i) => { const v = ((i * 7) % 20) / 20, u = fr(-t * 2 + i * 0.381 + 1), x = mix(230, 1330, 1 - fr(t * 2 + i * 0.381)) + D[0] * v, y = 400 + D[1] * v - 8; return <path key={i} d={`M${x} ${y}q24 -10 52 0t52 0`} stroke="#eafff6" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.8 * hp(u)} />; })}
      <path d={`M1480 400C1520 330 1560 300 ${1480 + D[0] - 60} ${400 + D[1]}L1560 190L1690 130L1860 170L1930 ${270}V400Z`} fill="#8fc46a" /><path d="M1560 190L1690 130L1780 210L1700 250L1640 220Z" fill="#6fa852" /><path d="M1740 260L1830 160L1930 270V330Z" fill="#7ab55c" />{R(9, (i) => { const x = 1590 + (i % 5) * 62, y = 300 + Math.floor(i / 5) * 54 + (i % 2) * 12; return <g key={i}><path d={`M${x} ${y}v-24`} stroke="#6f4526" strokeWidth={6} /><path d={`M${x - 22} ${y - 15}L${x + 4 * wave(t, 2, i * 0.2)} ${y - 66}L${x + 22} ${y - 15}Z`} fill={i % 2 ? '#2f7d4a' : '#3f9a5a'} /></g>; })}<path d={`M1480 400C1520 330 1560 300 ${1480 + D[0] - 60} ${400 + D[1]}`} stroke="#fff3cf" strokeWidth={19} fill="none" />
      {/* keratan */}
      <path d={wl(200, 1480, 60, top) + 'V960H200Z'} fill="url(#w)" /><path d={`M200 1000V${sl(200)}` + wl(200, 1480, 70, sl).replace('M', 'L') + 'L1480 400H1930V1000Z'} fill="url(#ld)" />{[0, 1, 2].map((k) => <path key={k} d={wl(200, 1920, 70, (x) => Math.min(990, Math.max(430 + k * 60, sl(x) + 50 + k * 44)))} stroke={['#f2cf94', '#c98f52', '#8a5a32'][k]} strokeWidth={9} fill="none" opacity={0.5} />)}
      <ellipse cx={1180} cy={490} rx={330 + 20 * wave(t, 1)} ry={110} fill="url(#bl)" opacity={0.75} />
      {/* arus naik */}
      {FL.map((p, i) => <g key={i} fill="none" strokeLinecap="round"><path d={`M${p[0]}C${p[1]} ${p[2]} ${p[3]}`} stroke="#8fd3ff" strokeWidth={4} opacity={0.35} /><path d={`M${p[0]}C${p[1]} ${p[2]} ${p[3]}`} stroke={i % 2 ? '#c9ecff' : '#6fc4ff'} strokeWidth={11} pathLength={120} strokeDasharray="8 12" strokeDashoffset={-t * 20 * 6 - i * 5} opacity={0.85} /></g>)}
      {BK.map((p, i) => <path key={i} d={`M${p[0]}C${p[1]} ${p[2]} ${p[3]}`} stroke="#dffbe6" strokeWidth={9} pathLength={120} strokeDasharray="7 17" strokeDashoffset={-t * 24 * 5 - i * 7} fill="none" strokeLinecap="round" opacity={0.7} />)}
      {PK.map((k, i) => { const u = fr(t * 1 + k[0]), p = BZ(FL[i % 7], u); return <circle key={i} cx={p[0] + (k[1] - 0.5) * 60} cy={Math.max(430, p[1] + (k[2] - 0.5) * 50)} r={4 + k[1] * 5} fill={u > 0.6 ? '#c9ff8a' : '#ffd76a'} opacity={0.9 * hp(u)} />; })}
      {FI.map((f, i) => { const a = TAU * (t * 1 + f[0]), q = 0.5 + 0.6 * f[1], x = 960 + Math.cos(a) * 210 * q, y = 600 + Math.sin(a) * 66 * q + (f[2] - 0.5) * 50, d = -Math.sin(a) >= 0 ? 1 : -1; return <g key={i} transform={`translate(${x} ${y}) scale(${d * (0.45 + 0.55 * Math.abs(Math.sin(a)))} 1)`}><path d={`M-18 0L-34 ${-10 + 5 * wave(t, 12, f[0])}V${10 + 5 * wave(t, 12, f[0])}Z`} fill="#dfe9f2" /><ellipse rx={24} ry={9} fill={i % 3 ? '#f4f8fb' : '#ffc27a'} /></g>; })}
      {/* angin */}
      {R(4, (i) => { const u = fr(t * 2 + i / 4), x = mix(1500, 560, u) + i * 40, y = 226 - i * 22; return <path key={i} d={`M${x + 190} ${y}H${x}M${x + 30} ${y - 21}L${x} ${y}L${x + 30} ${y + 21}`} stroke="#ff8a4a" strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={hp(u)} />; })}
      <path d="M200 400V1000H1930" stroke="#fff" strokeWidth={6} fill="none" opacity={0.6} /><path d={wl(200, 1480, 60, top)} stroke="#eafff6" strokeWidth={9} fill="none" />
    </Sv>
  );
};
