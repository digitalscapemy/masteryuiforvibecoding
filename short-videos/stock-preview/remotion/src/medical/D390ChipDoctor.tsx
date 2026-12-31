import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** PCB top-down: cip AI dengan ikon hati, isyarat emas mengalir di jejak ke modul organ/ujian; LED menjawab. */
const r = mulberry32(390), CX = 720, CY = 540, GR = 40;
type T = {p: number[][]; L: number; k: number; o: number; n: number};
const TR: T[] = []; const used = new Set<string>();
for (let i = 0; i < 44; i++) { const side = Math.floor(i / 11), q = (i % 11) - 5, o = side < 2 ? [CX + (side ? 1 : -1) * 190, CY + q * 32] : [CX + q * 32, CY + (side === 2 ? -1 : 1) * 190]; const d = side < 2 ? [side ? 1 : -1, 0] : [0, side === 2 ? -1 : 1], l1 = 40 + (5 - Math.abs(q)) * 26 + r() * 40, dg = Math.abs(q) * 28 + r() * 46, l2 = 90 + r() * (side === 1 ? 640 : 330), s = Math.sign(q || 1), p = [o, [o[0] + d[0] * l1, o[1] + d[1] * l1], [o[0] + d[0] * (l1 + dg) + (d[0] ? 0 : s * dg), o[1] + d[1] * (l1 + dg) + (d[1] ? 0 : s * dg)]]; p.push([p[2][0] + d[0] * l2, p[2][1] + d[1] * l2]); const L = p.slice(1).reduce((m, a, j) => m + Math.hypot(a[0] - p[j][0], a[1] - p[j][1]), 0); TR.push({p, L, k: 2 + Math.floor(r() * 3), o: r(), n: i}); } void used;
const at = (tr: T, u: number) => { let d = u * tr.L; for (let j = 1; j < tr.p.length; j++) { const a = tr.p[j - 1], b = tr.p[j], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (d <= l) return [a[0] + ((b[0] - a[0]) * d) / l, a[1] + ((b[1] - a[1]) * d) / l]; d -= l; } return tr.p[3]; };
const VIA = Array.from({length: 150}, () => [r() * W, r() * H, 4 + r() * 5]).filter(([x, y]) => Math.abs(x - CX) > 230 || Math.abs(y - CY) > 230);
const SMD = Array.from({length: 30}, () => ({x: Math.round((r() * W) / GR) * GR, y: Math.round((r() * H) / GR) * GR, a: r() < 0.5 ? 0 : 90, k: Math.floor(r() * 3), p: r()})).filter((s) => (Math.abs(s.x - CX) > 330 || Math.abs(s.y - CY) > 330) && !(s.x > 1270 && s.x < 1900));

export const D390ChipDoctor: React.FC = () => {
  const t = useT(), bt = (t * 10) % 1, pul = Math.exp(-bt * 4.5) * Math.min(1, bt * 14);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="a" cx="0.38" cy="0.5" r="0.9"><stop offset="0" stopColor="#0f6a4a" /><stop offset="0.6" stopColor="#084230" /><stop offset="1" stopColor="#03221a" /></radialGradient><linearGradient id="ch" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3d474c" /><stop offset="1" stopColor="#101517" /></linearGradient><linearGradient id="gd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0b0" /><stop offset="0.5" stopColor="#d9a53a" /><stop offset="1" stopColor="#8a5f14" /></linearGradient><radialGradient id="g"><stop offset="0" stopColor="#5dffc0" stopOpacity="0.55" /><stop offset="1" stopColor="#5dffc0" stopOpacity="0" /></radialGradient><radialGradient id="sg"><stop offset="0" stopColor="#fffbe0" /><stop offset="0.35" stopColor="#ffdf6b" stopOpacity="0.85" /><stop offset="1" stopColor="#ffdf6b" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#a)" />{Array.from({length: 48}, (_, i) => <path key={i} d={`M${i * 40} 0V${H}`} stroke="#0f7a55" strokeWidth={1.5} opacity={0.2} />)}
      {VIA.map(([x, y, s], i) => <g key={i}><circle cx={x} cy={y} r={s} fill="#b8862a" opacity={0.7} /><circle cx={x} cy={y} r={s * 0.45} fill="#03221a" /></g>)}
      {TR.map((q, i) => { const d = q.p.map((p, j) => `${j ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(''), e = q.p[3]; return <g key={i}><path d={d} stroke="#02170f" strokeWidth={13} fill="none" strokeLinejoin="round" opacity={0.5} transform="translate(3 4)" /><path d={d} stroke="#1f9a6c" strokeWidth={9} fill="none" strokeLinejoin="round" /><path d={d} stroke="#6fe0ac" strokeWidth={2} fill="none" strokeLinejoin="round" opacity={0.6} transform="translate(-2 -2)" /><circle cx={e[0]} cy={e[1]} r={14} fill="url(#gd)" /><circle cx={e[0]} cy={e[1]} r={6} fill="#03221a" /></g>; })}
      <circle cx={CX} cy={CY} r={440} fill="url(#g)" opacity={0.55 + 0.45 * pul} />
      {TR.map((q, i) => [0, 0.5].map((o) => { const u = (t * q.k + q.o + o) % 1, inw = i % 3 === 0, a = at(q, inw ? 1 - u : u), b = at(q, inw ? Math.min(1, 1 - u + 0.07) : Math.max(0, u - 0.07)); return <g key={`${i}${o}`} opacity={Math.min(1, u * 10, (1 - u) * 10)}><path d={`M${b[0]} ${b[1]}L${a[0]} ${a[1]}`} stroke={inw ? '#8ff0ff' : '#ffdf6b'} strokeWidth={6} strokeLinecap="round" opacity={0.8} /><circle cx={a[0]} cy={a[1]} r={17} fill="url(#sg)" /></g>; }))}
      {/* cip */}
      {[0, 1, 2, 3].map((s) => <g key={s} transform={`rotate(${s * 90} ${CX} ${CY})`}>{Array.from({length: 11}, (_, i) => <rect key={i} x={CX + (i - 5) * 32 - 8} y={CY - 196} width={16} height={34} rx={3} fill="url(#gd)" />)}</g>)}
      <rect x={CX - 166} y={CY - 156} width={344} height={344} rx={22} fill="#01100a" opacity={0.55} /><rect x={CX - 170} y={CY - 170} width={340} height={340} rx={22} fill="url(#ch)" stroke="#5b676c" strokeWidth={4} /><rect x={CX - 122} y={CY - 122} width={244} height={244} rx={16} fill="#0a1f18" stroke="url(#gd)" strokeWidth={6} /><circle cx={CX - 146} cy={CY - 146} r={9} fill="#7a868b" />
      <g transform={`translate(${CX} ${CY + 6}) scale(${1.34 + 0.14 * pul})`}><path d="M0 58C-96 -10 -60 -86 0 -42C60 -86 96 -10 0 58Z" fill="none" stroke="#5dffc0" strokeWidth={6} /><path d="M-64 2H-30L-16 -26L4 28L18 2H64" stroke="#fff" strokeWidth={6.5} fill="none" strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray="0.3 0.7" strokeDashoffset={-((t * 10) % 1)} /><path d="M-64 2H-30L-16 -26L4 28L18 2H64" stroke="#5dffc0" strokeWidth={4} fill="none" strokeLinejoin="round" opacity={0.5} /></g>
      {SMD.map((s, i) => <g key={i} transform={`translate(${s.x} ${s.y}) rotate(${s.a})`}><rect x={-24} y={-11} width={52} height={28} rx={4} fill="#01100a" opacity={0.5} /><rect x={-27} y={-14} width={54} height={28} rx={4} fill="#c9d3d6" /><rect x={-16} y={-14} width={32} height={28} fill={['#1a2224', '#8a5a34', '#e6d7b0'][s.k]} />{s.k === 0 && <circle r={7} fill={i % 2 ? '#5dffc0' : '#ff7f6b'} opacity={0.3 + 0.7 * Math.max(0, wave(t, 3, s.p))} />}</g>)}
    </svg>
  );
};
void TAU;
