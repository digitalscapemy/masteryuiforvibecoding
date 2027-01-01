import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Woodblock: pulau batu bersalut putih, kawanan berputar mengelilingi, ombak bergulir. */
const K = '#17304a', r = mulberry32(84), BD = R(46, (i) => ({p: i / 46 + r() * 0.01, rx: 330 + r() * 300, ry: 70 + r() * 90, y: 200 + r() * 240, k: 1, s: 0.55 + r() * 0.7, f: r()})), SIT = R(86, () => r());
const top = (x: number) => { const u = (x - 520) / 900; return 760 - 380 * Math.max(0, 1 - Math.abs(u) ** 2.2) ** 0.8 - 40 * Math.sin(x / 47) * (1 - Math.abs(u)) - 26 * Math.sin(x / 19) * (1 - Math.abs(u)); };
export const G0684GuanoIsland: React.FC = () => {
  const t = useT();
  const Bird = (x: number, y: number, s: number, f: number, d: number, k: string) => { const w = Math.sin(f); return <g key={k} transform={`translate(${x} ${y}) scale(${s * d} ${s})`}><path d={`M-4 0Q-30 ${-34 * w - 6} -62 ${-44 * w + 4}Q-34 ${-16 * w + 6} -6 9ZM6 0Q20 ${-40 * w - 4} 40 ${-58 * w + 4}Q28 ${-16 * w + 6} 14 9Z`} fill={K} /><path d="M-28 4Q0 -11 30 -3L48 1L30 7Q0 15 -28 4Z" fill="#fffaf0" stroke={K} strokeWidth={3} /><path d="M-28 4L-44 -1L-40 9Z" fill={K} /></g>; };
  const Wave = (y: number, L: number, a: number, k: number, c: string, n: number) => { const f = (x: number) => { const u = fr(x / L - k * t + n * 0.37); return y - a * (u < 0.62 ? Math.sin((u / 0.62) * Math.PI / 2) ** 2 : Math.cos(((u - 0.62) / 0.38) * Math.PI / 2) ** 2); }; return <g key={n}><path d={wl(-20, W + 20, 160, f) + 'V1100H-20Z'} fill={c} /><path d={wl(-20, W + 20, 160, f)} stroke="#fffaf0" strokeWidth={11} fill="none" /><path d={wl(-20, W + 20, 160, f)} stroke={K} strokeWidth={4.5} fill="none" transform="translate(0 -6)" />{[22, 40, 56].map((o) => <path key={o} d={wl(-20, W + 20, 120, (x) => f(x) + o + a * 0.1)} stroke="#8fb7c9" strokeWidth={4} fill="none" strokeDasharray="90 50" opacity={0.7} />)}{R(Math.ceil(W / L) + 2, (i) => { const x = (i + 0.62 + fr(k * t - n * 0.37) - 1) * L; return <g key={i} transform={`translate(${x} ${y - a})`}>{R(7, (j) => <circle key={j} cx={-30 + j * 13} cy={-4 + (j % 3) * 9 - 6 * hp(fr(t * 6 + j * 0.3))} r={7 + (j % 3) * 4} fill="#fffaf0" stroke={K} strokeWidth={3} />)}</g>; })}</g>; };
  const fl = BD.map((b, i) => { const a = TAU * (b.p + t * b.k); return {x: 960 + Math.cos(a) * b.rx * 1.25, y: b.y + Math.sin(a) * b.ry, z: Math.sin(a), d: -Math.sin(a) > 0 ? 1 : -1, s: b.s * (1 + 0.25 * Math.sin(a)), f: TAU * (t * 12 + b.f), i}; });
  return (
    <Sv bg="#f2dfba">
      <defs><G id="sk" c={['#2f6f94', '#9cc3c4 1 .3', '#f2dfba 1 .62', '#f0b878']} /><G id="rk" c={['#8a7a6a', '#4f4a4c 1 .6', '#2c3848']} /></defs>
      <rect width={W} height={H} fill="url(#sk)" />{R(5, (i) => <rect key={i} x={-20 + (i * 430) % 1700} y={150 + i * 74} width={340 + (i % 3) * 120} height={15} rx={7} fill="#fffaf0" opacity={0.45} transform={`translate(${24 * wave(t, 1, i * 0.2)} 0)`} />)}
      <circle cx={330} cy={330} r={92} fill="#d8502f" /><path d={wl(-10, W + 10, 50, (x) => 660 - 30 * Math.abs(Math.sin(x / 330)) - 12 * Math.sin(x / 90)) + 'V800H-10Z'} fill="#c98f5c" stroke={K} strokeWidth={4} />
      {fl.filter((f) => f.z < 0).map((f) => Bird(f.x, f.y, f.s * 0.8, f.f, f.d, 'a' + f.i))}
      {Wave(770, 384, 30, 1, '#5f9ab4', 0)}
      {/* pulau */}
      <path d={wl(530, 1410, 110, top) + 'V960H500Z'} fill="url(#rk)" stroke={K} strokeWidth={8} strokeLinejoin="round" /><path d={wl(560, 1380, 110, (x) => top(x) + 4) + wl(1380, 560, 90, (x) => top(x) + 70 + 46 * Math.sin(x / 31) + 24 * Math.sin(x / 13)).replace('M', 'L') + 'Z'} fill="#fffaf0" />{R(34, (i) => { const x = 590 + i * 24, y = top(x) + 120 + (i % 4) * 26; return <path key={i} d={`M${x} ${y}q${(i % 3) * 5 - 5} 50 ${-9} ${100 + (i % 5) * 16}`} stroke={K} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.8} />; })}
      {SIT.map((s, i) => { const x = 590 + s * 770, y = top(x) + (i % 5) * 15 + 4, h = 2.5 * Math.max(0, wave(t, 2, s * 9)); return <g key={i} transform={`translate(${x} ${y - h}) scale(${i % 2 ? 1 : -1} 1)`}><path d="M-7 0C-12 -14 -6 -28 2 -32C2 -42 14 -42 14 -34L22 -32L14 -29C12 -14 10 -6 5 0Z" fill={i % 3 ? K : '#3f5a72'} /><path d="M5 -2C9 -10 9 -20 6 -25C0 -18 0 -8 5 -2Z" fill="#fffaf0" /></g>; })}
      {Wave(860, 480, 62, 1, '#2f6f94', 1)}{fl.filter((f) => f.z >= 0).map((f) => Bird(f.x, f.y + 30, f.s * 1.15, f.f, f.d, 'b' + f.i))}{Wave(960, 640, 84, 1, '#1f4f74', 2)}{Wave(1070, 480, 70, 2, '#17385a', 3)}
      <rect x={20} y={20} width={W - 40} height={H - 40} fill="none" stroke="#f7ead0" strokeWidth={20} /><rect x={32} y={32} width={W - 64} height={H - 64} fill="none" stroke={K} strokeWidth={4} />
    </Sv>
  );
};
