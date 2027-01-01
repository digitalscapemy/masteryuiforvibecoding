import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Infografik sisi: lengkung bertitik dilukis, bola melantun dua kali lalu masuk cawan, bintang dan bar menyala. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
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
/** Kain bendera berkibar: tiang di x=0, lebar w (negatif = kiri), tinggi h; tri = panji segi tiga. */
const flagD = (w: number, h: number, t: number, k = 2, am = 10, tri = false, ph = 0) => { const P: string[] = [], Q: string[] = []; for (let i = 0; i <= 14; i++) { const u = i / 14, y = am * Math.pow(u, 0.8) * Math.sin(TAU * (k * t - u * 1.15 + ph)), x = w * (u - 0.03 * u * Math.cos(TAU * (k * t - u + ph))); P.push(`${x.toFixed(1)} ${(y + (tri ? u * h * 0.5 : 0)).toFixed(1)}`); Q.unshift(`${x.toFixed(1)} ${(y * 0.9 + h - (tri ? u * h * 0.5 : 0)).toFixed(1)}`); } return `M${P.join('L')}L${Q.join('L')}Z`; };
const TX = 250, GX = 1560, Y0 = 800;
const pos = (u: number): [number, number] => { if (u < 0.62) { const k = u / 0.62; return [lp(TX, 1380, k), Y0 - 96 - 4 * 560 * k * (1 - k) * (1 - 0.12 * k) + 80 * k]; } if (u < 0.75) { const k = (u - 0.62) / 0.13; return [lp(1380, 1480, k), Y0 - 16 - 4 * 70 * k * (1 - k)]; } if (u < 0.82) { const k = (u - 0.75) / 0.07; return [lp(1480, 1525, k), Y0 - 16 - 4 * 18 * k * (1 - k)]; } const k = cl((u - 0.82) / 0.1); return [lp(1525, GX, k), Y0 - 16]; };

export const P0052HoleInOneArc: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.46), s = cl(u / 0.52), dn = ss(0.5, 0.56, u), out = 1 - ss(0.9, 0.98, u), [bx, by] = pos(s * 0.92), fall = dn * dn * 80, hit = ss(0.53, 0.6, u) * out;
  return (
    <AbsoluteFill style={{background: '#10224a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="s" c={['#0c1a3c', '#1b3a73']} /><LG id="g" c={['#2fbf83', '#157a62']} /></defs><rect width={W} height={H} fill="url(#s)" />{A(20, (i) => <path key={i} d={`M${i * 100} 0V${Y0}`} stroke="#3a5fa8" strokeWidth={1.5} opacity={0.25} />)}{A(8, (i) => <path key={i} d={`M0 ${i * 100}H${W}`} stroke="#3a5fa8" strokeWidth={1.5} opacity={0.25} />)}
        {A(9, (i) => { const x = 1520 + i * 38, h = (60 + ((i * 47) % 130)) * (0.35 + 0.65 * ss(0.05 + i * 0.05, 0.2 + i * 0.05, u) * out); return <rect key={i} x={x} y={250 - h} width={24} height={h} rx={6} fill={i % 3 === 2 ? '#ffd23f' : '#4f7fd8'} />; })}<path d="M1504 258H1880" stroke="#7fa3e8" strokeWidth={4} />
        <path d={`M0 ${Y0}H1000Q1120 ${Y0} 1200 ${Y0 + 40}T1330 ${Y0}H1920V1080H0Z`} fill="url(#g)" /><path d={`M1010 ${Y0 + 2}Q1120 ${Y0} 1200 ${Y0 + 40}T1322 ${Y0 + 2}Z`} fill="#3aa8e8" />{[0, 1, 2].map((i) => <path key={i} d={`M${1070 + i * 60 + 8 * wave(t, 2, i * 0.3)} ${Y0 + 12 + i * 4}h46`} stroke="#d0f0ff" strokeWidth={5} strokeLinecap="round" />)}<path d={`M1330 ${Y0}H1800V${Y0 + 22}H1330Z`} fill="#8ff0b0" /><path d={`M150 ${Y0}V${Y0 - 20}H380V${Y0}Z`} fill="#8ff0b0" />{[190, 340].map((x) => <path key={x} d={`M${x - 15} ${Y0 - 20}a15 18 0 0 1 30 0Z`} fill="#ff6b57" />)}
        {[520, 640, 880, 960, 1840].map((x, i) => <g key={x}><rect x={x - 6} y={Y0 - 50} width={12} height={50} fill="#1c5a5c" /><path d={`M${x} ${Y0 - 200 - (i % 2) * 50}L${x + 56} ${Y0 - 40}H${x - 56}Z`} fill={i % 2 ? '#1f8a6c' : '#1a7560'} /></g>)}
        <path d={`M${GX - 20} ${Y0}V${Y0 + 90}H${GX + 20}V${Y0}Z`} fill="#0a1630" /><path d={`M${GX - 20} ${Y0}V${Y0 + 90}H${GX + 20}V${Y0}`} fill="none" stroke="#fff" strokeWidth={6} /><rect x={GX - 3} y={Y0 - 250} width={7} height={330} fill="#fff" /><path d={flagD(112, 66, t, 2, 10)} transform={`translate(${GX + 4} ${Y0 - 248})`} fill="#ff6b57" />
        <path d={'M' + A(80, (i) => pos((i / 79) * s * 0.92).map((v) => v.toFixed(1)).join(' ')).join('L')} stroke="#ffd23f" strokeWidth={9} fill="none" strokeDasharray="4 22" strokeLinecap="round" opacity={out} /><path d={'M' + A(40, (i) => pos(lp(Math.max(0, s - 0.22), s, i / 39) * 0.92).map((v) => v.toFixed(1)).join(' ')).join('L')} stroke="#fff6c8" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8 * (1 - dn)} />
        {A(7, (i) => { const k = (i + 1) * 0.088, [x, y] = pos(k), on = s * 0.92 > k ? out : 0; return <g key={i} opacity={0.2 + 0.8 * on}><path d={`M${x} ${y + 26}V${Y0}`} stroke="#7fa3e8" strokeWidth={3} strokeDasharray="5 11" /><circle cx={x} cy={y} r={15} fill="#10224a" stroke="#ffd23f" strokeWidth={5} /></g>; })}
        {u < 0.6 && <Ball x={bx} y={by + fall} r={24} a={u * 60} />}<path d={`M${GX - 20} ${Y0 + 2}V${Y0 + 90}H${GX + 20}V${Y0 + 2}`} fill="none" stroke="#fff" strokeWidth={6} />
        <g transform={`translate(${GX} ${Y0 - 40})`}>{A(18, (i) => { const a = -Math.PI * (i / 17), d = 70 + 300 * ss(0.53, 0.75, u); return <path key={i} transform={`translate(${Math.cos(a) * d} ${Math.sin(a) * d * 0.9 + 190 * ss(0.6, 0.9, u) ** 2}) rotate(${u * 900 + i * 40}) scale(${hit * (0.7 + (i % 3) * 0.3)})`} d="M0 -20L6 -6L20 -6L9 3L13 17L0 8L-13 17L-9 3L-20 -6L-6 -6Z" fill={['#ffd23f', '#ffffff', '#8ff0b0', '#ff6b57'][i % 4]} />; })}</g>
        <g transform={`translate(520 190) scale(${0.001 + hit * (1 + 0.04 * wave(t, 4))})`}><circle r={96} fill="#ffd23f" /><circle r={78} fill="none" stroke="#10224a" strokeWidth={5} /><path d="M0 -58L17 -18L60 -18L26 9L38 51L0 26L-38 51L-26 9L-60 -18L-17 -18Z" fill="#10224a" /></g>
      </svg>
    </AbsoluteFill>
  );
};
