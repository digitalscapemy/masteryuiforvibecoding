import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Makro gear besi tuang dalam badan pengirik lama. Gigi bertaut betul: nisbah gigi 36:18:24:12, modul sama. */
const M = 17; // modul: jejari pic = gigi * M / 2
const gear = (n: number) => {
  const R = (n * M) / 2, a = TAU / n; let d = '';
  for (let i = 0; i < n; i++) {
    const p = (f: number, r: number) => `${(Math.sin((i + f) * a) * r).toFixed(1)} ${(-Math.cos((i + f) * a) * r).toFixed(1)}`;
    d += `${i ? 'L' : 'M'}${p(-0.29, R - M * 1.15)}L${p(-0.25, R - 4)}L${p(-0.13, R + M * 0.92)}L${p(0.13, R + M * 0.92)}L${p(0.25, R - 4)}L${p(0.29, R - M * 1.15)}`;
  }
  return d + 'Z';
};
type G = {x: number; y: number; n: number; dir: number; ph: number; m: string; sp: number; z: number};
const at = (g: G, n: number, ang: number, m: string, sp: number): G => {
  const d = ((g.n + n) * M) / 2, r = (ang * Math.PI) / 180;
  // gigi anak masuk celah gigi induk pada titik sentuh
  const pa = ((ang - g.ph) * g.n) / 360, ph = ang + 180 - ((0.5 - pa) * 360) / n;
  return {x: g.x + Math.sin(r) * d, y: g.y - Math.cos(r) * d, n, dir: (-g.dir * g.n) / n, ph, m, sp, z: 1};
};
const A: G = {x: 1370, y: 560, n: 48, dir: 1, ph: 0, m: 'iron', sp: 6, z: 1};
const B = at(A, 24, -68, 'brass', 0), C = at(A, 16, 28, 'brass', 0), D = at(B, 36, -150, 'iron', 5), E = at(A, 24, 150, 'steel', 0);

const Gear: React.FC<{g: G; t: number}> = ({g, t}) => {
  const R = (g.n * M) / 2, hub = R * (g.sp ? 0.2 : 0.3), holes = g.sp;
  const rot = g.ph + g.dir * 90 * t, sp = g.n === 36 ? 6 : 8; // A 90° setiap loop; jejari ikut simetri
  const id = `g252${g.n}${Math.round(g.x)}`, col = {iron: ['#8d7f75', '#51473f', '#7c6d61'], brass: ['#f7ce72', '#b57a26', '#e2a748'], steel: ['#d5dbe0', '#6a7178', '#a9b0b6']}[g.m]!;
  return (
    <g transform={`translate(${g.x} ${g.y})`}>
      <linearGradient id={id} gradientUnits="userSpaceOnUse" x1={-R * 0.8} y1={-R * 0.8} x2={R * 0.8} y2={R * 0.8} gradientTransform={`rotate(${-rot})`}>{col.map((c, i) => <stop key={i} offset={i / 2} stopColor={c} />)}</linearGradient>
      <g transform={`translate(16 22) rotate(${rot})`}><path d={gear(g.n)} fill="#000" opacity={0.5} /></g>
      <g transform={`rotate(${rot})`}>
        <path d={gear(g.n)} fill={`url(#${id})`} stroke="#0c0a09" strokeWidth={3} />
        <circle r={R - M * 2.1} fill="none" stroke="#000" strokeOpacity={0.45} strokeWidth={6} /><circle r={R - M * 2.5} fill="none" stroke="#fff" strokeOpacity={0.16} strokeWidth={2.5} />
        {holes ? Array.from({length: sp}, (_, i) => {
          const a0 = -128 / sp, a1 = 128 / sp, r0 = R * 0.34, r1 = R * 0.76, q = (a: number, r: number) => `${Math.sin((a * Math.PI) / 180) * r} ${-Math.cos((a * Math.PI) / 180) * r}`;
          return <path key={i} transform={`rotate(${(i * 360) / sp})`} d={`M${q(a0 * 0.75, r0)}L${q(a0, r1)}A${r1} ${r1} 0 0 1 ${q(a1, r1)}L${q(a1 * 0.75, r0)}A${r0} ${r0} 0 0 0 ${q(a0 * 0.75, r0)}Z`} fill="#0b0908" stroke="#5d5148" strokeWidth={5} strokeLinejoin="round" />;
        }) : Array.from({length: 8}, (_, i) => <circle key={i} transform={`rotate(${i * 45})`} cy={-R * 0.6} r={R * 0.1} fill="#140e08" stroke="#00000066" strokeWidth={4} />)}
      </g>
      {/* kilat tetap: cahaya tak ikut pusing */}
      <circle r={R - M * 1.2} fill="url(#sh252)" />
      <circle r={hub} fill={`url(#${g.m}252)`} stroke="#0c0a09" strokeWidth={4} />
      <circle r={hub * 0.62} fill="#1d1815" /><circle r={hub * 0.5} fill="url(#steel252)" />
      <g transform={`rotate(${rot})`}>{Array.from({length: sp}, (_, i) => <circle key={i} cy={-hub * 0.8} r={hub * 0.08} fill="#17110d" transform={`rotate(${(i * 360) / sp})`} />)}<path d={Array.from({length: sp}, (_, i) => { const a = (i * TAU) / sp; return `${i ? 'L' : 'M'}${Math.sin(a) * hub * 0.32} ${-Math.cos(a) * hub * 0.32}`; }).join('') + 'Z'} fill="#3b342e" /></g>
    </g>
  );
};
const r0 = mulberry32(252);
const DUST = Array.from({length: 46}, () => ({x: r0() * W, y: r0() * H, s: 1 + r0() * 3, p: r0(), k: 1 + Math.floor(r0() * 2)}));
const SCR = Array.from({length: 90}, () => ({x: r0() * W, y: r0() * H, l: 30 + r0() * 180, o: r0() * 0.09}));

export const F252IronGears: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#15110f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="iron252" gradientUnits="userSpaceOnUse" x1="-300" y1="-300" x2="300" y2="300"><stop offset="0" stopColor="#8d7f75" /><stop offset=".5" stopColor="#51473f" /><stop offset="1" stopColor="#7c6d61" /></linearGradient>
          <linearGradient id="brass252" gradientUnits="userSpaceOnUse" x1="-150" y1="-150" x2="150" y2="150"><stop offset="0" stopColor="#f7ce72" /><stop offset=".45" stopColor="#b57a26" /><stop offset="1" stopColor="#e2a748" /></linearGradient>
          <linearGradient id="steel252" gradientUnits="userSpaceOnUse" x1="-150" y1="-150" x2="150" y2="150"><stop offset="0" stopColor="#d5dbe0" /><stop offset=".5" stopColor="#6a7178" /><stop offset="1" stopColor="#a9b0b6" /></linearGradient>
          <linearGradient id="sh252" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe2b0" stopOpacity=".38" /><stop offset=".4" stopColor="#ffe2b0" stopOpacity="0" /><stop offset=".62" stopColor="#000" stopOpacity=".12" /><stop offset="1" stopColor="#000" stopOpacity=".6" /></linearGradient>
          <linearGradient id="pl252" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4a3d35" /><stop offset=".5" stopColor="#2a221e" /><stop offset="1" stopColor="#120e0c" /></linearGradient>
          <linearGradient id="fd252" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#17110e" stopOpacity=".93" /><stop offset=".3" stopColor="#17110e" stopOpacity=".72" /><stop offset=".52" stopColor="#17110e" stopOpacity="0" /></linearGradient>
          <radialGradient id="li252" cx=".72" cy=".25" r=".7"><stop offset="0" stopColor="#ffb45a" stopOpacity=".3" /><stop offset="1" stopColor="#ffb45a" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#pl252)" />
        {SCR.map((s, i) => <path key={i} d={`M${s.x} ${s.y}l${s.l} ${-s.l * 0.4}`} stroke="#fff" strokeWidth={1.5} opacity={s.o} />)}
        <Gear g={D} t={t} /><Gear g={E} t={t} /><Gear g={C} t={t} /><Gear g={A} t={t} /><Gear g={B} t={t} />
        <rect width={W} height={H} fill="url(#fd252)" /><rect width={W} height={H} fill="url(#li252)" opacity={0.85 + 0.15 * wave(t, 2)} />
        {[[60, 60], [60, 1020], [600, 60]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><circle r={26} fill="#0c0907" /><circle r={21} fill="#6b5a4d" /><path d="M-13 -9L13 9" stroke="#1a1410" strokeWidth={7} /></g>)}
        {DUST.map((d, i) => <circle key={i} cx={d.x + wave(t, d.k, d.p) * 30} cy={d.y + wave(t, 1, d.p * 2) * 40} r={d.s} fill="#ffcf8a" opacity={0.18 + 0.16 * wave(t, 2, d.p * 5)} />)}
      </svg>
    </AbsoluteFill>
  );
};
