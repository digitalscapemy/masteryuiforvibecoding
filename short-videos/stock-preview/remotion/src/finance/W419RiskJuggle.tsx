import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Memphis: bentuk geometri dilambung berterusan antara dua corong spring, melintasi lengkung risiko. */
const PK = '#ff5f8f', YL = '#ffcf33', TQ = '#22b8b0', NV = '#26235c', CR = '#fff6e6', OR = '#ff8a3c';
const LX = 420, RX = 1500, BY = 800, N = 6;
const CF = (() => { const r = mulberry32(8); return Array.from({length: 34}, () => ({x: r() * W, y: r() * 1000, k: Math.floor(r() * 5), a: r() * 360, s: 0.7 + r() * 0.8, c: [PK, YL, TQ, NV, OR][Math.floor(r() * 5)], p: r()})); })();
const Obj: React.FC<{k: number}> = ({k}) => [
  <g key={0}><circle r={66} fill={PK} /><path d="M-66 0A66 66 0 0 0 66 0Z" fill="#d93a6e" /><path d="M-36 -34A50 50 0 0 1 -6 -48" stroke="#fff" strokeWidth={11} strokeLinecap="round" fill="none" /></g>,
  <g key={1}><path d="M-58 -26L0 -58L58 -26V34L0 66L-58 34Z" fill={TQ} /><path d="M-58 -26L0 6V66L-58 34Z" fill="#137f7c" /><path d="M-58 -26L0 -58L58 -26L0 6Z" fill="#7fe3da" /></g>,
  <g key={2}><path d="M0 -74L72 54H-72Z" fill={YL} /><path d="M0 -74L72 54H10Z" fill="#e6a511" /><path d="M-7 -20H7L4 18H-4Z" fill={NV} /><circle cy={33} r={7} fill={NV} /></g>,
  <g key={3}><path fillRule="evenodd" d="M0 -68A68 68 0 1 1 -0.1 -68ZM0 -32A32 32 0 1 0 0.1 -32Z" fill={NV} />{Array.from({length: 8}, (_, i) => <path key={i} transform={`rotate(${i * 45})`} d="M-6 -36H6V-64H-6Z" fill={i % 2 ? PK : CR} />)}</g>,
  <g key={4}><circle r={66} fill={OR} /><circle r={48} fill="#ffb27a" /><path d="M-24 16L-6 -4L6 8L26 -16M8 -18H28V2" stroke={NV} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>,
  <g key={5}><rect x={-56} y={-56} width={112} height={112} rx={12} fill={CR} stroke={NV} strokeWidth={8} />{[-34, -11, 12, 35].map((x) => <path key={x} d={`M${x} -50V50`} stroke={NV} strokeWidth={7} />)}</g>,
][k];
export const W419RiskJuggle: React.FC = () => {
  const t = useT(), FL = 3; // setiap objek: 3 penerbangan setiap kitar bagi laluan pergi+balik => bilangan genap
  const obj = Array.from({length: N}, (_, i) => { const p = (t * 2 + i / N) % 1, go = p < 0.5, u = (p % 0.5) * 2, h = go ? 640 : 420, x = go ? LX + (RX - LX) * u : RX + (LX - RX) * u, y = BY - 90 - 4 * h * u * (1 - u); return {i, x, y, u, go}; });
  const land = (right: boolean) => { let s = 0; obj.forEach((o) => { const d = o.go === right ? 1 - o.u : 9, e = o.go !== right ? o.u : 9; s = Math.max(s, Math.exp(-((d / 0.06) ** 2)), Math.exp(-((e / 0.1) ** 2)) * Math.cos(e * 30)); }); return s; };
  const Cup: React.FC<{x: number; s: number; c: string; d: string}> = ({x, s, c, d}) => { const y = BY - 40 + s * 36; return <g><path d={Array.from({length: 9}, (_, i) => `${i ? 'L' : 'M'}${x + (i % 2 ? 50 : -50)} ${y + 50 + (i / 8) * (930 - y - 50)}`).join('')} stroke={NV} strokeWidth={15} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={`M${x - 112} ${y - 26}H${x + 112}L${x + 70} ${y + 60}H${x - 70}Z`} fill={d} transform="translate(12 12)" /><path d={`M${x - 112} ${y - 26}H${x + 112}L${x + 70} ${y + 60}H${x - 70}Z`} fill={c} />{[-60, -20, 20, 60].map((k) => <circle key={k} cx={x + k * 0.9} cy={y + 18} r={9} fill={CR} />)}<rect x={x - 124} y={y - 44} width={248} height={26} rx={13} fill={NV} /></g>; };
  void FL;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><pattern id="dt" width="44" height="44" patternUnits="userSpaceOnUse"><circle cx={11} cy={11} r={6} fill={NV} /><circle cx={33} cy={33} r={6} fill={NV} /></pattern><pattern id="zg" width="60" height="30" patternUnits="userSpaceOnUse"><path d="M0 22L15 8L30 22L45 8L60 22" stroke={NV} strokeWidth={6} fill="none" /></pattern></defs>
      <rect width={W} height={H} fill="#ffe3e4" /><path d="M0 0H620L380 420L0 560Z" fill="#bfeee8" /><path d="M1920 300L1560 420L1700 1080H1920Z" fill="#ffe9a6" />
      <circle cx={1700} cy={180} r={150} fill="url(#dt)" /><path d="M40 640H330V760H40Z" fill="url(#zg)" />
      {CF.map((c, i) => <g key={i} transform={`translate(${c.x} ${c.y + wave(t, 1, c.p) * 12}) rotate(${c.a + wave(t, 1, c.p + 0.2) * 16}) scale(${c.s})`} opacity={c.y < 260 && c.x > 500 && c.x < 1450 ? 0.0 : 0.9} fill="none" stroke={c.c} strokeWidth={9} strokeLinecap="round">{c.k === 0 ? <path d="M-34 0Q-17 -22 0 0T34 0" /> : c.k === 1 ? <circle r={15} /> : c.k === 2 ? <path d="M-14 -14L14 14M14 -14L-14 14" /> : c.k === 3 ? <path d="M-18 14L0 -18L18 14Z" strokeLinejoin="round" /> : <path d="M-24 0H24" />}</g>)}
      <path d={`M${LX} ${BY - 90}Q${(LX + RX) / 2} ${BY - 90 - 1280} ${RX} ${BY - 90}`} stroke={NV} strokeWidth={5} strokeDasharray="4 26" strokeLinecap="round" fill="none" opacity={0.45} strokeDashoffset={-60 * 4 * t} /><path d={`M${LX} ${BY - 90}Q${(LX + RX) / 2} ${BY - 90 - 840} ${RX} ${BY - 90}`} stroke={NV} strokeWidth={5} strokeDasharray="4 26" strokeLinecap="round" fill="none" opacity={0.45} strokeDashoffset={60 * 4 * t} />
      <rect y={930} width={W} height={150} fill={NV} />{Array.from({length: 33}, (_, i) => <path key={i} d={`M${i * 60} 930l30 34l30 -34Z`} fill={[PK, YL, TQ][i % 3]} />)}
      <Cup x={LX} s={land(false)} c={TQ} d="#137f7c" /><Cup x={RX} s={land(true)} c={PK} d="#c12f60" />
      {obj.map((o) => <ellipse key={o.i} cx={o.x} cy={1010} rx={54 - 26 * (4 * o.u * (1 - o.u))} ry={10} fill="#0f0d30" opacity={0.6} />)}
      {obj.map((o) => <g key={o.i} transform={`translate(${o.x} ${o.y}) rotate(${(t * 2 + o.i / N) * 360 * (o.i % 2 ? 1 : -1)})`}><Obj k={o.i} /></g>)}
      <circle r={0} cx={TAU} />
    </svg></AbsoluteFill>
  );
};
