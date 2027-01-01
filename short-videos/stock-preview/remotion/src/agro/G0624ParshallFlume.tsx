import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const pa = (p: number[][], z = 'Z') => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + z;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Blueprint isometrik: saluran menyempit, permukaan air mesh bergerak, pelampung tolok naik turun. */
const P = (x: number, y: number, z: number) => [300 + x * 0.83 + y * 0.72, 700 - x * 0.3 + y * 0.42 - z];
const hw = (x: number) => x < 200 ? 165 : x < 620 ? 165 - ((x - 200) / 420) * 95 : x < 840 ? 70 : x < 1140 ? 70 + ((x - 840) / 300) * 75 : 145;
const fl = (x: number) => x < 620 ? 0 : x < 840 ? -((x - 620) / 220) * 62 : x < 1140 ? -62 + ((x - 840) / 300) * 38 : -24;
const XS = [0, 200, 620, 840, 1140, 1500], CL = '#e9f5ff', M = '#8fc2f2';
export const G0624ParshallFlume: React.FC = () => {
  const t = useT();
  const sf = (x: number, y: number) => { const b = x < 560 ? 128 : x < 860 ? 128 - 118 * ss(560, 860, x) : 10 + 74 * ss(900, 1010, x); return b + (x > 900 && x < 1130 ? 11 * Math.sin(TAU * (5 * t - x / 64 + y / 130)) * hp((x - 900) / 230) : 3.5 * Math.sin(TAU * (3 * t - x / 150 + y / 400))); };
  const wall = (s: number) => pa([...XS.map((x) => P(x, s * hw(x), 200)), ...[...XS].reverse().map((x) => P(x, s * hw(x), fl(x)))]);
  const top = (s: number) => pa([...XS.map((x) => P(x, s * hw(x), 200)), ...[...XS].reverse().map((x) => P(x, s * (hw(x) + 34), 200))]);
  const f = 128 + 9 * wave(t, 1);
  return (
    <Sv bg="#0f4c9a">
      <defs><G id="b" r c={['#2169c4', '#104a95', '#0a3473']} u="0.45 0.45 0.8" /><pattern id="g" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0H0V48" fill="none" stroke="#7fb2ea" strokeWidth="1.2" opacity=".28" /></pattern></defs>
      <rect width={W} height={H} fill="url(#b)" /><rect width={W} height={H} fill="url(#g)" />
      <path d={pa([P(-20, 250, -90), P(1520, 250, -90), P(1520, -240, -90), P(-20, -240, -90)])} fill="#0a3473" opacity={0.45} />
      <g stroke={CL} strokeLinejoin="round" strokeLinecap="round">
        <path d={wall(-1)} fill="#2a73c9" fillOpacity={0.55} strokeWidth={4} /><path d={top(-1)} fill="#4d93e0" fillOpacity={0.6} strokeWidth={4} />
        <path d={pa([...XS.map((x) => P(x, -hw(x), fl(x))), ...[...XS].reverse().map((x) => P(x, hw(x), fl(x)))])} fill="#0c3f82" strokeWidth={3} />
        {/* permukaan air */}
        <path d={pa([...R(51, (i) => P(i * 30, -hw(i * 30), sf(i * 30, -hw(i * 30)))), ...R(51, (i) => P(1500 - i * 30, hw(1500 - i * 30), sf(1500 - i * 30, hw(1500 - i * 30))))])} fill="#49b8f0" fillOpacity={0.5} strokeWidth={3} />
        {R(7, (j) => <path key={j} d={pa(R(76, (i) => { const x = i * 20, y = hw(x) * (j / 3 - 1) * 0.94; return P(x, y, sf(x, y)); }), '')} fill="none" strokeWidth={j % 2 ? 4 : 2.4} strokeDasharray={j % 2 ? '40 24' : undefined} strokeDashoffset={-t * 64 * 9} opacity={j % 2 ? 1 : 0.6} />)}
        {R(38, (i) => { const x = fr(i / 38 + (t * 2) / 38 * 2) * 1500; return <path key={i} d={pa(R(9, (j) => { const y = hw(x) * (j / 4 - 1); return P(x, y, sf(x, y)); }), '')} fill="none" strokeWidth={1.8} opacity={0.5 * Math.min(1, hp(x / 1500) * 6)} />; })}
        {R(24, (i) => { const u = fr(t * 4 + i * 0.382), x = 910 + ((i * 53) % 200), y = hw(x) * (((i * 37) % 19) / 9.5 - 1) * 0.8, p = P(x + 50 * u, y, sf(x, y) + 46 * hp(u)); return <circle key={i} cx={p[0]} cy={p[1]} r={6 * hp(u)} fill={CL} stroke="none" />; })}
        {/* dinding depan lut sinar */}
        <path d={wall(1)} fill="#1a5cae" fillOpacity={0.42} strokeWidth={4.5} /><path d={top(1)} fill="#5aa0ea" fillOpacity={0.75} strokeWidth={4.5} />
        {XS.slice(1, -1).map((x, i) => <path key={i} d={`M${P(x, hw(x), 200)}L${P(x, hw(x), fl(x))}`} strokeWidth={2.5} strokeDasharray="10 8" fill="none" />)}
        {/* telaga tenang + pelampung */}
        {(() => { const x = 470, y0 = hw(470) + 34, c = (dx: number, dy: number, z: number) => P(x + dx, y0 + dy, z); return <g><path d={pa([c(-50, 100, 200), c(50, 100, 200), c(50, 100, 0), c(-50, 100, 0)])} fill="#3c86d8" fillOpacity={0.5} strokeWidth={4} /><path d={pa([c(-38, 100, f), c(38, 100, f), c(38, 100, 8), c(-38, 100, 8)])} fill="#49b8f0" fillOpacity={0.8} strokeWidth={2} /><path d={pa([c(-50, 0, 200), c(50, 0, 200), c(50, 100, 200), c(-50, 100, 200)])} fill="#6fb2f2" fillOpacity={0.8} strokeWidth={4} /><path d={`M${c(0, 50, f + 20)}L${c(0, 50, 380)}`} strokeWidth={6} /><ellipse cx={c(0, 100, f)[0]} cy={c(0, 100, f)[1]} rx={22} ry={12} fill="#ffd66b" strokeWidth={3} /><g transform={`translate(${c(0, 50, 380)})`}><circle r={58} fill="#0c3f82" strokeWidth={5} />{R(12, (i) => <path key={i} d="M0 -48V-38" strokeWidth={4} transform={`rotate(${i * 30})`} />)}<path d="M0 8V-34" stroke="#ffd66b" strokeWidth={6} transform={`rotate(${30 + 50 * wave(t, 1)})`} /><circle r={7} fill="#ffd66b" /></g></g>; })()}
      </g>
      <g stroke={M} strokeWidth={2.4} fill="none"><path d={`M${P(0, 260, 0)}L${P(1500, 260, 0)}M${P(0, 230, 0)}L${P(0, 290, 0)}M${P(1500, 230, 0)}L${P(1500, 290, 0)}M${P(620, 230, 0)}L${P(620, 290, 0)}M${P(840, 230, 0)}L${P(840, 290, 0)}`} /><path d={`M${P(-90, 0, 128)}L${P(-10, 0, 128)}M${P(1510, 0, 84)}L${P(1620, 0, 84)}`} strokeWidth={7} stroke={CL} strokeDasharray="22 14" strokeDashoffset={-t * 36 * 8} /><circle cx={300} cy={220} r={120} strokeDasharray="14 9" /><path d="M150 220H450M300 70V370" strokeDasharray="26 8 5 8" /></g>
      <g transform="translate(300 220)" stroke={CL} strokeWidth={4} fill="none"><path d="M-80 -60V60H80V-60" /><path d={wl(-78, 78, 20, (x) => -10 + 5 * Math.sin(TAU * (x / 78 + 2 * t)))} stroke="#7fd4ff" strokeWidth={6} /></g>
      <rect x={30} y={30} width={W - 60} height={H - 60} fill="none" stroke={CL} strokeWidth={3} />
    </Sv>
  );
};
