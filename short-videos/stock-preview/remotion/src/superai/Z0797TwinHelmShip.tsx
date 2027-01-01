import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** kemudi kapal dengan dua roda berputar serentak | roda putar, laut miring */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
/** Lengkung licin (Catmull-Rom) melalui titik. */
const sm = (p: number[][], z = false) => {
  const n = p.length, g = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; }
  return d + (z ? 'Z' : '');
};
const blob = (x: number, y: number, rx: number, ry: number, seed: number, amp = 0.12, t = 0, n = 9) => { const r = mulberry32(seed); return sm(Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, k = 1 + amp * ((r() - 0.5) * 2 + wave(t, 1, r()) * 0.6); return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; }), true); };
const Bg: React.FC<{c: string[]; r?: [number, number, number]; id?: string; a?: number}> = ({c, r, id = 'bg', a = 0}) => (
  <>
    <defs>{r ? <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={r[0]} cy={r[1]} r={r[2]}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>
      : <linearGradient id={id} x1={0} y1={0} x2={a} y2={1}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>}</defs>
    <rect x={-5} y={-5} width={W + 10} height={H + 10} fill={`url(#${id})`} />
  </>
);
/** Cahaya lembut (gradient, tanpa blur). */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => {
  const id = `g${c.slice(1)}`;
  return <><defs><radialGradient id={id}><stop offset={0} stopColor={c} /><stop offset={0.35} stopColor={c} stopOpacity={0.45} /><stop offset={0.7} stopColor={c} stopOpacity={0.1} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#${id})`} opacity={o} /></>;
};
/** Tekstur butir kertas statik. */
const Gr: React.FC<{n?: number; c?: string; o?: number; s?: number}> = ({n = 420, c = '#000000', o = 0.07, s = 91}) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) d += `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}l${(1 + r() * 4).toFixed(1)} ${(r() * 3 - 1.5).toFixed(1)}`; return <path d={d} stroke={c} strokeWidth={2.4} strokeLinecap="round" opacity={o} fill="none" />; };

const S0: React.FC = () => {
  const t = useT();
const a = 46 * wave(t, 1), rl = 2.6 * wave(t, 1, 0.12), wv = (y: number, am: number, sp: number, f: number, ph: number) => { const P = N(50).map((i) => [i * 44 - 80, y + am * Math.sin(i * 44 / f + TAU * (sp * t + ph)) + am * 0.4 * Math.sin(i * 44 / (f * 0.45) - TAU * (sp * t - ph))]); return `M-90 1200L${P.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L')}L2100 1200Z`; }, wh = (x: number, c: string, c2: string) => <g transform={`translate(${x} 800)`}><path d="M-46 340L-30 20H30L46 340Z" fill="#5a2f24" /><path d="M-30 20H-8L-16 340H-46Z" fill="#7a4434" /><g transform={`rotate(${a})`}>{N(8).map((i) => <g key={i} transform={`rotate(${i * 45})`}><path d="M-12 -40L-9 -250H9L12 -40Z" fill={c} /><path d="M-15 -250C-20 -290 -13 -318 0 -322C13 -318 20 -290 15 -250Z" fill={i ? c2 : '#ffd27a'} /><path d="M-5 -60V-244" stroke="#fff" strokeWidth={4} opacity={0.35} /></g>)}<circle r={206} fill="none" stroke={c2} strokeWidth={46} /><circle r={206} fill="none" stroke={c} strokeWidth={28} /><circle r={216} fill="none" stroke="#fff" strokeWidth={5} opacity={0.35} />{N(16).map((i) => <circle key={i} cx={Math.cos(i * TAU / 16 + 0.2) * 206} cy={Math.sin(i * TAU / 16 + 0.2) * 206} r={6} fill="#ffd27a" />)}<circle r={62} fill={c2} /><circle r={42} fill="#ffd27a" /><circle r={21} fill={c2} /></g></g>;
return <>
  <g transform={`rotate(${rl} 960 540) scale(1.08) translate(-70 -40)`}><Bg c={['#8fc0e0', '#cfe3ea', '#fbe3cc', '#f7c9b0']} /><circle cx={1000} cy={400} r={96} fill="#fff3dc" opacity={0.9} /><Gl x={1000} y={400} r={420} c="#fff0d0" o={0.7} />{N(6).map((i) => <g key={i} opacity={0.5}>{N(3).map((j) => <path key={j} d={blob(200 + i * 330 + 40 * wave(t, 1, i * 0.2), 170 + (i % 3) * 60, 190 - j * 44, 56 - j * 13, i * 3 + j, 0.25)} fill={i % 2 ? '#fff' : '#f7d6cc'} opacity={0.4} />)}</g>)}
    {[[540, 16, 1, 260, 0, '#7fb0cc'], [590, 24, 2, 210, 0.3, '#5a98bf'], [660, 32, 2, 300, 0.6, '#3f7fae'], [760, 40, 3, 340, 0.1, '#2c6796']].map(([y, am, sp, f, ph, c], i) => <g key={i}><path d={wv(y as number, am as number, sp as number, f as number, ph as number)} fill={c as string} opacity={0.85} /><path d={wv((y as number) + 26, am as number, sp as number, f as number, (ph as number) + 0.03)} fill="#fff" opacity={0.1} /></g>)}{N(24).map((i) => { const u = mod(t * 2 + i / 24); return <path key={i} d={`M${(i * 373) % 2000} ${590 + (i * 53) % 260 + 12 * Math.sin(u * TAU)}q22 -12 44 0t44 0`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.6 * Math.sin(Math.PI * u)} />; })}{N(3).map((i) => { const f = 16 * wave(t, 6, i * 0.3), x = mod(i * 800 + 2400 * t, 2400) - 200; return <path key={i} d={`M${x - 40} ${250 + i * 60 - f}Q${x - 18} ${230 + i * 60} ${x} ${252 + i * 60}Q${x + 18} ${230 + i * 60} ${x + 40} ${250 + i * 60 - f}`} stroke="#4a5f7a" strokeWidth={7} fill="none" strokeLinecap="round" />; })}</g>
  <path d="M0 0H1920V1080H0ZM90 84V850Q960 790 1830 850V84Q960 40 90 84Z" fill="#6b3a2c" fillRule="evenodd" /><path d="M90 84V850Q960 790 1830 850V84Q960 40 90 84Z" fill="none" stroke="#9a5f44" strokeWidth={15} /><path d="M600 60V816M1320 60V816" stroke="#6b3a2c" strokeWidth={30} /><path d="M592 60V816M1312 60V816" stroke="#9a5f44" strokeWidth={6} /><path d="M-10 870Q960 800 1930 870V1090H-10Z" fill="#8a4d38" /><path d="M-10 870Q960 800 1930 870V892Q960 822 -10 892Z" fill="#b87352" />
  <g transform="translate(960 950)"><circle r={88} fill="#4a261c" /><circle r={74} fill="#fbf0dc" /><circle r={74} fill="none" stroke="#ffd27a" strokeWidth={9} />{N(12).map((i) => <path key={i} d="M0 -62V-50" stroke="#6b3a2c" strokeWidth={i % 3 ? 3 : 7} transform={`rotate(${i * 30})`} />)}<g transform={`rotate(${-a * 0.5})`}><path d="M0 -52L12 0H-12Z" fill="#d9483a" /><path d="M0 52L12 0H-12Z" fill="#3f7fae" /></g><circle r={8} fill="#4a261c" /></g>
  {wh(430, '#c9533f', '#8f2f28')}{wh(1490, '#3f8fc4', '#22557f')}<Gr c="#fff" o={0.07} n={700} />
</>;
};

export const Z0797TwinHelmShip: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
