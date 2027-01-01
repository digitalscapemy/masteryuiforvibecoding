import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Tujuh kepingan tangram sebenar bergerak tegar antara tiga susunan (segi empat, bendera, pokok pain) lalu kembali. */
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
const Z2 = Math.SQRT2, SHP = {L: [[-2, 0], [2, 0], [0, -2]], M: [[-Z2, 0], [Z2, 0], [0, -Z2]], S: [[-1, 0], [1, 0], [0, -1]], Q: [[-1, 0], [0, -1], [1, 0], [0, 1]], P: [[-1.5, 0.5], [0.5, 0.5], [1.5, -0.5], [-0.5, -0.5]]} as Record<string, number[][]>;
const h = Z2 / 2, PC7 = ['L', 'L', 'M', 'S', 'S', 'Q', 'P'], KL = ['#e0503a', '#f5a83a', '#ffd23f', '#4fb06a', '#3fb5b0', '#3f7fd9', '#8a5fd0'];
const FG: number[][][] = [
  [[-2, 0, 90], [0, -2, 180], [1, 1, 135], [2, -1, 270], [0, 1, 0], [1, 0, 0], [-0.5, 1.5, 0]],
  [[Z2 - 1, Z2 - 4.9, 225], [Z2 - 1, 3 * Z2 - 4.9, 315], [h - 1, 7 * Z2 - 4.9, 0], [h - 1, 5.5 * Z2 - 4.9, 45], [h - 1, 5.5 * Z2 - 4.9, 225], [h - 1, 4.5 * Z2 - 4.9, 45], [2.4, 7 * Z2 - 5.4, 0]],
  [[0, 0.1, 0], [0, 2.1, 0], [0, -1.9, 0], [-2.3, 3.52, 0], [2.3, 3.52, 0], [0, 2.1 + h, 45], [4.2, 3.02, 0]],
];

export const P0199TangramPin: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.45) * 3, sg = Math.floor(u), f = u - sg;
  return (
    <AbsoluteFill style={{background: '#f4f1ea'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="b" cx={0.5} cy={0.45} r={0.85} c={['#ffffff', '#f5f2ea', '#dcd6c6']} /></defs><rect width={W} height={H} fill="url(#b)" />{A(9, (j) => A(17, (i) => <circle key={`${i}${j}`} cx={i * 120} cy={j * 130 + 20} r={4} fill="#cfc7b2" opacity={0.6} />))}
        {PC7.map((k, i) => { const e = ss(0.34 + i * 0.02, 0.68 + i * 0.02, f), a = FG[sg % 3][i], b = FG[(sg + 1) % 3][i], per = k === 'Q' ? 90 : 360; let d = (((b[2] - a[2]) % per) + per) % per; if (d > per / 2) d -= per; const turn = (i % 2 ? 360 : -360) * (i === 5 ? 1 : 1), r = a[2] + (d + turn * (i % 3 === 0 ? 1 : 0)) * e, arc = Math.sin(Math.PI * e), SC = 94, off = [0, 0, -0.9], ang = i * 0.9 + sg, x = lp(a[0], b[0], e) + Math.cos(ang) * arc * 2.2, y = lp(a[1], b[1], e) + Math.sin(ang) * arc * 1.1 + lp(off[sg % 3], off[(sg + 1) % 3], e), pts = SHP[k].map((p) => `${p[0] * SC * 0.985} ${p[1] * SC * 0.985}`).join('L'); return <g key={i}><g transform={`translate(${960 + x * SC + 8 + 16 * arc} ${540 + y * SC + 12 + 26 * arc}) rotate(${r}) scale(${1 + 0.06 * arc})`}><path d={`M${pts}Z`} fill="#3a2f1c" opacity={0.2} stroke="#3a2f1c" strokeWidth={5} strokeLinejoin="round" /></g><g transform={`translate(${960 + x * SC} ${540 + y * SC}) rotate(${r}) scale(${1 + 0.06 * arc})`}><path d={`M${pts}Z`} fill={KL[i]} stroke={KL[i]} strokeWidth={5} strokeLinejoin="round" /><path d={`M${pts}Z`} fill="none" stroke="#fff" strokeWidth={4} strokeLinejoin="round" opacity={0.35} transform="scale(0.86)" /></g></g>; })}<Ball x={330} y={870 - 60 * Math.abs(wave(t, 3))} r={66} a={t * TAU * 2} /><ellipse cx={330} cy={946} rx={60 - 18 * Math.abs(wave(t, 3))} ry={10} fill="#3a2f1c" opacity={0.2} />
      </svg>
    </AbsoluteFill>
  );
};
