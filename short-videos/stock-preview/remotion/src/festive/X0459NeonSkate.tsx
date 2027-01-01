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
/** Hablur salji enam lengan (garis). */
const flake = (x: number, y: number, r: number, a = 0) => ar(6, (i) => { const q = a + (i * TAU) / 6, c = Math.cos(q), s = Math.sin(q), P = (u: number, v: number) => `${f1(x + (c * u - s * v) * r)} ${f1(y + (s * u + c * v) * r)}`; return `M${P(0, 0)}L${P(1, 0)}M${P(0.45, 0)}L${P(0.68, 0.2)}M${P(0.45, 0)}L${P(0.68, -0.2)}M${P(0.7, 0)}L${P(0.88, 0.15)}M${P(0.7, 0)}L${P(0.88, -0.15)}`; }).join('');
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
const Glow: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'g' + c.slice(1)}><stop offset="0" stopColor={c} stopOpacity="0.95" /><stop offset="0.18" stopColor={c} stopOpacity="0.55" /><stop offset="0.5" stopColor={c} stopOpacity="0.16" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#g${c.slice(1)})`} /></g>;
const Snow: React.FC<{t: number; n: number; seed: number; r?: number[]; c?: string; o?: number; k?: number; top?: number; bot?: number}> = ({t, n, seed, r = [1.5, 5], c = '#fff', o = 0.9, k = 1, top = -20, bot = H + 20}) => <g fill={c}>{rng(seed, n, (q, i) => { const z = q(), x = q() * W, y = q(), p = q(), sp = k * (1 + Math.round(z)); return <circle key={i} cx={f1(x + wave(t, 1 + Math.round(p), p) * (18 + 30 * z))} cy={f1(top + mod(y + sp * t) * (bot - top))} r={f1(lerp(r[0], r[1], z * z))} opacity={f1(o * (0.45 + 0.55 * z))} />; })}</g>;

export const X0459NeonSkate: React.FC = () => {
  const t = useT(), fk = (p: number, q: number) => { const u = mod(t - p); return u < 0.02 ? 0.2 : u < 0.035 ? 1 : u < 0.05 ? 0.35 : u < q ? 1 : u < q + 0.03 ? 1 - (u - q) / 0.03 * 0.88 : 0.12; };
  const N = (d: string, c: string, o: number, w = 13) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke="#000" strokeWidth={w} opacity={0.5} transform="translate(16 20)" /><path d={d} stroke={c} strokeWidth={w * 6.5} opacity={f1(o * 10) / 10 * 0.07} /><path d={d} stroke={c} strokeWidth={w * 4} opacity={o * 0.13} /><path d={d} stroke={c} strokeWidth={w * 2.3} opacity={o * 0.3} /><path d={d} stroke={mix('#39303f', c, o)} strokeWidth={w} /><path d={d} stroke={mix('#5a4f60', '#ffffff', o * 0.9)} strokeWidth={w * 0.4} /></g>;
  const a = fk(0.02, 0.86), b = fk(0.08, 0.8), c = fk(0.15, 0.73), d = (i: number) => fk(0.22 + i * 0.035, 0.6), X = 520;
  return (
    <Svg bg="#1b1322">
      {ar(18, (j) => ar(13, (i) => { const r = mulberry32(j * 31 + i)(), x = i * 160 - (j % 2 ? 80 : 0), y = j * 62, q = Math.hypot(x - 760, y - 520) / 900, g = clamp(1 - q) * (0.35 * a + 0.35 * b + 0.3 * c); return <g key={j + '-' + i}><rect x={x + 4} y={y + 4} width={152} height={54} rx={5} fill={mix(mix('#3a2430', '#4d2f38', r), '#7a3f8a', g * 0.55)} /><rect x={x + 4} y={y + 4} width={152} height={7} rx={3} fill="#fff" opacity={f1(0.3 * g + 0.05)} /></g>; }))}
      <Glow x={790} y={500} r={760} c="#ff5fc0" o={0.3 * a} /><Glow x={760} y={800} r={620} c="#4fd8ff" o={0.3 * b} />
      <g transform={`translate(${X - 220} 60)`}>
        {N('M330 130C350 230 356 330 330 440C300 500 316 560 360 600H820C850 560 830 500 770 476C690 450 620 400 604 330L590 130Z', '#ff5fc0', a)}{N('M322 130C400 100 520 100 598 130M326 190H592', '#ff5fc0', a)}
        {N('M590 240L500 262M600 300L504 318M622 360L524 372M664 410L572 420', '#ffe27a', c, 9)}{N('M500 262L600 300M504 318L622 360M524 372L664 410', '#ffe27a', c, 7)}
        {N('M320 690H850C890 690 910 660 900 630M420 606V690M740 606V690', '#4fd8ff', b)}{N(`M360 540H640`, '#4fd8ff', b, 8)}
      </g>
      {[[1240, 260, 86, 0], [1540, 430, 120, 1], [1300, 640, 66, 2], [1690, 180, 54, 3], [1710, 720, 78, 4]].map(([x, y, r, i]) => <g key={i}>{N(flake(x, y, r, Math.PI / 6), ['#8fe8ff', '#c9b0ff'][i % 2], d(i), 7)}</g>)}
      <path d="M560 60V0M940 60V0M1540 310V0" stroke="#0c0810" strokeWidth={6} />
      <path d="M0 1000H1920V1080H0Z" fill="#120b18" /><ellipse cx={780} cy={1010} rx={640} ry={34} fill="#ff5fc0" opacity={f1(0.16 * a * 10) / 10} /><Snow t={t} n={70} seed={5} r={[2, 6]} o={0.75} c="#e9f4ff" />
    </Svg>
  );
};
