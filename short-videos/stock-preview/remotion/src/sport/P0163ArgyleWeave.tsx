import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Corak argyle beralih satu ulangan penuh secara serong; garisan jahitan berlari; bola dan tee berselang seli. */
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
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

export const P0163ArgyleWeave: React.FC = () => {
  const t = useT();
  const w = 300, h = 380, ox = -2 * w * t, oy = 2 * h * t, GP = (2 * Math.hypot(w, h)) / 23 - 26;
  return (
    <AbsoluteFill style={{background: '#123f31'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><pattern id="k" width={12} height={10} patternUnits="userSpaceOnUse"><path d="M0 1L6 8L12 1" stroke="#000" strokeWidth={2} fill="none" opacity={0.16} /><path d="M0 -2L6 5L12 -2" stroke="#fff" strokeWidth={1.500} fill="none" opacity={0.1} /></pattern></defs><rect width={W} height={H} fill="#f0e6cf" /><g transform={`translate(${ox} ${oy})`}>{A(7, (j) => A(11, (i) => { const x = i * w, y = (j - 3) * h, k = i % 2; return <path key={`${i}${j}`} d={`M${x} ${y - h / 2}L${x + w / 2} ${y}L${x} ${y + h / 2}L${x - w / 2} ${y}Z`} fill={k ? '#a8302c' : '#14533f'} />; }))}{[1, -1].map((s) => A(22, (i) => <path key={`${s}${i}`} d={`M${(i - 7) * w} ${-4 * h}l${s * 8 * w} ${8 * h}`} stroke={s > 0 ? '#f7f0dc' : '#d9a53a'} strokeWidth={7} strokeDasharray={`26 ${GP}`} strokeDashoffset={-(26 + GP) * 8 * t * s} fill="none" opacity={0.95} />))}{A(7, (j) => A(11, (i) => { const x = (i + 0.5) * w, y = (j - 2.5) * h, k = (i + 0) % 2; return <g key={`${i}${j}`} transform={`translate(${x} ${y})`}>{k ? <Ball x={0} y={0} r={62} a={t * TAU} n={90} /> : <g transform={`rotate(${8 * wave(t, 2, i * 0.25)})`}><path d="M-44 -66Q0 -50 44 -66Q34 -36 12 -28L5 66L0 84L-5 66L-12 -28Q-34 -36 -44 -66Z" fill="#d9a53a" /><ellipse cy={-66} rx={44} ry={9} fill="#f4d78a" /><path d="M-6 -24L-2 60" stroke="#fff3c4" strokeWidth={5} opacity={0.7} /></g>}</g>; }))}</g><rect width={W} height={H} fill="url(#k)" />
      </svg>
    </AbsoluteFill>
  );
};
