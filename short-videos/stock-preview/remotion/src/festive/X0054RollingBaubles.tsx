import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const star = (x: number, y: number, R: number, r: number, n = 5, a = -Math.PI / 2) => poly(seq(n * 2).map((i) => { const q = i % 2 ? r : R, b = a + (i * Math.PI) / n; return [x + Math.cos(b) * q, y + Math.sin(b) * q]; }));

const R = 40, L = 150, RR = 1010, LV = 5, Y0 = 190, DY = 165, SL = 62;
// laluan: tanjakan i dari kiri-kanan bergilir; hujung = jatuh
const SEG = (() => { const s: {a: number[]; b: number[]; f: boolean}[] = [{a: [L + 60, -80], b: [L + 60, Y0 + 6 - R], f: true}]; for (let i = 0; i < LV; i++) { const y = Y0 + i * DY, r = i % 2 === 0, x0 = r ? L + 60 : RR - 60, x1 = r ? RR + R : L - R; s.push({a: [x0, y + 6 - R], b: [x1, y + SL - R], f: false}); if (i < LV - 1) s.push({a: [x1, y + SL - R], b: [r ? RR - 20 : L + 20, y + DY + 3 - R], f: true}); } s.push({a: s[s.length - 1].b, b: [RR + 260, 1200], f: true}); return s; })();
const D = SEG.map((s) => s.f ? (s.a[1] < 0 ? 0.5 : 0.34) : 1), TT = D.reduce((a, b) => a + b, 0);
const pos = (u: number) => { let q = u * TT, rot = 0; for (let i = 0; i < SEG.length; i++) { const s = SEG[i], dx = s.b[0] - s.a[0], dy = s.b[1] - s.a[1]; if (q <= D[i] || i === SEG.length - 1) { const v = Math.min(1, q / D[i]); const e = s.f ? v * v : 0.25 * v + 0.75 * v * v * (1.6 - 0.6 * v); const x = s.a[0] + dx * (s.f ? v : e), y = s.a[1] + dy * e; return {x, y, rot: rot + (dx * (s.f ? v : e)) / R}; } rot += dx / R; q -= D[i]; } return {x: 0, y: 0, rot: 0}; };
const C = ['#ef4e4a', '#2fb7a0', '#ffc13c', '#5a7bea', '#ff86b0'];
export const X0054RollingBaubles: React.FC = () => {
  const t = useT();

  const N = 10;
  return (
    <Svg bg="#ffe9c9">
      <defs><LG id="b" c={['#fff3dd', '#ffdcb0']} /></defs>
      <rect width={W} height={H} fill="url(#b)" /><circle cx={1500} cy={520} r={330} fill="#fff" opacity={0.3} />
      {rg(6, 26, (r, i) => { const s = 12 + r() * 16; return <g key={i} transform={`translate(${r() * W} ${mod(r() - t) * 1160 - 40}) rotate(${r() * 90 + t * 90 * (i % 2 ? 4 : -4)})`} opacity={0.35}>{i % 3 ? <path d={`M0 ${-s}V${s}M${-s} 0H${s}M${-s * 0.7} ${-s * 0.7}L${s * 0.7} ${s * 0.7}M${-s * 0.7} ${s * 0.7}L${s * 0.7} ${-s * 0.7}`} stroke="#f2a65a" strokeWidth={5} strokeLinecap="round" /> : <path d={poly([[0, -s], [s, 0], [0, s], [-s, 0]])} fill="#2fb7a0" />}</g>; })}
      <rect x={L - 70} y={110} width={22} height={980} fill="#d97b4a" /><rect x={RR + 50} y={110} width={22} height={980} fill="#d97b4a" /><path d={`M${L - 86} 120L${L - 59} 74L${L - 32} 120ZM${RR + 34} 120L${RR + 61} 74L${RR + 88} 120Z`} fill="#2fb7a0" />
      {seq(LV).map((i) => { const y = Y0 + i * DY, r = i % 2 === 0, a = r ? L - 60 : RR + 60, b = r ? RR : L, ya = y, yb = y + SL; return <g key={i}><path d={`M${a} ${ya + 14}L${b} ${yb + 14}`} stroke="#b85f33" strokeWidth={22} strokeLinecap="round" opacity={0.35} transform="translate(8 12)" /><path d={`M${a} ${ya + 11}L${b} ${yb + 11}`} stroke={['#2fb7a0', '#ef4e4a', '#5a7bea', '#ffc13c', '#2fb7a0'][i]} strokeWidth={22} strokeLinecap="round" /><path d={`M${a} ${ya + 11}L${b} ${yb + 11}`} stroke="#fff" strokeWidth={22} strokeLinecap="butt" strokeDasharray="22 44" opacity={0.35} />{seq(5).map((k) => <circle key={k} cx={a + (b - a) * (0.1 + k * 0.2)} cy={ya + (yb - ya) * (0.1 + k * 0.2) + 12} r={6} fill="#fff" />)}</g>; })}
      {seq(N).map((i) => { const u = mod(i / N + t), p = pos(u), c = C[i % 5]; return <g key={i} transform={`translate(${p.x} ${p.y})`}><circle r={R} fill={c} /><path d={`M${R * 0.1} ${R}A${R} ${R} 0 0 0 ${R * 0.7} ${-R * 0.7}A${R * 1.1} ${R * 1.1} 0 0 1 ${R * 0.1} ${R}Z`} fill={mix(c, '#4a1f3a', 0.3)} opacity={0.6} /><g transform={`rotate(${(p.rot * 180) / Math.PI})`}>{i % 2 ? <><path d={`M${-R + 3} -9Q0 4 ${R - 3} -9M${-R + 3} 9Q0 22 ${R - 3} 9`} stroke="#fff" strokeWidth={6} fill="none" /></> : <path d={star(0, 0, 22, 10)} fill="#fff" />}<rect x={-9} y={-R - 11} width={18} height={14} rx={3} fill="#e0a02f" /></g><circle cx={-R * 0.34} cy={-R * 0.4} r={R * 0.2} fill="#fff" opacity={0.75} /></g>; })}
      <path d={`M${L + 10} -10H${L + 110}L${L + 100} 96H${L + 20}Z`} fill="#5a7bea" /><path d={`M${L + 10} -10H${L + 50}L${L + 46} 96H${L + 20}Z`} fill="#fff" opacity={0.25} />
    </Svg>
  );
};
