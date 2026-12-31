import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Kiub teka-teki 3D: lapan pusingan lapisan (empat maju, empat songsang) sambil kiub berputar penuh, corak kembali tersusun. */
type V = [number, number, number];
const CX = 960, CY = 520, S = 118, FACE = ['#f4917a', '#8a5bb8', '#fff3d6', '#f2b84b', '#3fb5b0', '#e0628f'];
const rot = (v: V, ax: number, a: number): V => { const c = Math.cos(a), s = Math.sin(a), [x, y, z] = v; return ax === 0 ? [x, y * c - z * s, y * s + z * c] : ax === 1 ? [x * c + z * s, y, -x * s + z * c] : [x * c - y * s, x * s + y * c, z]; };
type Q = {n: V; c: number; p: V[]; ic: V[]; o: V};
/** Pelekat (dan dinding hitam) untuk 27 kiub kecil. */
const NRM: V[] = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
const basis = (n: V): [V, V] => (n[0] ? [[0, 1, 0], [0, 0, 1]] : n[1] ? [[1, 0, 0], [0, 0, 1]] : [[1, 0, 0], [0, 1, 0]]);
const comb = (o: V, n: V, u: V, v: V, a: number, b: number, h: number): V => [0, 1, 2].map((k) => o[k] + n[k] * h + u[k] * a + v[k] * b) as V;
const CUB = (() => { const o: {pos: V; q: Q[]}[] = []; for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) { const pos: V = [x, y, z], q: Q[] = NRM.map((n, i) => { const [u, v] = basis(n), out = n[0] * x + n[1] * y + n[2] * z === 1, r = 0.4, k = 0.11, R: V[] = []; for (const [sa, sb, a0] of [[1, 1, 0], [-1, 1, 1], [-1, -1, 2], [1, -1, 3]]) for (let j = 0; j <= 3; j++) { const a = (a0 + j / 3) * (Math.PI / 2); R.push(comb(pos, n, u, v, sa * (r - k) + Math.cos(a) * k, sb * (r - k) + Math.sin(a) * k, 0.5)); } const ic: V[] = Array.from({length: 16}, (_, j) => { const a = (j / 16) * TAU, l = j % 2 ? 0.17 : 0.235; return comb(pos, n, u, v, Math.cos(a) * l, Math.sin(a) * l, 0.5); }); return {n, c: out ? i : -1, p: R, ic, o: comb(pos, n, u, v, 0, 0, 0.5)}; }); o.push({pos, q}); } return o; })();
const MOV: [number, number, number][] = [[1, 1, 1], [0, 1, 1], [2, 1, -1], [1, -1, 1]], SEQ = [...MOV, ...MOV.slice().reverse().map(([a, l, d]): [number, number, number] => [a, l, -d])];
const ez = (q: number) => { const x = Math.min(1, Math.max(0, q)), c = 1.4; return x < 1 ? 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2 : 1; };
const sm = (x: number) => { const q = Math.min(1, Math.max(0, x)); return q * q * (3 - 2 * q); };
const mix = (h: string, k: number) => { const n = parseInt(h.slice(1), 16), c = [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.round(Math.min(255, v * k))); return `rgb(${c.join(' ')})`; };

export const M476PuzzleCube: React.FC = () => {
  const t = useT(), u = ((t + 0.045) % 1) * 8, k = Math.floor(u), f = u - k, part = sm(f / 0.7) * 0.8 + ez(f / 0.7) * 0.2;
  const yaw = 0.62 + TAU * t, pit = 0.58 + 0.12 * wave(t, 1), bob = 14 * wave(t, 2);
  const view = (v: V): V => rot(rot(v, 1, yaw), 0, pit);
  const polys: {z: number; e: React.ReactNode}[] = [];
  CUB.forEach((c, ci) => {
    let pos = c.pos; const R: [number, number][] = [];
    SEQ.forEach(([ax, l, d], i) => { if (i > k) return; if (Math.round(pos[ax]) !== l) return; const a = (Math.PI / 2) * d * (i < k ? 1 : part); R.push([ax, a]); pos = rot(pos, ax, a); });
    const tr = (v: V) => R.reduce((q, [ax, a]) => rot(q, ax, a), v);
    c.q.forEach((q, qi) => {
      const n = view(tr(q.n)), o = view(tr(q.o)), D = 11; if (n[2] * 1 + (o[2] - D) * 0 <= 0 && n[0] * o[0] + n[1] * o[1] + n[2] * (o[2] - D) >= 0) return; if (n[0] * o[0] + n[1] * o[1] + n[2] * (o[2] - D) >= 0) return;
      const pr = (v: V) => { const w = view(tr(v)), s = (D / (D - w[2])) * S * 1.36; return [CX + w[0] * s, CY - w[1] * s + bob]; }, pl = (a: V[]) => 'M' + a.map((v) => pr(v).map((m) => m.toFixed(1)).join(' ')).join('L') + 'Z';
      const [bu, bv] = basis(q.n), full = [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([a, b]) => comb(c.pos, q.n, bu, bv, a * 0.5, b * 0.5, 0.5)), li = 0.8 + 0.3 * Math.max(0, n[0] * -0.4 + n[1] * 0.72 + n[2] * 0.56), sp = Math.max(0, n[0] * -0.25 + n[1] * 0.45 + n[2] * 0.857) ** 26;
      polys.push({z: o[2], e: <g key={`${ci}-${qi}`} strokeLinejoin="round"><path d={pl(full)} fill="#4a3576" stroke="#4a3576" strokeWidth={3} />{q.c >= 0 && <><path d={pl(q.p)} fill={mix(FACE[q.c], li)} /><path d={pl(q.ic)} fill={q.c === 2 ? mix('#d8a83c', li) : mix('#fff8e8', li)} opacity={0.92} /><path d={pl(q.p)} fill="#fff" opacity={0.42 * sp} /></>}</g>});
    });
  });
  polys.sort((a, b) => a.z - b.z);
  return (
    <AbsoluteFill style={{background: '#e9e4f3'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg" cx=".5" cy=".42" r=".75"><stop offset="0" stopColor="#ffffff" /><stop offset=".5" stopColor="#ece7f6" /><stop offset="1" stopColor="#b9b0d6" /></radialGradient><radialGradient id="sh"><stop offset="0" stopColor="#3a2f5c" stopOpacity=".55" /><stop offset="1" stopColor="#3a2f5c" stopOpacity="0" /></radialGradient><linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#cfc7e4" /><stop offset="1" stopColor="#f1edf8" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <g fill="none" stroke="#a79bd0" strokeWidth={4} opacity={0.35}>{[0, 1, 2, 3].map((i) => { const q = (i + t * 2) % 4, r = 360 + q * 190; return <path key={i} transform={`translate(${CX} ${CY}) rotate(${22.5 * i + 45 * t})`} opacity={Math.sin((q / 4) * Math.PI)} d={'M' + Array.from({length: 16}, (_, j) => { const a = (j / 16) * TAU, l = j % 2 ? r * 0.77 : r; return `${(Math.cos(a) * l).toFixed(1)} ${(Math.sin(a) * l).toFixed(1)}`; }).join('L') + 'Z'} />; })}</g>
        <path d="M0 900Q960 850 1920 900V1080H0Z" fill="url(#fl)" /><ellipse cx={CX} cy={966} rx={350 - bob * 1.6} ry={46} fill="url(#sh)" />
        {polys.map((p) => p.e)}
        {Array.from({length: 8}, (_, i) => { const a = (i / 8) * TAU + TAU * t * (i % 2 ? 1 : -1), r = 470 + (i % 3) * 46; return <g key={i} transform={`translate(${CX + Math.cos(a) * r} ${CY + Math.sin(a) * r * 0.62}) scale(${1 + 0.3 * wave(t, 2, i / 8)})`}><rect x={-13} y={-13} width={26} height={26} rx={6} fill={FACE[i % 6]} transform={`rotate(${360 * t + i * 30})`} opacity={0.9} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
