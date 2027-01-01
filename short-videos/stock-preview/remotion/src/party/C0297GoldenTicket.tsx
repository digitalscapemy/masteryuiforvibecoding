import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

/** tiket emas berukir guilloche | melengkung, kilau menyapu, corak berputar | beludru biru | dekat | guilloche | emas, biru diraja | atas */
const md = (v: number) => ((v % 1) + 1) % 1;
const many = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const star = (R: number, r = R * 0.45, n = 5) => pl(Array.from({length: n * 2}, (_, i) => { const a = (i / n) * Math.PI - Math.PI / 2, k = i % 2 ? r : R; return [Math.cos(a) * k, Math.sin(a) * k]; }));
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Lg: React.FC<{id: string; s: (string | number)[][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const rgba = (c: string, a: number) => `rgba(${parseInt(c.slice(1, 3), 16)},${parseInt(c.slice(3, 5), 16)},${parseInt(c.slice(5, 7), 16)},${a})`;
/** Cahaya lembut pada canvas. */
const blob = (g: CanvasRenderingContext2D, x: number, y: number, r: number, c: string, a: number, k = 1) => { const q = g.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, rgba(c, a)); q.addColorStop(0.3, rgba(c, a * 0.5)); q.addColorStop(0.65, rgba(c, a * 0.12)); q.addColorStop(1, rgba(c, 0)); g.save(); g.translate(x, y); g.scale(1, k); g.fillStyle = q; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); };
/** Isi seluruh kanvas dengan gradien menegak. */
const lin = (g: CanvasRenderingContext2D, s: [number, string][], a = [0, 0, 0, H]) => { const q = g.createLinearGradient(a[0], a[1], a[2], a[3]); s.forEach((v) => q.addColorStop(v[0], v[1])); g.fillStyle = q; g.fillRect(0, 0, W, H); };
/** Kanvas 2D deterministik; still = lukis sekali sahaja. */
const Cv: React.FC<{d: (g: CanvasRenderingContext2D, t: number) => void; t?: number; s?: number}> = ({d, t = 0, s = 2}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(s, 0, 0, s, 0, 0); g.clearRect(0, 0, W, H); d(g, t); }, [t]); return <canvas ref={ref} width={W * s} height={H * s} style={{position: 'absolute', inset: 0, width: W, height: H}} />; };
/** Butir kertas halus. */
const grain = (g: CanvasRenderingContext2D, n: number, a: number, c = '#000000', seed = 5) => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { g.fillStyle = rgba(c, a * r()); g.fillRect(r() * W, r() * H, 1 + r() * 2.5, 1 + r() * 2.5); } };
const vel = (g: CanvasRenderingContext2D) => { lin(g, [[0, '#14256e'], [1, '#0a1238']], [0, 0, W, H]); const r = mulberry32(9); for (let i = 0; i < 34; i++) { g.save(); g.translate(r() * W, r() * H); g.rotate(-0.6 + r() * 0.4); blob(g, 0, 0, 260 + r() * 260, r() > 0.5 ? '#3a5ad8' : '#040820', 0.28, 0.16); g.restore(); } grain(g, 14000, 0.16, '#000010'); };
const gu = (R: number, r: number, k: number, n: number) => pl(Array.from({length: 361}, (_, i) => { const a = (i / 360) * TAU, q = R + r * Math.cos(k * a + n); return [Math.cos(a) * q, Math.sin(a) * q * 0.9]; }));

export const C0297GoldenTicket: React.FC = () => {
  const t = useT();
const w = 560, h = 270, f = (x: number) => 22 * Math.sin(TAU * (t - x / 2600)) + 12 * Math.sin(TAU * (2 * t - x / 1400)), E: number[][] = [];
  const P = (x: number, y: number) => [x, y + f(x)]; for (let i = 0; i <= 40; i++) E.push(P(-w + (i / 40) * w * 2, -h)); [-1, 1].forEach((s) => { for (let j = 1; j < 12; j++) { const v = s < 0 ? -h + (j / 12) * h * 2 : h - (j / 12) * h * 2; const q = Math.abs(((j + 0.0) % 2) - 1) * 24; if (s < 0) E.push(P(w - q, v)); } if (s < 0) for (let i = 0; i <= 40; i++) E.push(P(w - (i / 40) * w * 2, h)); else for (let j = 1; j < 12; j++) E.push(P(-w + Math.abs((j % 2) - 1) * 24, h - (j / 12) * h * 2)); });
  const sh = md(t * 2) * 2600 - 1300, rect = (m: number) => pl(Array.from({length: 41}, (_, i) => P(-w + m + (i / 40) * (w - m) * 2, -h + m)).concat(Array.from({length: 41}, (_, i) => P(w - m - (i / 40) * (w - m) * 2, h - m))));
  return <AbsoluteFill><Cv d={vel} /><Svg>
    <defs><Lg id="gd" a={[0, 0, 1, 1]} s={[[0, '#fff0b0'], [0.25, '#e8b43c'], [0.5, '#fbe08a'], [0.75, '#c98a1c'], [1, '#f8dc86']]} /><Lg id="sn" a={[0, 0, 1, 0]} s={[[0, '#fff', 0], [0.5, '#fff', 0.8], [1, '#fff', 0]]} /><clipPath id="tk"><path d={pl(E)} /></clipPath></defs>
    <g transform={`translate(960 600) rotate(${-7 + wave(t, 1) * 1.6})`}><path d={pl(E)} fill="#02041a" opacity={0.3} transform="translate(22 42)" /><path d={pl(E)} fill="#02041a" opacity={0.35} transform="translate(12 22)" /><path d={pl(E)} fill="url(#gd)" />
      <g clipPath="url(#tk)" fill="none" stroke="#8a5808"><path d={rect(38)} strokeWidth={5} /><path d={rect(52)} strokeWidth={2} />
        {Array.from({length: 16}, (_, i) => <path key={i} d={pl(Array.from({length: 61}, (_, j) => { const x = -w + 60 + (j / 60) * (w * 2 - 120); return P(x, 200 * Math.sin(x / 96 + i * 0.393 + TAU * t) * 0.98 * 0.98); }), false)} strokeWidth={1.3} opacity={0.3} />)}
        <g transform={`translate(0 ${f(0)})`}><ellipse rx={216} ry={196} fill="#fbe59a" stroke="none" />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={gu(140, 58 - i * 3, 12, i * 0.52 + TAU * t)} strokeWidth={1.8} opacity={0.75} />)}{[0, 1, 2].map((i) => <path key={i} d={gu(196, 12, 30, i * 2.1 - TAU * t)} strokeWidth={2} />)}<path d={star(78, 34)} fill="#b87a14" stroke="#7a4a04" strokeWidth={4} strokeLinejoin="round" /><path d={star(48, 21)} fill="#fff0b0" stroke="none" /></g>
        {[-1, 1].map((k) => <g key={k} transform={`translate(${k * 400} ${f(k * 400)})`}><path d={star(54, 23)} fill="#b87a14" stroke="#7a4a04" strokeWidth={3} strokeLinejoin="round" transform={`rotate(${wave(t, 1) * 14})`} />{[-118, 118].map((y) => <path key={y} d={`M-66 ${y}H66M-40 ${y + 22}H40`} strokeWidth={9} strokeLinecap="round" opacity={0.6} />)}</g>)}
        {[-1, 1].map((k) => <path key={k} d={`M${k * 288} ${-h}V${h + 60}`} strokeWidth={6} strokeDasharray="4 15" strokeLinecap="round" />)}<path d={pl([[sh - 120, -400], [sh + 80, -400], [sh - 120, 400], [sh - 320, 400]])} fill="url(#sn)" stroke="none" /></g></g>
    {many(24, 5, (r) => [300 + r() * 1320, 260 + r() * 660, r(), 5 + r() * 9]).map((p, i) => <path key={i} d={star(p[3] * 2.4, p[3] * 0.4, 4)} transform={`translate(${p[0]} ${p[1]}) scale(${Math.max(0, wave(t, 2, p[2]))})`} fill="#fff8d8" />)}
  </Svg></AbsoluteFill>;
};
