import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pandangan atas meja bedah cip: dua lengan robot halus mengimpal kaki cip, lampu bedah bulat. */
const r0 = mulberry32(29);
const TR = Array.from({length: 64}, (_, i) => { const side = i % 4, k = Math.floor(i / 4), o = -190 + k * 25.3, l1 = 60 + r0() * 90, l2 = 60 + r0() * 340, s = o < 0 ? -1 : 1, q = Math.abs(o) * 0.5 + r0() * 40; return {side, d: `M${o} -262V${-262 - l1}l${s * q} ${-q}V${-262 - l1 - q - l2}`, end: [o + s * q, -262 - l1 - q - l2], p: r0(), k: 1 + Math.floor(r0() * 3)}; });
const SMD = Array.from({length: 40}, () => ({x: r0() * W, y: r0() * H, a: r0() > 0.5 ? 90 : 0, k: Math.floor(r0() * 3)})).filter((q) => Math.abs(q.x - 1180) > 330 || Math.abs(q.y - 540) > 330);
const Arm: React.FC<{b: [number, number]; tip: [number, number]; el: number; c: string}> = ({b, tip, el, c}) => {
  const dx = tip[0] - b[0], dy = tip[1] - b[1], D = Math.hypot(dx, dy), L = Math.max(D / 2 + 20, 520), a = Math.atan2(dy, dx), h = Math.sqrt(L * L - (D * D) / 4) * el, j = [b[0] + dx / 2 - Math.sin(a) * h, b[1] + dy / 2 + Math.cos(a) * h], fa = (Math.atan2(tip[1] - j[1], tip[0] - j[0]) * 180) / Math.PI;
  const seg = (p: number[], q: number[], w: number) => <><path d={`M${p}L${q}`} stroke="#000" strokeOpacity={0.35} strokeWidth={w} strokeLinecap="round" transform="translate(26 34)" /><path d={`M${p}L${q}`} stroke="#7b8894" strokeWidth={w} strokeLinecap="round" /><path d={`M${p}L${q}`} stroke="#e9eef2" strokeWidth={w * 0.72} strokeLinecap="round" /><path d={`M${p}L${q}`} stroke={c} strokeWidth={w * 0.14} strokeLinecap="round" /></>;
  return <g>{seg(b, j, 84)}<g><path d={`M${j[0]} ${j[1]}L${tip[0] - Math.cos((fa * Math.PI) / 180) * 130} ${tip[1] - Math.sin((fa * Math.PI) / 180) * 130}`} stroke="#000" strokeOpacity={0.35} strokeWidth={54} strokeLinecap="round" transform="translate(20 26)" />{seg(j, [tip[0] - Math.cos((fa * Math.PI) / 180) * 140, tip[1] - Math.sin((fa * Math.PI) / 180) * 140], 54)}</g>
    <g transform={`translate(${j[0]} ${j[1]})`}><circle r={60} fill="#7b8894" /><circle r={50} fill="#f4f7f9" /><circle r={26} fill={c} /><circle r={12} fill="#fff" opacity={0.8} /></g>
    <g transform={`translate(${tip[0]} ${tip[1]}) rotate(${fa})`}><path d="M-150 -24H-70L-14 -5V5L-70 24H-150Z" fill="#aab6c0" /><path d="M-150 -24H-70L-14 -5V0H-150Z" fill="#fff" /><path d="M-18 -4L0 0L-18 4Z" fill={c} /><rect x={-150} y={-30} width={22} height={60} rx={6} fill="#4b5863" /></g></g>;
};
export const Y436ChipSurgery: React.FC = () => {
  const t = useT(), CX = 1180, CY = 540;
  const pin = (u: number, side: number): [number, number] => { const e = u * 8, i = Math.floor(e), f = e - i, m = f < 0.6 ? 0 : (1 - Math.cos(Math.PI * ((f - 0.6) / 0.4))) / 2, seq = [0, 2, 4, 6, 5, 3, 1, 3], a = seq[i % 8], b = seq[(i + 1) % 8], o = -165 + (a + (b - a) * m) * 55, away = Math.sin(Math.PI * m) * 34; return side ? [CX + 238 + away, CY + o] : [CX - o, CY + 238 + away]; };
  const A = pin(t, 1), B = pin((t + 0.5) % 1, 0), hot = (f: number) => Math.max(0, Math.min(1, f / 0.1, (0.6 - f) / 0.1)), wA = hot((t * 8) % 1), wB = hot(((t + 0.5) * 8) % 1);
  const spark = (p: [number, number], on: number, k: number) => on > 0 && <g opacity={on}><circle cx={p[0]} cy={p[1]} r={90 + 14 * wave(t, 30, k)} fill="url(#ar)" />{Array.from({length: 10}, (_, i) => { const e = (t * 24 + i / 10 + k) % 1, a = i * 2.39 + k; return <path key={i} d={`M${p[0] + Math.cos(a) * e * 90} ${p[1] + Math.sin(a) * e * 90}l${Math.cos(a) * 16} ${Math.sin(a) * 16}`} stroke="#ffe9a8" strokeWidth={5 * (1 - e)} strokeLinecap="round" />; })}</g>;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#0e4a3c'}}>
      <defs>
        <radialGradient id="bd" cx={CX / W} cy="0.5" r="0.8"><stop offset="0" stopColor="#2f9a78" /><stop offset="0.45" stopColor="#176350" /><stop offset="1" stopColor="#072c26" /></radialGradient>
        <radialGradient id="lm"><stop offset="0" stopColor="#f4fff8" stopOpacity="0.4" /><stop offset="0.6" stopColor="#d8fff0" stopOpacity="0.16" /><stop offset="1" stopColor="#d8fff0" stopOpacity="0" /></radialGradient>
        <radialGradient id="ar"><stop offset="0" stopColor="#fff" /><stop offset="0.2" stopColor="#bfe8ff" stopOpacity="0.9" /><stop offset="1" stopColor="#6fc4ff" stopOpacity="0" /></radialGradient>
        <linearGradient id="ch" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3d464d" /><stop offset="0.5" stopColor="#22292e" /><stop offset="1" stopColor="#12171a" /></linearGradient>
        <linearGradient id="dr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#d9f3ea" /><stop offset="1" stopColor="#a9d8ca" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#bd)" />
      {Array.from({length: 22}, (_, i) => <path key={i} d={`M${600 + (i % 3) * 14} ${i * 52 - 20}H${840 + ((i * 53) % 90)}`} stroke="#4fc49c" strokeOpacity={0.22} strokeWidth={5} />)}
      <g transform={`translate(${CX} ${CY})`}>{TR.map((q, i) => <g key={i} transform={`rotate(${q.side * 90})`}><path d={q.d} stroke="#57cfa6" strokeWidth={8} fill="none" opacity={0.55} strokeLinejoin="round" /><path d={q.d} stroke="#e8fff6" strokeWidth={5} fill="none" strokeDasharray="34 366" strokeDashoffset={(q.side % 2 ? 1 : -1) * 400 * q.k * t - 400 * q.p} strokeLinecap="round" opacity={0.9} /><circle cx={q.end[0]} cy={q.end[1]} r={11} fill="#0b3a31" stroke="#d9b45a" strokeWidth={6} /></g>)}</g>
      {SMD.map((q, i) => <g key={i} transform={`translate(${q.x} ${q.y}) rotate(${q.a})`}><rect x={-24} y={-12} width={48} height={26} rx={3} fill="#000" opacity={0.3} transform="translate(5 6)" /><rect x={-24} y={-13} width={48} height={26} rx={3} fill={['#8a6a48', '#20282c', '#c9b48a'][q.k]} /><rect x={-24} y={-13} width={11} height={26} fill="#dfe6ea" /><rect x={13} y={-13} width={11} height={26} fill="#dfe6ea" /></g>)}
      {/* cip */}
      <rect x={CX - 200} y={CY - 200} width={400} height={400} rx={20} fill="#000" opacity={0.45} transform="translate(20 26)" />
      {[0, 90, 180, 270].map((a) => <g key={a} transform={`translate(${CX} ${CY}) rotate(${a})`}>{Array.from({length: 13}, (_, i) => <g key={i}><rect x={-176 + i * 27.5} y={-256} width={17} height={62} rx={3} fill="#aeb9c0" /><rect x={-176 + i * 27.5} y={-256} width={6} height={62} rx={3} fill="#fff" /></g>)}</g>)}
      <rect x={CX - 202} y={CY - 202} width={404} height={404} rx={20} fill="url(#ch)" stroke="#5a666e" strokeWidth={4} /><circle cx={CX - 164} cy={CY - 164} r={13} fill="#0d1113" />
      {/* tingkap die terbuka */}
      <rect x={CX - 116} y={CY - 116} width={232} height={232} rx={10} fill="#0c2530" stroke="#d9b45a" strokeWidth={6} />{Array.from({length: 36}, (_, i) => <rect key={i} x={CX - 104 + (i % 6) * 35} y={CY - 104 + Math.floor(i / 6) * 35} width={29} height={29} rx={3} fill={i === 21 ? '#ff7a5e' : ['#3fa7c4', '#5fd0b4', '#2f6f9a'][(i * 7) % 3]} opacity={i === 21 ? 0.6 + 0.4 * wave(t, 6) : 0.35 + 0.5 * Math.abs(wave(t, 1 + (i % 3), i * 0.13))} />)}
      {[...Array(16)].map((_, i) => { const a = (i / 16) * TAU; return <path key={i} d={`M${CX + 118 * Math.max(-1, Math.min(1, 1.3 * Math.cos(a)))} ${CY + 118 * Math.max(-1, Math.min(1, 1.3 * Math.sin(a)))}L${CX + 176 * Math.max(-1, Math.min(1, 1.3 * Math.cos(a)))} ${CY + 176 * Math.max(-1, Math.min(1, 1.3 * Math.sin(a)))}`} stroke="#e8cf86" strokeWidth={3} />; })}
      <circle cx={CX} cy={CY} r={640} fill="url(#lm)" />{Array.from({length: 7}, (_, i) => { const a = (i / 7) * TAU; return <circle key={i} cx={CX + 300 * Math.cos(a)} cy={CY + 300 * Math.sin(a)} r={270} fill="url(#lm)" opacity={0.35} />; })}
      {spark(A, wA, 0.1)}{spark(B, wB, 0.6)}
      <Arm b={[2010, 60]} tip={A} el={0.75} c="#3fa7e0" /><Arm b={[560, 1190]} tip={B} el={0.7} c="#2fbf94" />
      {/* kain steril kiri + alat */}
      <path d="M-10 -10H470C430 160 500 320 452 500S500 860 440 1090H-10Z" fill="#041c18" opacity={0.4} transform="translate(22 10)" /><path d="M-10 -10H470C430 160 500 320 452 500S500 860 440 1090H-10Z" fill="url(#dr)" />{[90, 190, 300].map((x, i) => <path key={x} d={`M${x} -10C${x - 26} 300 ${x + 40} 620 ${x - 10} 1090`} stroke="#8fc4b4" strokeWidth={9 - i * 2} fill="none" opacity={0.45} />)}
    </svg>
  );
};
