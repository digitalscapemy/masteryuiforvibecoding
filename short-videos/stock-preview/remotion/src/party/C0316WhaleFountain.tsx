import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

/** paus menyembur confetti | pancutan naik, ekor pukul air | laut pagi | sisi | cat air gradient | biru, pelangi | kanan */
const md = (v: number) => ((v % 1) + 1) % 1;
const many = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
/** Lengkung licin melalui titik. */
const sp = (p: number[][], z = false) => { const n = p.length, q = (i: number) => z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]; let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (z ? n : n - 1); i++) { const a = q(i - 1), b = q(i), c = q(i + 1), e = q(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return d + (z ? 'Z' : ''); };
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Lg: React.FC<{id: string; s: (string | number)[][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
/** Topi parti kon: asal di tengah tapak. */
const Hat: React.FC<{x: number; y: number; s: number; c: string; c2: string; a?: number}> = ({x, y, s, c, c2, a = 0}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><path d="M-40 0Q0 14 40 0L3 -104Q0 -110 -3 -104Z" fill={c} /><path d="M-33 -18Q4 -4 34 -17L29 -32Q2 -20 -27 -35ZM-21 -52Q2 -40 23 -50L17 -66Q2 -58 -15 -69Z" fill={c2} /><path d="M8 11Q26 8 40 0L3 -104Z" fill="#000" opacity={0.13} /><circle cy={-108} r={15} fill={c2} /><circle cx={-4} cy={-112} r={6} fill="#fff" opacity={0.5} /></g>;
const rgba = (c: string, a: number) => `rgba(${parseInt(c.slice(1, 3), 16)},${parseInt(c.slice(3, 5), 16)},${parseInt(c.slice(5, 7), 16)},${a})`;
/** Cahaya lembut pada canvas. */
const blob = (g: CanvasRenderingContext2D, x: number, y: number, r: number, c: string, a: number, k = 1) => { const q = g.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, rgba(c, a)); q.addColorStop(0.3, rgba(c, a * 0.5)); q.addColorStop(0.65, rgba(c, a * 0.12)); q.addColorStop(1, rgba(c, 0)); g.save(); g.translate(x, y); g.scale(1, k); g.fillStyle = q; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); };
/** Isi seluruh kanvas dengan gradien menegak. */
const lin = (g: CanvasRenderingContext2D, s: [number, string][], a = [0, 0, 0, H]) => { const q = g.createLinearGradient(a[0], a[1], a[2], a[3]); s.forEach((v) => q.addColorStop(v[0], v[1])); g.fillStyle = q; g.fillRect(0, 0, W, H); };
/** Kanvas 2D deterministik; still = lukis sekali sahaja. */
const Cv: React.FC<{d: (g: CanvasRenderingContext2D, t: number) => void; t?: number; s?: number}> = ({d, t = 0, s = 2}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(s, 0, 0, s, 0, 0); g.clearRect(0, 0, W, H); d(g, t); }, [t]); return <canvas ref={ref} width={W * s} height={H * s} style={{position: 'absolute', inset: 0, width: W, height: H}} />; };
/** Butir kertas halus. */
const grain = (g: CanvasRenderingContext2D, n: number, a: number, c = '#000000', seed = 5) => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { g.fillStyle = rgba(c, a * r()); g.fillRect(r() * W, r() * H, 1 + r() * 2.5, 1 + r() * 2.5); } };
const wc = (g: CanvasRenderingContext2D) => { lin(g, [[0, '#cfeaf4'], [0.5, '#fdeede'], [0.62, '#ffdcc4']]); const r = mulberry32(5); for (let i = 0; i < 60; i++) blob(g, r() * W, r() * 620, 120 + r() * 230, ['#bfe2f0', '#ffe3d0', '#fff6ea', '#e4d8f2'][Math.floor(r() * 4)], 0.28, 0.6); blob(g, 1540, 600, 320, '#fff3c8', 0.95); grain(g, 7000, 0.05, '#3a5a6a'); };
const CF = many(120, 9, (r) => ({a: (r() - 0.5) * 1.15, v: 0.72 + r() * 0.4, u: r(), c: ['#ff7f8f', '#ffc45a', '#7fd6a8', '#6fb8f0', '#b79af0', '#ffffff'][Math.floor(r() * 6)], s: 8 + r() * 12, k: r() > 0.5}));

export const C0316WhaleFountain: React.FC = () => {
  const t = useT();
const by = wave(t, 1) * 14, a = wave(t, 1, 0.2) * 2.5, tl = wave(t, 2) * 12;
  const wv = (y: number, A: number, k: number, ph: number, sp: number) => `M-10 ${y}` + Array.from({length: 49}, (_, i) => `L${i * 40} ${(y + A * Math.sin(TAU * ((i * 40 * k) / 1920 + ph - t * sp))).toFixed(1)}`).join('') + 'L1930 1090L-10 1090Z';
  return <AbsoluteFill><Cv d={wc} /><Svg>
    <defs><Lg id="w1" s={[[0, '#8fd0e0'], [1, '#4a9ac0']]} /><Lg id="w2" s={[[0, '#6fbcd8', 0.92], [1, '#2f78a8', 0.95]]} /><Lg id="wh" s={[[0, '#5f9fd8'], [0.6, '#3f78b8'], [1, '#2a5a98']]} /></defs>
    <path d={wv(660, 12, 3, 0, 1)} fill="url(#w1)" opacity={0.8} />
    {CF.map((c, i) => { const u = md(c.u + t * 2), x = 640 + Math.sin(c.a) * c.v * 760 * u + by * 0.2, y = 470 + by - Math.cos(c.a) * c.v * 1180 * u + 1230 * u * u, s = c.s * Math.min(1, u * 9) * Math.min(1, (1 - u) * 7); return y < 800 ? <g key={i} transform={`translate(${x} ${y}) rotate(${u * 700 + i * 30}) scale(1 ${0.3 + 0.7 * Math.abs(wave(t, 5, c.u))})`}>{c.k ? <rect x={-s} y={-s * 0.6} width={s * 2} height={s * 1.2} rx={3} fill={c.c} opacity={0.9} /> : <circle r={s * 0.8} fill={c.c} opacity={0.9} />}</g> : null; })}
    <g transform={`translate(0 ${by}) rotate(${a} 640 680)`}><g transform={`rotate(${tl} 1050 650)`}><path d="M1010 690C1080 640 1110 580 1120 520C1080 500 1050 470 1040 430C1090 430 1130 460 1150 500C1180 460 1220 440 1270 444C1250 490 1210 520 1170 530C1170 620 1130 720 1050 760Z" fill="url(#wh)" /></g>
      <path d="M220 700C220 560 360 470 560 470C800 470 960 600 1090 680C1060 800 880 880 620 880C380 880 220 820 220 700Z" fill="url(#wh)" /><path d="M222 720C300 790 520 800 720 770C600 860 420 880 330 850C260 820 226 780 222 720Z" fill="#e8f2f8" opacity={0.9} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${250 + i * 26} ${750 + i * 22}Q${420 + i * 20} ${806 + i * 14} ${620 - i * 6} ${786 + i * 14}`} stroke="#a8c4d8" strokeWidth={4} fill="none" />)}<path d="M600 490Q620 462 680 490" stroke="#1f4a80" strokeWidth={13} fill="none" strokeLinecap="round" />
      <circle cx={350} cy={670} r={18} fill="#142a48" /><circle cx={344} cy={663} r={6} fill="#fff" /><path d="M236 716Q300 760 380 738" stroke="#1f4a80" strokeWidth={8} fill="none" strokeLinecap="round" /><circle cx={392} cy={714} r={22} fill="#f59ab0" opacity={0.6} /><path d="M330 620Q352 606 374 618" stroke="#1f4a80" strokeWidth={7} fill="none" strokeLinecap="round" /><path d={`M640 770C660 ${840 + tl} 740 ${900 + tl} 800 ${890 + tl * 2}C800 820 740 760 700 750Z`} fill="#2f68a8" /><Hat x={460} y={496} s={1.2} c="#ff7f8f" c2="#ffe27a" a={-12} />{many(14, 3, (r) => [520 + r() * 400, 540 + r() * 100, 4 + r() * 8]).map((p, i) => <circle key={i} cx={p[0]} cy={p[1] + (p[0] - 520) * 0.2} r={p[2]} fill="#a8cdf0" opacity={0.5} />)}</g>
    <path d={wv(800, 18, 2, 0.3, 1)} fill="url(#w2)" /><path d={wv(900, 22, 3, 0.6, 2)} fill="#3a86b4" opacity={0.75} /><path d={wv(990, 20, 2, 0.1, 1)} fill="#2a6a98" opacity={0.85} />{many(20, 6, (r) => [r(), 830 + r() * 220, 40 + r() * 70]).map((p, i) => { const x = md(p[0] + t) * 2100 - 120; return <path key={i} d={`M${x} ${p[1]}q${p[2] / 2} -14 ${p[2]} 0`} stroke="#eafaff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.6} />; })}
  </Svg></AbsoluteFill>;
};
