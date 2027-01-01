import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

/** Dua portal pusaran berkaitan; bola masuk kiri, keluar di atas kanan dan jatuh ke cawan, berulang dua kali. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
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
/** Kain bendera berkibar: tiang di x=0, lebar w (negatif = kiri), tinggi h; tri = panji segi tiga. */
const flagD = (w: number, h: number, t: number, k = 2, am = 10, tri = false, ph = 0) => { const P: string[] = [], Q: string[] = []; for (let i = 0; i <= 14; i++) { const u = i / 14, y = am * Math.pow(u, 0.8) * Math.sin(TAU * (k * t - u * 1.15 + ph)), x = w * (u - 0.03 * u * Math.cos(TAU * (k * t - u + ph))); P.push(`${x.toFixed(1)} ${(y + (tri ? u * h * 0.5 : 0)).toFixed(1)}`); Q.unshift(`${x.toFixed(1)} ${(y * 0.9 + h - (tri ? u * h * 0.5 : 0)).toFixed(1)}`); } return `M${P.join('L')}L${Q.join('L')}Z`; };
const Por: React.FC<{x: number; y: number; rx: number; ry: number; r: number; t: number; c: string[]; h: number}> = ({x, y, rx, ry, r, t, c, h}) => <g transform={`translate(${x} ${y}) rotate(${r})`}><ellipse rx={rx * 1.7} ry={ry * 1.4} fill={`url(#${c[3]})`} opacity={0.7 + 0.3 * h} /><ellipse rx={rx} ry={ry} fill="#1b0f3a" />{A(9, (i) => { const k = fr(i / 9 + t * 2); return <ellipse key={i} rx={rx * (1 - k * 0.92)} ry={ry * (1 - k * 0.92)} fill="none" stroke={c[i % 2]} strokeWidth={9 * (1 - k) + 1} strokeDasharray={"30 16"} strokeDashoffset={t * 46 * 6 * (i % 2 ? 1 : -1) * 1} opacity={Math.sin(Math.PI * Math.min(1, k + 0.15)) * 0.9} />; })}<ellipse rx={rx} ry={ry} fill="none" stroke={c[0]} strokeWidth={16 + 10 * h} /><ellipse rx={rx} ry={ry} fill="none" stroke="#fff" strokeWidth={5} /></g>;

export const P0098PortalShot: React.FC = () => {
  const t = useT();
  const u = fr(2 * t + 0.2), k1 = cl(u / 0.34), x1 = lp(-80, 640, k1), y1 = lp(700, 520, k1) - 4 * 120 * k1 * (1 - k1), k2 = cl((u - 0.34) / 0.3), y2 = 270 + 560 * k2 * k2, h1 = pulse(u, 0.34, 0.06), h2 = pulse(u, 0.37, 0.07), hit = (u - 0.64) / 0.22;
  return (
    <AbsoluteFill style={{background: '#d9ccf6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="w" c={['#cfc0f4', '#eadff9', '#fbe9e6']} /><LG id="f" c={['#f4d9dc', '#d9b4d0']} /><RG id="g1" c={['#8f6bffcc', '#8f6bff00']} /><RG id="g2" c={['#ffb04acc', '#ffb04a00']} /><LG id="a" x={1} y={0} c={['#b9a4ea', '#d9ccf6']} /><LG id="pd" x={1} y={0} c={['#ffffff', '#f0e2f2', '#c9b0d6']} /><LG id="gr" c={['#b6efb0', '#7fd29a']} /><clipPath id="c1"><path d="M-200 -200H650V1300H-200Z" /></clipPath><clipPath id="c2"><path d="M0 268H1920V1100H0Z" /></clipPath></defs><rect width={W} height={H} fill="url(#w)" />
        {[260, 960, 1660].map((x, i) => <g key={x}><path d={`M${x - 190} 860V400A190 190 0 0 1 ${x + 190} 400V860Z`} fill="url(#a)" opacity={0.75} /><path d={`M${x - 150} 860V404A150 150 0 0 1 ${x + 150} 404V860Z`} fill={['#ffd9c4', '#c4ecf0', '#ffe9b0'][i]} /><circle cx={x + 40} cy={430 + 8 * wave(t, 1, i * 0.3)} r={46} fill="#fff" opacity={0.6} /></g>)}<path d="M0 850H1920V1080H0Z" fill="url(#f)" />{A(9, (i) => <path key={i} d={`M${960 + (i - 4) * 120} 850L${960 + (i - 4) * 420} 1080`} stroke="#fff" strokeWidth={4} opacity={0.35} />)}
        <ellipse cx={1330} cy={930} rx={340} ry={30} fill="#8a5f9a" opacity={0.25} /><path d="M1040 850V900Q1330 980 1620 900V850Z" fill="url(#pd)" /><ellipse cx={1330} cy={850} rx={290} ry={52} fill="#fff" /><ellipse cx={1330} cy={846} rx={264} ry={44} fill="url(#gr)" /><ellipse cx={1330} cy={842} rx={42} ry={13} fill="#1f3a4a" /><path d="M1430 842V560" stroke="#fff" strokeWidth={9} /><path d={flagD(130, 76, t, 2, 11, true)} transform="translate(1434 564)" fill="#ff8a5c" />
        <path d="M560 900V850Q650 830 740 850V900Q650 930 560 900Z" fill="url(#pd)" /><ellipse cx={650} cy={850} rx={90} ry={18} fill="#fff" /><path d="M640 850V730H660V850Z" fill="#c9b0d6" /><Por x={650} y={520} rx={76} ry={210} r={0} t={t} c={['#8f6bff', '#5fd6ff', '', 'g1']} h={h1} /><Por x={1330} y={250} rx={210} ry={60} r={0} t={t} c={['#ffb04a', '#ff6fa8', '', 'g2']} h={h2} />
        {u < 0.38 && <g clipPath="url(#c1)">{A(8, (i) => { const q = k1 - i * 0.035; return q > 0 && <circle key={i} cx={lp(-80, 640, q)} cy={lp(700, 520, q) - 480 * q * (1 - q)} r={42 - i * 4.4} fill="#fff" opacity={0.28 - i * 0.03} />; })}<Ball x={u < 0.34 ? x1 : 640 + (u - 0.34) * 1800} y={y1} r={44} a={k1 * 18} c={['#ffffff', '#fbf6ff', '#d3c4ea', '#8a74b0']} /></g>}{u > 0.34 && u < 0.66 && <g clipPath="url(#c2)" opacity={1 - ss(0.64, 0.66, u)}><path d={`M1300 ${y2 - 170 * k2}H1360L1366 ${y2}H1294Z`} fill="#fff" opacity={0.25} /><Ball x={1330} y={y2 - 30} r={40} a={k2 * 7} dir={1.57} c={['#ffffff', '#fff8f0', '#ead0c4', '#b08a86']} /></g>}
        {hit > 0 && hit < 1 && <g>{A(14, (i) => { const g = -Math.PI * ((i + 0.5) / 14); return <circle key={i} cx={1330 + Math.cos(g) * 230 * hit} cy={838 + Math.sin(g) * 240 * hit + 170 * hit * hit} r={11 * (1 - hit)} fill={['#ffb04a', '#8f6bff', '#fff', '#ff6fa8'][i % 4]} />; })}<ellipse cx={1330} cy={842} rx={46 + 170 * hit} ry={14 + 30 * hit} fill="none" stroke="#fff" strokeWidth={9 * (1 - hit)} /></g>}
      </svg>
    </AbsoluteFill>
  );
};
