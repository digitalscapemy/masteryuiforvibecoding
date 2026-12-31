import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Low-poly: pintu bank benih menganjur dari gunung bersalji; daun pintu gelongsor membuka, laci benih menyala, salji turun. */
const ss = (a: number, b: number, x: number) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * u * (u * (u * 6 - 15) + 10); };
type P3 = [number, number, number];
const lit = (a: P3, b: P3, c: P3) => { const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...n) || 1, s = n[2] < 0 ? -1 : 1; return Math.max(0, Math.min(1, 0.42 + s * (-n[0] * 0.52 - n[1] * 0.5 + n[2] * 0.2) / l)); };
const mix = (a: number[], b: number[], u: number) => `rgb(${a.map((x, i) => Math.round(x + (b[i] - x) * u)).join(',')})`;
/** gunung: jalur segi tiga dari garis puncak ke kaki */
const mount = (seed: number, peak: (x: number) => number, base: number, nx: number, ny: number, amp: number, dark: number[], light: number[]) => {
  const r = mulberry32(seed), g: P3[][] = [];
  for (let j = 0; j <= ny; j++) g.push(Array.from({length: nx + 1}, (_, i) => { const x = -80 + (i / nx) * (W + 160) + (r() - 0.5) * (j ? 90 : 30), y0 = peak(x); return [x, y0 + ((base - y0) * j) / ny + (j && j < ny ? (r() - 0.5) * 50 : 0), (r() - 0.5) * amp + j * 40] as P3; }));
  const o: {d: string; f: string}[] = [];
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const [a, b, c, d] = [g[j][i], g[j][i + 1], g[j + 1][i + 1], g[j + 1][i]]; for (const t of r() > 0.5 ? [[a, b, c], [a, c, d]] : [[a, b, d], [b, c, d]]) o.push({d: 'M' + t.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + 'Z', f: mix(dark, light, lit(t[0] as P3, t[1] as P3, t[2] as P3))}); }
  return o;
};
const FAR = mount(1, (x) => 420 - 130 * Math.sin(x / 260 + 0.4) - 60 * Math.sin(x / 97), 820, 22, 5, 150, [92, 132, 178], [205, 226, 240]);
const MAIN = mount(2, (x) => 760 - 610 * Math.exp(-(((x - 1260) / 430) ** 2)) - 230 * Math.exp(-(((x - 640) / 260) ** 2)) - 160 * Math.exp(-(((x - 1840) / 220) ** 2)) + 18 * Math.sin(x / 40), 900, 26, 9, 170, [44, 78, 128], [244, 250, 255]);
const FLOOR = mount(3, (x) => 838 + 22 * Math.sin(x / 300 + 2), 1120, 18, 5, 90, [128, 170, 206], [250, 253, 255]);
const r0 = mulberry32(371);
const SNOW = Array.from({length: 190}, () => ({x: r0() * W, p: r0(), k: 1 + Math.floor(r0() * 3), s: 2 + r0() * 6, w: r0(), a: 14 + r0() * 34}));
const Pine: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-9 0L-6 -34H7L10 0Z" fill="#4a3a44" />{[[-24, 74, 66], [-72, 60, 62], [-116, 44, 58]].map(([b, w, h], i) => <g key={i}><path d={`M${-w} ${b}L0 ${b - h - 20}L-8 ${b + 10}Z`} fill="#dbeaf3" /><path d={`M-8 ${b + 10}L0 ${b - h - 20}L${w} ${b}Z`} fill="#3f7288" /><path d={`M8 ${b - 6}L0 ${b - h - 20}L${w * 0.5} ${b - h * 0.45}Z`} fill="#93bccd" /></g>)}</g>;

export const F371SeedVault: React.FC = () => {
  const t = useT(), o = ss(0.08, 0.36, t) - ss(0.66, 0.94, t), g = 0.35 + 0.65 * o;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3f6ea8" /><stop offset="0.5" stopColor="#8db8d8" /><stop offset="0.8" stopColor="#f3d9cf" /></linearGradient>
        <radialGradient id="am"><stop offset="0" stopColor="#ffd98a" stopOpacity="0.95" /><stop offset="0.4" stopColor="#ffb24a" stopOpacity="0.4" /><stop offset="1" stopColor="#ff9a2e" stopOpacity="0" /></radialGradient>
        <linearGradient id="co" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#eef2f5" /><stop offset="1" stopColor="#aab8c4" /></linearGradient>
        <linearGradient id="in" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe9b0" /><stop offset="1" stopColor="#ff9d3c" /></linearGradient>
        <clipPath id="dr"><path d="M1132 560H1288V872H1132Z" /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#sk)" />
      {FAR.map((f, i) => <path key={i} d={f.d} fill={f.f} stroke={f.f} strokeWidth={1.5} opacity={0.62} />)}
      {MAIN.map((f, i) => <path key={i} d={f.d} fill={f.f} stroke={f.f} strokeWidth={1.5} />)}
      {FLOOR.map((f, i) => <path key={i} d={f.d} fill={f.f} stroke={f.f} strokeWidth={1.5} />)}
      {[[70, 880, 0.9], [180, 900, 1.15], [330, 884, 0.8], [520, 872, 0.62], [1620, 872, 0.8], [1740, 900, 1.2], [1862, 890, 1]].map(([x, y, s]) => <Pine key={x} x={x} y={y} s={s} />)}
      {/* bangunan baji konkrit */}
      <path d="M1320 872L1500 830V600L1320 430Z" fill="#5f7488" /><path d="M1320 430L1500 600L1540 560L1392 398Z" fill="#dbe6ee" />
      <path d="M1100 872V430H1320V872Z" fill="url(#co)" /><path d="M1100 430L1172 398H1392L1320 430Z" fill="#ffffff" />
      <path d="M1100 430V872L1072 880V446Z" fill="#fff" opacity={0.85} />
      {/* panel kaca prisma di atas pintu */}
      {Array.from({length: 18}, (_, i) => { const c = i % 6, r = Math.floor(i / 6), x = 1132 + c * 26, y = 452 + r * 29, b = 0.5 + 0.5 * wave(t, 2, i * 0.17); return <g key={i}><path d={`M${x} ${y}h26l-26 29z`} fill={mix([70, 160, 190], [220, 255, 250], b)} /><path d={`M${x + 26} ${y}v29h-26z`} fill={mix([40, 110, 160], [140, 230, 235], 1 - b)} /></g>; })}
      {/* dalam */}
      <rect x={1132} y={560} width={156} height={312} fill="#3a2620" />
      <g clipPath="url(#dr)">
        <rect x={1132} y={560} width={156} height={312} fill="url(#in)" opacity={g} />
        <path d="M1132 560L1176 600V832L1132 872ZM1288 560L1244 600V832L1288 872Z" fill="#a85f28" opacity={0.75} /><rect x={1176} y={600} width={68} height={232} fill="#ffe8ae" />
        {Array.from({length: 24}, (_, i) => { const c = i % 4, r = Math.floor(i / 4); return <g key={i}><rect x={1179 + c * 16} y={606 + r * 38} width={13} height={33} fill="#c87a33" /><circle cx={1185.5 + c * 16} cy={622 + r * 38} r={3.6} fill={['#7ac74f', '#fff3c4', '#ff6b4a'][(i * 5) % 3]} opacity={0.5 + 0.5 * wave(t, 3, i * 0.13)} /></g>; })}
        {[0, 1, 2, 3, 4].map((k) => <g key={k}><path d={`M1134 ${580 + k * 58}l38 ${22 - k * 9}v38l-38 ${10 + k * 1}z`} fill="#ffcf7d" opacity={0.6} /><path d={`M1286 ${580 + k * 58}l-38 ${22 - k * 9}v38l38 ${10 + k * 1}z`} fill="#ffcf7d" opacity={0.6} /></g>)}
        {[-1, 1].map((d) => <g key={d} transform={`translate(${d * o * 74} 0)`}><rect x={d < 0 ? 1132 : 1210} y={560} width={78} height={312} fill={d < 0 ? '#8fa6b8' : '#76909f'} /><path d={d < 0 ? 'M1132 560H1210L1132 760Z' : 'M1210 560H1288L1210 760Z'} fill="#c4d6e2" opacity={0.6} /><rect x={d < 0 ? 1194 : 1216} y={690} width={10} height={64} fill="#2f4558" /></g>)}
      </g>
      <path d="M1132 872V560H1288V872" fill="none" stroke="#4c6070" strokeWidth={10} />
      {/* cahaya jatuh atas salji */}
      <ellipse cx={1210} cy={710} rx={330} ry={330} fill="url(#am)" opacity={0.55 * o} />
      <path d={`M1132 872H1288L${1288 + 190} 1080H${1132 - 190}Z`} fill="#ffc46a" opacity={0.12 + 0.5 * o} /><path d={`M${1210 - 74 * o - 3} 872H${1210 + 74 * o + 3}L${1210 + 190 * o + 6} 1080H${1210 - 190 * o - 6}Z`} fill="#ffe2a0" opacity={0.6} />
      {/* laluan rata + lampu */}
      {[0, 1, 2].map((k) => [-1, 1].map((d) => { const x = 1210 + d * (150 + k * 74), y = 890 + k * 62, s = 1 + k * 0.35, b = 0.6 + 0.4 * wave(t, 2, -k * 0.2); return <g key={`${k}${d}`} transform={`translate(${x} ${y}) scale(${s})`}><circle cy={-34} r={46} fill="url(#am)" opacity={b * 0.8} /><path d="M-4 4V-26H4V4Z" fill="#33475a" /><path d="M-9 -26L0 -46L9 -26Z" fill="#ffe7ad" /></g>; }))}
      {SNOW.map((s, i) => { const u = (t * s.k + s.p) % 1, x = s.x + wave(t, s.k, s.w) * s.a, y = -20 + u * (H + 40); return <path key={i} transform={`translate(${x} ${y}) rotate(${(t * 360 * s.k + i * 40) % 360})`} d={`M0 ${-s.s}L${s.s * 0.9} ${s.s * 0.5}L${-s.s * 0.9} ${s.s * 0.5}Z`} fill="#fff" opacity={0.88} />; })}
    </svg>
  );
};
void TAU;
