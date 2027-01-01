import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, pulse, useT, wave} from '../lib';

/** bahagian dalam belon udara | panel jejari berputar perlahan, cahaya api berdenyut | dalam belon | bawah ke atas | geometri jejari | merah, kuning, nila | tengah */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
/** Cahaya lembut tanpa blur. */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'gl' + c.slice(1)}><stop offset="0" stopColor={c} /><stop offset="0.25" stopColor={c} stopOpacity={0.55} /><stop offset="0.6" stopColor={c} stopOpacity={0.14} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#gl${c.slice(1)})`} /></g>;
const C = ['#d3222f', '#f6b21b', '#e65a17', '#20329a', '#f6b21b', '#d3222f'];
const N = 24, RR = [96, 190, 300, 430, 590, 790, 1180];

export const C0213EnvelopeInside: React.FC = () => {
  const t = useT();
const f = 0.35 + 0.65 * Math.min(1, pulse(t, 0.18, 0.08) + pulse(t, 0.36, 0.05) + pulse(t, 0.72, 0.1)), rot = t * TAU * (6 / N), cx = 960 + wave(t, 1) * 26, cy = 540 + wave(t, 1, 0.25) * 20;
  const pt = (r: number, a: number) => [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
  return <AbsoluteFill><Svg>
    <rect width={W} height={H} fill="#1a0820" />
    {RR.slice(0, -1).map((r, k) => Array.from({length: N}, (_, i) => { const a = (i / N) * TAU + rot, b = ((i + 1) / N) * TAU + rot, m = (a + b) / 2, R = RR[k + 1], c = C[(i + (k % 3 === 2 ? 3 : 0)) % 6], shade = 0.06 + k * 0.1 - f * 0.1 + 0.12 * Math.sin(m * 2 + 1), u = mix(c, '#2a0716', cl(shade)), v = mix(u, '#fff0b0', f * (0.5 - k * 0.075)), p = [pt(r, a), pt(R, a), pt(R * 1.02, m), pt(R, b), pt(r, b), pt(r * 1.02, m)]; return <g key={`${k}${i}`}><path d={pl(p)} fill={v} stroke={v} strokeWidth={1.5} /><path d={pl([pt(r, a), pt(R, a), pt(R * 1.01, a + (m - a) * 0.6), pt(r * 1.01, a + (m - a) * 0.6)])} fill="#3a0616" opacity={0.15} /></g>; }))}
    {Array.from({length: N}, (_, i) => { const a = (i / N) * TAU + rot; return <path key={i} d={`M${pt(70, a)}L${pt(1200, a)}`} stroke="#3c0a18" strokeOpacity={0.5} strokeWidth={3} />; })}{RR.slice(1, 5).map((r) => <circle key={r} cx={cx} cy={cy} r={r} fill="none" stroke="#3c0a18" strokeOpacity={0.4} strokeWidth={3} />)}
    <circle cx={cx} cy={cy} r={98} fill={mix('#ffe08a', '#ffffff', f)} /><circle cx={cx} cy={cy} r={98} fill="none" stroke="#7a1420" strokeWidth={7} />{Array.from({length: 8}, (_, i) => { const a = (i / 8) * TAU + rot; return <path key={i} d={`M${pt(0, a)}L${pt(96, a)}`} stroke="#c98a3a" strokeWidth={2.5} />; })}
    <Gl x={cx} y={cy} r={820} c="#fff0b8" o={f * 0.62} />
  </Svg></AbsoluteFill>;
};
