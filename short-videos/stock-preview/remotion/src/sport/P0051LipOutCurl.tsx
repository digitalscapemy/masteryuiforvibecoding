import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W} from '../lib';

/** Bola mengelilingi bibir cawan dua kali, mengecil lalu jatuh; muncul semula dari luar bingkai. */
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
const Ball: React.FC<{x: number; y: number; r: number; a?: number; dir?: number; id?: string; c?: string[]; dk?: string; lt?: string; n?: number; op?: number}> = ({x, y, r, a = 0, dir = 0, id = 'gb', c = ['#ffffff', '#eef2f4', '#b9c4cc', '#7e8c98'], dk = '#5d6d7c', lt = '#ffffff', n, op = 0.34}) => { const d = dimples(r, a, dir, n), o = r * 0.018; return <g transform={`translate(${x.toFixed(2)} ${y.toFixed(2)})`}><radialGradient id={id} cx={0.36} cy={0.3} r={0.78}>{c.map((k, i) => <stop key={i} offset={[0, 0.42, 0.8, 1][i] ?? 1} stopColor={k} />)}</radialGradient><circle r={r} fill={`url(#${id})`} /><path d={d} fill={lt} opacity={op * 1.7} transform={`translate(${o} ${o * 1.2})`} /><path d={d} fill={dk} opacity={op} /></g>; };
/** n helai rumput dari garis y, satu path. */
const blades = (s: number, n: number, x0: number, x1: number, y: number, h: number, t: number, am = 8, w = 4, dy = 0) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) { const x = x0 + r() * (x1 - x0), g = h * (0.5 + r() * 0.7), yy = y + r() * dy, l = (r() - 0.5) * g * 0.5 + am * Math.sin(TAU * (2 * t - x / 900 + r() * 0.3)); d += `M${(x - w).toFixed(1)} ${yy.toFixed(1)}Q${(x - w * 0.4 + l * 0.25).toFixed(1)} ${(yy - g * 0.6).toFixed(1)} ${(x + l).toFixed(1)} ${(yy - g).toFixed(1)}Q${(x + w * 0.7 + l * 0.3).toFixed(1)} ${(yy - g * 0.5).toFixed(1)} ${(x + w).toFixed(1)} ${yy.toFixed(1)}Z`; } return d; };
const CX = 1140, CY = 600, KY = 0.5;

export const P0051LipOutCurl: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.36), a0 = 1.35 * Math.PI, e1 = ss(0, 0.2, u), ang = a0 + cl((u - 0.14) / 0.56) ** 0.9 * TAU * 2.05, rr = lp(330, 262, cl((u - 0.14) / 0.5)) - 120 * ss(0.6, 0.74, u), dr = ss(0.66, 0.8, u), ix = CX + Math.cos(a0) * 330, iy = CY + Math.sin(a0) * 330 * KY;
  const k = cl((u - 0.0) / 0.14), bx = u < 0.14 ? lp(ix - 1100, ix, k) : CX + Math.cos(ang) * rr, by0 = u < 0.14 ? lp(iy + 250, iy, k) : CY + Math.sin(ang) * rr * KY, by = by0 - 60 + dr * dr * 420, R = 118 * (1 - dr * 0.12), vis = u < 0.82 ? 1 : 0, dir = u < 0.14 ? -0.22 : Math.atan2(Math.cos(ang) * KY, -Math.sin(ang)), front = Math.sin(ang) > 0 && u > 0.14; void e1;
  return (
    <AbsoluteFill style={{background: '#3f9a4a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="g" cx={0.6} cy={0.45} r={0.8} c={['#7fd06c', '#4aa853', '#1f6b38']} /><RG id="h" cx={0.5} cy={0.25} r={0.8} c={['#02100a', '#0b2617', '#1f4a2f']} /><LG id="w" x={1} y={0} c={['#8fa39a', '#f4f8f4', '#ffffff', '#b9c7bf', '#7b8f85']} /><clipPath id="hc"><path d={`M-400 -700H2400V${CY}H${CX + 232}A232 ${232 * KY} 0 0 1 ${CX - 232} ${CY}H-400Z`} /></clipPath></defs><rect width={W} height={H} fill="url(#g)" />
        {A(12, (i) => <path key={i} d={`M${-200 + i * 200} 0L${-500 + i * 260} 1080H${-370 + i * 260}L${-100 + i * 200} 0Z`} fill="#fff" opacity={0.045} />)}<path d={blades(3, 420, -10, 1930, 30, 24, t, 3, 2.4, 380)} fill="#9fe085" opacity={0.55} /><path d={blades(4, 420, -10, 1930, 30, 24, t, 3, 2.4, 380)} fill="#1f6b38" opacity={0.4} />
        <ellipse cx={CX} cy={CY + 8} rx={268} ry={268 * KY} fill="#2c7a41" /><ellipse cx={CX} cy={CY} rx={250} ry={250 * KY} fill="#e9f2ea" /><ellipse cx={CX} cy={CY + 7} rx={236} ry={234 * KY} fill="url(#w)" /><ellipse cx={CX} cy={CY + 32} rx={228} ry={222 * KY} fill="url(#h)" /><path d={`M${CX - 228} ${CY + 30}A228 ${222 * KY} 0 0 0 ${CX + 228} ${CY + 30}A236 ${200 * KY} 0 0 1 ${CX - 228} ${CY + 30}Z`} fill="#4d6b5a" opacity={0.6} />
        {vis === 1 && <g clipPath={dr > 0.02 ? 'url(#hc)' : undefined}>{dr < 0.3 && <ellipse cx={bx + 50} cy={by0 + 46} rx={R * 1.1} ry={R * 0.36} fill="#0d3a20" opacity={0.45 * (1 - dr * 3)} />}<Ball x={bx} y={by} r={R} a={ang * 2.2 + u * 20} dir={dir} /></g>}{front && dr > 0.02 && <g />}
        {A(22, (i) => { const q = (i / 22) * TAU, hit = pulse(u, 0.82, 0.05), d = 1 - hit; return <path key={i} d={`M${CX + Math.cos(q) * (270 + d * 80)} ${CY + Math.sin(q) * (270 + d * 80) * KY}l${Math.cos(q) * 44 * hit} ${Math.sin(q) * 44 * hit * KY}`} stroke="#fff8c4" strokeWidth={7} strokeLinecap="round" opacity={hit} />; })}
        <path d={blades(7, 260, -10, 1930, 760, 60, t, 7, 4, 150)} fill="#3f9a4a" /><path d={blades(8, 300, -10, 1930, 860, 90, t, 9, 5, 200)} fill="#2a7d40" /><path d={blades(9, 170, -10, 1930, 1090, 150, t, 14, 7)} fill="#155530" />
      </svg>
    </AbsoluteFill>
  );
};
