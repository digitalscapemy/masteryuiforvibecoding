import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** 2028 pada penanda benih dalam petak tanam: pucuk timbul ikut barisan. */
type Pt = [number, number];
/** Rangka digit dalam kotak w x h (asal kiri atas). n = kepetakan, top = bahagian atas angka 8. */
const dig = (d: string, w: number, h: number, n = 2, top = 0.46): Pt[][] => {
  const se = (cx: number, cy: number, a: number, b: number, k: number, a0: number, a1: number): Pt[] => Array.from({length: k + 1}, (_, i) => {
    const q = a0 + ((a1 - a0) * i) / k, c = Math.cos(q), s = Math.sin(q);
    return [cx + a * Math.sign(c) * Math.abs(c) ** (2 / n), cy + b * Math.sign(s) * Math.abs(s) ** (2 / n)] as Pt;
  });
  const P = Math.PI;
  const sb = (l: Pt[]): Pt[] => [...l, l[1], l[2]];
  if (d === '0') return [sb(se(w / 2, h / 2, w / 2, h / 2, 64, -P / 2, 1.5 * P))];
  if (d === '8') { const a = (h * top) / 2, b = (h - 2 * a) / 2; return [sb(se(w / 2, a, w * 0.43, a, 44, P / 2, 2.5 * P)), sb(se(w / 2, 2 * a + b, w / 2, b, 52, -P / 2, 1.5 * P))]; }
  const b = Math.min(w / 2, h * 0.3), arc = se(w / 2, b, w / 2, b, 34, -P * 0.97, P * (n > 3 ? 0.1 : 0.17)), e = arc[arc.length - 1];
  const di: Pt[] = Array.from({length: 14}, (_, i) => { const q = (i + 1) / 14, m = 1 - q; return [m * m * e[0] + 2 * m * q * (e[0] - w * 0.1) + q * q * 0, m * m * e[1] + 2 * m * q * (e[1] + h * 0.16) + q * q * h] as Pt; });
  return [[...arc, ...di, ...Array.from({length: 8}, (_, i) => [((i + 1) / 8) * w, h] as Pt)]];
};
/** 2028 berpusat di x, atas di y: satu senarai garis setiap digit. */
const yr = (x: number, y: number, w: number, h: number, gap: number, n = 2, top = 0.46): Pt[][][] =>
  ['2', '0', '2', '8'].map((d, i) => dig(d, w, h, n, top).map((l) => l.map((p) => [p[0] + x - (4 * w + 3 * gap) / 2 + i * (w + gap), p[1] + y] as Pt)));
const dp = (ls: Pt[][]) => ls.map((l) => 'M' + l.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L')).join('');
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const rgb = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b), z = Math.max(0, Math.min(1, k)); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * z).toString(16).padStart(2, '0')).join(''); };
const lit = (c: string, k: number) => (k > 0 ? mix(c, '#ffffff', k) : mix(c, '#000000', -k));
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** 0 -> 1 pada a..a+u, tahan, 1 -> 0 pada b..b+v (fasa loop). */
const env = (t: number, a: number, u: number, b: number, v: number) => { const q = ((t % 1) + 1) % 1; return ss(a, a + u, q) * (1 - ss(b, b + v, q)); };
const md = (a: number, b = 1) => ((a % b) + b) % b;
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };
const Y = yr(0, -44, 50, 90, 17, 2), SD = rnd(66, 60, 4);

export const N0846GardenTrowelYear: React.FC = () => {
  const t = useT();
const clay = (d: string, c: string, k: number, hx = -6, hy = -8) => <g key={k}><path d={d} fill={lit(c, -0.28)} transform="translate(5 9)" /><path d={d} fill={c} /><path d={d} fill={lit(c, 0.22)} transform={`translate(${hx} ${hy}) scale(0.9)`} opacity={0.5} /></g>;
const g = (i: number) => env(t + 0.5, 0.05 + i * 0.06, 0.2, 0.86, 0.12);
  return (
    <AbsoluteFill style={{background: '#9fd0e0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="s" s="#8cc8e2 #d8eff2" /><LG id="d" s="#8a5a3c #5b3624" /></defs><rect {...R(W, H)} fill="url(#s)" />{[0, 1, 2].map((i) => <g key={i} transform={`translate(${md(i / 3 + t) * 2600 - 340} ${130 + i * 74})`}>{[[-90, 0, 56], [-20, -28, 74], [64, -8, 62], [120, 10, 42]].map(([x, y, r], q) => <g key={q}><circle cx={x + 4} cy={y + 8} r={r} fill="#bcd6e0" /><circle cx={x} cy={y} r={r} fill="#fff" /></g>)}</g>)}
<path d="M0 640C300 560 640 600 960 560S1600 560 1920 620V1080H0Z" fill="#7cb85a" /><path d="M0 650C300 570 640 610 960 570S1600 570 1920 630" stroke="#a3d67a" strokeWidth={17} fill="none" /><g>{rep(13, (i) => <g key={i} transform={`translate(${i * 160 - 10} 650)`}>{clay('M-52 130V-80C-52 -130 52 -130 52 -80V130Z', i % 2 ? '#fff3e0' : '#f6e2c4', i)}</g>)}{clay('M-20 600H1940V640H-20Z', '#f6e2c4', 90, 0, -4)}</g>
<path d="M-20 790C200 740 420 800 640 764S1100 740 1320 770S1740 740 1940 780V1100H-20Z" fill="#4a2c1c" /><path d="M-20 806C200 756 420 816 640 780S1100 756 1320 786S1740 756 1940 796V1100H-20Z" fill="url(#d)" />{SD.map((s, i) => <ellipse key={i} cx={s[0] * W} cy={830 + s[1] * 240} rx={9 + s[2] * 22} ry={7 + s[3] * 12} fill={i % 2 ? '#a8714c' : '#4f2e1e'} opacity={0.75} />)}
{[230, 560, 1390, 1700].map((x, i) => { const k = g(i), h = 210 * k + 6, b = 9 * wave(t, 2, i * 0.2); return <g key={i}><path d={`M${x - 110} 850C${x - 80} 790 ${x + 80} 790 ${x + 110} 850Z`} fill="#6b4029" /><g transform={`translate(${x} 815)`}><path d={`M0 10C${b * 0.3} ${-h * 0.4} ${-b * 0.3} ${-h * 0.7} ${b} ${-h}`} stroke="#3f8a3a" strokeWidth={21} fill="none" strokeLinecap="round" /><path d={`M-4 6C${b * 0.3 - 4} ${-h * 0.4} ${-b * 0.3 - 4} ${-h * 0.7} ${b - 4} ${-h}`} stroke="#8fd06a" strokeWidth={7} fill="none" strokeLinecap="round" /><g transform={`translate(${b} ${-h}) scale(${0.25 + 0.85 * k})`}>{[-1, 1].map((q) => <g key={q} transform={`scale(${q} 1) rotate(${-20 - 30 * (1 - k) + 5 * wave(t, 2, i * 0.2)})`}>{clay('M0 0C20 -60 90 -84 140 -50C120 6 50 30 0 0Z', q > 0 ? '#5fb04a' : '#6fc05a', q + 5)}</g>)}</g></g></g>; })}
<g transform={`translate(970 830) rotate(${-3 + 1.3 * wave(t, 1)})`}><path d="M-30 90V-150H30V90Z" fill="#8a5a34" transform="translate(7 9)" /><path d="M-30 90V-150H30V90Z" fill="#c98d55" />{clay('M-250 -340C-256 -366 -236 -378 -210 -378H210C240 -378 252 -364 250 -336V-180C252 -152 236 -140 210 -140H-212C-240 -140 -252 -154 -250 -180Z', '#f6d79a', 1)}<path d="M-224 -340C-226 -352 -216 -356 -204 -356H204C218 -356 226 -350 224 -334V-184C226 -170 216 -164 204 -164H-206C-220 -164 -226 -172 -224 -184Z" fill="#ffe9bd" /><g transform="translate(0 -260) scale(1.3)" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={dp(Y.flat())} stroke="#a83a22" strokeWidth={25} transform="translate(3 6)" /><path d={dp(Y.flat())} stroke="#e8603f" strokeWidth={24} /><path d={dp(Y.flat())} stroke="#ffa98c" strokeWidth={6} transform="translate(-5 -6)" /></g><path d="M-130 92C-90 40 90 40 130 92Z" fill="#6b4029" /></g>
<g transform="translate(330 980) rotate(-64)">{clay('M-44 -40C-50 40 -30 110 0 140C30 110 50 40 44 -40Z', '#9fb0ba', 3)}<path d="M0 -30V90" stroke="#dfe8ec" strokeWidth={9} strokeLinecap="round" /><path d="M-11 -40V-100H11V-40Z" fill="#7f909a" />{clay('M-26 -100V-250C-26 -280 26 -280 26 -250V-100Z', '#e8603f', 4)}</g>
{(() => { const k = md(t), x = -60 + 2260 * k, s = wave(t, 8); return <g transform={`translate(${x} 1010) scale(0.9)`}>{rep(6, (i) => <g key={i}><circle cx={-i * (40 + 5 * s) + 4} cy={-Math.abs(Math.sin(i * 0.9 + k * TAU * 8)) * 24 + 7} r={31} fill="#c26a7c" /><circle cx={-i * (40 + 5 * s)} cy={-Math.abs(Math.sin(i * 0.9 + k * TAU * 8)) * 24} r={30} fill={i % 2 ? '#f2a0ae' : '#ee8fa0'} /></g>)}<circle cx={10} cy={-13} r={5} fill="#3a1f24" /></g>; })()}
      </svg>
    </AbsoluteFill>
  );
};
