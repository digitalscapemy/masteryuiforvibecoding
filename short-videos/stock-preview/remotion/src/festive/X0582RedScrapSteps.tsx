import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const f1 = (n: number) => Math.round(n * 100) / 100;
/** Lengkung licin (Catmull-Rom) melalui titik. */
const sm = (p: number[][], close = false) => {
  const n = p.length, g = (i: number) => close ? p[(i + n) % n] : p[clamp(i, 0, n - 1)];
  let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (close ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`; }
  return d + (close ? 'Z' : '');
};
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
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;
const Snow: React.FC<{t: number; n: number; seed: number; r?: number[]; c?: string; o?: number; k?: number; top?: number; bot?: number}> = ({t, n, seed, r = [1.5, 5], c = '#fff', o = 0.9, k = 1, top = -20, bot = H + 20}) => <g fill={c}>{rng(seed, n, (q, i) => { const z = q(), x = q() * W, y = q(), p = q(), sp = k * (1 + Math.round(z)); return <circle key={i} cx={f1(x + wave(t, 1 + Math.round(p), p) * (18 + 30 * z))} cy={f1(top + mod(y + sp * t) * (bot - top))} r={f1(lerp(r[0], r[1], z * z))} opacity={f1(o * (0.45 + 0.55 * z))} />; })}</g>;

export const X0582RedScrapSteps: React.FC = () => {
  const t = useT(), C = ['#d8242c', '#b3161f', '#ee4a42', '#8f0f18', '#f2b44c'];
  return (
    <Svg bg="#e6ecf4">
      <defs><filter id="ps" x="-5%" y="-5%" width="110%" height="115%"><feDropShadow dx="0" dy="9" stdDeviation="7" floodColor="#2a3a5c" floodOpacity="0.35" /></filter><pattern id="pp" width={170} height={170} patternUnits="userSpaceOnUse">{rng(6, 70, (r, i) => <path key={i} d={`M${f1(r() * 170)} ${f1(r() * 170)}l${f1(r() * 20 - 10)} ${f1(r() * 8 - 4)}`} stroke={i % 2 ? '#fff' : '#8a98b8'} strokeWidth={1.4} opacity={0.3} />)}</pattern></defs>
      <path d="M0 0H1920V330H0Z" fill="#f6f9fd" />{[[330, '#dfe6f0', '#9aa6bc'], [530, '#d3dcea', '#8c99b2'], [740, '#c9d3e4', '#808ea8'], [960, '#bfcade', '#7686a2']].map(([y, a, b]: any, i) => <g key={y}><g filter="url(#ps)"><path d={sm(ar(25, (j) => [j * 84 - 40, y + Math.sin(j * 1.9 + i) * 5])) + 'L2000 1200L-60 1200Z'} fill={a} /></g><path d={sm(ar(25, (j) => [j * 84 - 40, y + Math.sin(j * 1.9 + i) * 5])) + `L2000 ${y + 42}L-60 ${y + 42}Z`} fill={b} />{ar(8, (j) => <path key={j} d={`M${j * 260 + (i % 2) * 130} ${y + 42}l6 ${150}`} stroke={b} strokeWidth={4} opacity={0.4} />)}<path d={sm(ar(33, (j) => [j * 64 - 40, y + 30 + Math.sin(j * 1.3 + i * 2) * 11])) + `L2000 ${y - 26}` + sm(ar(33, (j) => [1990 - j * 64, y - 22 + Math.sin(j * 0.9 + i) * 15])).slice(1).replace(/^/, 'L') + 'Z'} fill="#fff" /></g>)}<path d="M-20 250C300 200 500 300 800 250C1100 210 1500 290 1940 240V-20H-20Z" fill="#fff" />
      {rng(3, 300, (r, i) => { const x = 960 + (r() + r() + r() - 1.5) * 1250, y = 400 + Math.pow(r(), 0.7) * 660, a = r() * 180, w = 15 + r() * 27, h = 9 + r() * 15, fl = r() < 0.36, p = r(), k = fl ? Math.pow(Math.max(0, wave(t, 1 + (i % 2), p)), 1.6) : 0, dx = k * (60 + r() * 130), dy = -k * (40 + r() * 120), ro = a + k * 200 + (fl ? 0 : wave(t, 2, -x / 1900) * 4), c = C[Math.floor(r() * 4.25)], sh = i % 3; return <g key={i}>{fl && <ellipse cx={f1(x + dx)} cy={f1(y + 6)} rx={f1(w * 0.6)} ry={f1(h * 0.5)} fill="#2a3a5c" opacity={f1(0.28 - k * 0.16)} />}<g transform={`translate(${f1(x + dx)} ${f1(y + dy)}) rotate(${f1(ro)}) scale(${f1(1 + k * 0.5)} ${f1((1 + k * 0.5) * (fl ? 0.55 + 0.45 * Math.cos(k * 9) : 1))})`}><path d={sh === 0 ? `M${f1(-w / 2)} ${f1(-h / 2)}L${f1(w / 2)} ${f1(-h * 0.36)}L${f1(w * 0.44)} ${f1(h / 2)}L${f1(-w * 0.38)} ${f1(h * 0.42)}Z` : sh === 1 ? `M${f1(-w / 2)} 0L0 ${f1(-h * 0.7)}L${f1(w / 2)} ${f1(h * 0.1)}L${f1(w * 0.1)} ${f1(h * 0.6)}Z` : `M${f1(-w / 2)} ${f1(-h / 2)}C0 ${f1(-h)} ${f1(w * 0.3)} ${f1(h * 0.3)} ${f1(w / 2)} ${f1(-h * 0.2)}V${f1(h * 0.3)}C${f1(w * 0.3)} ${f1(h * 0.8)} 0 0 ${f1(-w / 2)} ${f1(h * 0.4)}Z`} fill={c} />{i % 4 === 0 && <path d={`M${f1(-w * 0.4)} ${f1(-h * 0.1)}L${f1(w * 0.4)} ${f1(h * 0.06)}`} stroke="#ffb8a8" strokeWidth={2} opacity={0.5} />}</g></g>; })}
      {[[330, 620, 24], [1480, 850, -30], [900, 1000, 8], [1660, 560, 60]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r})`} filter="url(#ps)"><rect x={-46} y={-14} width={92} height={28} rx={5} fill="#c81e28" /><rect x={-46} y={-14} width={92} height={9} rx={4} fill="#f26a5c" opacity={0.7} /><path d="M46 -14l13 5l-9 5l11 7l-10 4l8 7h-13Z" fill="#8f0f18" /><rect x={-34} y={-14} width={9} height={28} fill="#f2b44c" /><path d="M-46 0q-20 -10 -30 6" stroke="#8a7a5c" strokeWidth={4} fill="none" /></g>)}<Full f="url(#pp)" /><Snow t={t} n={50} seed={8} r={[2, 6]} o={0.85} />
    </Svg>
  );
};
