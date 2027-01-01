import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Sinar emas berputar sebahagian putaran (simetri), kipas deco berlapis, kilau berlari sepanjang garis. */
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
/** Kain bendera berkibar: tiang di x=0, lebar w (negatif = kiri), tinggi h; tri = panji segi tiga. */
const flagD = (w: number, h: number, t: number, k = 2, am = 10, tri = false, ph = 0) => { const P: string[] = [], Q: string[] = []; for (let i = 0; i <= 14; i++) { const u = i / 14, y = am * Math.pow(u, 0.8) * Math.sin(TAU * (k * t - u * 1.15 + ph)), x = w * (u - 0.03 * u * Math.cos(TAU * (k * t - u + ph))); P.push(`${x.toFixed(1)} ${(y + (tri ? u * h * 0.5 : 0)).toFixed(1)}`); Q.unshift(`${x.toFixed(1)} ${(y * 0.9 + h - (tri ? u * h * 0.5 : 0)).toFixed(1)}`); } return `M${P.join('L')}L${Q.join('L')}Z`; };

export const P0157DecoSunburst: React.FC = () => {
  const t = useT();
  const n = 36, a = t * (360 / n) * 3;
  return (
    <AbsoluteFill style={{background: '#0b0b0d'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="g" c={['#fff3bd', '#e0ac3c', '#8a5a12']} /><LG id="gx" x={1} y={0} c={['#8a5a12', '#ffe9a0', '#e0ac3c', '#7a4c0c']} /><RG id="v" u={[960, 620, 1150]} c={['#00000000', '#0b0b0d66', '#0b0b0d']} o={[0.1, 0.55, 1]} /><RG id="r" u={[960, 620, 1050]} c={['#ffe28a', '#c98f2a', '#5a3a0a']} /><RG id="c" c={['#2a2418', '#0e0d0c']} /></defs><rect width={W} height={H} fill="#0b0b0d" />{A(n, (i) => <path key={i} d={`M0 0L-${i % 3 ? 22 : 44} -1300H${i % 3 ? 22 : 44}Z`} transform={`translate(960 620) rotate(${(i * 360) / n + a})`} fill="url(#r)" opacity={0.85} style={{transformOrigin: '0 0'}} />)}<rect width={W} height={H} fill="url(#v)" />
        {[430, 385, 340].map((r, i) => <g key={r}><circle cx={960} cy={560} r={r} fill={i === 2 ? 'url(#c)' : 'none'} stroke="url(#g)" strokeWidth={i === 1 ? 4 : 11} /><circle cx={960} cy={560} r={r} fill="none" stroke="#fffbe0" strokeWidth={i === 1 ? 6 : 13} strokeLinecap="round" strokeDasharray={`${r * 0.25} ${r * (TAU / 3 - 0.25)}`} strokeDashoffset={(i % 2 ? 1 : -1) * r * (TAU / 3) * t} opacity={0.85} /></g>)}{A(48, (i) => <path key={i} d="M0 -424L5 -407L0 -391L-5 -407Z" transform={`translate(960 560) rotate(${i * 7.5 - t * 15})`} fill="#ffdf8a" />)}
        {[-1, 1].map((s) => <g key={s} transform={`translate(${960 + s * 960} 1080) scale(${-s} 1)`}>{A(6, (i) => <path key={i} d={`M0 ${-430 + i * 68}A${430 - i * 68} ${430 - i * 68} 0 0 1 ${430 - i * 68} 0H0Z`} fill={i % 2 ? '#14120e' : '#0b0b0d'} stroke="url(#gx)" strokeWidth={i % 2 ? 4 : 10} />)}{A(7, (i) => <path key={i} d="M0 -96V-424" stroke="#e0ac3c" strokeWidth={4} transform={`rotate(${i * 15})`} opacity={0.5 + 0.45 * wave(t, 2, i * 0.14)} />)}</g>)}
        <path d="M640 1080V1010H720V950H800V890H1120V950H1200V1010H1280V1080Z" fill="#14120e" stroke="url(#gx)" strokeWidth={9} />{A(9, (i) => <path key={i} d={`M${840 + i * 30} 904V1080`} stroke="#e0ac3c" strokeWidth={4} opacity={0.55} />)}<Ball x={880} y={826} r={62} a={t * TAU} c={['#fffbe0', '#ffdf8a', '#d09a2c', '#6b4208']} dk="#8a5a12" /><rect x={990} y={270} width={13} height={620} fill="url(#g)" /><circle cx={996} cy={262} r={15} fill="#ffe9a0" /><path d={flagD(214, 130, t, 2, 14)} transform="translate(1003 282)" fill="url(#g)" /><path d={flagD(214, 20, t, 2, 14)} transform="translate(1003 336)" fill="#14120e" /><ellipse cx={996} cy={892} rx={46} ry={8} fill="#0b0b0d" stroke="#e0ac3c" strokeWidth={4} />{A(14, (i) => { const r = mulberry32(i + 9), s = Math.max(0, wave(t, 2, r())); return <path key={i} d="M0 -24L5 -5L24 0L5 5L0 24L-5 5L-24 0L-5 -5Z" transform={`translate(${120 + r() * 1680} ${60 + r() * 560}) scale(${s * (0.6 + r())})`} fill="#fff6d0" />; })}
      </svg>
    </AbsoluteFill>
  );
};
