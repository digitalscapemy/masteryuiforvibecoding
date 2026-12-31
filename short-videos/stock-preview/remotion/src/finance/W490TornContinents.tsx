import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Kolaj kertas koyak: benua berkoyak terpisah di atas kertas kraf, jurang gelap melebar, kemudian rapat semula. */
const torn = (p: number[][], seed: number, j: number, st = 22) => { const r = mulberry32(seed), o: string[] = []; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / st)); for (let k = 0; k < n; k++) { const u = k / n; o.push(`${(a[0] + (b[0] - a[0]) * u + (r() - 0.5) * j).toFixed(1)} ${(a[1] + (b[1] - a[1]) * u + (r() - 0.5) * j).toFixed(1)}`); } } return 'M' + o.join('L') + 'Z'; };
const C: {p: number[][]; c: string; dx: number; dy: number; r: number}[] = [
  {p: [[330, 260], [470, 170], [700, 190], [760, 250], [700, 330], [640, 420], [560, 470], [500, 400], [380, 360]], c: '#3f7fb0', dx: -90, dy: -30, r: -7},
  {p: [[590, 500], [700, 510], [760, 600], [720, 720], [650, 860], [600, 800], [570, 640]], c: '#e0a43c', dx: -100, dy: 46, r: 6},
  {p: [[840, 250], [940, 170], [1080, 190], [1090, 300], [980, 370], [860, 350]], c: '#c8412f', dx: -6, dy: -66, r: 5},
  {p: [[860, 400], [1010, 390], [1120, 450], [1130, 560], [1050, 680], [1000, 780], [930, 700], [900, 570], [830, 490]], c: '#4a8f7c', dx: 10, dy: 60, r: -6},
  {p: [[1110, 190], [1340, 140], [1600, 200], [1660, 310], [1540, 400], [1470, 530], [1370, 480], [1290, 540], [1200, 440], [1130, 360]], c: '#7a5b8f', dx: 96, dy: -30, r: 6},
  {p: [[1450, 640], [1590, 610], [1690, 700], [1640, 800], [1500, 790], [1430, 720]], c: '#e0743c', dx: 116, dy: 56, r: -9}];
const cen = (p: number[][]) => [p.reduce((s, q) => s + q[0], 0) / p.length, p.reduce((s, q) => s + q[1], 0) / p.length];
const D = C.map((c, i) => { const [cx, cy] = cen(c.p), rel = c.p.map(([x, y]) => [x - cx, y - cy]), big = rel.map(([x, y]) => { const l = Math.hypot(x, y); return [x * (1 + 15 / l), y * (1 + 15 / l)]; }); return {...c, cx, cy, a: torn(rel, i + 2, 9), b: torn(big, i + 20, 13)}; });
const FI = (() => { const r = mulberry32(9); return Array.from({length: 520}, () => [r() * W, r() * H, (r() - 0.5) * 44, (r() - 0.5) * 16, r()]); })();
export const W490TornContinents: React.FC = () => {
  const t = useT(), s = 0.5 - 0.5 * Math.cos(6.2832 * t), q = s * s * (3 - 2 * s), jit = (k: number) => q > 0.02 && q < 0.98 ? wave(t, 10, k * 0.17) * 1.1 : 0;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="k" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d2a877" /><stop offset="1" stopColor="#a87c4d" /></linearGradient><pattern id="g" width="86" height="86" patternUnits="userSpaceOnUse">{Array.from({length: 26}, (_, i) => <path key={i} d={`M${(i * 31) % 86} ${(i * 47) % 86}l${(i % 5) * 4 - 8} ${(i % 3) * 3 - 3}`} stroke={i % 2 ? '#fff' : '#1c1208'} strokeWidth={1.5} opacity={0.26} />)}</pattern><pattern id="ln" width="60" height="26" patternUnits="userSpaceOnUse"><path d="M0 13Q15 6 30 13T60 13" fill="none" stroke="#fff" strokeWidth={3} opacity={0.24} /></pattern><pattern id="dt" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx={13} cy={13} r={4.4} fill="#fff" opacity={0.22} /></pattern><pattern id="st" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><path d="M0 11H22" stroke="#1c1208" strokeWidth={4} opacity={0.14} /></pattern></defs>
      <rect width={W} height={H} fill="url(#k)" />{FI.map(([x, y, a, b, p], i) => <path key={i} d={`M${x} ${y}q${a * 0.4} ${b} ${a} ${b * 0.4}`} stroke={p > 0.5 ? '#8a5f34' : '#edcfa4'} strokeWidth={1.8} fill="none" opacity={0.5} />)}
      <g stroke="#7d5530" strokeWidth={3} fill="none" opacity={0.42}><path d="M60 540H1860" strokeDasharray="22 14" />{[-2, -1, 1, 2].map((k) => <path key={k} d={`M${960 + k * 330} 60Q${960 + k * 470} 540 ${960 + k * 330} 1020`} strokeDasharray="14 14" />)}<path d="M150 300Q960 230 1770 300M150 790Q960 850 1770 790" strokeDasharray="14 14" /></g>
      {/* retakan di bawah */}
      {D.map((c, i) => <path key={i} d={c.b} transform={`translate(${c.cx} ${c.cy}) scale(0.98)`} fill="#3a2110" opacity={0.42 * Math.min(1, q * 3)} />)}
      {D.map((c, i) => { const x = c.cx + c.dx * q + jit(i), y = c.cy + c.dy * q + jit(i + 3), a = c.r * q; return <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}><path d={c.b} fill="#2a170a" opacity={0.36} transform={`rotate(${-a}) translate(${7 + 10 * q} ${10 + 14 * q}) rotate(${a})`} /><path d={c.b} fill="#fbf6ea" /><path d={c.b} fill="none" stroke="#d9ccb3" strokeWidth={2.5} /><path d={c.a} fill={c.c} /><path d={c.a} fill={`url(#${['ln', 'dt', 'st', 'dt', 'ln', 'st'][i]})`} /><path d={c.a} fill="url(#g)" /></g>; })}
      {/* serpihan */}
      {Array.from({length: 24}, (_, i) => { const c = D[i % 6], a = (i / 24) * 6.2832 * 5, R = 90 + ((i * 37) % 90), x = c.cx + c.dx * 0.4 * q + Math.cos(a) * R, y = c.cy + c.dy * 0.4 * q + Math.sin(a) * R * 0.8 + 40 * q; return <path key={i} transform={`translate(${x} ${y}) rotate(${i * 47 + 80 * q}) scale(${Math.min(1, q * 2)})`} d="M-10 -5L2 -9L11 -1L5 8L-8 7Z" fill={i % 3 ? '#fbf6ea' : c.c} stroke="#cdbd9e" strokeWidth={1.5} />; })}
      {[[214, 150, -24], [1700, 930, 14]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><rect x={-100} y={-26} width={200} height={52} fill="#f3e7b8" opacity={0.75} /></g>)}
    </svg></AbsoluteFill>
  );
};
