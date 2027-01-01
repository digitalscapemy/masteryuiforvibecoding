import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

/** laci stokin berserak disusun kemas: gulungan stokin meluncur ke petak. */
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
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };
const SK = [['#2f9c76', '#ffffff'], ['#ffd24a', '#e8603f'], ['#3f6fd8', '#ffffff'], ['#ffffff', '#e8456a'], ['#e8603f', '#ffe08a'], ['#7a4fc0', '#ffd24a'], ['#1f2a44', '#8fd6c0'], ['#8fd6c0', '#1f2a44'], ['#ffb3c7', '#7a4fc0'], ['#ffe08a', '#3f6fd8'], ['#e8456a', '#ffffff'], ['#5f8a4a', '#ffe08a']];
const Q = rnd(33, 12, 6);

export const N0807TidyDrawer: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#ff9fb2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="w" s="#e9b57a #cf9152" /></defs><rect {...R(W, H)} fill="#ff9fb2" />{rep(14, (i) => <path key={i} d={`M${i * 300 - 1100} 1080L${i * 300} 0H${i * 300 + 110}L${i * 300 - 990} 1080Z`} fill="#ffabbc" />)}
<path d="M120 120H1230V980L1700 1450H590L120 980Z" fill="#e0788e" opacity={0.5} /><rect x={120} y={120} width={1110} height={840} rx={18} fill="url(#w)" /><rect x={156} y={156} width={1038} height={768} fill="#a86a34" /><rect x={166} y={176} width={1028} height={748} fill="#f6dcb4" />
<path d="M100 950H1250V1030A20 20 0 0 1 1230 1050H120A20 20 0 0 1 100 1030Z" fill="#d99c5c" /><path d="M100 950H1250V966H100Z" fill="#f2c48c" /><path d="M590 1000a85 22 0 0 0 170 0" stroke="#7a4f24" strokeWidth={15} fill="none" strokeLinecap="round" />
{rep(3, (i) => <path key={i} d={`M${166 + (i + 1) * 257 - 5} 176h10V924h-10z`} fill="#cf9152" />)}{rep(2, (i) => <path key={i} d={`M166 ${176 + (i + 1) * 249 - 5}H1194v10H166z`} fill="#cf9152" />)}{rep(12, (i) => <path key={i} d={`M${171 + (i % 4) * 257} ${181 + Math.floor(i / 4) * 249}h242v22h-242z`} fill="#a86a34" opacity={0.25} />)}
{SK.map(([a, b], i) => { const e = env(t + 0.5, 0.02 + i * 0.035, 0.1, 0.84 + i * 0.006, 0.08), tx = 295 + (i % 4) * 257, ty = 305 + Math.floor(i / 4) * 249, s = Q[i], sx = 1330 + s[0] * 500, sy = 170 + s[1] * 760, x = sx + (tx - sx) * e, y = sy + (ty - sy) * e - Math.sin(Math.PI * e) * 120, r = (1 - e) * (s[2] * 300 - 150) + 360 * e, z = 1 + Math.sin(Math.PI * e) * 0.16, L = Math.sin(Math.PI * e) * 60; return <g key={i}><g transform={`translate(${x + 20 + L} ${y + 24 + L}) rotate(${r}) scale(${z})`}><rect x={-96} y={-62} width={192} height={124} rx={56} fill="#6b2f3f" opacity={0.3} /></g><g transform={`translate(${x} ${y}) rotate(${r}) scale(${z})`}><rect x={-96} y={-62} width={192} height={124} rx={56} fill={a} /><path d={i % 3 === 0 ? 'M-50 -62h22v124h-22zM-6 -62h22v124h-22zM38 -62h22v124h-22z' : i % 3 === 1 ? 'M-60 -30a15 15 0 1 0 1 0zM-10 20a15 15 0 1 0 1 0zM-8 -50a15 15 0 1 0 1 0zM40 -18a15 15 0 1 0 1 0zM-62 22a15 15 0 1 0 1 0zM44 30a15 15 0 1 0 1 0z' : 'M-70 0l20 -24l20 24l20 -24l20 24l20 -24l20 24v20l-20 -24l-20 24l-20 -24l-20 24l-20 -24l-20 24z'} fill={b} /><ellipse cx={80} rx={22} ry={50} fill={lit(a, -0.22)} /><path d="M84 -34C68 -18 68 18 84 34M74 -14C66 -6 68 8 78 12" stroke={b} strokeWidth={6} fill="none" strokeLinecap="round" /><path d="M-70 -44C-40 -58 20 -58 56 -50" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.3} fill="none" /></g></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
