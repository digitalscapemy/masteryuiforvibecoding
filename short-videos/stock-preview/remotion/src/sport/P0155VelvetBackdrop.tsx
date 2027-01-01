import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Lipatan baldu dilukis per lajur pada kanvas (jumlah sinus beralun), sinar menyapu dari kiri ke kanan; bola emas berputar. */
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
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); c.save(); d(c); c.restore(); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />; };
const AU = ['#fffbe0', '#ffd76a', '#c98a1e', '#5a3604'] as [string, string, string, string];

export const P0155VelvetBackdrop: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#0c3f2c'}}>
      <Cv d={(c) => {
        const st = 6, lx = 960 + 900 * Math.sin(TAU * t); for (let x = 0; x < W; x += st) { const f = Math.sin(x * 0.021 + 0.8 * Math.sin(x * 0.004 + TAU * t)) * 0.55 + Math.sin(x * 0.047 + 1.3 + 0.6 * Math.sin(TAU * (t + x / 1920))) * 0.3 + Math.sin(x * 0.011 + 0.5 * Math.sin(TAU * t)) * 0.25, k = Math.max(0, Math.min(1, 0.5 + 0.5 * f)), L = Math.exp(-(((x - lx) / 420) ** 2)), v = k ** 1.6; const r = 4 + 34 * v + 50 * v * v * L, g = 28 + 92 * v + 90 * v * v * L, b = 20 + 62 * v + 56 * v * v * L; const q = c.createLinearGradient(0, 0, 0, H); q.addColorStop(0, `rgb(${r * 0.5},${g * 0.5},${b * 0.5})`); q.addColorStop(0.35, `rgb(${r},${g},${b})`); q.addColorStop(1, `rgb(${r * 0.6},${g * 0.6},${b * 0.6})`); c.fillStyle = q; c.fillRect(x, 0, st + 1, H); }
      }} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="s" c={['#0c3a29', '#1f7a56', '#0a2f21']} /><LG id="f" c={['#3a230c', '#140b04']} /><LG id="g" c={['#fff0b0', '#d9a02e', '#8a5a10']} /><RG id="gl" c={['#ffe9a088', '#ffe9a000']} /><LG id="re" c={['#ffdf8a66', '#ffdf8a00']} /></defs>{A(9, (i) => { const x = i * 240, d = 130 + 8 * wave(t, 1, i * 0.1); return <g key={i}><path d={`M${x - 130} 0H${x + 130}Q${x + 110} ${d} ${x} ${d + 24}Q${x - 110} ${d} ${x - 130} 0Z`} fill="url(#s)" />{[0.3, 0.55, 0.8].map((k) => <path key={k} d={`M${x - 120 + 20 * k} 0Q${x} ${d * 1.3 * k} ${x + 120 - 20 * k} 0`} stroke="#4fb58a" strokeWidth={5} fill="none" opacity={0.3} />)}<path d={`M${x - 118} 20Q${x - 104} ${d} ${x} ${d + 22}Q${x + 104} ${d} ${x + 118} 20`} stroke="url(#g)" strokeWidth={9} fill="none" /></g>; })}{A(9, (i) => <g key={i} transform={`translate(${i * 240 + 120} 12) rotate(${4 * wave(t, 2, i * 0.13)})`}><circle r={17} fill="#e0ac3c" /><path d="M-11 12H11L20 96H-20Z" fill="url(#g)" />{[-9, 0, 9].map((x) => <path key={x} d={`M${x * 0.7} 20L${x * 1.5} 94`} stroke="#8a5a10" strokeWidth={3} />)}</g>)}
        <path d="M0 940H1920V1080H0Z" fill="url(#f)" /><path d="M0 940H1920V948H0Z" fill="url(#g)" /><circle cx={1290} cy={650} r={520} fill="url(#gl)" opacity={0.7 + 0.2 * wave(t, 1)} /><path d="M1090 948H1490L1420 1080H1160Z" fill="url(#re)" /><ellipse cx={1290} cy={966} rx={210} ry={18} fill="#000" opacity={0.5} /><path d="M1210 940Q1290 905 1370 940L1400 968H1180Z" fill="url(#g)" /><Ball x={1290} y={650} r={274} a={t * TAU} n={260} c={AU} dk="#7a4c08" lt="#fff3bd" id="au" /><path d="M1100 520Q1150 420 1260 400" stroke="#fffbe8" strokeWidth={22} strokeLinecap="round" fill="none" opacity={0.6} />
        {A(26, (i) => { const r = mulberry32(i + 2), u = fr(r() + t); return <circle key={i} cx={r() * W + 30 * wave(t, 1, r())} cy={940 - u * 820} r={1.800 + 3 * r()} fill="#ffe6a0" opacity={0.7 * Math.sin(Math.PI * u)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
