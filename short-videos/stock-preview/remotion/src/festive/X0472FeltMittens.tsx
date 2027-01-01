import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const f1 = (n: number) => Math.round(n * 10) / 10;
/** Lengkung licin (Catmull-Rom) melalui titik. */
const sm = (p: number[][], close = false) => {
  const n = p.length, g = (i: number) => close ? p[(i + n) % n] : p[clamp(i, 0, n - 1)];
  let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (close ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`; }
  return d + (close ? 'Z' : '');
};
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

export const X0472FeltMittens: React.FC = () => {
  const t = useT(), MT = 'M-150 250H130V120C210 110 260 20 232 -56C212 -108 156 -96 136 -44C132 -30 130 -16 128 -4V-120C128 -300 -152 -300 -152 -120Z', IN = 'M-128 226H108V98C180 94 234 16 212 -44C196 -78 164 -70 154 -34C146 -8 120 20 106 30V-118C106 -270 -130 -270 -130 -118Z';
  const mit = (x: number, y: number, f: number, r: number, c: string, d: string, k: number) => <g key={k} transform={`translate(${x} ${f1(y + Math.abs(wave(t, 2, k * 0.25)) * -26)}) rotate(${f1(r + wave(t, 2, k * 0.25) * 7)}) scale(${f} 1)`}><path d={MT} fill="#1c1a22" opacity={0.3} transform="translate(16 20)" /><path d={MT} fill={c} /><path d={MT} fill="url(#fz)" /><path d={IN} stroke="#fff4e2" strokeWidth={7} strokeDasharray="20 13" strokeDashoffset={f1(-t * 33 * 8)} fill="none" strokeLinecap="round" />
    <path d={flake(-12, -92, 78, 0.1)} stroke="#fff4e2" strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" /><path d={flake(-12, -92, 74, 0.1)} stroke={c} strokeWidth={3} strokeDasharray="9 8" strokeLinecap="round" /><circle cx={-12} cy={-92} r={21} fill={d} /><circle cx={-18} cy={-96} r={3.4} fill="#1c1a22" /><circle cx={-5} cy={-96} r={3.4} fill="#1c1a22" /><circle cx={-18} cy={-85} r={3.4} fill="#1c1a22" /><circle cx={-5} cy={-85} r={3.4} fill="#1c1a22" />
    {[[-90, 60], [66, 66], [-12, 84]].map(([a, b], i) => <g key={i}><path d={`M${a} ${b}c-18 -22 -40 2 0 30c40 -28 18 -52 0 -30Z`} fill={d} stroke="#fff4e2" strokeWidth={4} strokeDasharray="7 6" /></g>)}
    <path d="M-172 176C-60 156 60 156 154 176L158 286C60 304 -60 304 -176 286Z" fill="#fff4e2" />{ar(17, (i) => <path key={i} d={`M${-166 + i * 20} ${f1(172 - Math.sin((i / 16) * 3.14) * 12)}v${f1(114 + Math.sin((i / 16) * 3.14) * 22)}`} stroke="#d9c6a8" strokeWidth={6} strokeLinecap="round" opacity={0.7} />)}<path d="M-172 190C-60 170 60 170 154 190M-174 274C-60 292 60 292 156 274" stroke={d} strokeWidth={6} strokeDasharray="16 11" fill="none" strokeLinecap="round" /></g>;
  return (
    <Svg bg="#b9b6b4">
      <defs><pattern id="ln" width={14} height={14} patternUnits="userSpaceOnUse"><path d="M0 3.5H14M0 10.5H14" stroke="#fff" strokeWidth={3} opacity={0.2} /><path d="M3.5 0V14M10.5 0V14" stroke="#6a6468" strokeWidth={3} opacity={0.15} /></pattern><pattern id="fz" width={34} height={34} patternUnits="userSpaceOnUse"><path d="M2 8l9 4M18 4l7 -3M28 14l5 6M8 24l-6 5M16 20l8 5M24 31l8 -2M12 14l3 -7" stroke="#fff" strokeWidth={1.8} opacity={0.2} /><path d="M6 16l6 5M22 10l6 3M14 30l5 3M30 24l-5 -4" stroke="#300" strokeWidth={1.8} opacity={0.2} /></pattern><Rg id="vg" s={[[0, '#fff', 0.25], [0.6, '#fff', 0], [1, '#2a2228', 0.42]]} /></defs>
      <Full f="#c4c0bd" /><Full f="url(#ln)" /><Full f="url(#vg)" />
      <path d={sm([[330, 560], [480, 470], [620, 560], [770, 640 + wave(t, 2) * 22], [900, 540], [1010, 430], [1120, 540]])} stroke="#1c1a22" strokeWidth={17} opacity={0.25} fill="none" transform="translate(8 12)" />
      {mit(480, 540, 1, -14, '#c92f3e', '#2f8a66', 0)}{mit(1080, 560, -1, 12, '#c92f3e', '#2f8a66', 1)}
      <path d={sm([[440, 800], [560, 930], [760, 900 + wave(t, 2) * 16], [960, 940], [1110, 830]])} stroke="#1c1a22" strokeWidth={15} opacity={0.25} fill="none" transform="translate(7 10)" /><path d={sm([[440, 800], [560, 930], [760, 900 + wave(t, 2) * 16], [960, 940], [1110, 830]])} stroke="#fff4e2" strokeWidth={15} fill="none" strokeLinecap="round" /><path d={sm([[440, 800], [560, 930], [760, 900 + wave(t, 2) * 16], [960, 940], [1110, 830]])} stroke="#c92f3e" strokeWidth={15} strokeDasharray="12 22" fill="none" />
      {[[1560, 860, 44, '#2f8a66'], [1680, 930, 34, '#e8b24a'], [1790, 850, 40, '#c92f3e'], [180, 180, 40, '#e8b24a'], [90, 290, 32, '#2f8a66']].map(([x, y, r, c]: any, i) => <g key={i} transform={`translate(${x} ${y}) rotate(${f1(i * 30 + t * 360 * (i % 2 ? 1 : -1))})`}><circle cx={0} cy={0} r={r + 5} fill="#1c1a22" opacity={0.25} /><circle r={r} fill={c} /><circle r={r * 0.74} fill="none" stroke="#fff" strokeWidth={4} opacity={0.35} />{[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b], j) => <circle key={j} cx={a * r * 0.24} cy={b * r * 0.24} r={r * 0.11} fill="#1c1a22" />)}</g>)}
    </Svg>
  );
};
