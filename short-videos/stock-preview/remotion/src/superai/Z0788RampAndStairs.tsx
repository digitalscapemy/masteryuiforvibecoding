import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** bola berlainan saiz naik tangga dan tanjakan sampai sama | bola bergolek */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
const N = (n: number) => Array.from({length: n}, (_, i) => i);

const S0: React.FC = () => {
  const t = useT();
const B0 = 900, T0 = 470, ST = 6, sx = (i: number) => 1420 - i * 70, CO = ['#ff7a5c', '#2f5fb8', '#ffc857', '#173a6b'], run = (u: number, ramp: number, r: number) => { if (ramp) { const q = ss(0.12, 0.62, u), lx = mix(80, 900, ss(0, 1, q)), y0 = lx < 180 ? B0 : mix(B0, T0, Math.min(1, (lx - 180) / 640)); return [lx, y0 - r * (lx > 180 && lx < 820 ? 1.2 : 1), lx / r * 57.3]; } const q = Math.max(0, Math.min(1, (u - 0.12) / 0.5)) * 7, n = Math.min(6, Math.floor(q)), f = q >= 7 ? 1 : q - n, x0 = 1525 - n * 70, y0 = B0 - Math.min(6, n) * (430 / 6), y1 = B0 - Math.min(6, n + 1) * (430 / 6), x = x0 - 70 * ss(0.35, 1, f); return [q >= 7 ? 1010 : x, mix(y0, y1, ss(0, 0.45, f)) - r - 40 * Math.sin(Math.PI * f), -x / r * 57.3]; };
const ball = (x: number, y: number, r: number, a: number, c: string, k: string, o = 1) => <g key={k} opacity={o} transform={`translate(${x} ${y})`}><circle r={r} fill={c} /><g transform={`rotate(${a})`}><path d={`M${-r} 0A${r} ${r} 0 0 1 ${r} 0Z`} fill={sh(c, 0.25)} /><circle cx={0} cy={r * 0.42} r={r * 0.2} fill="#fff6e8" /></g></g>;
return <>
  <rect width={W} height={H} fill="#fdeee0" /><path d="M0 0H640V640A640 640 0 0 1 0 0Z" fill="#fbdcc8" /><circle cx={1640} cy={330} r={210} fill="#cfe0f5" /><path d="M1640 120A210 210 0 0 1 1640 540Z" fill="#b5cff0" />{N(5).map((i) => N(4).map((j) => <circle key={`${i}${j}`} cx={130 + i * 44} cy={430 + j * 44} r={7 + 3 * wave(t, 2, (i + j) * 0.1)} fill="#ff7a5c" opacity={0.6} />))}
  <path d={`M180 ${B0}L820 ${T0}V${B0}Z`} fill="#ff7a5c" /><path d={`M500 ${B0}V${(B0 + T0) / 2}L820 ${T0}V${B0}Z`} fill="#f0603f" /><circle cx={660} cy={770} r={74} fill="#ffc857" /><path d="M586 770A74 74 0 0 1 734 770Z" fill="#fff0c8" /><rect x={820} y={T0} width={250} height={B0 - T0} fill="#173a6b" /><path d={`M820 ${B0}V${B0 - 125}A125 125 0 0 1 1070 ${B0 - 125}V${B0}Z`} fill="#ffc857" /><path d={`M875 ${B0}V${B0 - 125}A70 70 0 0 1 1015 ${B0 - 125}V${B0}Z`} fill="#fdeee0" />
  {N(6).map((i) => { const h = (430 / 6) * (6 - i); return <g key={i}><rect x={1070 + i * 70} y={B0 - h + (i === 0 ? 0 : 0)} width={70} height={h} fill={i % 2 ? '#2f5fb8' : '#3f74d0'} /><rect x={1070 + i * 70} y={B0 - h} width={70} height={11} fill="#a9c8f5" /></g>; })}<rect y={B0} width={W} height={190} fill="#173a6b" /><rect y={B0} width={W} height={12} fill="#2f5fb8" />{N(24).map((i) => <path key={i} d={`M${i * 84} 1000h40`} stroke="#3f74d0" strokeWidth={8} />)}
  {N(3).map((i) => { const u = mod(t * 1 + i / 3 + 0.1), r = [50, 66, 42][i], r2 = [38, 30, 44][i], e = ss(0.72, 0.86, u), a = run(u, 1, r), b = run(u, 0, r2), sc = Math.min(1, ss(0, 0.07, u), 1 - ss(0.9, 0.98, u)), y = 230 * e; return <g key={i}>{ball(a[0] - 20 + 0 * e, a[1] - y, r * sc + 0.01, a[2], CO[i], 'a', 1)}{ball(b[0] + 15, b[1] - y, r2 * sc + 0.01, b[2], CO[(i + 1) % 3], 'b', 1)}{N(10).map((j) => { const q = ss(0.86, 0.98, u), A = j * TAU / 10; return <circle key={j} cx={945 + Math.cos(A) * (90 + 90 * q)} cy={T0 - 280 + Math.sin(A) * (60 + 80 * q)} r={9} fill={CO[j % 3]} opacity={Math.sin(Math.PI * q)} />; })}</g>; })}
</>;
};

export const Z0788RampAndStairs: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
