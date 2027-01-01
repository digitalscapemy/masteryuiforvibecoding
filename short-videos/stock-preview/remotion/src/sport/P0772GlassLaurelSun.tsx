import React from 'react';
import {H, TAU, useT, W} from '../lib';
import {fr, G, mix, pl, seq, Sv} from './P0601StartCorral';

const CX = 960, CY = 430, q = (x: number) => Math.abs(Math.sin(x * 12.9898) * 43758.5453) % 1, pt = (a: number, d: number, x = CX, y = CY) => [x + Math.cos(a) * d, y + Math.sin(a) * d];
type P = {p: number[][]; c: string; k: number};
const PC: P[] = (() => { const o: P[] = []; const add = (p: number[][], c: string) => o.push({p, c, k: o.length}); const YL = ['#ffd24a', '#ffb52e', '#ffe28a', '#f79a2a'], BL = ['#2f6fb8', '#4f96d0', '#2a5a9f', '#6fb3dc', '#3f86c4'], GR = ['#2f8f55', '#5fb55a', '#1f7448', '#8fcb62'];
  // langit: petak tak sekata
  for (let i = 0; i < 10; i++) for (let j = 0; j < 6; j++) { const X = (a: number, b: number) => [a * 192 + (a % 10 ? (q(a * 7 + b * 13) - 0.5) * 90 : 0), b * 136 + (b % 9 ? (q(a * 11 + b * 5 + 3) - 0.5) * 66 : 0)]; add([X(i, j), X(i + 1, j), X(i + 1, j + 1), X(i, j + 1)], BL[Math.floor(q(i * 3 + j * 17) * 5)]); }
  seq(24, (i) => { const a = (i / 24) * TAU, b = ((i + 1) / 24) * TAU; add([pt(a, 200), pt(b, 200), pt((a + b) / 2, i % 2 ? 330 : 420)], YL[i % 4]); return 0; });
  seq(12, (i) => { const a = (i / 12) * TAU, b = ((i + 1) / 12) * TAU; add([pt(a, 110), pt(a, 200), pt((a + b) / 2, 206), pt(b, 200), pt(b, 110)], i % 2 ? '#ff9a2e' : '#ffc23a'); return 0; }); seq(6, (i) => { const a = (i / 6) * TAU, b = ((i + 1) / 6) * TAU; add([[CX, CY], pt(a, 110), pt((a + b) / 2, 114), pt(b, 110)], i % 2 ? '#fff0b0' : '#ffe07a'); return 0; });
  // laurel kiri kanan
  for (const s of [-1, 1]) for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + s * (0.3 + i * 0.235), [x, y] = pt(a, 388, CX, CY + 20); for (const d of [-1, 1]) { const A = a + s * Math.PI / 2 + d * 0.62, L = 112, W2 = 24; add([[x, y], [x + Math.cos(A) * L * 0.5 - Math.sin(A) * W2, y + Math.sin(A) * L * 0.5 + Math.cos(A) * W2], [x + Math.cos(A) * L, y + Math.sin(A) * L], [x + Math.cos(A) * L * 0.5 + Math.sin(A) * W2, y + Math.sin(A) * L * 0.5 - Math.cos(A) * W2]], GR[(i + (d > 0 ? 2 : 0)) % 4]); } }
  // jalan/lorong bawah
  for (let i = 0; i < 8; i++) for (let j = 0; j < 3; j++) { const f = (v: number) => 60 + v * 130, X = (k: number, v: number) => CX + (k - 4) * f(v * 1.2) * 1.25, y = [818, 884, 966, 1090]; add([[X(i, j), y[j]], [X(i + 1, j), y[j]], [X(i + 1, j + 1), y[j + 1]], [X(i, j + 1), y[j + 1]]], (i + j) % 2 ? '#c9492c' : i % 2 ? '#e0684a' : '#d9562f'); } for (const s of [-1, 1]) for (let j = 0; j < 3; j++) { const y = [818, 884, 966, 1090], X = (v: number) => CX + s * 4 * (60 + v * 156) * 1.25, E = CX + s * 980; add([[X(j), y[j]], [E, y[j]], [E, y[j + 1]], [X(j + 1), y[j + 1]]], GR[j]); }
  return o; })();
/** Tingkap kaca warna: matahari, laurel dan lorong; cahaya bergerak antara kaca. */
export const P0772GlassLaurelSun: React.FC = () => {
  const t = useT();
  return (
    <Sv bg="#15110f">
      <defs><G id="ray" a={[0, 0, 1, 0]} s={[[0, '#fff', 0], [0.5, '#fff8d8', 0.34], [1, '#fff', 0]]} /><G id="v" r a={[0.5, 0.42, 0.75]} s={[[0, '#fff3c0', 0.24], [0.5, '#000', 0], [1, '#0a0608', 0.5]]} /></defs>
      {PC.map(({p, c, k}) => { const cx = p.reduce((s, a) => s + a[0], 0) / p.length, cy = p.reduce((s, a) => s + a[1], 0) / p.length, l = 0.5 + 0.5 * Math.sin(TAU * ((cx * 0.8 + cy * 0.6) / 900 - t) + q(k) * 1.6), m = 0.5 + 0.5 * Math.sin(TAU * (2 * t + q(k * 3 + 1))), col = l > 0.5 ? mix(c, '#fffbe0', (l - 0.5) * 0.66 * (0.7 + 0.3 * m)) : mix(c, '#0f1430', (0.5 - l) * 0.62); const s = (f: number) => p.map(([x, y]) => [cx + (x - cx) * f, cy + (y - cy) * f]); return <g key={k}><path d={pl(p)} fill={col} /><path d={pl(s(0.72).map(([x, y]) => [x - 5, y - 6]))} fill="#fff" opacity={0.1 + 0.14 * l} /><path d={pl([p[0], p[1], [cx, cy]])} fill="#0f1430" opacity={0.1} /></g>; })}
      {PC.map(({p, k}) => <path key={k} d={pl(p)} fill="none" stroke="#15110f" strokeWidth={11} strokeLinejoin="round" />)}{PC.map(({p, k}) => <path key={k} d={pl(p)} fill="none" stroke="#6b6460" strokeWidth={2.4} strokeLinejoin="round" opacity={0.7} />)}{PC.map(({p, k}) => k % 3 ? null : <circle key={k} cx={p[0][0]} cy={p[0][1]} r={8} fill="#3a3330" stroke="#15110f" strokeWidth={2} />)}
      {seq(3, (i) => { const u = fr(t + i / 3); return <g key={i} transform={`translate(${-700 + u * 3000} 0) skewX(-24)`} opacity={Math.sin(Math.PI * u)}><rect x={-150} y={-20} width={300 + i * 70} height={H + 40} fill="url(#ray)" /></g>; })}
      <rect width={W} height={H} fill="url(#v)" /><rect x={14} y={14} width={W - 28} height={H - 28} fill="none" stroke="#15110f" strokeWidth={34} /><rect x={31} y={31} width={W - 62} height={H - 62} fill="none" stroke="#6b6460" strokeWidth={3} />
    </Sv>
  );
};
