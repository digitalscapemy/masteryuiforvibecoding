import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Neon: lampu isyarat bertukar merah-kuning-hijau, anak panah atas jalan perspektif bergerak ikut isyarat. */
const S = (x: number) => 1 / (1 + Math.exp(-x));
const win = (t: number, a: number, b: number) => S((t - a) * 90) * (1 - S((t - b) * 90)) + S((t - 1 - a) * 90) * (1 - S((t - 1 - b) * 90)) + S((t + 1 - a) * 90) * (1 - S((t + 1 - b) * 90));
const RD = '#ff2d46', AM = '#ffb52e', GR = '#2dff9a', CY = '#36c8ff';
const Tube: React.FC<{d: string; c: string; o?: number; w?: number}> = ({d, c, o = 1, w = 8}) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke="#262a3c" strokeWidth={w} /><g opacity={o}><path d={d} stroke={c} strokeWidth={w * 5} opacity={0.07} /><path d={d} stroke={c} strokeWidth={w * 3} opacity={0.14} /><path d={d} stroke={c} strokeWidth={w * 1.7} opacity={0.4} /><path d={d} stroke={c} strokeWidth={w} /><path d={d} stroke="#fff" strokeWidth={w * 0.35} opacity={0.9} /></g></g>;
const VX = 760, VY = 520;
/** jarak tertempuh kumulatif dalam unit petak: berhenti semasa merah, laju semasa hijau. */
const prog = (t: number) => { const seg = (a: number, b: number) => { const u = Math.min(1, Math.max(0, (t - a) / (b - a))); return u * u * (3 - 2 * u); }; return 4 * seg(0.34, 0.86); };
export const W428SignalRoad: React.FC = () => {
  const t = useT(), g = win(t, 0.36, 0.72), a = win(t, 0.72, 0.84), r = win(t, 0.84, 1.36), ra = win(t, 0.3, 0.36);
  const am = Math.min(1, a + ra), col = g > 0.5 ? GR : am > 0.5 ? AM : RD, fl = 1 - 0.12 * Math.max(0, wave(t, 23)) * Math.max(0, wave(t, 5));
  const P = (x: number, z: number) => { const k = 1 / (0.35 + z); return [VX + (x * 330) * k * 0.62 + (960 - VX) * 0, VY + 196 * k]; };
  const pr = prog(t);
  const arrow = (z: number) => { const s = 0.3; const p = [[-0.22, z], [-0.22, z + s], [-0.52, z + s], [0, z + s * 2.1], [0.52, z + s], [0.22, z + s], [0.22, z]].map(([x, q]) => P(x, Math.max(-0.02, q)).map((v) => v.toFixed(1)).join(' ')); return 'M' + p.join('L') + 'Z'; };
  const lamp = (y: number, c: string, o: number, ic: React.ReactNode) => <g transform={`translate(1440 ${y})`}><circle r={250} fill={`url(#g${c.slice(1)})`} opacity={o * 0.85} /><circle r={92} fill="#10131f" stroke="#343a52" strokeWidth={7} /><circle r={78} fill={c} opacity={0.08 + 0.32 * o} /><Tube d="M0 -78A78 78 0 1 1 -0.1 -78Z" c={c} o={0.08 + 0.92 * o} /><g opacity={0.2 + 0.8 * o}>{ic}</g></g>;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>{[RD, AM, GR].map((c) => <radialGradient key={c} id={`g${c.slice(1)}`}><stop offset="0.2" stopColor={c} stopOpacity="0.6" /><stop offset="0.5" stopColor={c} stopOpacity="0.18" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient>)}<linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#070914" /><stop offset="0.5" stopColor="#131630" /><stop offset="1" stopColor="#070812" /></linearGradient><linearGradient id="rf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={col} stopOpacity="0.42" /><stop offset="1" stopColor={col} stopOpacity="0" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {Array.from({length: 11}, (_, i) => { const x = i * 190 - 60, h = 90 + ((i * 97) % 190); return <g key={i}><rect x={x} y={VY - h} width={150} height={h} fill="#0c0f20" stroke="#232a4a" strokeWidth={3} />{Array.from({length: 6}, (_, k) => <rect key={k} x={x + 22 + (k % 3) * 40} y={VY - h + 22 + Math.floor(k / 3) * 42} width={22} height={16} fill={k % 2 ? CY : '#ff5ad0'} opacity={(0.12 + 0.3 * (0.5 + 0.5 * wave(t, 1 + (k % 2), i * 0.13 + k * 0.21))) * (h > 100 ? 1 : 0)} />)}</g>; })}
      <rect y={VY} width={W} height={H - VY} fill="#090b16" />
      <path d={`M${P(-1.5, 60)}L${P(1.5, 60)}L${P(1.5, -0.05)}L${P(-1.5, -0.05)}Z`} fill="#10132a" /><Tube d={`M${P(-1.5, 30)}L${P(-1.5, -0.08)}`} c={CY} o={0.75} w={7} /><Tube d={`M${P(1.5, 30)}L${P(1.5, -0.08)}`} c={CY} o={0.75} w={7} />
      {Array.from({length: 9}, (_, i) => { const z = i * 1 - (pr % 1) + 0.0; if (z < -0.35) return null; const o = Math.min(1, Math.max(0, (z + 0.32) / 0.25)) * Math.max(0, 1 - z / 8); return <Tube key={i} d={arrow(z)} c={col} o={o * (0.55 + 0.45 * Math.max(g, r * 0.7 + 0.3 * r * wave(t, 6)))} w={Math.max(2, 9 / (0.7 + z * 0.8))} />; })}
      <ellipse cx={1440} cy={1010} rx={330} ry={70} fill={`url(#g${col.slice(1)})`} opacity={0.6 * fl} />
      {/* tiang + kotak */}
      <path d="M1440 860V1080" stroke="#1a1e30" strokeWidth={44} /><path d="M1424 866V1080" stroke={col} strokeWidth={4} opacity={0.55} /><rect x={1300} y={60} width={280} height={810} rx={70} fill="#0e1120" /><Tube d="M1370 66H1510A64 64 0 0 1 1574 130V800A64 64 0 0 1 1510 864H1370A64 64 0 0 1 1306 800V130A64 64 0 0 1 1370 66Z" c="#b8c4ff" o={0.5 * fl} w={7} />
      {lamp(200, RD, r * fl, <Tube d="M-34 0H34" c={RD} w={9} />)}{lamp(465, AM, am * fl, <Tube d="M-34 12L-12 -10L10 10L34 -14" c={AM} w={8} />)}{lamp(730, GR, g * fl, <Tube d="M0 34V-32M-28 -6L0 -34L28 -6" c={GR} w={9} />)}
    </svg></AbsoluteFill>
  );
};
