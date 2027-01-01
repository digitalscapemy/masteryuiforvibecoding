import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pandangan dari dasar cawan: langit bulat, rumput tepi, tiang; bola jatuh membesar menutup cahaya lalu dibuka semula. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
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
/** Bentuk organik tertutup di sekitar (x,y). */
const blob = (s: number, x: number, y: number, rx: number, ry: number, n = 9, j = 0.25) => { const r = mulberry32(s); return spl(A(n, (i) => { const a = (i / n) * TAU, k = 1 - j / 2 + r() * j; return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; }), true); };
const CX = 960, CY = 540;

export const P0064CupUpward: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.3), k = cl((u - 0.3) / 0.42), sc = 0.1 + 2.6 * k ** 3, on = u > 0.16 && u < 0.86, pk = ss(0.16, 0.3, u), X = CX + lp(-420, 0, ss(0.16, 0.36, u)), Y = CY + lp(-260, 0, ss(0.16, 0.36, u)), R = (u < 0.3 ? 120 : 120 + 760 * k ** 2.6), lift = ss(0.74, 0.86, u);
  return (
    <AbsoluteFill style={{background: '#050807'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="sk" u={[CX, CY, 420]} c={['#eaf8ff', '#8fd3f6', '#3f9be0']} /><RG id="wl" u={[CX, CY, 1150]} c={['#dfe9e4', '#dfe9e4', '#9fb0a8', '#4b5a54', '#161d1a', '#050807']} o={[0, 0.33, 0.42, 0.58, 0.8, 1]} /><clipPath id="o"><circle cx={CX} cy={CY} r={372} /></clipPath></defs><rect width={W} height={H} fill="url(#wl)" />{A(9, (i) => <circle key={i} cx={CX} cy={CY} r={400 + i * i * 9 + i * 34} fill="none" stroke="#0a120f" strokeWidth={2 + i * 0.8} opacity={0.22} />)}{A(40, (i) => { const a = (i / 40) * TAU; return <path key={i} d={`M${CX + Math.cos(a) * 384} ${CY + Math.sin(a) * 384}L${CX + Math.cos(a) * 1200} ${CY + Math.sin(a) * 1200}`} stroke={i % 2 ? '#ffffff' : '#0a120f'} strokeWidth={5} opacity={0.06} />; })}
        <circle cx={CX} cy={CY} r={372} fill="url(#sk)" /><g clipPath="url(#o)">{[0, 0.33, 0.66].map((p, i) => <path key={i} d={blob(i + 4, CX - 760 + fr(t + p) * 1520, CY - 190 + i * 170, 190, 60, 11, 0.5)} fill="#fff" opacity={0.85} />)}<circle cx={CX + 190} cy={CY - 190} r={60} fill="#fffbe0" /><circle cx={CX + 190} cy={CY - 190} r={110 + 8 * wave(t, 2)} fill="#fffbe0" opacity={0.35} /></g>
        {A(150, (i) => { const r = mulberry32(i + 3), a = (i / 150) * TAU + r() * 0.05, L = 40 + r() * 70, b = a + (r() - 0.5) * 0.3 + 0.04 * wave(t, 2, a / TAU), c = ['#2f8a45', '#4fb05a', '#1f6b38', '#7fcf6a'][i % 4]; return <path key={i} d={`M${CX + Math.cos(a - 0.022) * 382} ${CY + Math.sin(a - 0.022) * 382}Q${CX + Math.cos(a) * 350} ${CY + Math.sin(a) * 350} ${CX + Math.cos(b) * (380 - L)} ${CY + Math.sin(b) * (380 - L)}Q${CX + Math.cos(a + 0.02) * 350} ${CY + Math.sin(a + 0.02) * 350} ${CX + Math.cos(a + 0.022) * 382} ${CY + Math.sin(a + 0.022) * 382}Z`} fill={c} />; })}<circle cx={CX} cy={CY} r={386} fill="none" stroke="#f4fbf6" strokeWidth={15} /><circle cx={CX} cy={CY} r={396} fill="none" stroke="#0a120f" strokeWidth={6} opacity={0.4} />
        {on && <g opacity={u < 0.3 ? pk : 1 - ss(0.72, 0.735, u)}><Ball x={X} y={Y} r={Math.min(R, 900)} a={u * 9} dir={0.7} n={260} c={['#f4f8fa', '#c9d6de', '#7f909c', '#2c3a44']} dk="#22303a" /></g>}
        {u > 0.66 && <rect width={W} height={H} fill="#020403" opacity={ss(0.67, 0.72, u) * (1 - lift)} />}{A(18, (i) => { const q = fr(t * 2 + i * 0.37), a = i * 2.4; return <circle key={i} cx={CX + Math.cos(a) * 380 * q * 1.6} cy={CY + Math.sin(a) * 380 * q * 1.6} r={2 + q * 7} fill="#eaffd8" opacity={0.3 * Math.sin(Math.PI * q)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
