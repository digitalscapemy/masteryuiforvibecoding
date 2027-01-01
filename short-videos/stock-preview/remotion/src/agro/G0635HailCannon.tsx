import React from 'react';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const pa = (p: number[][], z = 'Z') => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + z;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Poster vintaj: kon besi melepaskan cincin kejutan naik ke awan; awan tersentak, ais mengecil jadi hujan. */
const CX = 640, r = mulberry32(81), HL = R(60, () => ({x: r() * W, p: r(), s: 5 + r() * 8, k: 2 + Math.floor(r() * 2)}));
export const G0635HailCannon: React.FC = () => {
  const t = useT();
  const f = fr(t * 2 + 0.62), kick = f < 0.035 ? f / 0.035 : Math.exp(-(f - 0.035) * 14), SP = R(6, (i) => fr(t * 2 + i / 6));
  const Cl = (y: number, a: number, c: string, n: number, s: number) => <g key={y}>{R(n, (i) => { const x = (i + 0.5) * (W / n) - 30, d = Math.max(0, 1 - Math.abs(x - CX) / 420), hit = d * pulse(f, 0.5, 0.12) * 46; return <circle key={i} cx={x + 14 * wave(t, 1, i * 0.13)} cy={y - hit + a * Math.sin(i * 2.3)} r={s + 26 * Math.sin(i * 1.7)} fill={c} />; })}<rect y={-10} width={W} height={y} fill={c} /></g>;
  return (
    <Sv bg="#f2c24e">
      <defs><G id="sk" c={['#1d3350', '#3f6a86 1 .45', '#f0c75e 1 .78', '#f7dc8c']} /><G id="ir" h c={['#2c3f4f', '#8fa9b5 1 .3', '#56707f 1 .6', '#1c2b38']} /></defs>
      <rect width={W} height={H} fill="url(#sk)" />
      {R(28, (i) => <path key={i} d={`M${CX} 560L${CX + Math.cos((i / 28) * TAU) * 2200} ${560 + Math.sin((i / 28) * TAU) * 2200}L${CX + Math.cos(((i + 0.5) / 28) * TAU) * 2200} ${560 + Math.sin(((i + 0.5) / 28) * TAU) * 2200}Z`} fill="#fff3c4" opacity={0.13} />)}
      {/* ais batu luar kon, hujan dalam kon */}
      {HL.map((h, i) => { const u = fr(t * h.k * 2 + h.p), y = 210 + 700 * u, ins = Math.abs(h.x - CX) < 330; return ins ? <path key={i} d={`M${h.x} ${y}l-4 24`} stroke="#bfe4ee" strokeWidth={5} strokeLinecap="round" opacity={hp(u)} /> : <path key={i} d={pa(R(6, (k) => [h.x + Math.cos(k * 1.047 + i) * h.s, y + Math.sin(k * 1.047 + i) * h.s]))} fill="#fffdf2" stroke="#1d3350" strokeWidth={2.5} opacity={Math.min(1, hp(u) * 3)} />; })}
      {Cl(190, 20, '#2f4c66', 15, 92)}{Cl(120, 18, '#22384f', 13, 96)}{Cl(44, 14, '#142437', 12, 92)}
      <path d="M1540 200L1470 330H1530L1480 450L1610 300H1550L1600 200Z" fill="#fff3a8" opacity={pulse(t, 0.3, 0.02) + pulse(t, 0.36, 0.015) + pulse(t, 0.8, 0.02)} />
      {/* cincin kejutan */}
      {SP.map((u, i) => { const y = 520 - 420 * u, w = 80 + 300 * u; return <g key={i} opacity={Math.min(1, u * 6) * (1 - u) ** 0.7}><ellipse cx={CX} cy={y} rx={w} ry={w * 0.23} fill="none" stroke="#1d3350" strokeWidth={17 * (1 - u) + 5} /><ellipse cx={CX} cy={y} rx={w} ry={w * 0.23} fill="none" stroke="#fff3c4" strokeWidth={9 * (1 - u) + 2.5} /></g>; })}
      {/* bukit */}
      <path d={wl(-10, W + 10, 50, (x) => 800 - 40 * Math.sin(x / 290 + 1)) + 'V1090H-10Z'} fill="#7d8f4a" /><path d={wl(-10, W + 10, 50, (x) => 880 - 24 * Math.sin(x / 210)) + 'V1090H-10Z'} fill="#4f6b38" />
      {[[150, 850, 0.9], [1010, 840, 0.8], [1210, 860, 0.95], [1430, 850, 0.85], [1650, 870, 1], [1850, 850, 0.9]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${1.6 * wave(t, 2, i * 0.2) + 2 * kick})`}><path d="M-14 60C-6 10 -12 -20 -32 -46L-16 -54L2 -24L22 -58L36 -48C14 -14 12 20 16 60Z" fill="#3b2a22" />{[[-50, -76, 46], [0, -110, 58], [52, -78, 46], [0, -66, 46]].map(([a, b, q], k) => <circle key={k} cx={a} cy={b} r={q} fill={k % 2 ? '#2f5234' : '#3f6b3c'} />)}{[[-58, -70], [-20, -110], [24, -126], [50, -66], [4, -62], [-34, -46], [70, -92]].map(([a, b], k) => <g key={k}><circle cx={a} cy={b} r={11} fill="#c9402f" /><circle cx={a - 4} cy={b - 4} r={3} fill="#ffd9b0" /></g>)}</g>)}
      {/* meriam */}
      <g transform={`translate(${CX} ${940 + 12 * kick}) scale(${1 + 0.02 * kick} ${1 - 0.02 * kick})`}>
        <path d="M-170 70L-110 -60H110L170 70Z" fill="#6b4a30" stroke="#142437" strokeWidth={9} strokeLinejoin="round" /><path d="M-148 20H148M-128 -20H128" stroke="#142437" strokeWidth={6} />
        <rect x={-70} y={-120} width={140} height={80} rx={10} fill="url(#ir)" stroke="#142437" strokeWidth={9} /><path d="M-48 -116L-150 -430H150L48 -116Z" fill="url(#ir)" stroke="#142437" strokeWidth={9} strokeLinejoin="round" /><ellipse cy={-430} rx={150} ry={32} fill="#142437" /><ellipse cy={-430} rx={126} ry={22} fill="#ffb03a" opacity={0.25 + 0.75 * kick} />
        {[-380, -290, -200].map((y, i) => <path key={i} d={`M${-136 + i * 29} ${y}Q0 ${y + 42 - i * 5} ${136 - i * 29} ${y}`} stroke="#142437" strokeWidth={9} fill="none" />)}{[-380, -290, -200].map((y, i) => R(5, (k) => <circle key={`${i}${k}`} cx={(k - 2) * (52 - i * 11)} cy={y + 20 - Math.abs(k - 2) * 5} r={5} fill="#e9d9a8" />))}
        <path d="M70 -84H140V-10" stroke="#142437" strokeWidth={17} fill="none" /><rect x={112} y={-30} width={60} height={84} rx={22} fill="#c9402f" stroke="#142437" strokeWidth={7} /></g>
      <ellipse cx={CX} cy={505} rx={130 + 60 * (1 - kick)} ry={40} fill="#fff3c4" opacity={kick * 0.85} />
      <rect x={24} y={24} width={W - 48} height={H - 48} fill="none" stroke="#f7e3a8" strokeWidth={12} />
    </Sv>
  );
};
