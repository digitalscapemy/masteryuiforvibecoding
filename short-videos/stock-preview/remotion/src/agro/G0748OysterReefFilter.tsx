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
/** Keratan: air keruh dari kiri melalui terumbu tiram di tengah; zarah disedut; kanan jernih dengan rumput & ikan. */
const r = mulberry32(48), MU = R(190, () => [r(), r(), r(), 1 + Math.floor(r() * 2)]), OY = R(74, (i) => { const u = r(), q = r(); return {x: 620 + 680 * u, y: 960 - q * 330 * Math.sin(Math.PI * u) ** 0.7, a: -50 + r() * 100, s: 0.62 + r() * 0.5, p: r()}; }).sort((a, b) => a.y - b.y), GR = R(30, () => [1380 + r() * 530, 120 + r() * 170, r()]);
export const G0748OysterReefFilter: React.FC = () => {
  const t = useT();
  const sf = (x: number) => 300 + 8 * Math.sin(TAU * (x / 480 - 2 * t));
  return (
    <Sv bg="#e6f4f2">
      <defs><G id="w" h c={['#8f7a48', '#a08f5a 1 .28', '#6fae9f 1 .52', '#2f9fc4 1 .75', '#1f86ba']} /><G id="d" c={['#ffffff .25', '#ffffff 0 .4', '#03233a .4']} /><G id="mu" h c={['#6f5a34 .7', '#6f5a34 .6 .5', '#6f5a34 0']} /><G id="sk" c={['#f7fbf3', '#dff0ee']} /><G id="o" c={['#d9d3c4', '#8f8a80 1 .6', '#5a5650']} /></defs>
      <rect width={W} height={H} fill="url(#sk)" />{R(5, (i) => <ellipse key={i} cx={fr(i / 5 + t * 1) * (W + 500) - 250} cy={90 + (i % 2) * 60} rx={150} ry={21} fill="#fff" />)}
      <path d={wl(-10, W + 10, 90, sf) + 'V1090H-10Z'} fill="url(#w)" /><path d={wl(-10, W + 10, 90, sf) + 'V1090H-10Z'} fill="url(#d)" />
      {R(5, (i) => <path key={i} d={`M${1360 + i * 120 + 30 * wave(t, 1, i * 0.2)} 310h64l-120 620h-110z`} fill="#eafcff" opacity={0.14} />)}
      <path d={wl(-10, W + 10, 60, (x) => 968 + 12 * Math.sin(x / 150)) + 'V1090H-10Z'} fill="#c9a86a" /><rect x={-10} y={986} width={1000} height={104} fill="url(#mu)" />
      {/* rumput laut kanan */}
      {GR.map((g, i) => { const a = 30 * Math.sin(TAU * (2 * t - g[0] / 900)); return <path key={i} d={`M${g[0]} 985C${g[0]} ${985 - g[1] * 0.5} ${g[0] + a * 0.5} ${985 - g[1] * 0.8} ${g[0] + a} ${985 - g[1]}`} stroke={['#2f9a5f', '#5fc07a', '#1f7d52'][i % 3]} strokeWidth={15} strokeLinecap="round" fill="none" />; })}
      {/* zarah keruh */}
      {MU.map((m, i) => { const u = fr(t * m[3] + m[0]), k = ss(0.45, 1, u), tx = 660 + 560 * m[2], ty = 820 - 130 * hp(m[2]), x0 = mix(-60, tx, u), x = mix(x0, tx, k), y = mix(330 + m[1] * 600, ty, k) + 12 * Math.sin(TAU * (u * 2 + m[2])); return <circle key={i} cx={x} cy={y} r={(4 + 8 * m[1]) * (1 - 0.6 * k)} fill={['#4f3f1c', '#7a6430', '#5f6a2c'][i % 3]} opacity={0.75 * Math.min(1, u * 8, (1 - u) * 7)} />; })}
      {/* terumbu */}
      <path d="M560 985C640 900 700 720 860 660Q960 620 1070 660C1220 720 1290 900 1370 985Z" fill="#4f4a42" />
      {OY.map((o, i) => { const g = 5 + 7 * (0.5 + 0.5 * wave(t, 2, o.p)); return <g key={i} transform={`translate(${o.x} ${o.y}) rotate(${o.a}) scale(${o.s})`}><g transform={`rotate(${g} 0 40)`}><path d="M0 40C-30 20 -50 -30 -34 -70C-20 -96 26 -94 38 -66C52 -30 28 20 0 40Z" fill="#a39c8c" stroke="#3a362f" strokeWidth={5} /></g><path d="M0 36C-14 14 -24 -30 -14 -60C-4 -76 14 -74 22 -58C32 -28 16 16 0 36Z" fill="#f2e3d8" /><g transform={`rotate(${-g} 0 40)`}><path d="M0 40C-34 20 -54 -28 -40 -64C-26 -90 18 -90 30 -62C44 -28 26 20 0 40Z" fill="url(#o)" stroke="#3a362f" strokeWidth={5} />{[0, 1, 2].map((k) => <path key={k} d={`M${-34 + k * 8} ${-44 + k * 20}Q${-6} ${-66 + k * 24} ${24 - k * 5} ${-42 + k * 20}`} stroke="#5f5a50" strokeWidth={5} fill="none" strokeLinecap="round" />)}</g></g>; })}
      {/* air jernih keluar */}
      {R(13, (i) => { const u = fr(t * 2 + i / 13), x = 1080 + 620 * u, y = 740 - 260 * Math.sin(u * 1.8 + (i % 4) * 0.25) * (0.4 + (i % 4) * 0.25); return <circle key={i} cx={x} cy={y} r={8 + (i % 4) * 6} fill="#dffaff" fillOpacity={0.3} stroke="#fff" strokeWidth={4} opacity={hp(u)} />; })}
      {R(9, (i) => { const a = TAU * (t + i / 9), x = 1620 + Math.cos(a) * 210, y = 560 + Math.sin(a) * 110 + (i % 3) * 26, d = -Math.sin(a) >= 0 ? 1 : -1; return <g key={i} transform={`translate(${x} ${y}) scale(${d * (0.35 + 0.65 * Math.abs(Math.sin(a)))} 1)`}><path d={`M-30 0L-56 ${-17 + 7 * wave(t, 10, i * 0.2)}V${17 + 7 * wave(t, 10, i * 0.2)}Z`} fill="#ff9a3c" /><ellipse rx={38} ry={17} fill={i % 2 ? '#ffd24a' : '#ff8a4a'} /><path d="M6 -16V16" stroke="#fff" strokeWidth={6} /><circle cx={23} cy={-4} r={5} fill="#14303f" /></g>; })}
      <path d={wl(-10, W + 10, 90, sf)} stroke="#fff" strokeWidth={9} fill="none" opacity={0.9} />
    </Sv>
  );
};
