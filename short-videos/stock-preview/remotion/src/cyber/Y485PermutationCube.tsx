import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Permutasi sifer: jubin bulat dalam tiga cincin sepusat bertukar tempat. Langkah A R C A R' C = identiti (A dan C sepadan dengan putaran R), jadi susunan kembali tepat. */
const TAU = Math.PI * 2, CNT = [6, 12, 18], RAD = [128, 252, 376], CX = 700, CY = 560, SP = Math.sin(0.92), CP = Math.cos(0.92), TR = 51, TH = 30;
const sm = (x: number) => { const c = Math.max(0, Math.min(1, x)); return c * c * c * (c * (6 * c - 15) + 10); };
type Slot = [number, number];
const COL: [string, string, string][] = [['#ffffff', '#a9bce2', '#5b86e0'], ['#4f82ea', '#2a4fa6', '#dbe7ff'], ['#ff9443', '#c25a16', '#fff1e2'], ['#23376f', '#121d42', '#8fb2ff'], ['#a9c8ff', '#6a8fd6', '#ffffff']];
const TILE = (() => { const r = mulberry32(77), o: {s: Slot; c: number; k: number}[] = []; CNT.forEach((n, g) => { for (let i = 0; i < n; i++) { const q = r(); o.push({s: [g, i], c: q < 0.34 ? 0 : q < 0.6 ? 1 : q < 0.76 ? 2 : q < 0.88 ? 3 : 4, k: Math.floor(r() * 4)}); } }); return o; })();
const SHIFT = [1, 2, -4], mod = (a: number, n: number) => ((a % n) + n) % n;
/** Langkah -> [slot baru, lompat tinggi (0 = gelincir)] */
const step = (k: number, [g, i]: Slot): [Slot, number] => {
  const m = k % 3;
  if (m === 0) return g === 0 ? [[1, i * 2], 150] : g === 1 && i % 2 === 0 ? [[0, i / 2], 46] : [[g, i], 0];
  if (m === 1) return [[g, i + (k < 3 ? 1 : -1) * SHIFT[g]], 0];
  return g === 2 ? (mod(i, 2) === 0 ? [[2, i + 1], 130] : [[2, i - 1], 40]) : [[g, i], 0];
};
const ang = ([g, i]: Slot) => (i / CNT[g]) * TAU - Math.PI / 2;
export const Y485PermutationCube: React.FC = () => {
  const t = (useT() + 0.03) % 1, e = t * 6, st = Math.floor(e) % 6, u = e % 1;
  const px = (a: number, r: number) => CX + Math.cos(a) * r, py = (a: number, r: number) => CY + Math.sin(a) * r * SP;
  const tiles = TILE.map((q) => {
    let s = q.s; for (let k = 0; k < st; k++) { const n = step(k, s)[0]; s = [n[0], mod(n[1], CNT[n[0]])]; }
    const [n, hop] = step(st, s), d = st % 3 === 1 ? 0 : 0.2 * (s[1] / CNT[s[0]]), f = sm((u - 0.08 - d) / 0.64), a = ang(s) + (ang(n) - ang(s)) * f, r = RAD[s[0]] + (RAD[n[0]] - RAD[s[0]]) * f, y = Math.sin(Math.PI * f) * hop;
    return {q, x: px(a, r), y: py(a, r), h: y, z: Math.sin(a) * r * CP + y * SP};
  }).sort((a, b) => a.z - b.z);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#dce7fb'}}>
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f8fbff" /><stop offset="0.6" stopColor="#d5e2fa" /><stop offset="1" stopColor="#a9c1f0" /></linearGradient>
        <radialGradient id="sh"><stop offset="0.6" stopColor="#22386e" stopOpacity="0.42" /><stop offset="1" stopColor="#22386e" stopOpacity="0" /></radialGradient>
        <radialGradient id="ts"><stop offset="0.35" stopColor="#1a2c60" stopOpacity="0.5" /><stop offset="1" stopColor="#1a2c60" stopOpacity="0" /></radialGradient>
        <linearGradient id="pl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#c3d4f6" /></linearGradient>
        <linearGradient id="ed" x1="0" x2="1"><stop offset="0" stopColor="#b9cbf0" /><stop offset="0.3" stopColor="#e9f0ff" /><stop offset="1" stopColor="#6f8fcf" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" />
      <ellipse cx={CX + 40} cy={CY + 100} rx={560} ry={560 * SP * 0.96} fill="url(#sh)" />
      <path d={`M${CX - 462} ${CY}v46a462 ${462 * SP} 0 0 0 924 0v-46Z`} fill="url(#ed)" />
      <ellipse cx={CX} cy={CY} rx={462} ry={462 * SP} fill="url(#pl)" stroke="#fff" strokeWidth={4} />
      {/* alur cincin dan lekuk slot */}
      {RAD.map((r, g) => <g key={g}><ellipse cx={CX} cy={CY} rx={r} ry={r * SP} fill="none" stroke="#a5bbe8" strokeWidth={26} /><ellipse cx={CX} cy={CY + 3} rx={r} ry={r * SP} fill="none" stroke="#c6d6f7" strokeWidth={17} />{Array.from({length: CNT[g]}, (_, i) => { const a = ang([g, i]); return <ellipse key={i} cx={px(a, r)} cy={py(a, r)} rx={TR + 5} ry={(TR + 5) * SP} fill="#b3c6ee" stroke="#93acdf" strokeWidth={2} />; })}</g>)}
      <ellipse cx={CX} cy={CY} rx={44} ry={44 * SP} fill="#23376f" /><ellipse cx={CX} cy={CY} rx={30 + 4 * wave(t, 6)} ry={(30 + 4 * wave(t, 6)) * SP} fill="#ff9443" />
      {tiles.map((v, i) => { const k = 1 + v.h / 260; return <ellipse key={i} cx={v.x + v.h * 0.25} cy={v.y + 8 + v.h * 0.1} rx={(TR + 14) * k} ry={(TR + 14) * k * SP} fill="url(#ts)" opacity={1 - v.h / 260} />; })}
      {tiles.map(({q, x, y, h}, i) => { const [top, side, ink] = COL[q.c], ry = TR * SP, Y = y - h * CP - TH * CP; return (
        <g key={i} transform={`translate(${x.toFixed(2)} ${Y.toFixed(2)})`}>
          <path d={`M${-TR} 0v${TH * CP}a${TR} ${ry} 0 0 0 ${TR * 2} 0V0Z`} fill={side} />
          <ellipse rx={TR} ry={ry} fill={top} /><ellipse rx={TR - 2} ry={ry - 2} fill="none" stroke="#fff" strokeOpacity={0.45} strokeWidth={3} />
          <g transform={`scale(1 ${SP})`} fill={ink} stroke={ink}>{q.k === 0 ? <circle r={15} /> : q.k === 1 ? <circle r={20} fill="none" strokeWidth={9} /> : q.k === 2 ? <path d="M0 -24L24 0L0 24L-24 0Z" stroke="none" /> : [0, 1, 2].map((j) => <circle key={j} cx={17 * Math.cos(j * 2.0944 - 1.571)} cy={17 * Math.sin(j * 2.0944 - 1.571)} r={8.5} stroke="none" />)}</g>
        </g>); })}
    </svg>
  );
};
