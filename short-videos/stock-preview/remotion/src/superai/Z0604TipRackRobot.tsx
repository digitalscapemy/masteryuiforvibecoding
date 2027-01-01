import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W} from '../lib';

/** gantri pipet lapan saluran mengisi dulang telaga warna | gerak X, celup */
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, 1 -> 0 antara c..d. */
const trap = (x: number, a: number, b: number, c: number, d: number) => ss(a, b, x) * (1 - ss(c, d, x));
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
const cm = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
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

ISO.x = 1260; ISO.y = 500; ISO.s = 1;
const CN = 12, RN = 8, G = 46, go = (t: number) => { const k = t < 0.5 ? t * 2 : 2 - t * 2; return Math.min(CN - 1, Math.max(0, k * CN - 0.5 + 0 * t)); };
const S0: React.FC = () => {
  const t = useT();
const f = t < 0.5, k = (f ? t * 2 : 2 - t * 2) * CN, col = Math.min(CN - 1, Math.floor(k)), fr = k - col, gx = Math.min(CN - 1, Math.max(0, f ? col + ss(0.7, 1, fr) : col - ss(0.7, 1, 1 - fr))), dip = trap(fr, 0.12, 0.28, 0.5, 0.66), X = -270 + gx * G + G / 2, zz = 96 - dip * 50;
const done = (c: number) => { const q = (c + 0.4) / CN / 2, a = ss(0, 0.02, t - q), b = ss(0, 0.02, t - (1 - q)); return a - b; };
return <>
  <Bg c={['#d9f6ea', '#a9e4d2']} /><Sd x={1260} y={710} rx={720} ry={330} c="#0d5a50" o={0.28} />
  <Bx x={-380} y={-330} z={-40} w={760} d={640} h={34} c="#f6fbf9" l="#c9dedb" r="#a7c6c3" />
  <Bx x={-360} y={-310} z={-6} w={720} d={20} h={26} c="#3b4b63" /><Bx x={-360} y={270} z={-6} w={720} d={20} h={26} c="#3b4b63" />
  <Bx x={-300} y={-215} z={-6} w={600} d={416} h={34} c="#ffffff" l="#dfe8ee" r="#c0cfdb" />
  {N(CN).flatMap((c) => N(RN).map((r) => { const [x, y] = iso(-270 + c * G + G / 2, -190 + r * G + G / 2, 28), d = done(c); return <g key={`${c}-${r}`}><ellipse cx={x} cy={y} rx={23} ry={13.3} fill="#b9c8d6" /><ellipse cx={x} cy={y + 2.5} rx={19.5} ry={10.6} fill={cm(['#ffd34d', '#ffb13d'][(r + c) % 2], ['#ff5d7a', '#7a5cf0'][(r + c) % 2], d)} /><ellipse cx={x - 6} cy={y - 1} rx={5} ry={2.4} fill="#fff" opacity={0.7} /></g>; }))}
  {N(8).map((i) => { const a = iso(X, -190 + i * G + G / 2, zz), b = iso(X, -190 + i * G + G / 2, zz + 62); return <g key={i}><path d={`M${b[0] - 9} ${b[1]}L${a[0] - 2} ${a[1]}L${a[0] + 2} ${a[1]}L${b[0] + 9} ${b[1]}Z`} fill="#8fe3ff" stroke="#3a86b8" strokeWidth={1.5} />{dip > 0.5 && <circle cx={a[0]} cy={a[1] + 4} r={4} fill={f ? '#ff5d7a' : '#ffb13d'} />}</g>; })}
  <Bx x={X - 22} y={-205} z={zz + 60} w={44} d={396} h={46} c="#ff7a59" />
  <Bx x={X - 26} y={-325} z={20} w={52} d={38} h={250} c="#4d607e" />
  <Bx x={X - 26} y={255} z={20} w={52} d={38} h={250} c="#4d607e" />
  <Bx x={X - 12} y={-30} z={zz + 106} w={24} d={40} h={190 - zz + 20} c="#cfd8e6" />
  <Bx x={X - 30} y={-330} z={262} w={60} d={628} h={42} c="#fff" l="#d4dfe8" r="#b3c4d2" />
  {N(3).map((i) => { const p = iso(X + 30, 60 + i * 44, 284); return <circle key={i} cx={p[0]} cy={p[1]} r={8} fill={['#36d39a', '#ffd34d', '#ff7a59'][i]} opacity={0.5 + 0.5 * pulse(t * 6, i / 3, 0.2)} />; })}
</>;
};

export const Z0604TipRackRobot: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
