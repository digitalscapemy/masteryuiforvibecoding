import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const f1 = (n: number) => Math.round(n * 100) / 100;
const poly = (p: number[][], close = true) => 'M' + p.map((q) => f1(q[0]) + ' ' + f1(q[1])).join('L') + (close ? 'Z' : '');
const star = (x: number, y: number, r: number, n = 5, k = 0.42, a = -90) => poly(ar(n * 2, (i) => { const q = ((a + (i * 180) / n) * Math.PI) / 180, R = i % 2 ? r * k : r; return [x + Math.cos(q) * R, y + Math.sin(q) * R]; }));
const Svg: React.FC<{bg?: string; children?: React.ReactNode}> = ({bg, children}) => (
  <AbsoluteFill style={{background: bg}}>
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <defs>
        <radialGradient id="hi" cx="0.34" cy="0.28" r="0.5"><stop offset="0" stopColor="#fff" stopOpacity="0.85" /><stop offset="0.25" stopColor="#fff" stopOpacity="0.3" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        <radialGradient id="sh" cx="0.4" cy="0.35" r="0.68"><stop offset="0.35" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#0a0620" stopOpacity="0.55" /></radialGradient>
        <radialGradient id="sd"><stop offset="0" stopColor="#05030f" stopOpacity="0.55" /><stop offset="0.6" stopColor="#05030f" stopOpacity="0.22" /><stop offset="1" stopColor="#05030f" stopOpacity="0" /></radialGradient>
      </defs>
      {children}
    </svg>
  </AbsoluteFill>
);
const Lg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</linearGradient>;
const Rg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} cx={a[0]} cy={a[1]} r={a[2]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</radialGradient>;
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;
const Glow: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'g' + c.slice(1)}><stop offset="0" stopColor={c} stopOpacity="0.95" /><stop offset="0.18" stopColor={c} stopOpacity="0.55" /><stop offset="0.5" stopColor={c} stopOpacity="0.16" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#g${c.slice(1)})`} /></g>;

export const X0548LanternCorners: React.FC = () => {
  const t = useT(), gx = -900 + t * 3800, fr = (x: number, y: number, sx: number, sy: number) => `translate(${x} ${y}) scale(${sx} ${sy})`;
  const key = 'M0 0H300M0 0V300M24 24H250V76H76V250H24ZM50 50H224M50 50V224M100 100H170V170H100ZM118 118H152V152H118Z';
  const lan = (x: number, y: number, s: number, p: number, L: number, k: any) => { const g = 0.5 + 0.5 * wave(t, 2, p); return <g key={k} transform={`translate(${x} ${y}) rotate(${f1(wave(t, 2, p) * 5)})`}><path d={`M0 0V${L}`} stroke="url(#gd)" strokeWidth={4} /><g transform={`translate(0 ${L}) scale(${s})`}><Glow x={0} y={74} r={190} c="#ffb04a" o={f1(0.3 + 0.25 * g)} /><path d="M-40 0H40L32 16H-32Z" fill="url(#gd)" /><path d="M-34 16C-116 36 -116 114 -34 134H34C116 114 116 36 34 16Z" fill="url(#lr)" stroke="url(#gd)" strokeWidth={4} /><path d="M-22 16C-74 46 -74 104 -22 134M0 16V134M22 16C74 46 74 104 22 134" stroke="url(#gd)" strokeWidth={3.4} fill="none" /><path d={star(0, 75, 25, 8, 0.55, 0)} fill="url(#gd)" /><path d="M-32 134H32L40 150H-40Z" fill="url(#gd)" /><circle cy={164} r={10} fill="#3fa88a" stroke="url(#gd)" strokeWidth={3} />{[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${i * 2} 174Q${f1(i * 4 + wave(t, 2, p - 0.1) * 5)} 210 ${f1(i * 5 + wave(t, 2, p - 0.16) * 13)} ${256 - Math.abs(i) * 3}`} stroke={i % 2 ? '#e8b64c' : '#f6d98a'} strokeWidth={4} fill="none" strokeLinecap="round" />)}</g></g>; };
  return (
    <Svg bg="#a8141f">
      <defs><Rg id="bg" a={[0.5, 0.5, 0.72]} s={[[0, '#cf2530'], [0.6, '#b01824'], [1, '#760c18']]} /><linearGradient id="gd" gradientUnits="userSpaceOnUse" x1={0} y1={0} x2={260} y2={260}>{[[0, '#b8842c'], [0.3, '#f6dc94'], [0.5, '#d9a440'], [0.72, '#fff3c4'], [1, '#b07a24']].map(([o, c]: any) => <stop key={o} offset={o} stopColor={c} />)}</linearGradient><Lg id="lr" a={[0, 0, 1, 0]} s={[[0, '#a80f1c'], [0.45, '#f0483c'], [1, '#9c0d1a']]} /><linearGradient id="gf" gradientUnits="userSpaceOnUse" x1={f1(gx - 420)} y1={0} x2={f1(gx + 420)} y2={420}>{[[0, '#c9933a'], [0.42, '#e0b053'], [0.5, '#fffbe2'], [0.58, '#e0b053'], [1, '#c9933a']].map(([o, c]: any) => <stop key={o} offset={o} stopColor={c} />)}</linearGradient><pattern id="wv" width={120} height={60} patternUnits="userSpaceOnUse"><g fill="none" stroke="#e8a04c" strokeWidth={2} opacity={0.15}>{[[0, 60], [60, 30], [120, 60], [0, 0], [120, 0]].map(([x, y], i) => <g key={i}>{[56, 42, 28, 14].map((r) => <path key={r} d={`M${x - r} ${y}A${r} ${r} 0 0 1 ${x + r} ${y}`} />)}</g>)}</g></pattern></defs>
      <Full f="url(#bg)" /><Full f="url(#wv)" />
      <g stroke="url(#gf)" strokeWidth={9} fill="none" strokeLinejoin="miter"><path d="M44 44H1876V1036H44Z" /><path d="M70 70H1850V1010H70Z" strokeWidth={4} />{[[70, 70, 1, 1], [1850, 70, -1, 1], [70, 1010, 1, -1], [1850, 1010, -1, -1]].map(([x, y, a, b], i) => <g key={i}>{key.split('M').slice(1).map((d, j) => { const pts = d; return <path key={j} d={tf('M' + pts, x, y, a, b)} strokeWidth={j < 2 ? 9 : 7} />; })}</g>)}{[[960, 70, 1], [960, 1010, -1]].map(([x, y, s], i) => <path key={i} d={`M${x - 250} ${y}C${x - 190} ${y} ${x - 190} ${y + s * 44} ${x - 130} ${y + s * 44}H${x - 60}C${x - 30} ${y + s * 44} ${x - 24} ${y + s * 72} ${x} ${y + s * 72}C${x + 24} ${y + s * 72} ${x + 30} ${y + s * 44} ${x + 60} ${y + s * 44}H${x + 130}C${x + 190} ${y + s * 44} ${x + 190} ${y} ${x + 250} ${y}`} strokeWidth={6} />)}</g>
      <circle cx={960} cy={92} r={17} fill="url(#gf)" /><circle cx={960} cy={988} r={17} fill="url(#gf)" />
      {lan(190, 88, 1.25, 0, 130, 1)}{lan(1730, 88, 1.25, 0.5, 130, 2)}{lan(390, 74, 0.8, 0.25, 50, 3)}{lan(1530, 74, 0.8, 0.75, 50, 4)}
      {[[1, 250, 960], [-1, 1670, 960]].map(([s, x, y], i) => <g key={i} transform={fr(x, y, s, 1)}>{[[0, 0, 1], [-96, -60, 0.72], [104, 14, 0.66]].map(([a, b, k], j) => <g key={j} transform={`translate(${a} ${b}) scale(${f1(k * (1 + 0.03 * wave(t, 2, j * 0.3)))})`}>{[8, 6].map((n, m) => ar(n, (q) => <path key={m + '-' + q} d="M0 0C-34 -30 -26 -76 0 -84C26 -76 34 -30 0 0Z" fill={m ? '#e8404a' : '#c9222e'} stroke="url(#gf)" strokeWidth={3.5} transform={`rotate(${(q * 360) / n + m * 20}) scale(${m ? 0.66 : 1})`} />))}<circle r={15} fill="url(#gf)" /></g>)}</g>)}
      {rng(8, 46, (r, i) => { const s = Math.max(0, wave(t, 2 + (i % 3), r())) ** 3, x = r() * 1700 + 110, y = r() * 860 + 110, R = (5 + r() * 9) * s; return R > 0.6 ? <path key={i} d={star(x, y, R, 4, 0.22)} fill="#ffe9a8" opacity={f1(0.85 * s)} /> : null; })}
    </Svg>
  );
};
const tf = (d: string, x: number, y: number, a: number, b: number) => { let cx = 0, cy = 0, o = ''; d.replace(/([MHVZ])([^MHVZ]*)/g, (_, k, v) => { const n = v.trim().split(/[ ,]+/).map(Number); if (k === 'M') [cx, cy] = n; else if (k === 'H') cx = n[0]; else if (k === 'V') cy = n[0]; o += k === 'Z' ? 'Z' : `${k === 'M' ? 'M' : 'L'}${x + cx * a} ${y + cy * b}`; return ''; }); return o; };
