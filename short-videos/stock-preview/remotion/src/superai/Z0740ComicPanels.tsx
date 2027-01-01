import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** panel komik tanpa teks, roket merentasi panel | roket lompat panel */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Tekstur butir kertas statik. */
const Gr: React.FC<{n?: number; c?: string; o?: number; s?: number}> = ({n = 420, c = '#000000', o = 0.07, s = 91}) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) d += `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}l${(1 + r() * 4).toFixed(1)} ${(r() * 3 - 1.5).toFixed(1)}`; return <path d={d} stroke={c} strokeWidth={2.4} strokeLinecap="round" opacity={o} fill="none" />; };

const PN = [[50, 50, 560, 440], [640, 50, 640, 440], [1310, 50, 560, 440], [50, 520, 700, 510], [780, 520, 420, 510], [1230, 520, 640, 510]];
const S0: React.FC = () => {
  const t = useT();
const K = '#141418', rk = (x: number, y: number, a: number, s: number) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={K} strokeWidth={9} strokeLinejoin="round"><path d={`M-26 62L0 ${128 + 30 * wave(t, 14)}L26 62Z`} fill="#ffd21f" /><path d="M-38 20L-78 78L-34 64ZM38 20L78 78L34 64Z" fill="#e8313a" /><path d="M0 -110Q56 -50 40 62H-40Q-56 -50 0 -110Z" fill="#fff" /><path d="M0 -110Q34 -74 42 -34H-42Q-34 -74 0 -110Z" fill="#e8313a" /><circle cy={4} r={20} fill="#35c6ea" /></g>;
const fly = (i: number) => { const q = mod(t * 1.0 - [0, 1, 2, 5, 4, 3][i] * 0 - ([0, 1, 2, 3, 4, 5].indexOf([0, 1, 2, 5, 4, 3][i])) / 6), d = [0, 1, 2, 5, 4, 3]; void d; return q; };
const dots = (w: number, h: number, c: string, n = 26, g = 1) => <>{N(Math.ceil(h / n)).flatMap((j) => N(Math.ceil(w / n) + 1).map((i) => { const r = (n * 0.46) * ((j * n / h) * g + (1 - g) * (1 - j * n / h)); return r > 1.5 ? <circle key={`${i}${j}`} cx={i * n + (j % 2) * n / 2} cy={j * n} r={r} fill={c} /> : null; }))}</>;
const ar = (i: number, w: number, h: number) => i === 0 ? <><rect width={w} height={h} fill="#35c6ea" />{dots(w, h, '#1f93c9', 34)}<path d={`M0 ${h}V${h - 90}h70v-60h60v90h60v-130h80v100h70v-60h70v110h90v-70h70V${h}Z`} fill={K} />{N(16).map((q) => <rect key={q} x={20 + q * 34} y={h - 50 - (q % 3) * 14} width={12} height={16} fill="#ffd21f" />)}</> : i === 1 ? <><rect width={w} height={h} fill="#2a1f5f" />{N(26).map((q) => <path key={q} d="M0 -9L3 -3 9 0 3 3 0 9 -3 3 -9 0 -3 -3Z" fill="#fff" transform={`translate(${(q * 97) % w} ${(q * 61) % h}) scale(${0.7 + 0.5 * wave(t, 3, q * 0.2)})`} />)}<circle cx={w * 0.7} cy={h * 0.68} r={130} fill="#ffd21f" stroke={K} strokeWidth={9} /><path d={`M${w * 0.7 - 210} ${h * 0.68 + 34}Q${w * 0.7} ${h * 0.68 + 110} ${w * 0.7 + 210} ${h * 0.68 - 60}`} stroke="#e8313a" strokeWidth={26} fill="none" /></> : i === 2 ? <><rect width={w} height={h} fill="#ffd21f" />{N(24).map((q) => <path key={q} d={`M${w / 2} ${h / 2}L${w / 2 + Math.cos(q * TAU / 24 + TAU * t / 12) * 600} ${h / 2 + Math.sin(q * TAU / 24 + TAU * t / 12) * 600}L${w / 2 + Math.cos((q + 0.5) * TAU / 24 + TAU * t / 12) * 600} ${h / 2 + Math.sin((q + 0.5) * TAU / 24 + TAU * t / 12) * 600}Z`} fill="#ff8f2a" />)}<path d={pl(N(28).map((q) => { const a = q * TAU / 28, r = (q % 2 ? 110 : 190) * (1 + 0.06 * wave(t, 6, q * 0.13)); return [w / 2 + Math.cos(a) * r, h / 2 + Math.sin(a) * r * 0.9]; }))} fill="#fff" stroke={K} strokeWidth={10} strokeLinejoin="round" /></> : i === 3 ? <><rect width={w} height={h} fill="#8fe0c9" />{dots(w, h, '#4fc0a4', 36)}<path d={`M0 ${h}V${h * 0.62}Q${w * 0.3} ${h * 0.5} ${w * 0.55} ${h * 0.64}T${w} ${h * 0.58}V${h}Z`} fill="#3f9a5a" stroke={K} strokeWidth={9} /><g stroke={K} strokeWidth={8}><path d={`M90 ${h * 0.62}v-90h120v84`} fill="#e8313a" /><path d={`M76 ${h * 0.62 - 86}l74 -62l74 62Z`} fill="#fff" /><circle cx={w - 150} cy={h * 0.5} r={54} fill="#ffd21f" /><path d={`M${w - 150} ${h * 0.5 + 54}v70`} /></g></> : i === 4 ? <rect width={w} height={h} fill="#fffdf4" /> : <><rect width={w} height={h} fill="#1f6fd0" />{dots(w, h, '#174f9f', 34)}{N(3).map((q) => <path key={q} d={`M${-80 - mod(t * (q + 1)) * 80} ${h}V${h * 0.55 + q * 66}${N(11).map(() => 'q20 -28 40 0t40 0').join('')}V${h}Z`} fill={['#35c6ea', '#1fa0d6', '#1576b8'][q]} stroke={K} strokeWidth={7} />)}</>;
const PATH = [[[40, 590, 30], [470, -90, 30]], [[-60, 360, 60], [700, 60, 60]], [[280, -90, 180], [280, 560, 180]], [[760, 120, -90], [-90, 200, -90]], [[210, 620, 0], [210, -130, 0]], [[560, -90, 205], [120, 560, 205]]], OR = [0, 1, 2, 5, 3, 4];
return <>
  <rect width={W} height={H} fill="#fffdf4" />{PN.map(([x, y, w, h], i) => { const u = mod(t * 1 - OR.indexOf(i) / 6) * 6 / 1.25, p = PATH[i]; return <g key={i}><defs><clipPath id={`pn${i}`}><rect x={x} y={y} width={w} height={h} /></clipPath></defs><rect x={x + 9} y={y + 11} width={w} height={h} fill={K} opacity={0.2} /><g clipPath={`url(#pn${i})`}><g transform={`translate(${x} ${y})`}>{ar(i, w, h)}{u < 1 && i !== 4 && <>{N(6).map((q) => { const v = Math.max(0, u - q * 0.06); return <circle key={q} cx={mix(p[0][0], p[1][0], v)} cy={mix(p[0][1], p[1][1], v)} r={26 - q * 3.4} fill="#fff" stroke={K} strokeWidth={5} opacity={q ? 0.9 : 0} />; })}{rk(mix(p[0][0], p[1][0], u), mix(p[0][1], p[1][1], u), p[0][2], 1)}</>}</g></g><rect x={x} y={y} width={w} height={h} fill="none" stroke={K} strokeWidth={12} /></g>; })}
  {void fly}<Gr c={K} o={0.07} n={500} />
</>;
};

export const Z0740ComicPanels: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
