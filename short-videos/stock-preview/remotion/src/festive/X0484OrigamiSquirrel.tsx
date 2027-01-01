import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const mix = (a: string, b: string, k: number) => { const p = (c: string, i: number) => c.length < 5 ? parseInt(c[1 + i] + c[1 + i], 16) : parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lerp(p(a, i), p(b, i), clamp(k))).toString(16).padStart(2, '0')).join(''); };
const f1 = (n: number) => Math.round(n * 100) / 100;
const poly = (p: number[][], close = true) => 'M' + p.map((q) => f1(q[0]) + ' ' + f1(q[1])).join('L') + (close ? 'Z' : '');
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
const Rg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} cx={a[0]} cy={a[1]} r={a[2]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</radialGradient>;
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;
const T: React.FC<{x?: number; y?: number; s?: number | string; r?: number; o?: number; children?: React.ReactNode}> = ({x = 0, y = 0, s, r, o, children}) => <g transform={`translate(${f1(x)} ${f1(y)})${r ? ` rotate(${Math.round(r * 100) / 100})` : ''}${s !== undefined ? ` scale(${s})` : ''}`} opacity={o}>{children}</g>;

export const X0484OrigamiSquirrel: React.FC = () => {
  const t = useT(), w = wave(t, 1), n = wave(t, 2), h = wave(t, 2, 0.1) * 3, F = (P: number[][], c: string, k?: any) => <path key={k} d={poly(P)} fill={c} stroke={c} strokeWidth={1.2} strokeLinejoin="round" />;
  const tail = ar(7, (i) => { const a = (-58 - i * (25 + w * 3.4)) * Math.PI / 180, b = (-58 - (i + 1) * (25 + w * 3.4)) * Math.PI / 180, R = 330 + 62 * Math.sin(i * 0.52 + 0.3), r = 120, X = 1480, Y = 580 - 20 * w; return {a, b, R, r, X, Y, i}; });
  return (
    <Svg bg="#f3e6d2">
      <defs><Rg id="bg" a={[0.62, 0.42, 0.85]} s={[[0, '#fff7ea'], [0.55, '#f3dfc2'], [1, '#d6b185']]} /></defs><Full f="url(#bg)" /><path d="M0 860L1920 810V1080H0Z" fill="#c99a6c" opacity={0.4} />
      {[[250, 850, 1.1, '#2f8f6a', '#1f6a50'], [520, 870, 0.75, '#3fa57c', '#2a7c5c']].map(([x, y, s, a, b]: any, i) => <T key={i} x={x} y={y} s={s}><path d="M-150 20L150 14L210 44L-60 50Z" fill="#8a5f3a" opacity={0.3} />{[[0, 150], [-110, 120], [-205, 92]].map(([yy, ww], j) => <g key={j}>{F([[0, yy - 150], [-ww, yy], [0, yy + 14]], a)}{F([[0, yy - 150], [ww, yy], [0, yy + 14]], b)}{F([[0, yy - 60], [-ww, yy], [0, yy + 14]], mix(a, '#ffffff', 0.18))}</g>)}</T>)}
      <path d="M1000 880L1740 850L1880 900L1180 930Z" fill="#8a5f3a" opacity={0.35} />
      {tail.map(({a, b, R, r, X, Y, i}) => { const P = (q: number, d: number) => [X + Math.cos(q) * d, Y + Math.sin(q) * d * 1.06], m = (a + b) / 2, s = 0.5 + 0.5 * Math.cos(m + 2.2 + w * 0.3); return <g key={i}>{F([P(a, r), P(a, R * 0.94), P(m, R + 46)], mix('#a8451a', '#f6a052', s))}{F([P(a, r), P(m, R + 46), P(b, R * 0.94), P(b, r)], mix('#8a3612', '#e5813a', s))}{F([P(a, r), P(m, R * 0.6), P(b, r)], mix('#c0601f', '#ffc98a', s))}</g>; })}
      <g transform={`translate(0 ${f1(n * 3)})`}>
        {F([[1460, 560], [1530, 760], [1400, 870], [1250, 840], [1230, 660], [1330, 540]], '#e07a30')}{F([[1460, 560], [1530, 760], [1390, 730]], '#b8521c')}{F([[1390, 730], [1530, 760], [1400, 870]], '#d0671f')}{F([[1330, 540], [1460, 560], [1390, 730]], '#f29a4c')}{F([[1230, 660], [1330, 540], [1290, 800]], '#fff0d8')}{F([[1230, 660], [1290, 800], [1250, 840]], '#ead2ac')}{F([[1330, 540], [1390, 730], [1290, 800]], '#e88a3c')}{F([[1290, 800], [1390, 730], [1400, 870], [1250, 840]], '#c76424')}
        {F([[1400, 870], [1530, 770], [1560, 860], [1490, 890]], '#f29a4c')}{F([[1400, 870], [1490, 890], [1180, 890], [1250, 846]], '#a8481a')}{F([[1180, 890], [1250, 846], [1300, 890]], '#f6b06a')}
        <g transform={`rotate(${f1(h)} 1330 540)`}>{F([[1290, 330], [1310, 220], [1366, 330]], '#a8481a')}{F([[1346, 330], [1400, 216], [1420, 350]], '#f29a4c')}{F([[1400, 216], [1420, 350], [1384, 330]], '#b8521c')}{F([[1290, 330], [1420, 340], [1330, 440]], '#f6a860')}{F([[1420, 340], [1450, 450], [1330, 440]], '#d9742c')}{F([[1450, 450], [1390, 560], [1330, 440]], '#b8521c')}{F([[1330, 440], [1390, 560], [1270, 540]], '#fff0d8')}{F([[1290, 330], [1330, 440], [1210, 430]], '#e5813a')}{F([[1210, 430], [1330, 440], [1270, 540]], '#fbe0ba')}{F([[1210, 430], [1172, 446], [1216, 476]], '#4a2014')}<path d={poly([[1296, 392], [1316, 382], [1330, 398], [1314, 414]])} fill="#2a120c" /><path d={poly([[1306, 388], [1316, 384], [1314, 396]])} fill="#fff" /></g>
        <g transform={`translate(0 ${f1(n * 6)}) rotate(${f1(n * 3)} 1180 650)`}>{F([[1120, 620], [1190, 580], [1250, 620], [1186, 640]], '#6b4224')}{F([[1120, 620], [1186, 640], [1250, 620], [1240, 650], [1186, 664], [1130, 650]], '#8a5a30')}{F([[1130, 650], [1186, 664], [1180, 740]], '#e9b45c')}{F([[1186, 664], [1240, 650], [1180, 740]], '#c48a34')}{F([[1184, 584], [1196, 584], [1194, 556]], '#4a2a14')}{F([[1330, 600], [1250, 660], [1226, 690], [1346, 660]], '#f29a4c')}{F([[1250, 660], [1226, 690], [1206, 676], [1232, 648]], '#4a2014')}</g>
      </g>
      {rng(4, 20, (r, i) => { const k = mod(r() + t), x = 80 + r() * 1000, y = -40 + k * 940, s = 15 + r() * 15, a = r() * 360 + t * 360, f = Math.abs(Math.cos(TAU * (t * 2 + r()))) * 0.7 + 0.3; return <g key={i} transform={`translate(${f1(x + wave(t, 1, r()) * 40)} ${f1(y)}) rotate(${f1(a)}) scale(1 ${f1(f)})`} opacity={f1(Math.min(1, k * 8, (1 - k) * 8))}>{F([[-s, 0], [0, -s], [s, 0]], ['#ffffff', '#e2694a', '#3fa57c'][i % 3])}{F([[-s, 0], [0, s], [s, 0]], ['#e4ddd2', '#b8452c', '#2a7c5c'][i % 3])}</g>; })}
    </Svg>
  );
};
