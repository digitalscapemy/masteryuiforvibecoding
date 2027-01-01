import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kamera menyusur hutan tee gergasi: lapisan depan kabur lembut, tengah tajam, pantulan cahaya; gerak sisi satu tempoh. */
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
const CL = [['#ff8a7a', '#e0483f', '#a82a30'], ['#ffd97a', '#f2b02e', '#b9781a'], ['#9fe0c4', '#4fb892', '#2c8068'], ['#a9d3ff', '#4f96e0', '#2c62a8'], ['#e0c4ff', '#a078e0', '#6a46a8'], ['#fff6ea', '#ecd6b8', '#b99a70']];
const LY = [[0.34, 12, 1, 0.55], [0.52, 10, 1, 0.35], [0.8, 7, 1, 0], [1.25, 5, 1, 0], [2.1, 3, 1, 0]].map(([s, n, k, f], j) => { const r = mulberry32(j * 11 + 4), per = 1920 * (1 + (j > 3 ? 1 : 0)); return {s, n, k, f, per, it: A(n, (i) => ({x: ((i + 0.2 + r() * 0.6) / n) * per, c: Math.floor(r() * 6), h: 0.9 + r() * 0.25, a: (r() - 0.5) * 9}))}; });
const Tee: React.FC<{s: number; c: number; h: number; a: number; f: number}> = ({s, c, h, a, f}) => <g transform={`scale(${s}) rotate(${a})`} opacity={1}><path d={`M-120 ${-760 * h}Q0 ${-728 * h} 120 ${-760 * h}Q86 ${-610 * h} 46 ${-560 * h}L38 20H-38L-46 ${-560 * h}Q-86 ${-610 * h} -120 ${-760 * h}Z`} fill={`url(#t${c})`} /><ellipse cy={-760 * h} rx={120} ry={30} fill={CL[c][0]} /><ellipse cy={-756 * h} rx={88} ry={19} fill={CL[c][2]} opacity={0.5} /><path d={`M-26 ${-560 * h}L-22 10`} stroke="#fff" strokeWidth={11} opacity={0.35 * (1 - f)} strokeLinecap="round" />{f === 0 && [0.25, 0.5, 0.72].map((q) => <path key={q} d={`M${-36} ${-540 * h * q}q36 12 74 0`} stroke={CL[c][2]} strokeWidth={4} opacity={0.3} fill="none" />)}</g>;

export const P0140TeeForest: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#fbe9d4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="s" c={['#fff6e6', '#fbe0cc', '#e9c4b4']} />{CL.map((c, i) => <LG key={i} id={`t${i}`} x={1} y={0} c={[c[1], c[0], c[1], c[2]]} />)}<RG id="bk" c={['#ffffffcc', '#ffffff55', '#ffffff00']} o={[0, 0.8, 1]} /><LG id="fg" c={['#fbe6d400', '#fbe6d4']} /></defs><rect width={W} height={H} fill="url(#s)" />{A(18, (i) => <circle key={i} cx={(i * 271) % W + 20 * wave(t, 1, i * 0.1)} cy={60 + ((i * 131) % 560)} r={40 + (i % 5) * 20} fill="url(#bk)" opacity={0.35 + 0.15 * wave(t, 1, i * 0.2)} />)}
        {LY.map((l, j) => { const y = [760, 820, 900, 1010, 1330][j]; return <g key={j}><g transform={`translate(${-fr(t) * l.per} 0)`}>{[0, 1, 2].map((k) => k * l.per < l.per + 2600 && l.it.map((q, i) => <g key={`${k}${i}`} transform={`translate(${q.x + k * l.per} ${y})`}><ellipse cx={60 * l.s} cy={8} rx={120 * l.s} ry={18 * l.s} fill="#8a5a4a" opacity={0.22} /><Tee s={l.s} c={q.c} h={q.h} a={q.a} f={l.f} /></g>))}</g>{j < 3 && <rect y={0} width={W} height={H} fill="#fbe6d4" opacity={[0.42, 0.3, 0.14][j]} />}</g>; })}
        <Ball x={960} y={930 + 5 * wave(t, 4)} r={92} a={t * TAU * 6} n={160} c={['#ffffff', '#fffaf4', '#e6cfc4', '#a98a80']} dk="#b3968c" /><ellipse cx={980} cy={1026} rx={110} ry={13} fill="#8a5a4a" opacity={0.3} />{A(26, (i) => { const u = fr(i * 0.137 + t); return <circle key={i} cx={fr(i * 0.618 - t) * 2000 - 40} cy={900 - 700 * u} r={3 + (i % 4) * 2} fill="#fff" opacity={0.7 * Math.sin(Math.PI * u)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
