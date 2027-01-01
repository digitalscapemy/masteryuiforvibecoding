import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Buaian Newton: bola hujung berayun bergilir, tiga tengah diam dengan getar kecil; pantulan pada meja. */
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

export const P0070CradleBalls: React.FC = () => {
  const t = useT();
  const TOP = 250, L = 430, R = 74, c0 = 960 - 2 * R * 2, c1 = Math.cos(TAU * 2 * t + 0.6), al = c1 > 0 ? c1 * 38 : 0, ar = c1 < 0 ? c1 * 38 : 0, hit = Math.exp(-Math.abs(c1) * 14);
  const unit = (m: boolean) => <g>{A(5, (i) => { const x = c0 + i * R * 2, a = i === 0 ? al : i === 4 ? ar : (c1 > 0 ? 1 : -1) * hit * 0.5 * Math.sin(i), q = (a * Math.PI) / 180, bx = x - Math.sin(q) * L, by = TOP + Math.cos(q) * L; return <g key={i}>{[-1, 1].map((s) => <path key={s} d={`M${x + s * 26} ${TOP - 34 + (s > 0 ? 26 : 0)}L${bx} ${by - R + 2}`} stroke={m ? '#8fa09c' : '#56625f'} strokeWidth={3} />)}<Ball x={bx} y={by} r={R} a={0.3 + i} id={`b${i}${m ? 'm' : ''}`} dir={0} c={['#ffffff', '#f3f6f5', '#aebbb8', '#4f5f5c']} dk="#4f5f5c" /><circle cx={bx} cy={by - R + 2} r={7} fill="#3a4543" /></g>; })}</g>;
  const frame = <g fill="none" strokeLinecap="round"><path d="M560 860V260Q560 216 604 216H1316Q1360 216 1360 260V860" stroke="url(#ch)" strokeWidth={20} /><path d="M530 880V286Q530 242 574 242H1346Q1390 242 1390 286V880" stroke="url(#ch)" strokeWidth={22} /><path d="M537 860V290Q537 250 576 249" stroke="#fff" strokeWidth={4} opacity={0.8} /></g>;
  return (
    <AbsoluteFill style={{background: '#cfd8d6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="bg" c={['#aebdba', '#dfe7e4', '#f4f7f5']} /><LG id="tb" c={['#dfe5e2', '#8b9a96', '#4d5c59']} /><LG id="ch" u={[520, 0, 1400, 0]} c={['#5b6a67', '#f8fbfa', '#8d9c98', '#eef3f1', '#63726f', '#f4f8f6', '#5b6a67']} /><LG id="ba" c={['#2f7f5a', '#1b5540']} /><LG id="fd" c={['#ffffff00', '#6f7f7b']} /><RG id="sp" c={['#ffffffcc', '#ffffff00']} /></defs><rect width={W} height={H} fill="url(#bg)" /><circle cx={620} cy={300} r={720} fill="url(#sp)" />{A(4, (i) => <path key={i} d={`M${1420 + i * 120} 120h96v300h-96Z`} fill="#fff" opacity={0.25 + 0.05 * wave(t, 1, i * 0.2)} transform="skewY(4)" />)}
        <path d="M0 800H1920V1080H0Z" fill="url(#tb)" /><g transform="translate(0 1764) scale(1 -1)" opacity={0.28}>{frame}{unit(true)}</g><rect y={880} width={W} height={200} fill="url(#fd)" opacity={0.85} />
        <ellipse cx={960} cy={936} rx={520} ry={26} fill="#22302d" opacity={0.35} /><path d="M490 866H1430L1470 920H450Z" fill="url(#ba)" /><path d="M450 920H1470V940Q1470 946 1462 946H458Q450 946 450 940Z" fill="#123a2c" /><path d="M490 866H1430L1434 872H486Z" fill="#7fd0a8" />{frame}{unit(false)}
        {hit > 0.1 && [c1 > -0.05 ? c0 + R : c0 + 7 * R].map((x) => A(6, (i) => { const a = -Math.PI / 2 + (i - 2.5) * 0.5; return <path key={i} d={`M${x + Math.cos(a) * 24} ${TOP + L - 66 + Math.sin(a) * 20}l${Math.cos(a) * 34} ${Math.sin(a) * 34}`} stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={hit} />; }))}
      </svg>
    </AbsoluteFill>
  );
};
