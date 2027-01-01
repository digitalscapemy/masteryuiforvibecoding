import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Doodle kapur: penapis menabur serbuk, pusaran mengelilingi pasu, daun menari. Garisan bergoyang 6 langkah. */
const r = mulberry32(85), SP = R(190, () => ({p: r(), o: (r() - 0.5), s: 2.5 + r() * 5, c: r()}));
export const G0685CoffeeGrounds: React.FC = () => {
  const t = useT();
  const st = Math.floor(t * 60) % 4, j = (k: number) => Math.sin(k * 12.9 + st * 4.1) * 1.8, Ln = (d: string, k: number, w = 7, c = '#f4f2ea', f = 'none') => <g key={k} transform={`translate(${j(k)} ${j(k + 7)})`}><path d={d} stroke={c} strokeWidth={w} fill={f} strokeLinecap="round" strokeLinejoin="round" opacity={0.94} /><path d={d} stroke="#26332e" strokeWidth={w * 0.3} fill="none" strokeDasharray="3 11 7 15" opacity={0.5} /></g>;
  const sw = (k: number) => 5 * wave(t, 2, k);
  return (
    <Sv bg="#24322d">
      <defs><G id="b" r c={['#34463f', '#26342f', '#18221e']} u="0.45 0.45 0.85" /></defs>
      <rect width={W} height={H} fill="url(#b)" />{R(26, (i) => <path key={i} d={`M${(i * 311) % W} ${(i * 173) % H}q${120} ${-40 + (i % 5) * 20} ${260} ${(i % 3) * 20 - 20}`} stroke="#ffffff" strokeWidth={34} opacity={0.022} fill="none" strokeLinecap="round" />)}
      {/* penapis condong */}
      <g transform={`translate(330 260) rotate(${34 + 3 * wave(t, 3)})`}>{Ln('M-150 -90L150 -90L62 110H-62Z', 1, 9, '#f4f2ea', '#3b2a20')}{Ln('M-150 -90Q0 -140 150 -90Q0 -50 -150 -90', 2, 7, '#f4f2ea', '#5a3c2a')}{[-90, -45, 0, 45, 90].map((x, i) => Ln(`M${x} ${-66 - Math.abs(x) * 0.1}L${x * 0.5} 96`, 3 + i, 4))}{Ln('M-62 110H62', 9, 7)}</g>
      {/* pusaran serbuk */}
      {SP.map((s, i) => { const u = fr(t * 2 + s.p), q = Math.max(0, (u - 0.28) / 0.72), a = -2.1 + q * TAU * 1.35, rr = 330 - 130 * q, x0 = mix(440, 760 + Math.cos(-2.1) * 330 * 1.0, Math.min(1, u / 0.28)), y0 = mix(330, 700 + Math.sin(-2.1) * 330 * 0.5 - 130, Math.min(1, u / 0.28)) - 90 * hp(Math.min(1, u / 0.28)); const x = u < 0.28 ? x0 : 760 + Math.cos(a) * rr, y = u < 0.28 ? y0 : 700 + Math.sin(a) * rr * 0.5 - 130 * (1 - q) + 100 * q; return <circle key={i} cx={x + s.o * 52} cy={y + Math.cos(i) * 20} r={s.s * (1 - ss(0.94, 1, u)) * ss(0, 0.05, u)} fill={s.c > 0.75 ? '#f0c27a' : s.c > 0.3 ? '#b07a4a' : '#8a5a38'} />; })}
      {/* pasu + tumbuhan */}
      {Ln('M620 720H900L866 930H654Z', 20, 10, '#f4a06a', '#5a3526')}{Ln('M600 672H920V724H600Z', 21, 10, '#f4a06a', '#6b4030')}{R(9, (i) => Ln(`M${634 + i * 30} ${662 - (i % 2) * 7}q12 -12 24 0`, 30 + i, 7, '#b07a4a'))}
      <circle cx={718} cy={810} r={9} fill="#f4f2ea" /><circle cx={802} cy={810} r={9} fill="#f4f2ea" />{Ln('M736 838Q760 862 784 838', 22, 7)}
      <g transform={`rotate(${sw(0) * 0.5} 760 664)`}>{Ln('M760 664C756 580 764 500 760 380', 40, 9, '#8fd07a')}{[[-1, 590, 1], [1, 560, 1.05], [-1, 500, 0.95], [1, 470, 0.9], [-1, 420, 0.72], [1, 400, 0.68]].map(([s, y, k], i) => <g key={i} transform={`translate(760 ${y}) rotate(${s * sw(i * 0.17)}) scale(${s * k} ${k})`}>{Ln('M0 0C40 -70 130 -90 190 -56C170 6 80 36 0 0Z', 50 + i, 8, '#8fd07a', '#2f4f3a')}{Ln('M10 -4Q90 -40 168 -50M70 -28L82 -58M70 -28L96 -12M116 -44L124 -66M116 -44L136 -34', 60 + i, 4.5, '#c9f0b0')}</g>)}{Ln('M760 384C730 350 736 310 760 286C786 310 790 350 760 384Z', 70, 8, '#8fd07a', '#2f4f3a')}</g>
      {/* cawan, biji, bintang */}
      {Ln('M150 800H360Q356 910 256 916Q154 910 150 800Z', 80, 9)}{Ln('M360 824Q424 820 412 866Q396 900 346 884', 81, 8)}{Ln('M120 940H396', 82, 8)}{[0, 1, 2].map((i) => { const u = fr(t * 2 + i / 3); return <path key={i} d={`M${200 + i * 52} ${780 - 30 * u}q-16 -26 0 -50t0 -50`} stroke="#f4f2ea" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8 * hp(u)} />; })}
      {[[1180, 920, 20], [1270, 950, -30], [1100, 966, 60], [1010, 230, 10], [140, 560, 40]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + 8 * wave(t, 2, i * 0.2)})`}>{Ln('M-32 0C-32 -26 32 -26 32 0C32 26 -32 26 -32 0Z', 90 + i, 6, '#b07a4a', '#4a3020')}{Ln('M-28 2Q-8 -12 0 0T28 -2', 96 + i, 5, '#e9c9a0')}</g>)}
      {[[1040, 420], [1130, 640], [520, 500], [1000, 560], [600, 160], [90, 720]].map(([x, y], i) => { const k = 0.6 + 0.4 * wave(t, 2, i * 0.23); return <path key={i} d={`M${x} ${y - 20 * k}V${y + 20 * k}M${x - 20 * k} ${y}H${x + 20 * k}M${x - 11 * k} ${y - 11 * k}L${x + 11 * k} ${y + 11 * k}M${x + 11 * k} ${y - 11 * k}L${x - 11 * k} ${y + 11 * k}`} stroke="#ffe08a" strokeWidth={5} strokeLinecap="round" />; })}
      {Ln('M480 960H1060', 99, 8)}
    </Sv>
  );
};
