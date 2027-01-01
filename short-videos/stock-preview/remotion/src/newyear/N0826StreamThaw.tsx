import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** anak sungai beku mula mengalir antara salji: plat ais hanyut, air berkilau. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const rgb = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b), z = Math.max(0, Math.min(1, k)); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * z).toString(16).padStart(2, '0')).join(''); };
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const md = (a: number, b = 1) => ((a % b) + b) % b;
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const sh = (a: number, b: number) => 0.5 + 0.5 * Math.sin(a * 12.9898 + b * 78.233);

export const N0826StreamThaw: React.FC = () => {
  const t = useT();
/* Sungai poligon rendah: tengah cx(y), separuh lebar hw(y). */
const cx = (y: number) => 1040 + 250 * Math.sin((y - 330) / 260) * ((y - 200) / 900), hw = (y: number) => 26 + ((y - 380) / 700) ** 1.25 * 330;
const TRI = (x: number, y: number, h: number, k: number) => <g key={`${x}${k}`} transform={`translate(${x} ${y})`}><path d={`M0 ${-h}L${h * 0.34} 0H0Z`} fill="#2f6a62" /><path d={`M0 ${-h}L${-h * 0.34} 0H0Z`} fill="#4f8f80" /><path d={`M0 ${-h}L${h * 0.14} ${-h * 0.58}L0 ${-h * 0.66}L${-h * 0.15} ${-h * 0.56}Z`} fill="#fff" /><path d={`M-4 0V${h * 0.1}H4V0Z`} fill="#5b4030" /></g>;
  return (
    <AbsoluteFill style={{background: '#cfe6f2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="s" s="#8fc4e6 #dff0f2 #ffeccf" /></defs><rect {...R(W, H)} fill="url(#s)" /><path d="M1560 60L1640 110L1650 200L1580 262L1490 240L1450 160L1490 84Z" fill="#fff3c0" /><path d="M1560 60L1550 160L1640 110ZM1550 160L1650 200L1580 262Z" fill="#ffe49a" />
{[[0, 430, 260, 190, 520, 430], [330, 430, 620, 130, 860, 430], [740, 430, 980, 220, 1240, 430], [1080, 430, 1380, 150, 1700, 430], [1500, 430, 1790, 210, 2050, 430]].map(([a, b, c, d, e, f], i) => <g key={i}><path d={`M${a} ${b}L${c} ${d}L${c + 20} ${b}Z`} fill={['#9fb9d6', '#a9c2dc', '#94b0cf', '#a3bdd8', '#9ab5d3'][i]} /><path d={`M${c} ${d}L${e} ${f}H${c + 20}Z`} fill={['#7596bd', '#7f9fc4', '#6f90b8', '#7899c0', '#7294bb'][i]} /><path d={`M${c} ${d}L${c - 62} ${d + 66}L${c - 22} ${d + 56}L${c + 4} ${d + 92}L${c + 30} ${d + 54}L${c + 66} ${d + 70}Z`} fill="#fff" /></g>)}
{rep(8 * 14, (i) => { const r = Math.floor(i / 14), q = i % 14, y0 = 410 + r * r * 9 + r * 24, y1 = 410 + (r + 1) * (r + 1) * 9 + (r + 1) * 24, w = 148, x = q * w - (r % 2) * 74, s = sh(q, r), g = r > 3 && s > 0.72; return <g key={i}><path d={`M${x} ${y0}H${x + w}L${x + w / 2} ${y1}Z`} fill={g ? mix('#8fc46a', '#b3d98a', s) : mix('#dfeaf4', '#ffffff', s)} /><path d={`M${x + w} ${y0}L${x + w * 1.5} ${y1}H${x + w / 2}Z`} fill={g ? mix('#7ab35a', '#a0cf78', 1 - s) : mix('#cfdeed', '#f4f9fd', 1 - s)} /></g>; })}
{rep(16, (r) => { const y0 = 400 + r * r * 2.4 + r * 6, r1 = r + 1, y1 = 400 + r1 * r1 * 2.4 + r1 * 6; return <g key={r}><path d={`M${cx(y0) - hw(y0) - 26 - r * 2} ${y0 - 4}L${cx(y0) + hw(y0) + 26 + r * 2} ${y0 - 4}L${cx(y1) + hw(y1) + 28 + r * 2} ${y1}L${cx(y1) - hw(y1) - 28 - r * 2} ${y1}Z`} fill={r % 2 ? '#a9c6de' : '#b6d0e4'} />{rep(5, (k) => { const a = -1 + k * 0.4, b = a + 0.4, s = 0.5 + 0.5 * Math.sin(TAU * (t * 3 - r * 0.21 + k * 0.17 + sh(k, r) * 0.3)); return <g key={k}><path d={`M${cx(y0) + hw(y0) * a} ${y0}L${cx(y0) + hw(y0) * b} ${y0}L${cx(y1) + hw(y1) * a} ${y1}Z`} fill={mix('#2f7fb0', '#7fd0e6', s)} /><path d={`M${cx(y0) + hw(y0) * b} ${y0}L${cx(y1) + hw(y1) * b} ${y1}L${cx(y1) + hw(y1) * a} ${y1}Z`} fill={mix('#256a9a', '#5fb6d6', 1 - s)} /></g>; })}</g>; })}
{rep(9, (i) => { const k = md(t + i / 9), y = 410 + k * k * 720, s = 0.16 + k * k * 1.15, x = cx(y) + hw(y) * 0.62 * Math.sin(i * 2.4 + k * 2), m = 1 - ss(0.55, 1, k) * 0.35; return <g key={i} transform={`translate(${x} ${y + 5 * wave(t, 3, i * 0.2)}) scale(${s * m}) rotate(${10 * Math.sin(k * 9 + i)})`} opacity={ss(0, 0.06, k)}><path d="M-96 6L-40 44L48 40L104 2L90 30L44 66L-44 68L-90 34Z" fill="#8fc0dc" /><path d="M-96 6L-46 -36L38 -42L104 2L48 40L-40 44Z" fill="#fff" /><path d="M-46 -36L-10 4L-96 6ZM38 -42L-10 4L-46 -36Z" fill="#eaf4fb" /><path d="M104 2L48 40L-10 4Z" fill="#d6e8f4" /></g>; })}
{[[90, 560, 190], [230, 510, 130], [330, 620, 170], [1640, 520, 140], [1760, 590, 210], [1870, 680, 240], [60, 820, 280], [1560, 470, 90], [480, 470, 90]].map(([x, y, h], i) => TRI(x, y, h, i))}
{[[420, 860], [520, 930], [300, 960], [650, 900], [380, 1020], [1700, 960], [1800, 900]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${4 * wave(t, 2, i * 0.17)}) scale(${0.8 + (i % 3) * 0.2})`}><path d="M0 30V-20" stroke="#4f8a3c" strokeWidth={8} /><path d="M0 28L-26 -6L-10 16ZM0 28L24 -2L10 18Z" fill="#5fa048" /><path d="M-20 -26L-10 -62L0 -34L10 -62L20 -26L0 -8Z" fill={i % 2 ? '#8a5ad0' : '#a97ae6'} /><path d="M0 -34L10 -62L20 -26L0 -8Z" fill={i % 2 ? '#6b3fb0' : '#8f5fd0'} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
