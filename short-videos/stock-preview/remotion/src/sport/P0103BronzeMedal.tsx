import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Pingat gangsa berputar penuh (skala X) dengan tebal tepi; timbul kayu bersilang, kilau menyapu, reben beralun. */
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; c: string[]; o?: number[]; x?: number; y?: number; u?: number[]}> = ({id, c, o, x = 0, y = 1, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: x, y2: y})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; o?: number[]; cx?: number; cy?: number; r?: number; u?: number[]}> = ({id, c, o, cx = 0.5, cy = 0.5, r = 0.5, u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx, cy, r})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</radialGradient>;
/** Lekuk bola golf: titik Fibonacci pada sfera, diputar `a` (radian) ikut arah gerak `dir`, sebagai satu path. */
const dimples = (r: number, a: number, dir = 0, n = 0, tilt = 0.4) => {
  const N = n || (r > 150 ? 300 : r > 45 ? 190 : 90), s = r * (1.72 / Math.sqrt(N)), ca = Math.cos(a), sa = Math.sin(a), cd = Math.cos(dir), sd = Math.sin(dir), f = (v: number) => v.toFixed(r > 60 ? 1 : 2);
  let d = '';
  for (let i = 0; i < N; i++) {
    const y0 = 1 - (2 * (i + 0.5)) / N, q = Math.sqrt(1 - y0 * y0), g = i * 2.399963 + tilt, x0 = q * Math.cos(g), z0 = q * Math.sin(g);
    const u = x0 * ca + z0 * sa, z = -x0 * sa + z0 * ca; if (z < 0.12) continue;
    const x = (u * cd - y0 * sd) * r * 0.985, y = (u * sd + y0 * cd) * r * 0.985, R = s * 0.94, e = R * z, h = Math.hypot(x, y) || 1, ux = x / h, uy = y / h;
    d += `M${f(x - uy * R)} ${f(y + ux * R)}A${f(e)} ${f(R)} ${((Math.atan2(uy, ux) * 180) / Math.PI).toFixed(0)} 1 0 ${f(x + uy * R)} ${f(y - ux * R)}A${f(e)} ${f(R)} ${((Math.atan2(uy, ux) * 180) / Math.PI).toFixed(0)} 1 0 ${f(x - uy * R)} ${f(y + ux * R)}Z`;
  }
  return d;
};
/** Kepala kayu besi (muka menghala kanan), hosel di (0,0) ke atas. */
const IRON = 'M-9 -60L9 -60L10 -6C14 8 30 10 52 2C86 -12 118 -26 134 -22C146 -18 148 10 142 34C136 54 120 62 96 62L10 60C-10 60 -18 48 -16 30Z';
const Face: React.FC<{b?: boolean}> = ({b}) => <g><circle r={268} fill="url(#br)" /><circle r={268} fill="none" stroke="#f6c49a" strokeWidth={8} /><circle r={236} fill="url(#bi)" stroke="#6b3418" strokeWidth={6} />{A(48, (i) => <circle key={i} cx={Math.cos((i / 48) * TAU) * 251} cy={Math.sin((i / 48) * TAU) * 251} r={6} fill="#f6c49a" stroke="#8a4a26" strokeWidth={2} />)}{b ? <g>{A(12, (i) => <path key={i} d="M0 -60Q16 -120 0 -190Q-16 -120 0 -60Z" fill="#d99262" stroke="#6b3418" strokeWidth={4} transform={`rotate(${i * 30})`} />)}<circle r={54} fill="#f0b184" stroke="#6b3418" strokeWidth={5} /><path d="M0 -36L10 -11L36 -11L15 5L23 31L0 15L-23 31L-15 5L-36 -11L-10 -11Z" fill="#8a4a26" /></g> : <g>{[-1, 1].map((s) => <g key={s} transform={`scale(${s} 1) rotate(38)`}>{[['#6b3418', 5, 6], ['#e8a678', 0, 0]].map(([c, dx, dy], i) => <g key={i} transform={`translate(${dx} ${dy})`} fill={String(c)}><path d="M-6 -190H6L5 108H-5Z" /><path d="M-10 -200H10L8 -110H-8Z" /><g transform="translate(0 118) scale(0.7)"><path d={IRON} /></g></g>)}{A(4, (k) => <path key={k} d={`M24 ${128 + k * 8}H${80 - k}`} stroke="#8a4a26" strokeWidth={3} />)}</g>)}<circle cy={-120} r={42} fill="#f0b184" stroke="#6b3418" strokeWidth={5} /><path d={dimples(39, 0.3, 0, 90)} transform="translate(0 -120)" fill="#8a4a26" opacity={0.6} />{[-1, 1].map((s) => A(7, (i) => { const a = Math.PI / 2 + s * (0.35 + i * 0.3); return <path key={`${s}${i}`} d="M0 0Q16 -20 0 -44Q-16 -20 0 0Z" fill="#d99262" stroke="#6b3418" strokeWidth={3} transform={`translate(${Math.cos(a) * 208} ${Math.sin(a) * 208}) rotate(${(a * 180) / Math.PI + (s > 0 ? 160 : 20)})`} />; }))}</g>}</g>;

export const P0103BronzeMedal: React.FC = () => {
  const t = useT();
  const a = TAU * 2 * t + 0.5, cx = Math.cos(a), s = Math.sin(a), sw = 2.5 * wave(t, 1), k = Math.abs(cx) < 0.03 ? 0.03 : Math.abs(cx);
  return (
    <AbsoluteFill style={{background: '#0f4f55'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="b" cx={0.55} cy={0.5} r={0.8} c={['#2f9a9c', '#15616a', '#082f38']} /><LG id="br" x={1} c={['#ffd9b4', '#c9773f', '#8a4a26', '#e8a678', '#9c5a30']} /><RG id="bi" cx={0.4} cy={0.35} r={0.8} c={['#e0955f', '#b5683a', '#7c3f20']} /><LG id="ed" c={['#f6c49a', '#8a4a26', '#5a2c14']} /><linearGradient id="gl" x1="0" x2="1" y1="0" y2="0.5" gradientTransform={`translate(${2.4 * s} 0)`}><stop offset="0.38" stopColor="#fff" stopOpacity="0" /><stop offset="0.5" stopColor="#fff" stopOpacity="0.55" /><stop offset="0.62" stopColor="#fff" stopOpacity="0" /></linearGradient></defs><rect width={W} height={H} fill="url(#b)" />{A(5, (i) => <circle key={i} cx={1060} cy={620} r={360 + i * 130 + 10 * wave(t, 1, i * 0.1)} fill="none" stroke="#7fe0dc" strokeWidth={3} opacity={0.16 - i * 0.025} />)}
        <g transform={`rotate(${sw} 1060 -200)`}><path d="M900 -40L1010 290H1110L960 -40Z" fill="#c93a3a" /><path d="M920 -40L1036 290H1066L940 -40Z" fill="#fff" /><path d="M1220 -40L1110 290H1010L1160 -40Z" fill="#e04a44" /><path d="M1200 -40L1084 290H1054L1180 -40Z" fill="#fff" /><path d="M1010 290L1060 330L1110 290Z" fill="#a82c30" /><circle cx={1060} cy={336} r={30} fill="none" stroke="url(#ed)" strokeWidth={13} />
          <ellipse cx={1060} cy={990} rx={230 * k + 40} ry={20} fill="#04181c" opacity={0.4} /><g transform="translate(1060 632)">{A(9, (i) => <ellipse key={i} cx={(i - 4) * 5 * s * (cx > 0 ? 1 : -1)} rx={268 * k} ry={268} fill="url(#ed)" />)}<g transform={`translate(${20 * s * (cx > 0 ? 1 : -1)} 0) scale(${k} 1)`}><Face b={cx < 0} /><circle r={268} fill="url(#gl)" /></g></g></g>
      </svg>
    </AbsoluteFill>
  );
};
