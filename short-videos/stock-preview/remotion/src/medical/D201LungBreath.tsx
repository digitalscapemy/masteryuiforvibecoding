import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Paru-paru bernafas 2 kali: zarah oksigen ikut salur bronkus masuk masa tarik, keluar masa hembus. */
const LUNG = 'M-46 -262C-112 -284 -204 -176 -240 0C-268 136 -270 252 -222 280C-168 300 -92 236 -54 206C-26 176 -34 52 -34 -34C-34 -132 -20 -240 -46 -262Z';
type P = [number, number];
type Br = {a: P; b: P; c: P; w: number; d: number};
const POLY: P[] = [[52, -240], [120, -250], [180, -160], [226, 0], [246, 130], [246, 240], [200, 262], [130, 218], [62, 180], [48, 100], [50, -30], [46, -150]];
const inL = (x: number, y: number) => {
  let c = false;
  for (let i = 0, j = POLY.length - 1; i < POLY.length; j = i++) if (POLY[i][1] > y !== POLY[j][1] > y && x < ((POLY[j][0] - POLY[i][0]) * (y - POLY[i][1])) / (POLY[j][1] - POLY[i][1]) + POLY[i][0]) c = !c;
  return c;
};
const build = (seed: number, side: number) => {
  const r = mulberry32(seed), br: Br[] = [], paths: P[][] = [];
  const go = (p: P, ang: number, len: number, w: number, d: number, trail: P[]) => {
    let q: P = [p[0] + Math.cos(ang) * len, p[1] + Math.sin(ang) * len];
    for (let n = 0; n < 40 && !inL(q[0] * side, q[1]); n++) { ang += (r() - 0.5) * (0.4 + n * 0.09); if (n > 12) len *= 0.95; q = [p[0] + Math.cos(ang) * len, p[1] + Math.sin(ang) * len]; }
    if (!inL(q[0] * side, q[1])) { if (d > 2) paths.push(trail); return; }
    const c: P = [(p[0] + q[0]) / 2 + (r() - 0.5) * len * 0.25, (p[1] + q[1]) / 2 + (r() - 0.5) * len * 0.25];
    br.push({a: p, b: q, c, w, d});
    const tr = [...trail, c, q];
    if (d === 5) { paths.push(tr); return; }
    const s = 0.34 + r() * 0.24;
    go(q, ang - s, len * (0.7 + r() * 0.14), w * 0.68, d + 1, tr);
    go(q, ang + s, len * (0.7 + r() * 0.14), w * 0.68, d + 1, tr);
  };
  const top: P[] = [[0, -470], [0, -330], [0, -236]];
  const root: P = [side * 74, -150];
  br.push({a: [0, -240], b: root, c: [side * 20, -190], w: 34, d: 0});
  go(root, Math.PI / 2 - side * 1.0, 78, 22, 1, [...top, [side * 20, -190], root]);
  go(root, Math.PI / 2 - side * 0.12, 96, 22, 1, [...top, [side * 20, -190], root]);
  return {br, paths};
};
const L = build(4, -1), R = build(9, 1);
const at = (p: P[], u: number): P => {
  const x = Math.min(0.9999, Math.max(0, u)) * (p.length - 1), i = Math.floor(x), f = x - i;
  return [p[i][0] + (p[i + 1][0] - p[i][0]) * f, p[i][1] + (p[i + 1][1] - p[i][1]) * f];
};
const rr = mulberry32(77);
const DOTS = Array.from({length: 150}, (_, i) => {
  const s = i % 2 ? L : R;
  return {p: s.paths[Math.floor(rr() * s.paths.length)], off: rr() * 0.55, x: (rr() - 0.5) * 16, y: (rr() - 0.5) * 16, s: 3 + rr() * 3.4};
});
const MOTES = Array.from({length: 60}, () => ({x: rr() * W, y: rr() * H, s: 1 + rr() * 3, k: 1 + Math.floor(rr() * 2), p: rr()}));

export const D201LungBreath: React.FC = () => {
  const t = useT(), b = 0.5 + 0.5 * Math.cos(TAU * 3 * t), sc = 1 + b * 0.115;
  const lung = (side: number) => (
    <g transform={`translate(${side * (26 + b * 12)} ${b * 14}) scale(${-side * sc} ${sc * (1 + b * 0.02)})`}>
      <path d={LUNG} fill="url(#lg)" />
      <path d={LUNG} fill="url(#lr)" />
      <path d="M-222 -60C-160 -40 -90 20 -40 120" stroke="#8f2b46" strokeWidth={5} opacity={0.45} fill="none" strokeLinecap="round" />
      <path d="M-222 -64C-160 -44 -90 14 -40 114" stroke="#ffc4bd" strokeWidth={2.5} opacity={0.6} fill="none" strokeLinecap="round" />
      <path d="M-84 -236C-150 -190 -206 -70 -226 60" stroke="#ffe5df" strokeWidth={15} opacity={0.5} fill="none" strokeLinecap="round" />
      <path d="M-240 110C-246 170 -242 220 -226 246" stroke="#ffe5df" strokeWidth={8} opacity={0.35} fill="none" strokeLinecap="round" />
      <path d={LUNG} fill="none" stroke="#7fe3e0" strokeWidth={3} opacity={0.35 + b * 0.4} />
    </g>
  );
  const tree = (T: typeof L, side: number) => (
    <g transform={`translate(${side * b * 12} ${b * 14}) scale(${1 + b * 0.09})`}>
      {[6, 0].map((e, k) => (
        <g key={k} stroke={k ? '#ffd9cf' : '#96304a'} strokeLinecap="round" fill="none" opacity={k ? 0.92 : 0.5}>
          {T.br.map((q, i) => <path key={i} strokeWidth={q.w * (1 + b * 0.12) + e} d={`M${q.a}Q${q.c} ${q.b}`} />)}
        </g>
      ))}
    </g>
  );
  return (
    <AbsoluteFill style={{background: '#06232c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.68" cy="0.5" r="0.75"><stop offset="0" stopColor="#1f7380" /><stop offset="0.5" stopColor="#0e4452" /><stop offset="1" stopColor="#05202a" /></radialGradient>
          <radialGradient id="lg" cx="0.35" cy="0.35" r="0.85"><stop offset="0" stopColor="#ff9f97" /><stop offset="0.55" stopColor="#e4606f" /><stop offset="1" stopColor="#9c2c4c" /></radialGradient>
          <linearGradient id="lr" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stopColor="#5b1433" stopOpacity="0.55" /><stop offset="0.35" stopColor="#5b1433" stopOpacity="0" /></linearGradient>
          <radialGradient id="glow"><stop offset="0" stopColor="#8ff5ef" stopOpacity="0.5" /><stop offset="1" stopColor="#8ff5ef" stopOpacity="0" /></radialGradient>
          <linearGradient id="tr" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#c5746f" /><stop offset="0.35" stopColor="#ffe4da" /><stop offset="1" stopColor="#b25663" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {MOTES.map((m, i) => <circle key={i} cx={m.x + wave(t, m.k, m.p) * 26} cy={m.y + wave(t, 1, m.p * 2) * 30} r={m.s} fill="#9ff0ea" opacity={0.18 + 0.12 * wave(t, 2, m.p * 5)} />)}
        <circle cx={1290} cy={590} r={560 + b * 60} fill="url(#glow)" opacity={0.35 + b * 0.45} />
        <g transform="translate(1290 600) scale(1.42)">
          {lung(-1)}{lung(1)}
          {tree(L, -1)}{tree(R, 1)}
          <rect x={-24} y={-470} width={48} height={246} rx={22} fill="url(#tr)" />
          {Array.from({length: 11}, (_, i) => <path key={i} d={`M-26 ${-452 + i * 20}Q0 ${-442 + i * 20} 26 ${-452 + i * 20}`} stroke="#fff3ec" strokeWidth={9} fill="none" strokeLinecap="round" />)}
          {DOTS.map((d, i) => {
            const u = b * 1.5 - d.off, o = Math.min(1, Math.max(0, u * 7)) * 1, [x, y] = at(d.p, u), k = 1 + b * 0.09;
            return <g key={i} transform={`translate(${x * k + d.x * Math.min(1, 1.2 - u)} ${y * k + b * 14 + d.y})`} opacity={o}><circle r={d.s * 2.4} fill="url(#glow)" /><circle r={d.s} fill="#dffffb" /></g>;
          })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
