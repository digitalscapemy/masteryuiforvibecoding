import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = clamp((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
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
const Rg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} cx={a[0]} cy={a[1]} r={a[2]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</radialGradient>;
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;

const WEDGE = 'M0 0L300 0L300 -46L262 -58L270 -92L226 -84L232 -134L210 -121ZM66 -10L100 -40L112 -8ZM140 -12L176 -70L196 -12ZM222 -12L246 -42L268 -12ZM118 -52L142 -82L150 -62Z';
export const X0455SnowflakeScissor: React.FC = () => {
  const t = useT(), k = clamp(1.25 * (0.5 - 0.5 * Math.cos(TAU * t)) - 0.125), n = 12, X = 660, Y = 540, half = Math.PI / 6;
  const S = ar(n, (i) => { const st = i / n, u = ss(st * 0.72, st * 0.72 + 0.26, k); return {i, u}; });
  return (
    <Svg bg="#2f7fc4">
      <defs><Rg id="bg" a={[0.35, 0.45, 0.85]} s={[[0, '#56a8e2'], [0.6, '#2f7fc4'], [1, '#1b5796']]} /></defs><Full f="url(#bg)" />
      {ar(30, (i) => <path key={i} d={`M0 ${i * 38}C600 ${i * 38 + 12} 1200 ${i * 38 - 12} 1920 ${i * 38}`} stroke="#fff" strokeWidth={2} opacity={0.05} fill="none" />)}
      {rng(6, 46, (r, i) => { const x = 60 + r() * 1800, y = 60 + r() * 960, s = 10 + r() * 20, d = Math.hypot(x - X, y - Y); return d < 380 ? null : <g key={i} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(r() * 360 + wave(t, 1, r()) * 9)})`}><path d={`M${-s} ${s * 0.6}L0 ${-s}L${s} ${s * 0.5}Z`} fill="#0f3f74" opacity={0.3} transform="translate(4 6)" /><path d={`M${-s} ${s * 0.6}L0 ${-s}L${s} ${s * 0.5}Z`} fill={i % 4 ? '#f6fbff' : '#d8ebf8'} /></g>; })}
      <g transform={`translate(${X} ${Y}) rotate(${f1(-90 + wave(t, 1) * 24)})`}>
        <g opacity={0.3} transform="translate(12 16)">{S.map(({i, u}) => u > 0.02 || i === 0 ? <path key={i} d={WEDGE} fill="#0b3160" transform={`rotate(${f1((Math.floor((i + 1) / 2) * 2 * half * 180) / Math.PI)}) scale(1 ${i % 2 ? -1 : 1})`} /> : null)}</g>
        {S.map(({i, u}) => { const fold = Math.cos(Math.PI * (1 - u)), base = Math.floor(i / 2) * 60 + (i % 2 ? 60 : 0), ax = i * 30; if (i && u <= 0.001) return null; const prev = `rotate(${base}) scale(1 ${i % 2 ? 1 : 1})`; return <g key={i} transform={i === 0 ? '' : `rotate(${ax}) scale(1 ${f1(fold * 1000) / 1000}) rotate(${-ax})`}><path d={WEDGE} transform={`${prev}${i % 2 ? '' : ' scale(1 1)'} ${i % 2 ? 'scale(1 1)' : 'scale(1 -1)'}`} fill={fold < 0 ? '#c9dff0' : i % 2 ? '#ffffff' : '#eaf4fc'} fillRule="evenodd" stroke="#cfe3f2" strokeWidth={2} /></g>; })}
        {k < 0.99 && <g opacity={f1(1 - k)}>{ar(4, (i) => <path key={i} d={`M${30 + i * 4} ${i * 3}L300 ${i * 4}`} stroke="#b9d2e6" strokeWidth={3} />)}</g>}
      </g>
      <g transform="translate(1500 640) rotate(-38)">{[1, -1].map((s) => { const a = 13 + wave(t, 4) * 9; return <g key={s} transform={`rotate(${f1(s * a)})`}><path d="M-16 -8L270 -5L290 2L-10 16Z" fill="#0b3160" opacity={0.3} transform="translate(10 16)" /><path d={s > 0 ? 'M-20 -14L286 -3L-20 12Z' : 'M-20 14L286 3L-20 -12Z'} fill={s > 0 ? '#eef3f8' : '#b9c6d4'} /><path d={`M-10 ${s * -4}C-80 ${s * -6} -110 ${s * 24} -150 ${s * 44}C-230 ${s * 84} -290 ${s * 40} -256 ${s * -2}C-226 ${s * -34} -150 ${s * -20} -10 ${s * -20}Z`} fill="#e2394e" /><ellipse cx={-208} cy={s * 24} rx={36} ry={21} fill="#2f7fc4" transform={`rotate(${s * -22} -208 ${s * 24})`} /></g>; })}<circle r={15} fill="#8796a8" /><circle cx={-3} cy={-3} r={6} fill="#fff" /></g>
      {[[1270, 210, 84, 12], [1690, 250, 110, -16], [1120, 900, 70, 30]].map(([x, y, r, a], i) => <g key={i}><path d={flake(x + 7, y + 10, r, a)} stroke="#0b3160" strokeWidth={r * 0.17} opacity={0.3} strokeLinejoin="round" /><path d={flake(x, y, r, a + wave(t, 1, i * 0.3) * 0.16)} stroke="#ffffff" strokeWidth={r * 0.17} strokeLinejoin="round" /></g>)}
    </Svg>
  );
};
