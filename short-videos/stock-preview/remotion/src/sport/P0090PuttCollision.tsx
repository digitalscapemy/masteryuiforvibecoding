import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

/** Dua bola dari arah bertentangan berlaga di tengah, gelombang kejut, terpisah ikut sudut dan kembali. */
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; c: string[]; o?: number[]; x?: number; y?: number; u?: number[]}> = ({id, c, o, x = 0, y = 1, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: x, y2: y})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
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

export const P0090PuttCollision: React.FC = () => {
  const t = useT();
  const u = fr(2 * t + 0.72), inn = u < 0.5, k = inn ? u / 0.5 : (u - 0.5) / 0.5, CX = 960, CY = 540, e = inn ? k * k : 1 - (1 - k) * (1 - k), s = fr(t + 0.36) < 0.5 ? 1 : -1, sh = Math.exp(-Math.max(0, u - 0.5) * 9) * (inn ? 0 : 1), jx = sh * 9 * Math.sin(u * 260), jy = sh * 7 * Math.cos(u * 230);
  const w: [number, number] = inn ? [CX - 84 - 1080 * (1 - e), CY - s * 60 - s * 430 * (1 - e)] : [CX - 84 - 1080 * e, CY - s * 60 + s * 520 * e - s * 0], y: [number, number] = inn ? [CX + 84 + 1080 * (1 - e), CY + s * 60 + s * 430 * (1 - e)] : [CX + 84 + 1080 * e, CY + s * 60 - s * 520 * e];
  return (
    <AbsoluteFill style={{background: '#1f8f5c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="l" x={1} c={['#1b8a5a', '#24a06a']} /><LG id="r" x={1} c={['#127a66', '#0e6a5c']} /></defs><rect width={W} height={H} fill="url(#l)" /><path d="M1110 0H1920V1080H810Z" fill="url(#r)" /><path d="M1110 0L810 1080" stroke="#fff" strokeWidth={12} opacity={0.85} strokeDasharray="44 26" strokeDashoffset={-t * 70 * 6} />{A(9, (i) => <circle key={i} cx={960} cy={540} r={120 + i * 110 + fr(t) * 110} fill="none" stroke="#fff" strokeWidth={4} opacity={0.11 * (1 - (i + fr(t)) / 9)} />)}{A(14, (i) => <path key={i} d={`M${i * 170 - 300} 1080L${i * 170} 0`} stroke="#fff" strokeWidth={54} opacity={0.035} />)}
        <g transform={`translate(${jx} ${jy})`}>{[w, y].map((p, n) => A(12, (i) => { const k2 = Math.max(0, (inn ? k : k) - i * 0.026), q = inn ? k2 * k2 : 1 - (1 - k2) ** 2; const d = n ? 1 : -1, px = inn ? CX + d * 84 + d * 1080 * (1 - q) : CX + d * 84 + d * 1080 * q, py = inn ? CY + d * s * 60 + d * s * 430 * (1 - q) : CY + d * s * 60 - d * s * 520 * q; return <circle key={`${n}${i}`} cx={px} cy={py} r={92 - i * 6.5} fill={n ? '#ffd23f' : '#fff'} opacity={0.17 - i * 0.012} />; }))}
          {!inn && [0, 1, 2].map((i) => { const q = k - i * 0.06; return q > 0 && q < 0.7 && <circle key={i} cx={CX} cy={CY} r={70 + 760 * q} fill="none" stroke={i % 2 ? '#ffd23f' : '#fff'} strokeWidth={34 * (1 - q / 0.7)} opacity={1 - q / 0.7} />; })}{sh > 0.05 && A(18, (i) => <path key={i} d={`M-11 ${-120 - 260 * (1 - sh)}L0 ${-230 - 430 * (1 - sh)}L11 ${-120 - 260 * (1 - sh)}Z`} fill={i % 2 ? '#fff' : '#ffd23f'} transform={`translate(${CX} ${CY}) rotate(${i * 20})`} opacity={sh} />)}
          <ellipse cx={w[0] + 26} cy={w[1] + 34} rx={98} ry={94} fill="#06402f" opacity={0.35} /><ellipse cx={y[0] + 26} cy={y[1] + 34} rx={98} ry={94} fill="#06402f" opacity={0.35} /><Ball x={w[0]} y={w[1]} r={98} a={w[0] / 98} dir={0.4 * s} id="wb" /><Ball x={y[0]} y={y[1]} r={98} a={y[0] / 98} dir={0.4 * s} id="yb" c={['#fffbd0', '#ffe04a', '#e0a51f', '#96640f']} dk="#96640f" lt="#fff3a8" /></g>
      </svg>
    </AbsoluteFill>
  );
};
