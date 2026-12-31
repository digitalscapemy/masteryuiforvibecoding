import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Menara penyejuk low-poly di tepi tasik: wap berpoligon mengepul, rangka digital merah jambu menyapu menara. */
const N = 18, M = 9;
const prof = (v: number) => 0.62 + 0.52 * (Math.abs(v - 0.7) ** 1.7) * 1.7;
const hex = (a: number[], b: number[], k: number) => `rgb(${a.map((x, i) => Math.round(x + (b[i] - x) * k)).join(',')})`;
type Tri = {d: string; c: string; v: number; u: number};
const tower = (s: number): Tri[] => { const r = mulberry32(s), o: Tri[] = []; const P = (i: number, j: number) => { const a = Math.PI * ((i + (j % 2) * 0.5) / N), v = j / M, R = prof(v) * 230; return [-Math.cos(Math.min(Math.PI, a)) * R, -v * 640 + Math.sin(Math.min(Math.PI, a)) * R * 0.13]; };
  for (let j = 0; j < M; j++) for (let i = -1; i <= N; i++) { const q = (k: number, l: number) => P(Math.min(N, Math.max(0, k)), l), T = j % 2 ? [[q(i, j), q(i + 1, j), q(i + 1, j + 1)], [q(i, j), q(i + 1, j + 1), q(i, j + 1)]] : [[q(i, j), q(i + 1, j), q(i, j + 1)], [q(i + 1, j), q(i + 1, j + 1), q(i, j + 1)]]; T.forEach((t) => { const x = (t[0][0] + t[1][0] + t[2][0]) / 690, l = Math.min(1, Math.max(0, 0.62 - x * 0.62 + (r() - 0.5) * 0.15)); o.push({d: `M${t.map((v) => v.map((n) => n.toFixed(1)).join(' ')).join('L')}Z`, c: hex([58, 84, 122], [236, 243, 250], l), v: (j + 0.5) / M, u: i / N}); }); } return o; };
const TW = [tower(3), tower(8), tower(15)];
const PUFF = (() => { const r = mulberry32(27); return Array.from({length: 13}, () => ({p: r(), n: 7 + Math.floor(r() * 3), s: 0.8 + r() * 0.5, a: r() * 6, q: Array.from({length: 10}, () => 0.8 + r() * 0.35), dx: (r() - 0.5) * 80})); })();
const HILL = (() => { const r = mulberry32(33); return [0, 1].map((l) => Array.from({length: 13}, (_, i) => [i * 165 - 30, 700 - (i % 2 ? 60 : 160) * (l ? 0.55 : 1) - r() * 60 + l * 40])); })();

export const Y355CoolingTowers: React.FC = () => {
  const t = useT();
  const Tw: React.FC<{k: number; x: number; y: number; s: number}> = ({k, x, y, s}) => {
    const sw = ((t * 2 + k * 0.33) % 1) * 1.5 - 0.25;
    return <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* wap */}
      {PUFF.map((q, i) => ({q, i, a: (t * 2 + q.p + k * 0.21) % 1})).sort((m, n) => n.a - m.a).map(({q, i, a}) => { const R = (74 + a * 190) * q.s, px = q.dx * (1 - a) + a * a * 330 + 20 * Math.sin(a * 6 + i), py = -640 - a * 430, o = Math.min(1, a * 8) * (1 - a) ** 0.8; const v = Array.from({length: q.n}, (_, j) => [px + Math.cos(q.a + (j / q.n) * TAU + a) * R * q.q[j], py + Math.sin(q.a + (j / q.n) * TAU + a) * R * 0.72 * q.q[j]]); return <g key={i} opacity={o}>{v.map((m, j) => { const n = v[(j + 1) % q.n], L = 0.5 - ((m[0] + n[0]) / 2 - px) / R * 0.4 - ((m[1] + n[1]) / 2 - py) / R * 0.5; return <path key={j} d={`M${px} ${py}L${m[0]} ${m[1]}L${n[0]} ${n[1]}Z`} fill={hex([150, 176, 208], [255, 246, 250], Math.min(1, Math.max(0, L)))} />; })}</g>; })}
      <ellipse cy={-640} rx={prof(1) * 230} ry={30} fill="#2c4263" />
      {TW[k].map((q, i) => { const h = Math.max(0, 1 - Math.abs(q.v - sw) * 7); return <path key={i} d={q.d} fill={h > 0.02 ? `rgba(255,${Math.round(80 + 90 * (1 - h))},140,1)` : q.c} stroke={h > 0.02 ? '#ffd0e2' : q.c} strokeWidth={h > 0.02 ? 2.5 : 1} fillOpacity={h > 0.02 ? 0.35 + 0.55 * h : 1} />; })}
      <path d={`M${-prof(1) * 230} -640A${prof(1) * 230} 30 0 0 0 ${prof(1) * 230} -640`} fill="none" stroke="#fff" strokeWidth={6} />{Array.from({length: 15}, (_, i) => { const x0 = -prof(0) * 225 + i * ((prof(0) * 450) / 14), yy = 30 * Math.sqrt(Math.max(0, 1 - (x0 / (prof(0) * 230)) ** 2)); return <path key={i} d={`M${x0} ${yy - 6}l12 38M${x0} ${yy - 6}l-12 38`} stroke="#33496b" strokeWidth={6} />; })}
      {[0.86, 0.55].map((v, i) => [-0.4, 0.35].map((u) => <circle key={`${v}${u}`} cx={u * prof(v) * 230} cy={-v * 640 + 20} r={7} fill="#ff3f6e" opacity={Math.max(0.15, wave(t, 4, i * 0.5))} />))}
    </g>;
  };
  const scene = (
    <g>
      {HILL.map((h, l) => <g key={l}>{h.slice(0, -1).map((a, i) => { const b = h[i + 1]; return <g key={i}><path d={`M${a[0] - 1} ${a[1]}L${b[0] + 1} ${b[1]}V800H${a[0] - 1}Z`} fill={[['#8fb1cc', '#7fa3c2'], ['#5f86a8', '#527899']][l][i % 2]} /></g>; })}</g>)}
      <Tw k={2} x={1790} y={770} s={0.5} /><Tw k={0} x={1040} y={784} s={0.72} /><Tw k={1} x={1480} y={796} s={0.84} />
      <path d="M560 790V700H700V670H840V790Z" fill="#dfe8f2" /><path d="M700 700V670H840V790H760V700Z" fill="#a9bcd3" /><path d="M596 700V600H622V700M650 700V624H672V700" fill="#8299b8" />{[0, 1, 2, 3].map((i) => <rect key={i} x={580 + i * 44} y={730} width={26} height={24} fill="#ffd9a8" opacity={0.6 + 0.4 * wave(t, 3, i * 0.27)} />)}
      <path d="M-20 800L300 776L620 790L980 782L1400 798L1940 780V830H-20Z" fill="#3f6b6a" />{Array.from({length: 26}, (_, i) => { const x = i * 78 - 10, h = 40 + ((i * 29) % 44); return x > 540 && x < 1900 && i % 3 ? null : <g key={i}><path d={`M${x} ${796 - h}L${x - 22} 806H${x}Z`} fill="#4f8a7c" /><path d={`M${x} ${796 - h}L${x + 22} 806H${x}Z`} fill="#2f5f5e" /></g>; })}
    </g>
  );
  return (
    <AbsoluteFill style={{background: '#a9cbe6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6d9cc9" /><stop offset="0.55" stopColor="#bcd8ea" /><stop offset="0.8" stopColor="#ffdbe4" /></linearGradient><linearGradient id="lk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9cc4dd" /><stop offset="1" stopColor="#36648f" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#s)" />{Array.from({length: 26}, (_, i) => { const x = (i * 173) % 2000 - 60, y = (i % 4) * 160 - 40; return <path key={i} d={`M${x} ${y}l210 50l-140 130Z`} fill="#fff" opacity={0.05} />; })}
        {scene}
        <rect y={816} width={W} height={264} fill="url(#lk)" />
        {/* pantulan ringkas berpoligon */}
        {[[1040, 0.72], [1480, 0.84], [1790, 0.5]].map(([x, s], k) => <g key={k} opacity={0.4}>{Array.from({length: 9}, (_, i) => { const w = prof(i / 9) * 230 * s, y = 826 + i * 28, j = 10 * wave(t, 3, i * 0.17 + k * 0.3); return <path key={i} d={`M${x - w + j} ${y}L${x + w + j} ${y + 4}L${x + w * 0.9 - j} ${y + 20}L${x - w * 0.92 - j} ${y + 18}Z`} fill={i % 2 ? '#e6eff8' : '#c3d5e8'} />; })}</g>)}
        {Array.from({length: 30}, (_, i) => { const y = 836 + ((i * 47) % 230), x = (i * 211) % W; return <path key={i} d={`M${x + 24 * wave(t, 1, i * 0.13)} ${y}l${40 + (i % 4) * 26} -5l${50} 6l-60 6Z`} fill="#fff" opacity={0.22 + 0.16 * wave(t, 2, i * 0.21)} />; })}
        <path d="M-20 1100V1010L160 976L330 1024L520 1000L640 1100Z" fill="#234a50" /><path d="M160 976L330 1024L240 1100H60Z" fill="#2f6164" />{[60, 150, 260, 380].map((x, i) => <g key={x} transform={`translate(${x} ${1010 + (i % 2) * 14}) rotate(${1.4 * wave(t, 2, i * 0.2)})`}><path d={`M0 ${-150 - (i % 3) * 40}L-46 6H0Z`} fill="#3f8378" /><path d={`M0 ${-150 - (i % 3) * 40}L46 6H0Z`} fill="#1d4a4c" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
