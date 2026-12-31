import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Papan neon: muka kambing dan bintang daripada tiub cahaya di dinding bata; arus mengejar sepanjang tiub. */
type Pt = [number, number];
const f1 = (n: number) => n.toFixed(1);
/** Lengkung licin (Catmull-Rom) melalui titik. */
const curve = (p: Pt[], closed = true) => {
  const n = p.length, g = (i: number) => (closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
    d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`;
  }
  return closed ? d + 'Z' : d;
};
/** Tiub berlainan tebal sepanjang titik (kaki, leher, tanduk, ekor). */
const tube = (p: Pt[], w: number[]) => {
  const l: Pt[] = [], r: Pt[] = [];
  p.forEach(([x, y], i) => {
    const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], q = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const nx = (-(b[1] - a[1]) / q) * w[i] / 2, ny = ((b[0] - a[0]) / q) * w[i] / 2;
    l.push([x + nx, y + ny]); r.unshift([x - nx, y - ny]);
  });
  return curve([...l, ...r]);
};
const BR = (() => { const r = mulberry32(4), o: {x: number; y: number; c: string}[] = []; for (let j = 0; j < 20; j++) for (let i = -1; i < 14; i++) o.push({x: i * 146 + (j % 2) * 73, y: j * 56, c: ['#241a3a', '#2a1e42', '#1f1733', '#2f2149'][Math.floor(r() * 4)]}); return o; })();
const X = 1270, Y = 575;
const mirror = (p: Pt[]) => p.map(([x, y]): Pt => [-x, y]);
const half: [string, Pt[], boolean][] = [
  ['c', [[6, -150], [60, -132], [80, -66], [66, 12], [44, 92], [36, 140], [6, 164]], false],
  ['m', [[24, -146], [44, -230], [92, -306], [164, -352]], false], ['m', [[58, -134], [84, -212], [128, -270], [164, -352]], false],
  ['c', [[78, -86], [132, -84], [196, -34], [150, -26], [80, -40]], false],
  ['m', [[34, -66], [46, -78], [60, -66]], false],
];
const Tube: React.FC<{d: string; c: string; on: number; t: number; k: number}> = ({d, c, on, t, k}) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} stroke="#0a0714" strokeWidth={13} opacity={0.6} transform="translate(9 13)" />
    {[74, 52, 34, 22].map((w, i) => <path key={w} d={d} stroke={c} strokeWidth={w} opacity={on * [0.05, 0.08, 0.14, 0.3][i]} />)}
    <path d={d} stroke={on > 0.5 ? c : '#4a4060'} strokeWidth={12} /><path d={d} stroke="#ffffff" strokeWidth={5} opacity={0.25 + on * 0.6} />
    <path d={d} pathLength={100} stroke="#ffffff" strokeWidth={8} strokeDasharray="7 43" strokeDashoffset={-t * 100 * k} opacity={on * 0.9} />
  </g>
);
export const K018NeonGoat: React.FC = () => {
  const t = useT(), C = '#26e6ff', M = '#ff3fa8', Yl = '#ffd23f';
  const flick = (c: number) => { const d = (t - c + 1) % 1; return d < 0.05 ? (Math.floor(d * 100) % 2 ? 0.12 : 0.95) : 1; };
  const f = flick(0.42), g = flick(0.8), tw = 0.92 + 0.08 * wave(t, 6);
  const star = (x: number, y: number, r: number) => curve(Array.from({length: 0}, (): Pt => [0, 0]).concat([[x, y]] as Pt[])) && 'M' + Array.from({length: 10}, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.44 : r; return `${f1(x + Math.cos(a) * q)} ${f1(y + Math.sin(a) * q)}`; }).join('L') + 'Z';
  const cres = 'M150 -330A210 210 0 1 0 150 70A168 168 0 1 1 150 -330Z';
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="cy"><stop offset="0" stopColor={C} stopOpacity=".5" /><stop offset=".5" stopColor={C} stopOpacity=".16" /><stop offset="1" stopColor={C} stopOpacity="0" /></radialGradient>
          <radialGradient id="mg"><stop offset="0" stopColor={M} stopOpacity=".5" /><stop offset=".5" stopColor={M} stopOpacity=".17" /><stop offset="1" stopColor={M} stopOpacity="0" /></radialGradient>
          <linearGradient id="dk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#07040f" stopOpacity=".86" /><stop offset=".6" stopColor="#07040f" stopOpacity=".2" /><stop offset="1" stopColor="#07040f" stopOpacity=".7" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="#120c22" />
        {BR.map((b, i) => <g key={i}><rect x={b.x + 3} y={b.y + 3} width={140} height={50} rx={4} fill={b.c} /><path d={`M${b.x + 6} ${b.y + 5}h134`} stroke="#5a4488" strokeWidth={2} opacity={0.35} /></g>)}
        <rect width={W} height={H} fill="url(#dk)" />
        <ellipse cx={X} cy={Y + 40} rx={760 * tw} ry={620 * tw} fill="url(#cy)" opacity={f} /><ellipse cx={X} cy={Y - 260} rx={640 * tw} ry={460 * tw} fill="url(#mg)" opacity={g} />
        {/* kabel & penyangga */}
        <path d={`M${X} ${Y + 246}C${X - 40} ${Y + 330} ${X + 120} ${Y + 380} ${X + 60} 1090`} stroke="#07040f" strokeWidth={10} fill="none" /><path d={`M${X - 330} -10V180M${X + 330} -10V180`} stroke="#07040f" strokeWidth={6} />
        <g transform={`translate(${X} ${Y + 40}) scale(1.36)`}>
          {half.flatMap(([c, p, z], i) => [p, mirror(p)].map((q, s) => <Tube key={i + '-' + s} d={curve(q, z)} c={c === 'c' ? C : M} on={c === 'c' ? f : g} t={t} k={i % 2 ? 2 : 3} />))}
          <Tube d={curve([[-26, 108], [0, 122], [26, 108]], false)} c={M} on={g} t={t} k={2} /><Tube d="M0 122V146" c={M} on={g} t={t} k={2} />
          <Tube d={curve([[-26, 168], [-12, 214], [6, 256], [12, 208], [26, 168]], false)} c={Yl} on={1} t={t} k={2} />
        </g>
        <Tube d={star(X - 400, 250, 58)} c={Yl} on={0.65 + 0.35 * wave(t, 2)} t={t} k={2} /><Tube d={star(X + 420, 330, 40)} c={Yl} on={0.65 + 0.35 * wave(t, 2, 0.4)} t={t} k={2} /><Tube d={star(X + 390, 830, 46)} c={C} on={0.65 + 0.35 * wave(t, 2, 0.7)} t={t} k={2} />
        <g transform="translate(330 1010) scale(0)"><path d={cres} /></g>
        <rect y={1010} width={W} height={70} fill="#0b0716" /><rect y={1010} width={W} height={4} fill="#5a4488" opacity={0.6} />
        {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={X} cy={1024 + i * 14} rx={420 - i * 60 + wave(t, 3, i * 0.2) * 20} ry={4} fill={i % 2 ? M : C} opacity={0.3 * (i % 2 ? g : f)} />)}
        {Array.from({length: 34}, (_, i) => { const u = (t * (1 + (i % 2)) + i * 0.618) % 1; return <circle key={i} cx={620 + ((i * 193) % 1250)} cy={1040 - u * 900} r={1.4 + (i % 3)} fill={i % 2 ? '#9ff4ff' : '#ff9ed4'} opacity={Math.sin(Math.PI * u) * 0.5} />; })}
      </svg>
    </AbsoluteFill>
  );
};
