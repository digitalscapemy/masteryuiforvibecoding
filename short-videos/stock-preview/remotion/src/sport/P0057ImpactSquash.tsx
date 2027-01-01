import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W} from '../lib';

/** Saat impak dalam palet termal: bola termampat pada muka kayu, teras membara, gelombang kejut, kemudian meluncur. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (v: number) => ((v % 1) + 1) % 1;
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
const HEAT = ['#0b0a3c', '#3a118c', '#a11fa0', '#f0364f', '#ff8a1f', '#ffe14a', '#fffbe0'];

export const P0057ImpactSquash: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.4), ap = cl(u / 0.3), sq = pulse(u, 0.42, 0.11), go = ss(0.5, 0.86, u), cx0 = lp(-520, 0, 1 - (1 - ap) ** 1.4) + 60 * ss(0.3, 0.55, u) - 580 * ss(0.62, 0.98, u), bx = 980 + 60 * ss(0.3, 0.55, u) + 1400 * go * go, sxq = 1 - 0.34 * sq, syq = 1 + 0.2 * sq, R = 230, bo = 1 - ss(0.8, 0.86, u), bin = ss(0.9, 0.99, u), ball = u < 0.88, X = ball ? bx : 980, face = 980 - R + cx0 + 0;
  const cen = ball ? X + (1 - sxq) * -R * 0.0 : 980;
  return (
    <AbsoluteFill style={{background: '#05060f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="bg" cx={0.45} cy={0.5} r={0.8} c={['#1c0f4a', '#090828', '#04040f']} /><RG id="bl" u={[-R * (0.7 * sq), 0, R * 1.15]} c={sq > 0.25 ? ['#fffbe0', '#ffe14a', '#ff8a1f', '#f0364f', '#a11fa0', '#3a118c'] : ['#ffb02e', '#f0364f', '#a11fa0', '#5a1a9c', '#3a118c', '#24107a']} /><LG id="cf" x={1} y={0} c={['#12104a', '#3a118c', '#a11fa0', sq > 0.3 ? '#ffe14a' : '#c9307a']} o={[0, 0.5, 0.85, 1]} /><RG id="gl" c={['#ffe14acc', '#ff5a2f55', '#ff5a2f00']} /></defs><rect width={W} height={H} fill="url(#bg)" />
        {A(27, (i) => <path key={i} d={`M0 ${i * 42}H1920`} stroke="#6a5fd8" strokeWidth={1} opacity={0.12} />)}{A(9, (i) => { const k = (u - 0.38 - i * 0.045) / 0.38; return k > 0 && k < 1 && <ellipse key={i} cx={790 + k * 160} cy={540} rx={120 + 1100 * k} ry={120 + 860 * k} fill="none" stroke={HEAT[6 - Math.min(5, Math.floor(k * 6))]} strokeWidth={22 * (1 - k) + 2} opacity={(1 - k) * 0.7} />; })}
        <circle cx={770} cy={540} r={430} fill="url(#gl)" opacity={sq} />
        {ball && u > 0.55 && A(9, (i) => <path key={i} d={`M${cen - 250} ${380 + i * 40}h${-(300 + (i % 4) * 180) * go}`} stroke={HEAT[3 + (i % 3)]} strokeWidth={10 - (i % 3) * 3} strokeLinecap="round" opacity={0.7 * bo} />)}
        <g opacity={ball ? bo : bin} transform={`translate(${ball ? cen - (1 - sxq) * R * (u < 0.62 ? 1 : 1) : 980} 540) scale(${ball ? sxq : 1} ${ball ? syq : 1})`}><circle r={R} fill="url(#bl)" /><path d={dimples(R, go * 12, 0, 300)} fill="#0b0a3c" opacity={0.28} /><circle r={R * 0.78} fill="none" stroke="#fffbe0" strokeWidth={4} opacity={0.3} /><ellipse cx={-R * 0.1 * sq} rx={R * (0.5 - 0.1 * sq)} ry={R * (0.5 + 0.08 * sq)} fill="#fffbe0" opacity={0.18 + 0.55 * sq} /><circle r={R} fill="none" stroke="#ffb02e" strokeWidth={5} opacity={0.7} /></g>
        <g transform={`translate(${face} 540)`}><path d="M0 -300Q22 0 0 300Q-90 340 -250 300Q-470 220 -520 40Q-540 -120 -400 -230Q-240 -330 0 -300Z" fill="url(#cf)" stroke="#c97aff" strokeWidth={5} /><path d="M-30 -292Q-8 0 -30 292" stroke="#ffb0e0" strokeWidth={5} fill="none" opacity={0.6} />{A(13, (i) => <path key={i} d={`M-70 ${-240 + i * 40}H-6`} stroke="#ffcfe8" strokeWidth={4} opacity={0.4} />)}<path d="M-300 -292L-240 -760H-180L-210 -306Z" fill="#3a118c" stroke="#c97aff" strokeWidth={5} /><ellipse cx={-10} cy={0} rx={30} ry={150} fill="#fffbe0" opacity={0.85 * sq} />{[0.5, 0.75].map((k) => <path key={k} d={`M${-20 - k * 30} ${-260 * k}Q${-10 - 60 * k} 0 ${-20 - k * 30} ${260 * k}`} stroke="#ffe14a" strokeWidth={6} fill="none" opacity={sq * 0.6} />)}</g>
        {A(40, (i) => { const k = (u - 0.4) / 0.36, a = -1.3 + (i / 39) * 2.6 + Math.PI * (i % 2), v = 300 + (i % 7) * 90; return k > 0 && k < 1 && <circle key={i} cx={760 + Math.cos(a) * v * k * 0.8} cy={540 + Math.sin(a) * (200 + v * k)} r={(3 + (i % 4) * 2) * (1 - k)} fill={HEAT[3 + (i % 4)]} />; })}
        <g transform="translate(1800 250)">{HEAT.slice().reverse().map((q, i) => <rect key={q} x={0} y={i * 84} width={34} height={84} fill={q} />)}<path d={`M-16 ${lp(560, 40, sq)}l-30 -17v34Z`} fill="#fff" /><rect width={34} height={588} fill="none" stroke="#fff" strokeWidth={3} opacity={0.7} /></g>
      </svg>
    </AbsoluteFill>
  );
};
