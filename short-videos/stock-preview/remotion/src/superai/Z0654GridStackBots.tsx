import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W} from '../lib';

/** robot kotak mengambil bakul atas grid gudang | bergerak petak */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, 1 -> 0 antara c..d. */
const trap = (x: number, a: number, b: number, c: number, d: number) => ss(a, b, x) * (1 - ss(c, d, x));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const Bg: React.FC<{c: string[]; r?: [number, number, number]; id?: string; a?: number}> = ({c, r, id = 'bg', a = 0}) => (
  <>
    <defs>{r ? <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={r[0]} cy={r[1]} r={r[2]}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>
      : <linearGradient id={id} x1={0} y1={0} x2={a} y2={1}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>}</defs>
    <rect x={-5} y={-5} width={W + 10} height={H + 10} fill={`url(#${id})`} />
  </>
);
/** Bayang sentuh lembut. */
const Sd: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.4, c = '#000000'}) => {
  const id = `s${c.slice(1)}`;
  return <><defs><radialGradient id={id}><stop offset={0} stopColor={c} /><stop offset={0.5} stopColor={c} stopOpacity={0.55} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} opacity={o} /></>;
};
/** Unjuran isometrik: x ke kanan bawah, y ke kiri bawah, z ke atas. */
const ISO = {x: W / 2, y: H / 2, s: 1};
const iso = (x: number, y: number, z = 0) => [ISO.x + (x - y) * 0.866 * ISO.s, ISO.y + ((x + y) * 0.5 - z) * ISO.s];
const ip = (p: number[][]) => pl(p.map((a) => iso(a[0], a[1], a[2] ?? 0)));
/** Kotak isometrik: sudut belakang (x,y,z), saiz w (x) d (y) h (z). */
const Bx: React.FC<{x: number; y: number; z?: number; w: number; d: number; h: number; c: string; l?: string; r?: string; o?: number}> = ({x, y, z = 0, w, d, h, c, l, r, o}) => (
  <g opacity={o}>
    <path d={ip([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]])} fill={l ?? sh(c, -0.16)} />
    <path d={ip([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]])} fill={r ?? sh(c, -0.34)} />
    <path d={ip([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]])} fill={c} />
  </g>
);

ISO.x = 960; ISO.y = 455; ISO.s = 1;
const G = 84, NN = 9, O = -G * NN / 2, RB = [{p: [[0, 1], [6, 1], [6, 4]], c: '#e8443a'}, {p: [[8, 7], [3, 7], [3, 5]], c: '#e8443a'}, {p: [[1, 3], [1, 8]], c: '#f4f6f8'}, {p: [[7, 2], [7, 6], [5, 6]], c: '#f4f6f8'}, {p: [[2, 0], [4, 0], [4, 3]], c: '#e8443a'}];
const at = (p: number[][], k: number) => { const L = p.slice(1).map((b, i) => Math.abs(b[0] - p[i][0]) + Math.abs(b[1] - p[i][1])), T = L.reduce((a, b) => a + b, 0); let s = k * T; for (let i = 0; i < L.length; i++) { if (s <= L[i]) return [mix(p[i][0], p[i + 1][0], s / L[i]), mix(p[i][1], p[i + 1][1], s / L[i])]; s -= L[i]; } return p[p.length - 1]; };
const S0: React.FC = () => {
  const t = useT();
const bots = RB.map((b, i) => { const u = mod(t + i * 0.2), k = trap(u, 0.16, 0.42, 0.64, 0.92), q = at(b.p, k), dip = Math.max(pulse(u, 0.04, 0.045), pulse(u, 0.53, 0.05)); return {q, dip, c: b.c, full: u > 0.04 && u < 0.53, s: q[0] + q[1]}; }).sort((a, b) => a.s - b.s);
return <>
  <Bg c={['#eef1f4', '#d3dae2', '#b9c3ce']} /><Sd x={960} y={720} rx={900} ry={380} c="#2a3644" o={0.4} />
  <Bx x={O - 10} y={O - 10} z={-190} w={G * NN + 20} d={G * NN + 20} h={180} c="#8f9cab" l="#7d8a99" r="#64707e" />
  {N(NN).flatMap((i) => N(4).map((j) => <g key={`${i}${j}`}><path d={ip([[O + i * G + 8, O + G * NN + 11, -178 + j * 42], [O + i * G + G - 8, O + G * NN + 11, -178 + j * 42], [O + i * G + G - 8, O + G * NN + 11, -144 + j * 42], [O + i * G + 8, O + G * NN + 11, -144 + j * 42]])} fill={(i * 3 + j * 5) % 7 ? '#4f8fd0' : '#f0b53c'} /><path d={ip([[O + G * NN + 11, O + i * G + 8, -178 + j * 42], [O + G * NN + 11, O + i * G + G - 8, -178 + j * 42], [O + G * NN + 11, O + i * G + G - 8, -144 + j * 42], [O + G * NN + 11, O + i * G + 8, -144 + j * 42]])} fill={(i * 5 + j * 3) % 6 ? '#35699e' : '#c98a22'} /></g>))}
  <path d={ip([[O, O], [-O, O], [-O, -O], [O, -O]])} fill="#3b4755" />{N(NN * NN).map((n) => { const i = n % NN, j = Math.floor(n / NN), x = O + i * G, y = O + j * G, e = (i * 7 + j * 11) % 9; return <g key={n}><path d={ip([[x + 9, y + 9], [x + G - 9, y + 9], [x + G - 9, y + G - 9], [x + 9, y + G - 9]])} fill={e === 0 ? '#1f2832' : e < 7 ? '#5a9ad8' : '#f0b53c'} /><path d={ip([[x + 18, y + 18], [x + G - 18, y + 18], [x + G - 18, y + G - 18], [x + 18, y + G - 18]])} fill={e === 0 ? '#141b23' : e < 7 ? '#3a75b0' : '#c98a22'} /></g>; })}
  <path d={N(NN + 1).map((i) => ip([[O + i * G, O], [O + i * G, -O]]) + ip([[O, O + i * G], [-O, O + i * G]])).join('')} stroke="#cfd8e0" strokeWidth={6} fill="none" />
  {bots.map((b, i) => { const x = O + b.q[0] * G + 8, y = O + b.q[1] * G + 8, s = G - 16, p = iso(x + s, y + s / 2, 62), C = b.c; return <g key={i}><path d={ip([[x + 4, y + 8], [x + s + 12, y + 8], [x + s + 12, y + s + 12], [x + 4, y + s + 12]])} fill="#111820" opacity={0.4} /><Bx x={x + 9} y={y + 9} z={4 - 0 * b.dip} w={s - 18} d={s - 18} h={30} c={b.full ? '#f0b53c' : '#1f2832'} o={1} /><Bx x={x} y={y} z={34} w={s} d={s} h={44} c={C} />{[[0, 0], [1, 0], [0, 1], [1, 1]].map(([a, c], j) => <Bx key={j} x={x + a * (s - 11)} y={y + c * (s - 11)} z={2} w={11} d={11} h={34} c="#4a5765" />)}<path d={ip([[x + 14, y + 14, 78.5], [x + s - 14, y + 14, 78.5], [x + s - 14, y + s - 14, 78.5], [x + 14, y + s - 14, 78.5]])} fill={sh(C, -0.14)} /><circle cx={p[0] + 5} cy={p[1]} r={6} fill={b.dip > 0.3 ? '#ffe36a' : '#59f0b0'} />{b.dip > 0.05 && (() => { const a = iso(x + s / 2, y + s / 2, 82); return <path d={`M${a[0]} ${a[1] - 20 - 26 * b.dip}l-15 20h30Z`} fill="#ffe36a" opacity={b.dip} transform={`rotate(180 ${a[0]} ${a[1] - 24})`} />; })()}</g>; })}
</>;
};

export const Z0654GridStackBots: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
