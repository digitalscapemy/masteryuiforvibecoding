import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Sebelas kad berpangkal satu pangsi membuka seperti kipas, berpusing sedikit, kemudian tertutup; motif belakang simetri. */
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
const Back: React.FC<{c: string}> = ({c}) => <g><rect x={-150} y={-450} width={300} height={430} rx={24} fill="#fffaf0" stroke="#c9b894" strokeWidth={2.500} /><rect x={-132} y={-432} width={264} height={394} rx={14} fill={c} /><rect x={-122} y={-422} width={244} height={374} rx={9} fill="none" stroke="#f4e2b8" strokeWidth={3.500} /><path d={A(7, (i) => `M${-122 + i * 40.6} -422L-122 ${-422 + i * 40.6}M${122 - i * 40.6} -422L122 ${-422 + i * 40.6}M${-122 + i * 40.6} -48L-122 ${-48 - i * 40.6}M${122 - i * 40.6} -48L122 ${-48 - i * 40.6}`).join('')} stroke="#f4e2b8" strokeWidth={2} opacity={0.5} /><ellipse cx={0} cy={-235} rx={88} ry={118} fill={c} stroke="#f4e2b8" strokeWidth={4} /><ellipse cx={0} cy={-235} rx={78} ry={108} fill="none" stroke="#f4e2b8" strokeWidth={1.500} />{[0, 180].map((a) => <g key={a} transform={`rotate(${a} 0 -235)`}>{[-1, 1].map((s) => <g key={s} transform={`translate(0 -235) rotate(${s * 32})`}><path d="M0 0V-76" stroke="#f4e2b8" strokeWidth={5} /><path d={`M-3 -76H3L${s * 24} -88Q${s * 28} -74 ${s * 16} -70Z`} fill="#f4e2b8" /></g>)}</g>)}<circle cx={0} cy={-235} r={27} fill="#fffaf0" stroke={c} strokeWidth={4} />{A(7, (i) => <circle key={i} cx={i ? Math.cos(i * 1.047) * 13 : 0} cy={-235 + (i ? Math.sin(i * 1.047) * 13 : 0)} r={3.500} fill={c} />)}</g>;

export const P0191CardBackFan: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.45), op = ss(0.04, 0.34, u) * (1 - ss(0.7, 0.96, u)), n = 11;
  return (
    <AbsoluteFill style={{background: '#1f6a48'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="b" cx={0.5} cy={0.5} r={0.8} c={['#2f8a60', '#1f6a48', '#10402b']} /><pattern id="f" width={9} height={9} patternUnits="userSpaceOnUse"><path d="M0 2l3 2M5 6l3 -2" stroke="#fff" strokeWidth={1.200} opacity={0.1} /></pattern></defs><rect width={W} height={H} fill="url(#b)" /><rect width={W} height={H} fill="url(#f)" /><ellipse cx={960} cy={560} rx={880} ry={470} fill="none" stroke="#e9cf8a" strokeWidth={5} opacity={0.5} /><ellipse cx={960} cy={560} rx={856} ry={448} fill="none" stroke="#e9cf8a" strokeWidth={2} opacity={0.5} />
        <g transform={`translate(960 ${lp(810, 985, op)}) rotate(${3 * wave(t, 1)}) scale(${lp(1.28, 1.6, op)})`}>{A(n, (i) => { const k = ss(0, 1, cl(op * 1.35 - (i / n) * 0.35)), a = (i - (n - 1) / 2) * 10.4 * k + (1 - k) * (i - 5) * 0.5; return <g key={i} transform={`rotate(${a.toFixed(2)})`}><rect x={-144} y={-446} width={300} height={432} rx={24} fill="#06281a" opacity={0.26} /><Back c={i % 2 ? '#1f5a48' : '#b5322c'} /></g>; })}</g>
        {[[230, 850, -24], [1690, 860, 30]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y})`}>{A(4, (k) => <g key={k} transform={`translate(${k * 3} ${-k * 17})`}><ellipse cx={5} cy={9} rx={76} ry={42} fill="#06281a" opacity={0.4} /><path d="M-74 0V14A74 40 0 0 0 74 14V0Z" fill={['#b5322c', '#f0e2c0', '#1f3f6a', '#d9a53a'][(k + i) % 4]} /><ellipse rx={74} ry={40} fill={['#d9483c', '#fffaf0', '#2f5f9a', '#f0c45a'][(k + i) % 4]} /><ellipse rx={50} ry={26} fill="none" stroke="#fffaf0" strokeWidth={5} strokeDasharray="16 11" /></g>)}<g transform={`rotate(${a})`} /></g>)}<Ball x={1610} y={970} r={46} a={0.6 * wave(t, 1)} /><Ball x={310} y={980} r={46} a={0.6 * wave(t, 1, 0.5)} id="cb" />
      </svg>
    </AbsoluteFill>
  );
};
