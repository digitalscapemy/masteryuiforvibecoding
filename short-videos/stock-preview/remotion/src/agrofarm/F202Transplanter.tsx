import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Isometrik: jentera tanam padi tanpa pemandu; petak sawah bergerak di bawahnya tepat N jarak rumpun. */
const S = 60;
const iso = (x: number, y: number, z = 0): [number, number] => [1090 + (x - y) * S * 0.866, 540 + (x + y) * S * 0.5 - z * S];
const pt = (a: [number, number]) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`;
const poly = (...p: [number, number][]) => 'M' + p.map(pt).join('L') + 'Z';
const Box: React.FC<{x: number; y: number; z: number; w: number; d: number; h: number; c: [string, string, string]}> = ({x, y, z, w, d, h, c}) => (
  <g>
    <path d={poly(iso(x, y + d, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x, y + d, z + h))} fill={c[1]} />
    <path d={poly(iso(x + w, y, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x + w, y, z + h))} fill={c[2]} />
    <path d={poly(iso(x, y, z + h), iso(x + w, y, z + h), iso(x + w, y + d, z + h), iso(x, y + d, z + h))} fill={c[0]} />
  </g>
);
const RED: [string, string, string] = ['#ff8064', '#e4523f', '#b93432'], WHT: [string, string, string] = ['#fffaf0', '#e6e2d8', '#c4c4c2'], DRK: [string, string, string] = ['#5b6672', '#3b4551', '#2a323d'], TRAY: [string, string, string] = ['#9bd84c', '#7a5a3c', '#5e432e'];
const RND = (() => { const r = mulberry32(4); return Array.from({length: 400}, () => r()); })();
const Tuft: React.FC<{x: number; y: number; s: number; t: number; k: number}> = ({x, y, s, t, k}) => {
  const [px, py] = iso(x, y), sw = wave(t, 2, k * 0.31) * 3;
  return (
    <g transform={`translate(${px.toFixed(1)} ${py.toFixed(1)}) scale(${s.toFixed(3)})`}>
      <ellipse cx={0} cy={2} rx={15} ry={6} fill="#dff8f2" opacity={0.5} />
      <path d={`M-1 2Q-6 14 ${-10 - sw * 0.5} 26M1 2Q5 14 ${9 - sw * 0.5} 25`} stroke="#2f8f7c" strokeWidth={3} opacity={0.45} fill="none" />
      <path d={`M-2 0Q-8 -22 ${-17 + sw} -36Q-3 -22 1 0ZM-1 0Q-3 -28 ${-1 + sw} -50Q4 -26 3 0ZM1 0Q8 -20 ${19 + sw} -33Q8 -14 4 0Z`} fill="#6cc23c" />
      <path d={`M1 0Q1 -28 ${-1 + sw} -50Q5 -26 3 0ZM2 0Q9 -20 ${19 + sw} -33Q9 -14 4 0Z`} fill="#3f9a35" />
    </g>
  );
};
const Wheel: React.FC<{x: number; y: number; r: number; t: number}> = ({x, y, r, t}) => {
  const c = (a: number, q: number, dy = 0): [number, number] => iso(x + Math.cos(a) * q, y + dy, r * 0.86 + Math.sin(a) * q);
  const ring = (q: number, dy: number) => 'M' + Array.from({length: 40}, (_, i) => pt(c(i / 40 * TAU, q, dy))).join('L') + 'Z';
  const rot = -t * TAU / 8 * 8;
  return (
    <g>
      <path d={ring(r, 0)} fill="#232b35" />
      {Array.from({length: 16}, (_, i) => { const a = i / 16 * TAU + rot; return <path key={i} d={poly(c(a, r * 0.93, 0), c(a, r * 1.1, 0), c(a, r * 1.1, 0.34), c(a, r * 0.93, 0.34))} fill="#1a2029" />; })}
      <path d={ring(r, 0.34)} fill="#39434f" /><path d={ring(r * 0.72, 0.34)} fill="#4fb3b0" /><path d={ring(r * 0.62, 0.34)} fill="#ffd45c" />
      {Array.from({length: 8}, (_, i) => { const a = i / 8 * TAU + rot; return <path key={i} d={`M${pt(c(a, 0.12, 0.35))}L${pt(c(a, r * 0.66, 0.35))}`} stroke="#c98b22" strokeWidth={6} />; })}
      <path d={ring(r * 0.2, 0.36)} fill="#b93432" />
    </g>
  );
};
const ROWS = [-2.5, -1.5, -0.5, 0.5, 1.5, 2.5];
const N = 6; // jarak rumpun setiap loop

export const F202Transplanter: React.FC = () => {
  const t = useT(), m = t * N * 1.0, bob = wave(t, 6) * 0.02;
  const plantX = -4.4;
  const tufts: {x: number; y: number; s: number; k: number}[] = [];
  for (let i = -26; i <= 26; i++) for (let j = 0; j < 26; j++) {
    const y = -12.5 + j, x = i - (m % 1), inRow = y > -3 && y < 3, id = ((i + Math.floor(m)) % N + N) % N;
    if (!inRow && y > 3) continue;
    let s = 1; if (inRow) { if (x > plantX) continue; s = Math.min(1, 0.55 + (plantX - x) * 0.9); }
    tufts.push({x: x + (RND[(id * 31 + j) % 400] - 0.5) * 0.12, y, s: s * (0.88 + RND[(id * 17 + j * 5) % 400] * 0.2), k: id * 0.7 + j * 0.23});
  }
  tufts.sort((a, b) => a.x + a.y - b.x - b.y);
  const back = tufts.filter((q) => q.y < -3), mid = tufts.filter((q) => q.y >= -3);
  return (
    <AbsoluteFill style={{background: '#7fd0c4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="wt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c8f0e4" /><stop offset="0.5" stopColor="#7fd3c8" /><stop offset="1" stopColor="#3f9fa4" /></linearGradient>
          <radialGradient id="shd"><stop offset="0" stopColor="#0e4a53" stopOpacity="0.6" /><stop offset="1" stopColor="#0e4a53" stopOpacity="0" /></radialGradient>
          <linearGradient id="veil" x1="0" y1="0" x2="0.7" y2="0.8"><stop offset="0" stopColor="#d8f5ea" stopOpacity="0.95" /><stop offset="0.3" stopColor="#d8f5ea" stopOpacity="0.55" /><stop offset="0.5" stopColor="#d8f5ea" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#wt)" />
        {Array.from({length: 40}, (_, i) => { const y = RND[i] * 26 - 13, x0 = RND[i + 50] * 48; const x = ((x0 - m * 8 / 8 * 8) % 48 + 48) % 48 - 24; const e = Math.min(1, (24 - Math.abs(x)) / 5), a = iso(x, y), b = iso(x + 1.5 + RND[i + 90] * 2, y); return <path key={i} d={`M${pt(a)}L${pt(b)}`} stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.4 * e} />; })}
        {/* batas sawah */}
        <path d={poly(iso(-30, 9.2), iso(30, 9.2), iso(30, 10.6), iso(-30, 10.6))} fill="#8c6a45" /><path d={poly(iso(-30, 9, 0.35), iso(30, 9, 0.35), iso(30, 10.4, 0.35), iso(-30, 10.4, 0.35))} fill="#9cc653" />
        <path d={poly(iso(-30, 10.4, 0.35), iso(30, 10.4, 0.35), iso(30, 10.6, 0), iso(-30, 10.6, 0))} fill="#6f5236" />
        {back.map((q, i) => <Tuft key={i} {...q} t={t} />)}
        <ellipse cx={iso(0, 0.6)[0]} cy={iso(0, 0.6)[1] + 14} rx={430} ry={190} fill="url(#shd)" />
        {/* riak roda */}
        {[-1.5, 1.6].map((y, j) => Array.from({length: 5}, (_, i) => { const u = (m + i / 5) % 1, a = iso(2 - u * 3 - i * 0.02, y); return <ellipse key={j + '-' + i} cx={a[0]} cy={a[1] + 6} rx={30 + u * 80} ry={(30 + u * 80) * 0.55} fill="none" stroke="#f2fffb" strokeWidth={3} opacity={(1 - u) * u * 2.4} />; }))}
        <g transform={`translate(0 ${bob * S})`}>
          <Wheel x={3} y={-1.9} r={1.05} t={t * 1} />
          <Wheel x={-0.9} y={-1.9} r={1.35} t={t * 1} />
          {/* rangka */}
          <Box x={-1.8} y={-1.2} z={1.1} w={5.8} d={2.4} h={0.4} c={DRK} />
          <Box x={2.2} y={-0.9} z={1.5} w={2} d={1.8} h={1} c={RED} />
          <Box x={2.5} y={-0.7} z={2.5} w={1.5} d={1.4} h={0.22} c={WHT} />
          <Box x={4.05} y={-0.7} z={1.7} w={0.1} d={1.4} h={0.5} c={['#fff6c4', '#ffe98a', '#ffe98a']} />
          <Box x={-1.4} y={-1.5} z={1.5} w={2.9} d={3} h={0.24} c={WHT} />
          <Box x={-0.7} y={-0.55} z={1.74} w={1} d={1.1} h={0.45} c={DRK} /><Box x={-0.85} y={-0.55} z={1.74} w={0.24} d={1.1} h={1.25} c={DRK} />
          <Box x={1.5} y={-0.12} z={1.74} w={0.2} d={0.24} h={1.2} c={DRK} />
          <ellipse cx={iso(1.55, 0, 3)[0]} cy={iso(1.55, 0, 3)[1]} rx={30} ry={17} fill="none" stroke="#2a323d" strokeWidth={8} />
          {/* rak anak padi condong */}
          <Box x={-3} y={-0.3} z={1} w={1.5} d={0.6} h={0.3} c={DRK} />
          {ROWS.map((y, i) => {
            const sh = wave(t, 3) * 0.16, a = y - 0.46 + sh, b = y + 0.46 + sh;
            const q = (u: number, v: number, up = 0) => iso(-4.3 + v * 2.5, u, 1.05 + v * 0.75 + up);
            return (
              <g key={i}>
                <path d={poly(q(a, 0), q(b, 0), q(b, 1), q(a, 1))} fill="#e8ecea" stroke="#9aa6a8" strokeWidth={2} />
                {Array.from({length: 6}, (_, k) => { const v = (k + 0.5) / 6; return <g key={k}>{[0.12, 0.31, 0.5, 0.69, 0.88].map((e, z) => { const p = q(a + (b - a) * e, 1 - v), w = wave(t, 3, k * 0.1 + z * 0.17 + i * 0.2) * 2; return <path key={z} d={`M${p[0] - 5} ${p[1] + 5}L${p[0] - 6 + w} ${p[1] - 22}L${p[0] + 1} ${p[1]}L${p[0] + 7 + w} ${p[1] - 19}L${p[0] + 6} ${p[1] + 5}Z`} fill={(k + z) % 2 ? '#7fcf3f' : '#a5e35a'} />; })}</g>; })}
                <path d={poly(q(b, 0), q(b, 1), q(b, 1, -0.16), q(b, 0, -0.16))} fill="#aab4b5" />
              </g>
            );
          })}
          <Box x={-4.45} y={-3} z={0.62} w={0.3} d={6} h={0.26} c={RED} />
          {/* pelampung */}
          {[-2, 0, 2].map((y) => <Box key={y} x={-5.2} y={y - 0.35} z={0} w={2.5} d={0.7} h={0.24} c={WHT} />)}
          {/* jari penanam berputar */}
          {ROWS.map((y, i) => [0, Math.PI].map((o) => {
            const a = -(m * TAU / 2) + o, cx = -4.65, cz = 0.72, r = 0.52, e = iso(cx + Math.cos(a) * r, y, cz + Math.sin(a) * r), c = iso(cx, y, cz), tip = iso(cx + Math.cos(a) * r - 0.1, y, cz + Math.sin(a) * r - 0.42);
            const has = Math.sin(a) > -0.9;
            return <g key={i + '-' + o}><path d={`M${pt(c)}L${pt(e)}`} stroke="#ffd45c" strokeWidth={11} strokeLinecap="round" /><path d={`M${pt(e)}L${pt(tip)}`} stroke="#2a323d" strokeWidth={7} strokeLinecap="round" />{has && <path d={`M${tip[0]} ${tip[1]}l-9 -17l8 6l3 -16l4 16l9 -8l-6 19Z`} fill="#6cc23c" />}<circle cx={c[0]} cy={c[1]} r={7} fill="#b93432" /></g>;
          }))}
          <Wheel x={3} y={1.55} r={1.05} t={t} />
          <Wheel x={-0.9} y={1.55} r={1.35} t={t} />
        </g>
        {mid.map((q, i) => <Tuft key={i} {...q} t={t} />)}
        <rect width={W} height={H} fill="url(#veil)" />
      </svg>
    </AbsoluteFill>
  );
};
