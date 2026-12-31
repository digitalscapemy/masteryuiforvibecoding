import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kulit kayu manis menggulung dari kedua-dua hujung, gaya ukiran kayu (garis tebal nipis ikut cahaya). */
const INK = '#3a1a0e', PAPER = '#f3e3c3', D = [330, -190];
const roll = (c: number) => {
  const n = 74, L = 520, ds = L / n, half: number[][] = [[0, 0, 0]];
  let x = 0, y = 0, a = 0.05;
  const s0 = L * (0.86 - 0.8 * c);
  for (let i = 1; i <= n; i++) {
    const s = i * ds, k = s > s0 ? 0.0085 + (s - s0) * 0.000032 : 0.0007;
    a += k * ds; x += Math.cos(a) * ds; y -= Math.sin(a) * ds; half.push([x, y, a]);
  }
  return [...half.slice(1).reverse().map(([p, q, r]) => [-p, q, Math.PI - r]), ...half];
};
const Bark: React.FC<{c: number}> = ({c}) => {
  const P = roll(c), q = P.slice(1).map((b, i) => {
    const a = P[i], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = dy / l, ny = -dx / l;
    const front = nx * D[0] + ny * D[1] > 0; // sisi yang menghadap kita
    const f = front ? 1 : -1, lit = Math.max(0, (nx * f * -0.55 + ny * f * -0.83) * 0.5 + 0.5);
    return {a, b, front, lit, i, k: (a[0] + b[0]) * D[0] + (a[1] + b[1]) * D[1]};
  }).sort((u, v) => u.k - v.k);
  return (
    <g strokeLinecap="round">
      {q.map(({a, b, front, lit, i}) => {
        const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, j = Math.sin(i * 12.9) * 0.5 + 0.5, j2 = Math.sin(i * 7.3 + 2) * 0.5 + 0.5;
        return (
          <g key={i}>
            <path d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}l${D[0]} ${D[1]}L${a[0] + D[0]} ${a[1] + D[1]}Z`} fill={front ? '#b9642c' : '#d98d4c'} stroke={front ? '#b9642c' : '#d98d4c'} strokeWidth={1.5} />
            <path d={`M${mx + D[0] * 0.03 * j} ${my + D[1] * 0.03 * j}l${D[0] * (0.4 + 0.1 * j2)} ${D[1] * (0.4 + 0.1 * j2)}M${mx + D[0] * (0.52 + 0.08 * j2)} ${my + D[1] * (0.52 + 0.08 * j2)}L${mx + D[0] * (0.99 - 0.05 * j)} ${my + D[1] * (0.99 - 0.05 * j)}`} stroke={INK} strokeWidth={Math.max(0.7, (1 - lit) * 7.4 * (0.75 + 0.5 * j))} />
            {i % 5 === 0 && lit > 0.45 && <path d={`M${mx + D[0] * 0.2} ${my + D[1] * 0.2}l${D[0] * 0.5} ${D[1] * 0.5}`} stroke="#ffd9a0" strokeWidth={2.6} />}
            <path d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`} stroke={INK} strokeWidth={13} /><path d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`} stroke="#efb277" strokeWidth={5.5} />
          </g>
        );
      })}
    </g>
  );
};
const spokes = (() => { const r = mulberry32(4); return Array.from({length: 120}, (_, i) => ({a: (i / 120) * 360, r1: 560 + r() * 60, l: 200 + r() * 620, w: 3 + r() * 5})); })();
const cuts = (() => { const r = mulberry32(6); return Array.from({length: 170}, () => ({x: r() * W, y: 668 + r() * 400, l: 60 + r() * 260, w: 2 + r() * 6})); })();
const chips = (() => { const r = mulberry32(26); return Array.from({length: 16}, () => ({x: 380 + r() * 1300, y: 920 + r() * 90, s: 0.6 + r() * 0.9, a: r() * 360, p: r()})); })();
const Quill: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`} strokeLinecap="round">
    <path d="M0 -42L420 -126A42 42 0 0 1 420 -42L0 42Z" fill="#b9642c" stroke={INK} strokeWidth={7} />
    {[-26, -8, 8, 20, 30].map((k, i) => <path key={i} d={`M${20 + i * 8} ${k}L${400 - i * 20} ${k - 78 + i * 3}`} stroke={i ? INK : '#ffd9a0'} strokeWidth={2 + i * 1.5} />)}
    <circle r={42} fill="#efb277" stroke={INK} strokeWidth={7} /><path d="M-4 0C-4 -10 12 -10 12 2C12 18 -18 18 -18 -2C-18 -26 26 -26 26 4" fill="none" stroke={INK} strokeWidth={7} />
  </g>
);

export const F156CinnamonScroll: React.FC = () => {
  const t = useT(), c = 0.5 + 0.5 * Math.cos(TAU * t), e = c * c * (3 - 2 * c);
  return (
    <AbsoluteFill style={{background: PAPER}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="pg" cx="0.5" cy="0.5" r="0.8"><stop offset="0" stopColor="#fbf0d6" /><stop offset="0.7" stopColor={PAPER} /><stop offset="1" stopColor="#dcbf90" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#pg)" />
        <g transform={`translate(960 800) rotate(${t * 9})`} stroke="#d9a868" strokeLinecap="round">{spokes.map((s, i) => <path key={i} transform={`rotate(${s.a})`} d={`M${spokes[i % 3].r1} 0h${spokes[i % 3].l}`} strokeWidth={spokes[i % 3].w} opacity={0.5} />)}</g>
        <path d="M0 650C300 638 700 658 1100 646C1500 636 1700 654 1920 644V1080H0Z" fill="#8f4a22" /><path d="M0 650C300 638 700 658 1100 646C1500 636 1700 654 1920 644" stroke={INK} strokeWidth={10} fill="none" />
        {cuts.map((k, i) => <path key={i} d={`M${k.x} ${k.y}q${k.l / 2} ${-k.w} ${k.l} 0q${-k.l / 2} ${k.w} ${-k.l} 0Z`} fill={i % 3 ? INK : '#d98d4c'} opacity={i % 3 ? 0.85 : 0.9} />)}
        <g transform="translate(40 60)"><path d="M1290 812L1760 716L1880 730L1440 820Z" fill={INK} opacity={0.85} /><Quill x={1390} y={770} /><Quill x={1290} y={770} /><Quill x={1330} y={690} />
        <path d="M1494 604C1520 640 1530 720 1524 800M1512 600C1540 640 1550 720 1544 794" stroke={INK} strokeWidth={9} fill="none" /><path d="M1494 604C1520 640 1530 720 1524 800M1512 600C1540 640 1550 720 1544 794" stroke="#f0d6a0" strokeWidth={4} fill="none" strokeDasharray="9 5" /></g>
        <g transform="translate(560 880) scale(0.94)">
          <path d={`M${-300 + e * 170} -6C-200 26 ${200 - e * 40} 30 ${420 - e * 190} 8L${800 - e * 200} -196L300 -196Z`} fill={INK} opacity={0.85} />
          <Bark c={e} />
        </g>
        {chips.map((k, i) => <g key={i} transform={`translate(${k.x} ${k.y}) rotate(${k.a + wave(t, 1, k.p) * 16}) scale(${k.s})`}><path d="M-26 0C-20 -22 10 -26 26 -8C14 -12 -2 -6 -8 12Z" fill="#efb277" stroke={INK} strokeWidth={5} strokeLinejoin="round" /></g>)}
        <path d="M34 34H1886V1046H34Z" fill="none" stroke={INK} strokeWidth={9} /><path d="M52 52H1868V1028H52Z" fill="none" stroke={INK} strokeWidth={3} />
      </svg>
    </AbsoluteFill>
  );
};
