import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (p: string, q: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(p.slice(i, i + 2), 16) * (1 - cl(k)) + parseInt(q.slice(i, i + 2), 16) * cl(k)).toString(16).padStart(2, '0')).join('');
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
/** Rali: n pukulan (genap) setiap loop. Pulang [s -1..1, u, arah]. */
const rally = (t: number, n = 4) => { const q = fr(t) * n, i = Math.floor(q) % 2, u = q % 1; return [i ? 1 - 2 * u : -1 + 2 * u, u, i ? -1 : 1]; };

const TL = (() => { const r = mulberry32(340), o: A = []; for (let j = 0; j < 32; j++) for (let i = 0; i < 56; i++) o.push([i * 35.2 - 6, j * 34.6 - 4, r(), r()]); return o; })();
export const P0340TurtleNet = () => {
  const t = useT(), sc = t * 1408, wv = (x: number) => 520 + 26 * Math.sin(TAU * (x / 704 + t)) + 12 * Math.sin(TAU * (x / 352 - t * 2)), wk = (p: number) => wave(t, 4, p), TX = 960, TY = 790 + 6 * Math.abs(wk(0)), [s, u] = rally(t, 8), bx = s * 150, by = -256 - 4 * 150 * u * (1 - u);
  const ts = (x: number, y: number, w: number, h: number, c: string, k: A, r = 0) => <rect key={k} x={x - w / 2 + 2} y={y - h / 2 + 2} width={w - 4} height={h - 4} rx={4} fill={c} transform={r ? `rotate(${r} ${x} ${y})` : undefined} />;
  const sh: A = (() => { const o: A = []; for (let j = 0; j < 7; j++) { const n = 9 + Math.round((6 - j) * 1.9), y = -52 - j * 30, hw = 306 * Math.sqrt(1 - ((j + 0.3) / 7.5) ** 2); for (let i = 0; i < n; i++) { const r = mulberry32(j * 40 + i); o.push([(-1 + (2 * (i + 0.5)) / n) * hw, y, (2 * hw) / n, 31, ['#2f8f6a', '#3fae80', '#1f7355', '#6fcf9a', '#d9b84a'][(i + j * 2) % 7 === 0 ? 4 : Math.floor(r() * 4)]]); } } return o; })();
  return <S bg="#f2ead6">{TL.map(([x, y, r, q]: A, i: number) => { const X = x, Yw = wv(X + 17), sky = y + 17 < 330, sun = Math.hypot(X + 17 - 1540, y + 17 - 190), sea = !sky && y + 17 < Yw, foam = Math.abs(y + 17 - Yw) < 22, wx = fr((X + 17 + sc) / 1408); const c = sun < 92 ? mix('#ffd75a', '#ffb03a', r) : sun < 130 && sky ? '#ffe6a8' : sky ? mix('#9fe0e4', '#d6f4ee', r * 0.6 + y / 700) : foam ? '#ffffff' : sea ? mix(mix('#1fa3b0', '#4fd0cc', r), '#0f7f96', cl(0.5 + 0.5 * Math.sin(TAU * (X / 300 + t * 2 + y * 0.01))) * 0.4) : mix(mix('#eed39a', '#f8e6bd', r), '#d9b573', q > 0.82 ? 0.7 : 0); void wx; return <rect key={i} x={x + 1.5} y={y + 1.5} width={32} height={31.5} rx={4} fill={c} />; })}
    {arr(6, (i: number) => { const x = fr((i * 0.19 + 0.1) - t) * 2300 - 190, y = 930 + (i % 3) * 52, c = ['#ff8a6a', '#fff6e6', '#f2629a'][i % 3]; return <g key={i} transform={`translate(${x} ${y})`}>{i % 2 ? arr(5, (k: number) => ts(0, -26, 20, 34, c, k, 0)).map((e: A, k: number) => <g key={k} transform={`rotate(${k * 72})`}>{e}</g>) : arr(5, (k: number) => <g key={k} transform={`rotate(${-60 + k * 30})`}>{ts(0, -30, 15, 42, mix(c, '#c98a5a', k * 0.1), k)}</g>)}</g>; })}
    <ellipse cx={TX} cy={906} rx={430} ry={30} fill="#a8803f" opacity={0.4} />
    <g transform={`translate(${TX} ${TY})`}>{[[230, 60, 0, 1], [-220, 60, 0.5, 1], [170, 0, 0.5, 0], [-270, 0, 0, 0]].filter((f) => !f[3]).map(([x, y, p], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${20 + 24 * wk(p)})`} opacity={0.9}>{arr(4, (k: number) => ts(0, k * 27, 58 - k * 7, 27, ['#1f7355', '#2b8a66'][k % 2], k))}</g>)}
      <g transform={`translate(330 ${-30 + 7 * wk(0.2)})`}>{[[0, 20, 76, 30], [36, -6, 84, 30], [50, -34, 92, 28], [50, -62, 80, 28]].map(([x, y, w, h], j) => arr(3, (k: number) => ts(x - w / 2 + (w / 3) * (k + 0.5), y, w / 3, h, ['#4fae80', '#6fcf9a', '#3f9a70'][(j + k) % 3], `${j}${k}`)))}<circle cx={66} cy={-48} r={13} fill="#fff" /><circle cx={70} cy={-47} r={7} fill="#16343a" /><path d="M68 -16q16 8 28 -4" stroke="#16343a" strokeWidth={5} fill="none" strokeLinecap="round" /></g>{ts(-330, -14, 34, 22, '#4fae80', 'tl', -20)}{ts(-356, -4, 24, 16, '#3f9a70', 'tl2', -20)}
      <path d="M-322 -34Q-310 -262 0 -270Q310 -262 322 -34Z" fill="#16503c" />{sh.map((p: A, i: number) => ts(p[0], p[1], p[2], p[3], p[4], i))}{arr(17, (i: number) => ts(-320 + i * 40, -22, 40, 26, i % 2 ? '#d9b84a' : '#f2d98a', `r${i}`))}
      {[[230, -8, 0], [-210, -8, 0.5]].map(([x, y, p], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${10 - 26 * wk(p)})`}>{arr(4, (k: number) => [-1, 1].map((g) => ts(g * (18 - k * 2), k * 28, 36 - k * 4, 28, ['#3f9a70', '#6fcf9a', '#4fae80'][(k + (g > 0 ? 1 : 0)) % 3], `${k}${g}`)))}</g>)}
      <path d="M-4 -262V-350H4V-262Z" fill="#16343a" />{arr(4, (i: number) => ts(0, -340 + i * 21, 24, 21, i ? '#cfe9ec' : '#ffffff', `n${i}`))}<g><circle cx={bx} cy={by} r={34} fill="#a8860f" />{arr(12, (i: number) => { const r = Math.sqrt((i + 0.5) / 12) * 29, a = i * 2.4 + t * 40; return ts(bx + Math.cos(a) * r, by + Math.sin(a) * r, 21, 21, i % 4 === 1 ? '#8a6a0c' : ['#ffe03a', '#ffec7a', '#f6cf2a'][i % 3], `b${i}`, (a * 180) / Math.PI); })}</g></g></S>;
};
