import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Enam jalur selari membelok dua kali (lengkok sepusat) lalu jadi fairway; cahaya berlari sepanjang jalur, cincin matahari berdenyut. */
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
const SC = ['#5b2a1c', '#a33b20', '#dd6a27', '#f2a03a', '#f7cf6b', '#5f8f4e'];
const sp = (i: number) => { const w = 58, r1 = 150 + i * w, r2 = 150 + (5 - i) * w, cx = 760, y = 590 + 0 * i, bx = cx + 150 + 5 * w + 150, ty = 690; void y; return `M-60 ${ty + r1 - 120}H${cx}A${r1} ${r1} 0 0 0 ${cx + r1} ${ty - 120}V${ty - 140}A${r2} ${r2} 0 0 1 ${bx} ${ty - 140 - r2}H1980`; };

export const P0151StripeSunPoster: React.FC = () => {
  const t = useT();
  const p = 0.5 + 0.5 * wave(t, 2);
  return (
    <AbsoluteFill style={{background: '#f6dfb4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="b" cx={0.5} cy={0.35} r={0.9} c={['#fff0cf', '#f6dfb4', '#e6bd84']} /><LG id="s" c={['#f7b53e', '#e2572a']} /></defs><rect width={W} height={H} fill="url(#b)" />{A(5, (i) => { const k = (i + fr(t * 2)) / 5; return <circle key={i} cx={470} cy={430} r={200 + 330 * k} fill="none" stroke="#e2874a" strokeWidth={22 * (1 - k)} opacity={0.5 * (1 - k)} />; })}<circle cx={470} cy={430} r={206 + 8 * p} fill="url(#s)" />{A(6, (i) => <path key={i} d={`M240 ${470 + i * 32 + 6 * p}H700V${474 + i * 32 + i * 3 + 6 * p}H240Z`} fill="#f6dfb4" />)}
        <path d="M1150 570Q1560 520 1980 560V1100H1150Z" fill="#f6dfb4" opacity={0} />{SC.map((c, i) => <path key={i} d={sp(i)} stroke={c} strokeWidth={59} fill="none" />)}{SC.map((c, i) => <path key={i} d={sp(i)} stroke="#fff3d0" strokeWidth={8} strokeLinecap="round" strokeDasharray="220 480" strokeDashoffset={-700 * (t * 2 + i * 0.17)} fill="none" opacity={0.5} />)}
        <ellipse cx={1660} cy={100} rx={54} ry={12} fill="#5b2a1c" opacity={0} /><path d="M-60 966Q700 900 1980 1000V1100H-60Z" fill="#5f8f4e" /><path d="M-60 1010Q700 950 1980 1040V1100H-60Z" fill="#3f6b3c" /><ellipse cx={1560} cy={968} rx={230} ry={24} fill="#8fb567" /><ellipse cx={1600} cy={966} rx={34} ry={8} fill="#2f2018" /><rect x={1595} y={610} width={11} height={356} fill="#fff3d0" /><path d={flagD(210, 126, t, 2, 15)} transform="translate(1606 616)" fill="#dd6a27" /><Ball x={1430} y={944} r={27} a={-t * TAU} c={['#fffaf0', '#fdeed4', '#e6c9a0', '#a87c54']} dk="#a87c54" />
        {A(90, (i) => <circle key={`g${i}`} cx={(i * 727) % W} cy={(i * 389) % H} r={1.500 + (i % 3)} fill="#5b2a1c" opacity={0.1} />)}
      </svg>
    </AbsoluteFill>
  );
};
