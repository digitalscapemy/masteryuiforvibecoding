import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const pa = (p: number[][], z = 'Z') => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + z;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Minimal brutalis: dinding gerbang melengkung dua arah, dua jet keluar dan kabus berputar di dasar. */
const N = 25, top = (k: number) => 300 + 84 * (1 - (2 * k - 1) ** 2), bot = (k: number) => 900 - 500 * Math.abs(2 * k - 1) ** 2.3;
const X = (k: number) => 960 + (k - 0.5) * 1420, Xb = (k: number) => 960 + (k - 0.5) * 1180;
const r = mulberry32(19), MS = R(46, () => ({x: (r() - 0.5) * 1000, y: r() * 120, s: 60 + r() * 130, p: r(), k: 1 + Math.floor(r() * 2)}));
export const G0615ArchDam: React.FC = () => {
  const t = useT();
  const Jet = (x0: number, x1: number, s: number) => <g key={x0}>{R(15, (i) => { const o = (i - 7) / 7, e = x1 + o * 120; return <path key={i} d={`M${x0 + o * 13} 560C${x0 + s * 40 + o * 30} ${560 - 24} ${x0 + s * 74 + o * 64} 690 ${e} 940`} stroke={['#ffffff', '#e4f2ef', '#cfe6e2'][i % 3]} strokeWidth={15 - Math.abs(o) * 6} fill="none" strokeLinecap="round" strokeDasharray={`${50 + (i % 4) * 20} ${30 - (i % 4) * 5}`} strokeDashoffset={-t * (80 + (i % 4) * 15) * (11 + (i % 3))} opacity={0.94} />; })}</g>;
  return (
    <Sv bg="#dfe7df">
      <defs><G id="sk" c={['#f2e9dc', '#dfe9e2', '#b9d3c8']} /><G id="ms" r c={['#ffffff .55', '#ffffff .22', '#ffffff 0']} /><G id="sh" h c={['#2c3a34 .55', '#2c3a34 0 .3', '#2c3a34 0 .75', '#2c3a34 .25']} /><G id="pl" c={['#7fb3a8', '#3f7f78']} /></defs>
      <rect width={W} height={H} fill="url(#sk)" />
      <path d="M0 330L240 210L460 300L720 190L980 280L1260 170L1500 290L1720 200L1920 300V700H0Z" fill="#b5cbbf" /><path d="M0 380L300 290L620 350L960 270L1320 360L1640 280L1920 360V700H0Z" fill="#93b3a4" />
      <path d={pa(R(N + 1, (i) => [X(i / N), top(i / N) - 46])) } fill="#8fa79b" />
      {/* blok konkrit */}
      {R(N, (i) => { const a = i / N, b = (i + 1) / N, l = 62 + 20 * Math.sin(Math.PI * (a + 0.12)) - (i % 2) * 2.4 - 14 * a; return <g key={i}><path d={`M${X(a)} ${top(a)}L${X(b)} ${top(b)}L${Xb(b)} ${bot(b)}L${Xb(a)} ${bot(a)}Z`} fill={`hsl(38 11% ${l}%)`} /><path d={`M${X(a)} ${top(a)}L${Xb(a)} ${bot(a)}`} stroke="#5d5a50" strokeWidth={2.5} opacity={0.5} /></g>; })}
      {R(7, (j) => <path key={j} d={pa(R(N + 1, (i) => { const k = i / N, q = (j + 1) / 8; return [mix(X(k), Xb(k), q), mix(top(k), bot(k), q)]; }), '')} fill="none" stroke="#5d5a50" strokeWidth={2} opacity={0.3} />)}
      {R(9, (i) => { const k = 0.14 + i * 0.09; return <path key={i} d={`M${X(k)} ${top(k) + 34}L${mix(X(k), Xb(k), 0.5)} ${mix(top(k), bot(k), 0.3 + 0.2 * ((i * 7) % 5) / 5)}`} stroke="#4f4d45" strokeWidth={9} opacity={0.12} strokeLinecap="round" />; })}
      <path d={pa([...R(N + 1, (i) => [X(i / N), top(i / N)]), ...R(N + 1, (i) => [Xb(1 - i / N), bot(1 - i / N)])])} fill="url(#sh)" />
      {/* laluan atas */}
      <path d={pa([...R(N + 1, (i) => [X(i / N), top(i / N) - 20]), ...R(N + 1, (i) => [X(1 - i / N), top(1 - i / N) + 14])])} fill="#e9e2d2" /><path d={pa(R(N + 1, (i) => [X(i / N), top(i / N) + 20]), '')} stroke="#3a3a34" strokeWidth={10} opacity={0.35} fill="none" />{R(40, (i) => <path key={i} d={`M${X(i / 39)} ${top(i / 39) - 20}v-20`} stroke="#8a8576" strokeWidth={4} />)}<path d={pa(R(N + 1, (i) => [X(i / N), top(i / N) - 40]), '')} stroke="#8a8576" strokeWidth={4} fill="none" />
      {[[830, 0], [1090, 0]].map(([x], i) => <g key={i}><rect x={x - 46} y={512} width={92} height={84} fill="#77736a" /><rect x={x - 46} y={512} width={92} height={14} fill="#f0ead9" /><circle cx={x} cy={560} r={27} fill="#26302c" /></g>)}
      {/* cenuram */}
      <path d="M0 300L120 260L260 330L330 470L420 560L450 690L560 800L640 940L700 1080H0Z" fill="#3f5f4a" /><path d="M0 420L140 400L220 540L320 640L360 790L470 900L520 1080H0Z" fill="#2c4737" /><path d="M1920 280L1800 250L1670 330L1590 480L1500 570L1470 700L1360 810L1280 940L1210 1080H1920Z" fill="#4b6d54" /><path d="M1920 420L1790 410L1710 560L1600 650L1560 800L1450 900L1390 1080H1920Z" fill="#33513f" />
      {R(44, (i) => { const s = i % 2, x = s ? 1560 + ((i * 53) % 350) : 10 + ((i * 47) % 340), y = s ? 460 + (1920 - x) * 1.05 + ((i * 31) % 120) - 60 : 470 + x * 1.05 + ((i * 29) % 120) - 60; return <path key={i} d={`M${x} ${y}l-22 52h44z`} fill={i % 3 ? '#1f3629' : '#5c8262'} transform={`rotate(${1.6 * wave(t, 1, i * 0.1)} ${x} ${y + 52})`} />; })}
      <path d="M560 930C760 900 1160 900 1340 930L1420 1080H480Z" fill="url(#pl)" />{R(8, (i) => <path key={i} d={wl(520 - i * 6, 1400 + i * 6, 40, (x) => 955 + i * 17 + 4 * Math.sin(TAU * (x / 220 + (i % 2 ? 2 : -2) * t + i * 0.3)))} stroke="#d9efe8" strokeWidth={4} strokeDasharray="90 60" fill="none" opacity={0.6} />)}
      {Jet(830, 720, -1)}{Jet(1090, 1200, 1)}
      {MS.map((m, i) => { const u = fr(t * m.k + m.p), x = 960 + m.x + 60 * wave(t, 1, m.p), y = 960 + m.y * 0.5 - 190 * u; return <circle key={i} cx={x} cy={y} r={m.s * (0.5 + 0.8 * u)} fill="url(#ms)" opacity={hp(u)} />; })}
    </Sv>
  );
};
