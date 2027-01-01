import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Bola jatuh ke kolam: mahkota air naik dan turun, titisan, jet tengah dan riak berulang. */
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
/** Lengkung Catmull-Rom melalui titik. */
const spl = (p: number[][], closed = false) => { const n = p.length, g = (i: number) => (closed ? p[((i % n) + n) % n] : p[cl(i, 0, n - 1)]); let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (closed ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return closed ? d + 'Z' : d; };
const CX = 1120, CY = 720;

export const P0055PondCrown: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.42), h = Math.sin(Math.PI * cl((u - 0.2) / 0.42)) * (1 - 0.15 * u), R = 150 + 190 * ss(0.2, 0.62, u), jet = Math.sin(Math.PI * cl((u - 0.52) / 0.34)), by = lp(-160, CY + 90, cl(u / 0.22) ** 1.5);
  const crown = (f: boolean) => { const n = 15, p: number[][] = [], q: number[][] = []; for (let i = 0; i <= n * 2; i++) { const a = (f ? 0 : Math.PI) + (i / (n * 2)) * Math.PI, sp = i % 2 ? 1 : 0.56, H0 = h * 250 * sp * (0.85 + 0.25 * Math.sin(i * 2.3)), k = R * (1 + 0.3 * h * sp); p.push([CX + Math.cos(a) * k, CY + Math.sin(a) * k * 0.3 - H0]); } for (let i = 20; i >= 0; i--) { const a = (f ? 0 : Math.PI) + (i / 20) * Math.PI; q.push([CX + Math.cos(a) * R * 0.94, CY + Math.sin(a) * R * 0.28]); } return `${spl(p)}L${q.map((v) => v.map((x) => x.toFixed(1)).join(' ')).join('L')}Z`; };
  return (
    <AbsoluteFill style={{background: '#06213f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="b" cx={0.58} cy={0.3} r={0.9} c={['#2f7fc0', '#0f3f74', '#051a33']} /><LG id="w" c={['#1f5f9c', '#0a2f58', '#04162c']} /><LG id="c1" c={['#f2fbff', '#8fcdf4cc', '#2f7fc0aa']} /><LG id="c2" c={['#bfe6ffaa', '#3f8fce77', '#15508a88']} /><RG id="dr" cx={0.35} cy={0.3} r={0.8} c={['#ffffff', '#9fd6f8', '#1f639f']} /></defs><rect width={W} height={H} fill="url(#b)" />{A(18, (i) => <circle key={i} cx={(i * 397) % W} cy={90 + ((i * 131) % 420)} r={30 + (i % 4) * 22} fill="#8fd0ff" opacity={0.05 + 0.03 * wave(t, 1, i * 0.2)} />)}<path d="M0 620Q960 590 1920 620V1080H0Z" fill="url(#w)" />
        {A(8, (i) => { const k = fr((u - 0.2) * 1 + 1 - i * 0.06), q = k / 0.8; return q < 1 && <ellipse key={i} cx={CX} cy={CY + 8} rx={120 + 1150 * q} ry={34 + 300 * q} fill="none" stroke={i % 2 ? '#8fd0ff' : '#02101f'} strokeWidth={14 * (1 - q) + 2} opacity={Math.sin(Math.PI * q) * 0.6} />; })}{A(30, (i) => <path key={i} d={`M${(i * 271) % 1900 + 16 * wave(t, 1, i * 0.13)} ${660 + ((i * 67) % 400)}q50 -12 100 0t100 0`} stroke="#6fb8ee" strokeWidth={3} fill="none" opacity={0.18} />)}
        <ellipse cx={CX} cy={CY} rx={R * 0.95 * ss(0.19, 0.3, u) * (1 - ss(0.7, 0.9, u))} ry={R * 0.29 * ss(0.19, 0.3, u) * (1 - ss(0.7, 0.9, u))} fill="#031226" opacity={0.75} />{h > 0.01 && <path d={crown(false)} fill="url(#c2)" stroke="#d9f2ff" strokeWidth={3} />}
        {jet > 0.01 && <g><path d={`M${CX - 70} ${CY + 10}Q${CX - 16} ${CY - jet * 60} ${CX - 13} ${CY - jet * 290}A13 13 0 0 1 ${CX + 13} ${CY - jet * 290}Q${CX + 16} ${CY - jet * 60} ${CX + 70} ${CY + 10}Q${CX} ${CY + 30} ${CX - 70} ${CY + 10}Z`} fill="url(#c1)" /><circle cx={CX} cy={CY - jet * 340 - 30 * ss(0.66, 0.8, u)} r={24 * jet} fill="url(#dr)" /></g>}
        {u < 0.24 && <g><path d={`M${CX - 50} ${by - 560}H${CX + 50}L${CX + 92} ${by}H${CX - 92}Z`} fill="#cfeaff" opacity={0.1} /><clipPath id="wl"><path d={`M0 -400H1920V${CY}H0Z`} /></clipPath><g clipPath="url(#wl)"><Ball x={CX} y={by} r={96} a={u * 18} c={['#ffffff', '#eef7ff', '#9fb9d2', '#35567c']} /></g></g>}
        {h > 0.01 && <path d={crown(true)} fill="url(#c1)" stroke="#ffffff" strokeWidth={4} opacity={0.92} />}
        {A(42, (i) => { const k = (u - 0.22 - (i % 5) * 0.015) / 0.5, a = (i / 42) * TAU, v = 260 + (i % 6) * 66; if (k < 0 || k > 1) return null; const x = CX + Math.cos(a) * (150 + v * k), y = CY + Math.sin(a) * (40 + v * 0.3 * k) - (900 + (i % 7) * 110) * k + 1250 * k * k; return y < CY + 60 && <circle key={i} cx={x} cy={y} r={(6 + (i % 5) * 4) * (1 - k * 0.3)} fill="url(#dr)" />; })}
      </svg>
    </AbsoluteFill>
  );
};
