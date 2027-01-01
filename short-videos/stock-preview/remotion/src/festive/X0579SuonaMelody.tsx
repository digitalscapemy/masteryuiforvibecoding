import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const f1 = (n: number) => Math.round(n * 100) / 100;
const poly = (p: number[][], close = true) => 'M' + p.map((q) => f1(q[0]) + ' ' + f1(q[1])).join('L') + (close ? 'Z' : '');
/** Lengkung licin (Catmull-Rom) melalui titik. */
const sm = (p: number[][], close = false) => {
  const n = p.length, g = (i: number) => close ? p[(i + n) % n] : p[clamp(i, 0, n - 1)];
  let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (close ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`; }
  return d + (close ? 'Z' : '');
};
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

export const X0579SuonaMelody: React.FC = () => {
  const t = useT(), G = '#e8b650', L = 9, pu = 0.5 + 0.5 * wave(t, 4);
  const rib = (i: number) => { const P = ar(46, (j) => { const u = j / 45, s = 30 + u * 190; return [820 + u * 1240, 420 - Math.sin(u * 2.4) * 120 + (i - (L - 1) / 2) * (13 + u * 40) + Math.sin(u * TAU * 1.5 - TAU * 2 * t + i * 0.16) * s * Math.min(1, u * 3) * 0.6]; }); return <path key={i} d={sm(P)} stroke={i % 3 === 1 ? '#fff0c0' : i % 3 ? '#b8802c' : G} strokeWidth={i % 3 === 1 ? 3 : 7} fill="none" strokeLinecap="round" />; };
  return (
    <Svg bg="#0e0d12">
      <defs><Rg id="bg" a={[700, 470, 1200]} u s={[[0, '#2c2620'], [0.5, '#15131a'], [1, '#08080c']]} /><Lg id="br" a={[0, 0, 0, 1]} s={[[0, '#fff4c8'], [0.3, '#e8b650'], [0.6, '#a8701c'], [1, '#f2cf7a']]} /><Lg id="wd" a={[0, 0, 0, 1]} s={[[0, '#a8402c'], [0.4, '#6a1c18'], [1, '#2c0a0c']]} /></defs><Full f="url(#bg)" />
      {[-1, 1].map((s) => ar(5, (i) => <path key={s + '-' + i} d={`M${s > 0 ? 1920 - 40 - i * 26 : 40 + i * 26} ${s > 0 ? 1040 - i * 26 : 1040 - i * 26}V${640 + i * 70}M${s > 0 ? 1920 - 40 - i * 26 : 40 + i * 26} ${1040 - i * 26}H${s > 0 ? 1500 + i * 70 : 420 - i * 70}`} stroke={G} strokeWidth={4} opacity={0.5 - i * 0.07} fill="none" />))}{ar(21, (i) => { const a = Math.PI * (1 + (i / 20)), k = 0.5 + 0.5 * wave(t, 2, i / 10); return <path key={i} d={`M${f1(960 + Math.cos(a) * 210)} ${f1(1080 + Math.sin(a) * 210)}L${f1(960 + Math.cos(a) * (i % 2 ? 300 : 360))} ${f1(1080 + Math.sin(a) * (i % 2 ? 300 : 360))}`} stroke={G} strokeWidth={6} opacity={f1(0.25 + 0.5 * k)} strokeLinecap="round" />; })}<path d="M750 1080A210 210 0 0 1 1170 1080M790 1080A170 170 0 0 1 1130 1080" stroke={G} strokeWidth={5} fill="none" opacity={0.6} />
      <g>{ar(L, rib)}</g>{rng(6, 30, (r, i) => { const k = mod(r() + t * (1 + (i % 2))), x = 820 + k * 1200, y = 420 - Math.sin(k * 2.4) * 120 + (r() - 0.5) * (80 + k * 520), s = (5 + r() * 9) * Math.sin(Math.PI * k); return <path key={i} d={star(x, y, s, 4, 0.3)} fill={i % 2 ? '#fff0c0' : G} />; })}
      <g transform={`translate(560 590) rotate(${f1(-33 + wave(t, 2) * 2)})`}><path d={`M-470 -9H-400V9H-470Z`} fill="url(#br)" /><circle cx={-404} r={33} fill="url(#br)" /><path d="M-398 -15H-340V15H-398Z" fill="url(#br)" /><path d="M-344 -24L70 -46V46L-344 24Z" fill="url(#wd)" />{ar(7, (i) => <g key={i}><path d={`M${-318 + i * 56} ${f1(-26 - i * 2.9)}H${-306 + i * 56}V${f1(26 + i * 2.9)}H${-318 + i * 56}Z`} fill="url(#br)" /><ellipse cx={-284 + i * 56} cy={-4} rx={9} ry={12} fill="#14060a" stroke={G} strokeWidth={3} opacity={f1(Math.floor(mod(t * 8) * 7) === i ? 1 : 0.85)} /></g>)}<path d="M62 -54H92V54H62Z" fill="url(#br)" /><path d="M90 -50C170 -56 210 -90 270 -176C286 -176 290 176 270 176C210 90 170 56 90 50Z" fill="url(#br)" /><path d="M130 -40C190 -50 220 -84 256 -136M130 -10C200 -14 240 -30 264 -44" stroke="#fff8dc" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.7} /><ellipse cx={270} rx={f1(34 + pu * 2)} ry={178} fill="#2c1a0a" stroke="url(#br)" strokeWidth={13} /><ellipse cx={268} rx={17} ry={120} fill="#0c0608" /><path d={`M76 54C60 110 ${f1(100 + wave(t, 2, 0.1) * 20)} 150 ${f1(70 + wave(t, 2, 0.2) * 34)} 230M80 54C100 120 ${f1(60 + wave(t, 2, 0.1) * 20)} 160 ${f1(110 + wave(t, 2, 0.25) * 34)} 220`} stroke="#d8303a" strokeWidth={13} fill="none" strokeLinecap="round" /></g>
      <rect x={24} y={24} width={1872} height={1032} fill="none" stroke={G} strokeWidth={5} /><rect x={40} y={40} width={1840} height={1000} fill="none" stroke={G} strokeWidth={2} opacity={0.6} />
    </Svg>
  );
};
