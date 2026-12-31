import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Orrery loyang di atas meja baldu: lengan bertingkat membawa planet mengelilingi mentari kaca, pandangan 3/4. */
const CX = 1060, CY = 640, K = 0.46;
const ARMS = [
  {r: 170, z: 250, n: 3, s: 20, c: ['#fff0d8', '#c98a5a', '#4a2210'], p: 0.1},
  {r: 262, z: 215, n: 2, s: 30, c: ['#fff6d0', '#e0b04a', '#5e3a0c'], p: 0.55},
  {r: 370, z: 178, n: 1, s: 36, c: ['#c9fbff', '#2f8fb8', '#0a2748'], p: 0.3, moon: true},
  {r: 480, z: 140, n: 1, s: 28, c: ['#ffd3b0', '#c84b2c', '#43100a'], p: 0.78},
  {r: 620, z: 100, n: -1, s: 56, c: ['#fff1da', '#d9a57a', '#4f2c1a'], p: 0.05, ring: true},
];
const P = (r: number, a: number, z: number) => ({x: CX + r * Math.cos(a), y: CY + r * K * Math.sin(a) - z, d: Math.sin(a)});
const rn = mulberry32(3);
const NAP = Array.from({length: 240}, () => ({x: rn() * W, y: 380 + rn() * 700, l: 10 + rn() * 40, o: rn() * 0.12}));
const SCAT = Array.from({length: 26}, () => ({x: rn() * W, y: rn() * 420, s: 6 + rn() * 24, p: rn(), o: 0.04 + rn() * 0.12}));

export const M266OrreryTable: React.FC = () => {
  const t = useT();
  const items = ARMS.map((q, i) => ({...q, i, a: TAU * (q.n * t + q.p)})), g = 0.95 + 0.05 * wave(t, 2);
  const teeth = (n: number, r: number, h: number, a: number, z: number) => { let d = ''; for (let i = 0; i < n; i++) for (const [u, q] of [[0, r], [0.25, r + h], [0.5, r + h], [0.75, r]]) { const b = TAU * ((i + u) / n) + a, p = P(q, b, z); d += `${d ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`; } return d + 'Z'; };
  const Gear = ({n, r, z, a, h = 9}: {n: number; r: number; z: number; a: number; h?: number}) => <g><path d={teeth(n, r, h, a, z - 11)} fill="#4a2c0a" /><path d={teeth(n, r, h, a, z)} fill="url(#gt)" stroke="#6b430f" strokeWidth={1.5} /><ellipse cx={CX} cy={CY - z} rx={r * 0.8} ry={r * 0.8 * K} fill="none" stroke="#fff0bd" strokeWidth={2} opacity={0.5} />{Array.from({length: 6}, (_, i) => { const p = P(r * 0.55, a + (i * TAU) / 6, z); return <ellipse key={i} cx={p.x} cy={p.y} rx={r * 0.17} ry={r * 0.17 * K} fill="#3a2208" />; })}</g>;
  const Arm = ({q}: {q: (typeof items)[0]}) => {
    const e = P(q.r, q.a, q.z), b = P(0, 0, q.z), tl = P(-90, q.a, q.z), top = e.y - 62 - q.s, sp = (t * 360 * (q.i + 2)) % 360;
    const mo = q.moon ? {x: 66 * Math.cos(TAU * 6 * t), y: 66 * K * Math.sin(TAU * 6 * t), d: Math.sin(TAU * 6 * t)} : null;
    return <g>
      <path d={`M${tl.x} ${tl.y}L${e.x} ${e.y}`} stroke="#3f2507" strokeWidth={13} strokeLinecap="round" /><path d={`M${tl.x} ${tl.y - 2}L${e.x} ${e.y - 2}`} stroke="#d7a044" strokeWidth={8} strokeLinecap="round" /><path d={`M${tl.x} ${tl.y - 4}L${e.x} ${e.y - 4}`} stroke="#fff0bd" strokeWidth={2} opacity={0.8} /><ellipse cx={tl.x} cy={tl.y} rx={17} ry={12} fill="url(#kn)" /><ellipse cx={b.x} cy={b.y} rx={26} ry={13} fill="url(#kn)" />
      <path d={`M${e.x} ${e.y}V${top + q.s}`} stroke="#4a2c0a" strokeWidth={9} /><path d={`M${e.x - 1} ${e.y}V${top + q.s}`} stroke="#ffe09a" strokeWidth={3} /><ellipse cx={e.x} cy={e.y} rx={13} ry={8} fill="url(#kn)" />
      {mo && <ellipse cx={e.x} cy={top} rx={66} ry={66 * K} fill="none" stroke="#c98f3a" strokeWidth={3} />}{mo && mo.d < 0 && <circle cx={e.x + mo.x} cy={top + mo.y} r={10} fill="#f2ead8" />}
      {q.ring && <path d={`M${e.x - 106} ${top}A106 32 0 0 1 ${e.x + 106} ${top}`} transform={`rotate(-16 ${e.x} ${top})`} fill="none" stroke="#e9c78c" strokeWidth={13} opacity={0.9} />}
      <circle cx={e.x} cy={top} r={q.s} fill={`url(#p${q.i})`} /><g clipPath={`circle(${q.s}px at ${e.x}px ${top}px)`} opacity={0.35}>{[0, 1, 2, 3].map((k) => <ellipse key={k} cx={e.x + (((sp / 360 + k / 4) % 1) - 0.5) * q.s * 3.2} cy={top + (k % 2 ? 0.3 : -0.25) * q.s} rx={q.s * 0.42} ry={q.s * 0.2} fill={q.c[2]} />)}</g><ellipse cx={e.x - q.s * 0.35} cy={top - q.s * 0.42} rx={q.s * 0.28} ry={q.s * 0.17} fill="#fff" opacity={0.7} transform={`rotate(-30 ${e.x} ${top})`} />
      {q.ring && <path d={`M${e.x - 106} ${top}A106 32 0 0 0 ${e.x + 106} ${top}`} transform={`rotate(-16 ${e.x} ${top})`} fill="none" stroke="#fbe0a8" strokeWidth={13} opacity={0.95} />}
      {mo && mo.d >= 0 && <circle cx={e.x + mo.x} cy={top + mo.y} r={11} fill="#fff8e8" />}
    </g>;
  };
  return (
    <AbsoluteFill style={{background: '#2a0912'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="wl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a060d" /><stop offset="1" stopColor="#4a1220" /></linearGradient>
          <radialGradient id="tb" gradientUnits="userSpaceOnUse" cx={CX} cy={620} r={1150} gradientTransform="translate(0 260) scale(1 0.58)"><stop offset="0" stopColor="#b8323f" /><stop offset="0.4" stopColor="#7c1828" /><stop offset="1" stopColor="#23070e" /></radialGradient>
          <radialGradient id="kn" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff3c4" /><stop offset="0.45" stopColor="#d59b3e" /><stop offset="1" stopColor="#4a2907" /></radialGradient>
          <linearGradient id="gt" x1="0" y1="0" x2="1" y2="0.4"><stop offset="0" stopColor="#a8711f" /><stop offset="0.35" stopColor="#ffe49c" /><stop offset="0.6" stopColor="#c78b33" /><stop offset="1" stopColor="#6b430f" /></linearGradient>
          <linearGradient id="cy" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#4a2907" /><stop offset="0.35" stopColor="#ffe8a8" /><stop offset="0.6" stopColor="#b67a26" /><stop offset="1" stopColor="#3a1f05" /></linearGradient>
          <radialGradient id="sg"><stop offset="0" stopColor="#ffd27a" stopOpacity="0.75" /><stop offset="0.35" stopColor="#ff9f3f" stopOpacity="0.25" /><stop offset="1" stopColor="#ff9f3f" stopOpacity="0" /></radialGradient>
          <radialGradient id="su" cx="0.42" cy="0.38" r="0.7"><stop offset="0" stopColor="#fffdf0" /><stop offset="0.5" stopColor="#ffd45e" /><stop offset="1" stopColor="#e07a1a" /></radialGradient>
          <radialGradient id="ss"><stop offset="0" stopColor="#14030a" stopOpacity="0.8" /><stop offset="1" stopColor="#14030a" stopOpacity="0" /></radialGradient>
          {ARMS.map((q, i) => <radialGradient key={i} id={`p${i}`} cx="0.36" cy="0.3" r="0.82"><stop offset="0" stopColor={q.c[0]} /><stop offset="0.4" stopColor={q.c[1]} /><stop offset="1" stopColor={q.c[2]} /></radialGradient>)}
        </defs>
        <rect width={W} height={400} fill="url(#wl)" />{SCAT.map((q, i) => <circle key={i} cx={q.x} cy={q.y} r={q.s} fill="#ffb36b" opacity={q.o * (0.75 + 0.25 * wave(t, 1, q.p))} />)}
        <path d="M0 372C500 352 1400 352 1920 372V1080H0Z" fill="url(#tb)" />{NAP.map((q, i) => <path key={i} d={`M${q.x} ${q.y}q${q.l / 2} -4 ${q.l} 0`} stroke="#ff9aa0" strokeWidth={2} opacity={q.o} fill="none" />)}
        {/* rajah orbit bersulam emas atas baldu */}
        {ARMS.map((q) => <ellipse key={q.r} cx={CX} cy={CY + 42} rx={q.r} ry={q.r * K} fill="none" stroke="#e7b75e" strokeWidth={3} strokeDasharray="14 7" opacity={0.5} />)}
        {Array.from({length: 24}, (_, i) => { const p = P(720, (i * TAU) / 24, -42); return <path key={i} transform={`translate(${p.x} ${p.y}) scale(1 0.55)`} d="M0 -24L7 -7L24 0L7 7L0 24L-7 7L-24 0L-7 -7Z" fill="#e7b75e" opacity={0.65} />; })}
        {items.map((q) => { const p = P(q.r, q.a, -42); return <ellipse key={q.i} cx={p.x + 26} cy={p.y + 6} rx={q.s * 1.6 + 12} ry={(q.s * 1.6 + 12) * 0.42} fill="url(#ss)" />; })}
        <ellipse cx={CX + 20} cy={CY + 56} rx={260} ry={96} fill="url(#ss)" />
        {/* tapak */}
        <path d={`M${CX - 180} ${CY + 20}V${CY + 46}A180 78 0 0 0 ${CX + 180} ${CY + 46}V${CY + 20}Z`} fill="url(#cy)" /><ellipse cx={CX} cy={CY + 20} rx={180} ry={78} fill="url(#gt)" /><ellipse cx={CX} cy={CY + 20} rx={150} ry={64} fill="none" stroke="#5a350a" strokeWidth={3} />{Array.from({length: 16}, (_, i) => { const p = P(165, (i * TAU) / 16, -20); return <circle key={i} cx={p.x} cy={p.y} r={5} fill="#7c1828" stroke="#fff0bd" strokeWidth={1.6} />; })}
        <Gear n={36} r={120} z={14} a={(t * TAU) / 1} /><path d={`M${CX - 24} ${CY - 14}V${CY - 90}H${CX + 24}V${CY - 14}Z`} fill="url(#cy)" /><Gear n={28} r={88} z={56} a={-t * TAU} h={8} />
        {items.filter((q) => Math.sin(q.a) < 0).sort((p, q) => Math.sin(p.a) * p.r - Math.sin(q.a) * q.r).map((q) => <Arm key={q.i} q={q} />)}
        <path d={`M${CX - 12} ${CY - 50}V${CY - 330}H${CX + 12}V${CY - 50}Z`} fill="url(#cy)" />{[100, 140, 178, 215, 250].map((z) => <g key={z}><ellipse cx={CX} cy={CY - z + 4} rx={24} ry={11} fill="#4a2907" /><ellipse cx={CX} cy={CY - z} rx={24} ry={11} fill="url(#gt)" /></g>)}
        {/* mentari kaca */}
        <circle cx={CX} cy={CY - 376} r={280 * g} fill="url(#sg)" />{Array.from({length: 16}, (_, i) => <path key={i} transform={`rotate(${i * 22.5 + t * 45} ${CX} ${CY - 376})`} d={`M${CX - 7} ${CY - 446}L${CX} ${CY - (i % 2 ? 478 : 500)}L${CX + 7} ${CY - 446}Z`} fill="#ffdf95" />)}<circle cx={CX} cy={CY - 376} r={62} fill="url(#su)" /><ellipse cx={CX - 20} cy={CY - 402} rx={20} ry={11} fill="#fff" opacity={0.85} transform={`rotate(-30 ${CX - 20} ${CY - 402})`} />
        {items.filter((q) => Math.sin(q.a) >= 0).sort((p, q) => Math.sin(p.a) * p.r - Math.sin(q.a) * q.r).map((q) => <Arm key={q.i} q={q} />)}
      </svg>
    </AbsoluteFill>
  );
};
