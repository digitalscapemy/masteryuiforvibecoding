import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Ladam kuda emas pejal berputar 3D sebenar (dinding + muka dikira setiap frame), paku ladam mengorbit, semanggi di kaki. */
type V = [number, number, number];
const CX = 1310, CY = 470, D = 34, N = 96, TILT = 0.2;
const arc = (u: number, off: number): [number, number] => {
  const a = u * 2.62, k = 1 - 0.1 * u ** 6, x = Math.sin(a) * 262 * k, y = Math.cos(a) * 292, l = Math.hypot(Math.sin(a) / 262, Math.cos(a) / 292);
  return [x + (Math.sin(a) / 262 / l) * off, y + (Math.cos(a) / 292 / l) * off];
};
const wid = (u: number) => 62 - 16 * Math.abs(u) ** 2.4;
const U = Array.from({length: N + 1}, (_, i) => -1 + (2 * i) / N);
const OUT: [number, number][] = [...U.map((u) => arc(u, wid(u))), ...[...U].reverse().map((u) => arc(u, -wid(u)))];
const GROOVE: [number, number][] = [...U.filter((u) => Math.abs(u) < 0.8).map((u) => arc(u, 20)), ...[...U].reverse().filter((u) => Math.abs(u) < 0.8).map((u) => arc(u, -2))];
const HOLES = [-0.7, -0.54, -0.38, -0.22, 0.22, 0.38, 0.54, 0.7].map((u) => { const p = arc(u, 9), q = arc(u + 0.02, 9), l = Math.hypot(q[0] - p[0], q[1] - p[1]), e = [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; return [[-15, -8], [15, -8], [15, 8], [-15, 8]].map(([a, b]) => [p[0] + e[0] * a - e[1] * b, p[1] + e[1] * a + e[0] * b] as [number, number]); });
const rot = ([x, y, z]: V, th: number): V => { const X = x * Math.cos(th) + z * Math.sin(th), Z = -x * Math.sin(th) + z * Math.cos(th); return [X, y * Math.cos(TILT) - Z * Math.sin(TILT), y * Math.sin(TILT) + Z * Math.cos(TILT)]; };
const pj = (v: V): string => { const s = 1500 / (1500 - v[2]); return `${(v[0] * s).toFixed(1)} ${(v[1] * s).toFixed(1)}`; };
const ramp = ['#4a2206', '#8a4a0e', '#c98419', '#f2b93a', '#ffe08a', '#fff8dc'].map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)));
const gold = (v: number) => { const x = Math.max(0, Math.min(0.9999, v)) * 5, i = Math.floor(x), f = x - i; return `rgb(${ramp[i].map((c, k) => Math.round(c + (ramp[i + 1][k] - c) * f))})`; };
const LL = Math.hypot(-0.5, -0.65, 0.6), L: V = [-0.5 / LL, -0.65 / LL, 0.6 / LL];
const lit = (n: V) => { const d = n[0] * L[0] + n[1] * L[1] + n[2] * L[2]; return 0.24 + 0.42 * Math.max(0, d) + 0.5 * Math.max(0, d) ** 14 + 0.12 * Math.max(0, n[0]); };

const Shoe: React.FC<{th: number}> = ({th}) => {
  const side = Math.cos(th) * 1 >= 0 ? 1 : -1, fn = rot([0, 0, side], th);
  // muka depan mesti menghadap kamera walaupun condong
  const s = fn[2] >= 0 ? side : -side, n = rot([0, 0, s], th), f = lit(n), pl = (p: [number, number][], z = D * s) => 'M' + p.map((q) => pj(rot([q[0], q[1], z], th))).join('L') + 'Z';
  const walls = OUT.map((p, i) => {
    const q = OUT[(i + 1) % OUT.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, m = rot([-(q[1] - p[1]) / l, (q[0] - p[0]) / l, 0], th);
    return {z: rot([(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, 0], th)[2], m, d: 'M' + [[p, -D], [q, -D], [q, D], [p, D]].map(([a, z]) => pj(rot([(a as number[])[0], (a as number[])[1], z as number], th))).join('L') + 'Z'};
  }).filter((w) => w.m[2] > 0).sort((a, b) => a.z - b.z);
  const g = Math.sin(th) * 520 * s;
  return (
    <g>
      <defs><linearGradient id="fc" gradientUnits="userSpaceOnUse" x1={-420 + g} y1={-420} x2={420 + g} y2={420}>{[[0, -0.2], [0.24, 0.02], [0.42, 0.3], [0.5, 0.42], [0.58, 0.22], [0.78, 0], [1, -0.2]].map(([o, v]) => <stop key={o} offset={o} stopColor={gold(f + v)} />)}</linearGradient></defs>
      {walls.map((w, i) => { const c = gold(lit(w.m)); return <path key={i} d={w.d} fill={c} stroke={c} strokeWidth={1.2} />; })}
      <path d={pl(OUT)} fill="url(#fc)" stroke={gold(f + 0.34)} strokeWidth={4} strokeLinejoin="round" />
      <path d={pl(GROOVE)} fill={gold(f - 0.3)} stroke={gold(f - 0.42)} strokeWidth={3} />
      {HOLES.map((h, i) => <path key={i} d={pl(h)} fill="#1c0d02" stroke={gold(f + 0.2)} strokeWidth={2.5} />)}
    </g>
  );
};
const NAILS = Array.from({length: 10}, (_, i) => ({a: i / 10, y: [0, 60, -50, 30, -80][i % 5], k: 1 + (i % 2), ph: (i * 0.37) % 1}));
const Nail: React.FC<{t: number; q: (typeof NAILS)[0]}> = ({t, q}) => {
  const a = TAU * (q.a - t), z = Math.cos(a), x = Math.sin(a) * 500, y = z * 120 + q.y + wave(t, 2, q.ph) * 16, sp = Math.cos(TAU * (t * q.k * 2 + q.ph)), w = 6 + 10 * Math.abs(sp);
  return <g transform={`translate(${x} ${y}) scale(${0.86 + z * 0.3}) rotate(${-24 + wave(t, q.k, q.ph) * 34})`}><path d={`M${-w * 1.25} -74L${w * 1.25} -74L${w * 0.8} -48L${w * 0.62} 40L0 84L${-w * 0.62} 40L${-w * 0.8} -48Z`} fill="#8fa3a6" stroke="#4e6266" strokeWidth={2.5} strokeLinejoin="round" /><path d={`M${-w * 1.25} -74L0 -74L0 84L${-w * 0.62} 40L${-w * 0.8} -48Z`} fill={sp > 0 ? '#eef6f4' : '#c0d0d0'} /></g>;
};
const r = mulberry32(720);
const LEAF = 'M0 0C-14 -22 -58 -30 -56 -64C-54 -92 -16 -94 0 -68C16 -94 54 -92 56 -64C58 -30 14 -22 0 0Z';
const CLO = [0, 1, 2].flatMap((k) => Array.from({length: [17, 13, 9][k]}, (_, i) => ({k, x: (i + 0.2 + r() * 0.6) * (W / [17, 13, 9][k]), y: [958, 1006, 1062][k] - r() * [70, 60, 46][k], s: [0.62, 0.86, 1.2][k] * (0.85 + r() * 0.3), a: r() * 90, four: r() > 0.35, ph: r() * 0.25})));
const COL = [['#0f5a42', '#1b7553'], ['#147a50', '#2a9c68'], ['#1f9a5c', '#4cc77e']];

export const F072HorseshoeSpin: React.FC = () => {
  const t = useT(), th = TAU * t + 0.35;
  return (
    <AbsoluteFill style={{background: '#0b3b34'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" gradientUnits="userSpaceOnUse" cx={CX} cy={CY} r="1350"><stop offset="0" stopColor="#1f8a6c" /><stop offset="0.4" stopColor="#12604f" /><stop offset="1" stopColor="#072a29" /></radialGradient>
          <linearGradient id="gd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c4a3a" /><stop offset="1" stopColor="#06302a" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* gema ladam di belakang: jalur mengembang keluar */}
        {Array.from({length: 7}, (_, i) => { const p = (t * 2 + i) / 7 % 1, s = 0.9 + p * 2.9; return <path key={i} transform={`translate(${CX} ${CY}) scale(${s})`} d={'M' + U.map((u) => arc(u, 0).map((v) => v.toFixed(1)).join(' ')).join('L')} fill="none" stroke="#7fe0b4" strokeWidth={26 / s} strokeLinecap="round" opacity={0.17 * Math.sin(p * Math.PI)} />; })}
        <path d={`M0 930Q500 880 1000 916T${W} 896V${H}H0Z`} fill="url(#gd)" />
        <ellipse cx={CX} cy={934} rx={120 + 190 * Math.abs(Math.cos(th))} ry={26} fill="#03201c" opacity={0.6} />
        <g transform={`translate(${CX} ${CY + wave(t, 2) * 12})`}>
          {NAILS.filter((q) => Math.cos(TAU * (q.a - t)) < 0).map((q) => <Nail key={q.a} t={t} q={q} />)}
          <Shoe th={th} />
          {NAILS.filter((q) => Math.cos(TAU * (q.a - t)) >= 0).map((q) => <Nail key={q.a} t={t} q={q} />)}
        </g>
        {CLO.map((c, i) => { const sw = wave(t, 2, -c.x / 1500 + c.ph) * 9, n = c.four ? 4 : 3; return (
          <g key={i} transform={`translate(${c.x} ${c.y + 150}) rotate(${sw})`}><path d="M0 40Q8 -70 0 -150" stroke={COL[c.k][0]} strokeWidth={8 * c.s} fill="none" />
            <g transform={`translate(0 -150) scale(${c.s} ${c.s * 0.8}) rotate(${c.a + sw})`}>{Array.from({length: n}, (_, j) => <g key={j} transform={`rotate(${(j * 360) / n})`}><path d={LEAF} fill={COL[c.k][1]} stroke={['#083a2e', '#0a4a36', '#0d5a3c'][c.k]} strokeWidth={6} /><path d="M-34 -52Q0 -34 34 -52" stroke="#d9ffe2" strokeWidth={6} fill="none" opacity={0.42} strokeLinecap="round" /></g>)}</g></g>); })}
        {/* percik emas naik */}
        {Array.from({length: 44}, (_, i) => { const p = (t * (1 + (i % 2)) + i * 0.137) % 1, x = 520 + ((i * 331) % 1400) + wave(t, 2, i * 0.3) * 20; return <circle key={i} cx={x} cy={960 - p * 900} r={2 + (i % 4)} fill="#ffe08a" opacity={Math.sin(p * Math.PI) * (0.4 + 0.4 * Math.abs(wave(t, 3, i * 0.21)))} />; })}
      </svg>
    </AbsoluteFill>
  );
};
