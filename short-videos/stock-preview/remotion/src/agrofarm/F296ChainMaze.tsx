import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Bauhaus minimal: satu rantai berterusan melilit lima gegancu (tangen dikira tepat) dan mengalir tanpa henti; semua gegancu berputar ikut kelajuan rantai. */
const RD = '#d8362a', CR = '#f4ead6', BK = '#1c1a1a', BL = '#1f4f8f', YL = '#f0b323';
const PITCH = 38;
const rad = (n: number) => PITCH / (2 * Math.sin(Math.PI / n));
type G = {x: number; y: number; n: number; d: 1 | -1; c: string}; // d: 1 = rantai pusing ikut jam mengelilinginya
const GS: G[] = [
  {x: 330, y: 330, n: 36, d: 1, c: RD}, {x: 760, y: 250, n: 16, d: 1, c: BK}, {x: 890, y: 640, n: 24, d: 1, c: BL}, {x: 600, y: 610, n: 16, d: -1, c: YL}, {x: 420, y: 850, n: 20, d: 1, c: BK},
];
/** tangen dari gegancu a ke b mengikut arah */
const tang = (a: G, b: G) => { const ra = rad(a.n) * a.d, rb = rad(b.n) * b.d, dx = b.x - a.x, dy = b.y - a.y, D = Math.hypot(dx, dy), th = Math.atan2(dy, dx), k = Math.asin((ra - rb) / D); const f = th + k; // arah rantai
  const nx = Math.sin(f), ny = -Math.cos(f); return {p: [a.x + nx * ra, a.y + ny * ra], q: [b.x + nx * rb, b.y + ny * rb], f}; };
const T = GS.map((g, i) => tang(g, GS[(i + 1) % GS.length]));
type Seg = {len: number; at: (s: number) => [number, number, number]};
const SEG: Seg[] = [], ARC: {g: G; a0: number}[] = [];
GS.forEach((g, i) => { const inn = T[(i + GS.length - 1) % GS.length], out = T[i], r = rad(g.n), a0 = Math.atan2(inn.q[1] - g.y, inn.q[0] - g.x); let da = out.f - inn.f; if (g.d > 0) da = ((da % TAU) + TAU) % TAU; else da = -((((-da) % TAU) + TAU) % TAU); ARC.push({g, a0});
  SEG.push({len: Math.abs(da) * r, at: (s) => { const a = a0 + (g.d * s) / r; return [g.x + Math.cos(a) * r, g.y + Math.sin(a) * r, inn.f + (g.d * s) / r]; }});
  const L = Math.hypot(out.q[0] - out.p[0], out.q[1] - out.p[1]); SEG.push({len: L, at: (s) => [out.p[0] + ((out.q[0] - out.p[0]) * s) / L, out.p[1] + ((out.q[1] - out.p[1]) * s) / L, out.f]}); });
const TOT = SEG.reduce((s, q) => s + q.len, 0), N = Math.round(TOT / PITCH / 2) * 2, STEP = TOT / N;
const START = (() => { let s = 0; return SEG.map((q) => { const o = s; s += q.len; return o; }); })();
const at = (s: number): [number, number, number] => { s = ((s % TOT) + TOT) % TOT; let i = SEG.length - 1; while (START[i] > s) i--; return SEG[i].at(s - START[i]); };
const gearPath = (n: number) => { const r = rad(n); let d = ''; for (let i = 0; i < n; i++) { const p = (q: number, R: number) => { const a = ((i + q) / n) * TAU; return `${(Math.cos(a) * R).toFixed(1)} ${(Math.sin(a) * R).toFixed(1)}`; }; d += `${i ? 'L' : 'M'}${p(-0.5, r - 13)}Q${p(-0.28, r - 13)} ${p(-0.13, r + 11)}L${p(0.13, r + 11)}Q${p(0.28, r - 13)} ${p(0.5, r - 13)}`; } return d + 'Z'; };

export const F296ChainMaze: React.FC = () => {
  const t = useT(), MOVE = 24; // pautan bergerak setiap loop (genap)
  const off = t * MOVE;
  return (
    <AbsoluteFill style={{background: CR}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill={CR} />
        {/* blok warna Bauhaus */}
        <path d="M1240 1080A620 620 0 0 1 1860 460V1080Z" fill={RD} opacity={0.12} /><circle cx={1660} cy={210} r={92} fill={YL} opacity={0.32} /><path d="M1500 1080V880H1920V1080Z" fill={BL} opacity={0.12} /><rect x={0} y={0} width={36} height={H} fill={BK} /><rect x={36} y={0} width={18} height={H} fill={RD} />
        <path d={Array.from({length: 7}, (_, i) => `M1180 ${900 + i * 24}H1400`).join('')} stroke={BK} strokeWidth={7} opacity={0.12} />
        {/* bayang */}
        <g transform="translate(16 20)" opacity={0.13}>{GS.map((g, i) => <circle key={i} cx={g.x} cy={g.y} r={rad(g.n) + 14} fill={BK} />)}<path d={Array.from({length: 240}, (_, i) => { const [x, y] = at((i / 240) * TOT); return `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`; }).join('') + 'Z'} fill="none" stroke={BK} strokeWidth={26} /></g>
        {GS.map((g, i) => {
          const r = rad(g.n), base = ARC[i].a0 - (g.d * START[i * 2]) / r; // sudut pautan ke-0 jika lilitan diteruskan
          // gigi di antara dua pin: fasa ikut pin pertama selepas masuk
          const k0 = Math.ceil((START[i * 2] - 0) / STEP), aPin = ARC[i].a0 + (g.d * (k0 * STEP - START[i * 2])) / r, rot = aPin + (g.d * off * TAU) / g.n + Math.PI / g.n; void base;
          const sym = g.n % 6 === 0 ? 6 : 5;
          return (
            <g key={i} transform={`translate(${g.x} ${g.y})`}><g transform={`rotate(${(rot * 180) / Math.PI})`}><path d={gearPath(g.n)} fill={g.c} />
              {g.n > 16 ? Array.from({length: sym}, (_, k) => { const a0 = (k / sym) * TAU + 0.16, a1 = ((k + 1) / sym) * TAU - 0.16, R1 = r * 0.74, R0 = r * 0.36, P = (R: number, a: number) => `${Math.cos(a) * R} ${Math.sin(a) * R}`; return <path key={k} d={`M${P(R0, a0 + 0.12)}L${P(R1, a0)}A${R1} ${R1} 0 0 1 ${P(R1, a1)}L${P(R0, a1 - 0.12)}A${R0} ${R0} 0 0 0 ${P(R0, a0 + 0.12)}Z`} fill={CR} />; }) : Array.from({length: 4}, (_, k) => <circle key={k} cx={Math.cos((k * TAU) / 4) * r * 0.55} cy={Math.sin((k * TAU) / 4) * r * 0.55} r={r * 0.14} fill={CR} />)}</g>
              <circle r={r * 0.2} fill={CR} /><circle r={r * 0.11} fill={g.c === BK ? RD : BK} /></g>
          );
        })}
        {/* rantai */}
        {Array.from({length: N}, (_, i) => { const a = at((i + off) * STEP), b = at((i + 1 + off) * STEP), o = i % 2; return <g key={i} transform={`translate(${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2}) rotate(${(Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI})`}><path d={`M${-STEP / 2 - 11} 0A11.500 11.500 0 0 1 ${-STEP / 2 + 6} -10Q0 -4 ${STEP / 2 - 6} -10A11.500 11.500 0 1 1 ${STEP / 2 - 6} 10Q0 4 ${-STEP / 2 + 6} 10A11.500 11.500 0 0 1 ${-STEP / 2 - 11} 0Z`} fill={o ? BK : '#5b5552'} /></g>; })}
        {Array.from({length: N}, (_, i) => { const a = at((i + off) * STEP); return <circle key={i} cx={a[0]} cy={a[1]} r={5} fill={CR} />; })}
        <circle cx={1660} cy={210} r={92} fill="none" stroke={BK} strokeWidth={5} strokeDasharray="14 14.900" transform={`rotate(${t * 90} 1660 210)`} opacity={0.35 + 0.05 * wave(t, 1)} />
      </svg>
    </AbsoluteFill>
  );
};
