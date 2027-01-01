import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pandangan aras tanah: lapisan helai rumput melentur apabila bola gergasi lalu, cahaya belakang dan bokeh. */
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
const BL = (n: number, s: number, h: number, w: number) => { const r = mulberry32(s); return A(n, (i) => ({x: (i + r()) * (2200 / n) - 140, h: h * (0.65 + r() * 0.6), w: w * (0.7 + r() * 0.6), l: (r() - 0.5) * 160, p: r(), c: Math.floor(r() * 4)})); };
const L1 = BL(30, 3, 760, 26), L2 = BL(22, 5, 900, 38), L3 = BL(13, 9, 760, 64);
const Gr: React.FC<{b: ReturnType<typeof BL>; t: number; bx: number; f: number; c: string[]; y: number; dew?: boolean}> = ({b, t, bx, f, c, y, dew}) => <g>{b.map((g, i) => { const d = g.x - bx, k = Math.exp(-((d / 300) ** 2)), ps = f * k * (d < 0 ? -1 : 1) * 150 * (1 - 0.3 * k), s = g.l + ps + 16 * wave(t, 2, g.p), tx = g.x + s, ty = y - g.h * (1 - 0.2 * f * k); return <g key={i}><path d={`M${g.x - g.w} ${y}Q${g.x - g.w * 0.7 + s * 0.2} ${y - g.h * 0.55} ${tx} ${ty}Q${g.x + g.w * 0.9 + s * 0.3} ${y - g.h * 0.5} ${g.x + g.w} ${y}Z`} fill={c[g.c]} /><path d={`M${g.x} ${y}Q${g.x + s * 0.25} ${y - g.h * 0.52} ${tx} ${ty + 10}`} stroke="#f4ffc4" strokeWidth={g.w * 0.07} fill="none" opacity={0.45} />{dew && i % 3 === 0 && <g><circle cx={g.x + s * 0.55} cy={y - g.h * 0.72} r={12} fill="#f4fff0" opacity={0.85} /><circle cx={g.x + s * 0.55 - 4} cy={y - g.h * 0.72 - 4} r={4} fill="#fff" /></g>}</g>; })}</g>;

export const P0087GrassLevelRoll: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.42), bx = lp(-420, 2340, u), by = 720 + 6 * wave(t, 6);
  return (
    <AbsoluteFill style={{background: '#d9efa0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="s" c={['#fdf8c8', '#dff0a0', '#9fd06a']} /><RG id="sn" c={['#fffff0', '#fffbd0cc', '#fff6a800']} /><RG id="bk" c={['#fffde099', '#fffde044', '#fffde000']} o={[0, 0.85, 1]} /></defs><rect width={W} height={H} fill="url(#s)" /><circle cx={1380} cy={230} r={560} fill="url(#sn)" />{A(20, (i) => <circle key={i} cx={(i * 337) % W + 20 * wave(t, 1, i * 0.1)} cy={80 + ((i * 127) % 560)} r={34 + (i % 5) * 18} fill="url(#bk)" opacity={0.5 + 0.3 * wave(t, 1, i * 0.23)} />)}
        <Gr b={L1} t={t} bx={bx} f={0.3} c={['#b5dc70', '#a5d266', '#c4e684', '#97c95c']} y={1000} /><rect y={930} width={W} height={150} fill="#5a9a3c" /><Gr b={L2} t={t} bx={bx} f={0.8} c={['#7cc24a', '#6ab344', '#90d058', '#5ca63e']} y={1030} dew />
        <ellipse cx={bx - 30} cy={1000} rx={270} ry={36} fill="#244f1c" opacity={0.45} /><Ball x={bx} y={by} r={285} a={(bx / 285) * 1} n={300} c={['#ffffff', '#fbfdf0', '#cfdcb4', '#7f9a5c']} dk="#6f8a50" /><path d={`M${bx - 250} ${by + 130}A285 285 0 0 0 ${bx + 250} ${by + 130}A330 300 0 0 1 ${bx - 250} ${by + 130}Z`} fill="#8fd05a" opacity={0.35} />
        <path d={blades(6, 200, -10, 1930, 1040, 170, t, 14, 11, 40)} fill="#3f8a34" /><Gr b={L3} t={t} bx={bx} f={1} c={['#2f7d33', '#3a8f38', '#276d2e', '#459c3c']} y={1160} dew /><path d={blades(7, 90, -10, 1930, 1110, 190, t, 18, 16)} fill="#1c5526" />
      </svg>
    </AbsoluteFill>
  );
};
