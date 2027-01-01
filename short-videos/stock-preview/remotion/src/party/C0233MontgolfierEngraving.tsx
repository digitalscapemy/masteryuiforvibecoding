import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

/** belon abad kelapan belas berhias | naik perlahan, awan garisan bergerak | lembah Perancis lama | sisi | ukiran garis vintaj | sepia | kanan */
const md = (v: number) => ((v % 1) + 1) % 1;
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const star = (R: number, r = R * 0.45, n = 5) => pl(Array.from({length: n * 2}, (_, i) => { const a = (i / n) * Math.PI - Math.PI / 2, k = i % 2 ? r : R; return [Math.cos(a) * k, Math.sin(a) * k]; }));
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const rgba = (c: string, a: number) => `rgba(${parseInt(c.slice(1, 3), 16)},${parseInt(c.slice(3, 5), 16)},${parseInt(c.slice(5, 7), 16)},${a})`;
/** Cahaya lembut pada canvas. */
const blob = (g: CanvasRenderingContext2D, x: number, y: number, r: number, c: string, a: number, k = 1) => { const q = g.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, rgba(c, a)); q.addColorStop(0.3, rgba(c, a * 0.5)); q.addColorStop(0.65, rgba(c, a * 0.12)); q.addColorStop(1, rgba(c, 0)); g.save(); g.translate(x, y); g.scale(1, k); g.fillStyle = q; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); };
/** Isi seluruh kanvas dengan gradien menegak. */
const lin = (g: CanvasRenderingContext2D, s: [number, string][], a = [0, 0, 0, H]) => { const q = g.createLinearGradient(a[0], a[1], a[2], a[3]); s.forEach((v) => q.addColorStop(v[0], v[1])); g.fillStyle = q; g.fillRect(0, 0, W, H); };
/** Kanvas 2D deterministik; still = lukis sekali sahaja. */
const Cv: React.FC<{d: (g: CanvasRenderingContext2D, t: number) => void; t?: number; s?: number}> = ({d, t = 0, s = 2}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(s, 0, 0, s, 0, 0); g.clearRect(0, 0, W, H); d(g, t); }, [t]); return <canvas ref={ref} width={W * s} height={H * s} style={{position: 'absolute', inset: 0, width: W, height: H}} />; };
/** Butir kertas halus. */
const grain = (g: CanvasRenderingContext2D, n: number, a: number, c = '#000000', seed = 5) => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { g.fillStyle = rgba(c, a * r()); g.fillRect(r() * W, r() * H, 1 + r() * 2.5, 1 + r() * 2.5); } };
const INK = '#4a2e18';
const paper = (g: CanvasRenderingContext2D) => { lin(g, [[0, '#ecd9b0'], [1, '#dcc08c']]); blob(g, 1250, 420, 1000, '#fbf0d2', 0.85); const r = mulberry32(8); for (let i = 0; i < 26; i++) blob(g, r() * W, r() < 0.5 ? r() * 130 : H - r() * 130, 60 + r() * 160, '#8a5a24', 0.05); grain(g, 9000, 0.22, '#5a3a18'); };
const hatch = (x0: number, x1: number, f: (x: number) => number, d: number, n: number, sd: number) => { const r = mulberry32(sd); return Array.from({length: n}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n, y = f(x), l = d * (0.4 + r() * 0.6); return `M${x.toFixed(1)} ${(y + 4).toFixed(1)}l${(l * 0.45).toFixed(1)} ${l.toFixed(1)}`; }).join(''); };
const h1 = (x: number) => 800 - 70 * Math.sin(x / 330 + 0.5) - 30 * Math.sin(x / 130), h2 = (x: number) => 900 + 36 * Math.sin(x / 300 + 2) - 12 * Math.sin(x / 90), line = (f: (x: number) => number) => pl(Array.from({length: 97}, (_, i) => [i * 20, f(i * 20)]), false);

export const C0233MontgolfierEngraving: React.FC = () => {
  const t = useT();
const X = (a: number, v: number) => { const y = Math.sin(v); return [Math.sin(a) * Math.cos(v) * 236 * (v > 0.25 ? 1 - (v - 0.25) * 0.25 : 1), y * 262 * (y > 0 ? 1.1 : 1)]; };
  const ro = t * (TAU / 12);
  return <AbsoluteFill><Cv d={paper} /><Svg>
    {[[250, 250, 1.2, 0], [1650, 190, 1, 0.3], [620, 120, 0.8, 0.6], [1780, 520, 0.9, 0.8]].map((c, i) => <g key={i} transform={`translate(${c[0] + wave(t, 1, c[3]) * 46} ${c[1]}) scale(${c[2]})`} stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round"><path d="M-140 20a36 36 0 0 1 26 -52a56 56 0 0 1 100 -22a62 62 0 0 1 104 26a34 34 0 0 1 42 48" />{[0, 1, 2, 3, 4, 5].map((j) => <path key={j} d={`M${-120 + j * 12} ${28 + j * 9}H${120 - j * 20}`} strokeDasharray={`${90 - j * 9} 14`} />)}</g>)}
    <path d={`${line(h1)}L1920 1080H0Z`} fill="#e3cb9c" /><path d={line(h1)} stroke={INK} strokeWidth={4} fill="none" /><path d={hatch(0, W, h1, 70, 230, 2)} stroke={INK} strokeWidth={2} opacity={0.75} />
    <path d="M900 1080Q820 980 1010 930T1080 860Q1130 850 1180 862Q1160 930 1230 960T1400 1080Z" fill="#f6e8c6" stroke={INK} strokeWidth={3} />{Array.from({length: 11}, (_, i) => <path key={i} d={`M${960 + i * 6} ${1060 - i * 18}h${240 - i * 15}`} stroke={INK} strokeWidth={2} strokeDasharray="44 26" strokeDashoffset={-t * 70 * 3} opacity={0.7} />)}
    {[0, 1].map((k) => <g key={k}><path d={k ? `M1230 ${h2(1230) + 40}${line((x) => h2(x)).replace(/^M/, 'L').split('L').slice(63).map((q) => 'L' + q).join('')}L1920 1080H1400Z` : `M0 1080V${h2(0)}${line(h2).split('L').slice(1, 46).map((q) => 'L' + q).join('')}L940 1080Z`} fill="#d8ba82" stroke={INK} strokeWidth={4} /></g>)}<path d={hatch(0, 900, h2, 120, 130, 5) + hatch(1260, W, h2, 120, 100, 6)} stroke={INK} strokeWidth={2.4} />
    {[90, 190, 300, 1620, 1740, 1850].map((x, i) => <g key={i} transform={`translate(${x} ${h2(x) + 14}) scale(${1 + (i % 2) * 0.4})`}><path d="M0 0V-60" stroke={INK} strokeWidth={6} /><path d="M-34 -40Q-44 -90 -8 -100Q0 -140 24 -104Q52 -84 34 -42Q0 -24 -34 -40Z" fill="#b9975c" stroke={INK} strokeWidth={3} /><path d="M0 -40l22 -12M0 -54l26 -12M0 -68l26 -12M-4 -82l24 -12" stroke={INK} strokeWidth={2.5} /></g>)}
    <g transform={`translate(${1230 + wave(t, 1) * 22} ${390 + wave(t, 2) * 16}) rotate(${wave(t, 1, 0.2) * 1.6})`}>
      <path d={pl(Array.from({length: 41}, (_, i) => X(Math.PI / 2, -1.5 + (i / 40) * 2.65)).concat(Array.from({length: 41}, (_, i) => X(-Math.PI / 2, 1.15 - (i / 40) * 2.65))))} fill="#f3e3bd" stroke={INK} strokeWidth={5} />
      {Array.from({length: 24}, (_, i) => { const a = md(i / 24 + ro / TAU) * TAU; if (Math.cos(a) < 0.02) return null; const p = Array.from({length: 17}, (_, j) => X(a, -1.5 + (j / 16) * 2.65)); return <path key={i} d={pl(p, false)} stroke={INK} strokeWidth={i % 2 ? 1.6 : 3.4} fill="none" />; })}
      {[-0.72, -0.12, 0.0, 0.62, 0.74].map((v, i) => <path key={i} d={`M${X(-Math.PI / 2, v)}Q0 ${X(0, v)[1] + 40} ${X(Math.PI / 2, v)}`} stroke={INK} strokeWidth={4} fill="none" />)}
      {Array.from({length: 12}, (_, i) => { const a = md(i / 12 + ro / TAU) * TAU, c = Math.cos(a); if (c < 0.12) return null; const p = X(a, 0.3), q = X(a, -0.42); return <g key={i}><g transform={`translate(${p[0]} ${p[1] + 34 * c}) scale(${c} 1)`}><path d="M-34 -26Q0 30 34 -26" stroke={INK} strokeWidth={9} fill="none" /><path d="M-30 -26Q0 18 30 -26" stroke="#a8743a" strokeWidth={4} fill="none" /></g><g transform={`translate(${q[0]} ${q[1] + 34 * c}) scale(${c} 1)`}>{i % 2 ? <path d={star(25, 11, 8)} fill="#a8743a" stroke={INK} strokeWidth={2.5} /> : <><circle r={21} fill="#f3e3bd" stroke={INK} strokeWidth={4} /><circle r={11} fill="#a8743a" /></>}</g></g>; })}
      {Array.from({length: 54}, (_, i) => { const v = -1.3 + (i / 54) * 2.4, a = X(Math.PI / 2, v), b = X(0.72 + 0.1 * Math.sin(i), v); return <path key={i} d={`M${a}Q${(a[0] + b[0]) / 2} ${b[1] + 24} ${b[0]} ${b[1] + 26}`} stroke={INK} strokeWidth={1.7} fill="none" opacity={0.75} />; })}
      <path d="M-88 262L-66 372M88 262L66 372M-30 276L-24 372M30 276L24 372" stroke={INK} strokeWidth={3} /><path d="M-96 258H96L88 280H-88Z" fill="#a8743a" stroke={INK} strokeWidth={4} /><path d="M-78 372H78L66 426H-66Z" fill="#c69a5a" stroke={INK} strokeWidth={4} /><path d="M-72 384H72M-70 398H70M-68 412H68M-50 372L-44 426M-20 372L-18 426M20 372L18 426M50 372L44 426" stroke={INK} strokeWidth={2.4} />
      {[0, 1, 2, 3].map((i) => { const u = md(t * 2 + i / 4); return <path key={i} d={`M${-10 + i * 6} ${360 - u * 70}q${10 * Math.sin(u * 9)} -12 0 -24`} stroke={INK} strokeWidth={3} fill="none" opacity={Math.sin(u * Math.PI)} />; })}
      <path d={`M78 376q50 ${wave(t, 4) * 12} 92 -8l-10 24l12 20q-50 ${10 + wave(t, 4, 0.3) * 10} -94 -6Z`} fill="#a8743a" stroke={INK} strokeWidth={3} /></g>
    <rect x={44} y={44} width={1832} height={992} fill="none" stroke={INK} strokeWidth={6} /><rect x={60} y={60} width={1800} height={960} fill="none" stroke={INK} strokeWidth={2} />
  </Svg></AbsoluteFill>;
};
