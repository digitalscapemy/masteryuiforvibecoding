import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Lapan petak; setiap petak bertukar palet pada rentaknya sendiri dengan lap bulat; titik halftone berdenyut. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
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
/** Kain bendera berkibar: tiang di x=0, lebar w (negatif = kiri), tinggi h; tri = panji segi tiga. */
const flagD = (w: number, h: number, t: number, k = 2, am = 10, tri = false, ph = 0) => { const P: string[] = [], Q: string[] = []; for (let i = 0; i <= 14; i++) { const u = i / 14, y = am * Math.pow(u, 0.8) * Math.sin(TAU * (k * t - u * 1.15 + ph)), x = w * (u - 0.03 * u * Math.cos(TAU * (k * t - u + ph))); P.push(`${x.toFixed(1)} ${(y + (tri ? u * h * 0.5 : 0)).toFixed(1)}`); Q.unshift(`${x.toFixed(1)} ${(y * 0.9 + h - (tri ? u * h * 0.5 : 0)).toFixed(1)}`); } return `M${P.join('L')}L${Q.join('L')}Z`; };
const PP = [['#ff2f8e', '#ffe93a', '#2a1a5e'], ['#1fd6e0', '#ff5a3a', '#14204a'], ['#ffd21f', '#8a3ff0', '#3a0f4a'], ['#7be03a', '#ff2f8e', '#0f3a2a'], ['#8a5cff', '#3affd0', '#1a0f4a'], ['#ff7a1f', '#1fa8ff', '#4a140a'], ['#ff5fc0', '#c9ff3a', '#4a0f3a'], ['#2f7bff', '#ffcf3a', '#0a1a4a']];

export const P0173PopGridBalls: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#ff2f8e'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs>{A(8, (i) => <clipPath key={i} id={`p${i}`}><rect width={480} height={540} /></clipPath>)}</defs>{A(8, (i) => { const x = (i % 4) * 480, y = Math.floor(i / 4) * 540, n = 4, v = t * n + i * 0.37, q = Math.floor(v) % n, f = v - Math.floor(v), C = PP[(i + q * 3) % 8], D = PP[(i + ((q + 1) % n) * 3) % 8], k = ss(0.62, 0.95, f), isB = i % 3 !== 1; const Art = (P: string[]) => <g><rect width={480} height={540} fill={P[0]} />{A(12, (b) => A(11, (a) => { const X = a * 48 + (b % 2) * 24, Y = b * 48, d = (X + Y) / 1000, s = 4 + 17 * d * (1 + 0.15 * wave(t, 4, d)); return <circle key={`${a}-${b}`} cx={X} cy={Y} r={s} fill={P[1]} />; }))}{isB ? <g transform="translate(240 270)"><circle cx={16} cy={18} r={168} fill={P[2]} /><circle r={168} fill="#fff" stroke={P[2]} strokeWidth={11} /><path d="M-60 157A168 168 0 0 0 157 -60A200 200 0 0 1 -60 157Z" fill={P[1]} /><path d={dimples(160, t * TAU, 0.4, 100)} fill={P[2]} opacity={0.88} /><path d="M-118 -66Q-96 -112 -50 -130" stroke={P[0]} strokeWidth={17} strokeLinecap="round" fill="none" /></g> : <g transform="translate(160 90)"><path d={`M14 14V380H30V200`} stroke={P[2]} strokeWidth={22} fill="none" /><path d={flagD(230, 160, t, 2, 14)} transform="translate(22 26)" fill={P[2]} /><path d={flagD(230, 160, t, 2, 14)} transform="translate(8 8)" fill="#fff" stroke={P[2]} strokeWidth={11} strokeLinejoin="round" />{A(9, (a) => <circle key={a} cx={60 + (a % 3) * 60} cy={46 + Math.floor(a / 3) * 42 + 8 * wave(t, 2, 0.3 - a * 0.1)} r={14} fill={P[1]} />)}<rect x={-4} y={0} width={18} height={380} fill="#fff" stroke={P[2]} strokeWidth={8} /><ellipse cx={6} cy={384} rx={96} ry={22} fill={P[1]} stroke={P[2]} strokeWidth={9} /></g>}</g>; return <g key={i} transform={`translate(${x} ${y})`}><g clipPath={`url(#p${i})`}>{k < 1 && Art(C)}{k > 0 && <g><clipPath id={`k${i}`}><circle cx={240} cy={270} r={Math.max(0.1, 370 * k)} /></clipPath><g clipPath={`url(#k${i})`}>{Art(D)}</g>{k < 1 && <circle cx={240} cy={270} r={370 * k} fill="none" stroke="#fff" strokeWidth={13} />}</g>}</g><rect width={480} height={540} fill="none" stroke="#fff" strokeWidth={12} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
