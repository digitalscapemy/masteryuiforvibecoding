import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cat air: telekung putih atas ampaian di halaman kampung, kain beralun. */
const R = mulberry32(404);
const blob = (r: () => number, cx: number, cy: number, rx: number, ry: number, n = 16) => { const p = Array.from({length: n}, (_, i) => { const a = (i * TAU) / n, k = 0.82 + r() * 0.34; return [cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]; }); return p.map((q, i) => { const m = p[(i + 1) % n], e = [(q[0] + m[0]) / 2, (q[1] + m[1]) / 2]; return `${i ? 'Q' + q + ' ' : 'M'}${e}`; }).join('') + `Q${p[0]} ${(p[0][0] + p[1][0]) / 2},${(p[0][1] + p[1][1]) / 2}Z`; };
const WASH = Array.from({length: 26}, () => ({d: blob(R, R() * W, R() * 560, 180 + R() * 330, 50 + R() * 110), c: ['#a9d3e8', '#c5e3ee', '#8fc3de', '#e6f2f0', '#f8e4cf'][Math.floor(R() * 5)], o: 0.14 + R() * 0.2}));
const BUSH = Array.from({length: 42}, (_, i) => ({d: blob(R, i * 48 - 20 + R() * 40, 740 + R() * 40, 60 + R() * 60, 40 + R() * 62, 12), c: ['#8fb48a', '#a8c79a', '#6f9f86', '#c3d5a0', '#7fae9c'][Math.floor(R() * 5)], o: 0.28 + R() * 0.25}));
const GR = Array.from({length: 40}, () => ({d: blob(R, R() * W, 850 + R() * 230, 120 + R() * 240, 16 + R() * 40, 12), c: ['#b9d08e', '#9dbf84', '#dbe0a8', '#86ad7a'][Math.floor(R() * 4)], o: 0.2 + R() * 0.25}));
const SPL = Array.from({length: 90}, () => ({x: R() * W, y: R() * H, r: 1.4 + R() * R() * 8, c: ['#8fc3de', '#9dbf84', '#d8a48a'][Math.floor(R() * 3)], o: 0.12 + R() * 0.2}));
const LY = (x: number) => 236 + 46 * Math.sin((Math.PI * (x - 150)) / 1620);
/** satu telekung: lajur kain, lipatan bergerak ke bawah angin */
const Cloth: React.FC<{x: number; w0: number; w1: number; h: number; t: number; ph: number; tint: string; id: string}> = ({x, w0, w1, h, t, ph, tint, id}) => {
  const N = 30, M = 12, P = (u: number, v: number): [number, number] => {
    const a = v ** 1.25, s = wave(t, 2, ph - u * 0.55 - v * 0.28), s2 = wave(t, 1, ph + 0.1 - v * 0.15), wd = w0 + (w1 - w0) * v ** 0.8;
    return [x + (u - 0.5) * wd + a * (52 * s2 + 20 * s) + 34 * a, LY(x + (u - 0.5) * w0) + v * h - a * (34 * Math.abs(s2) * 0.5 + 17 * s) + 16 * v * v * Math.sin(u * Math.PI)];
  };
  const line = (u: number, a = 0, b = 1) => Array.from({length: M + 1}, (_, j) => P(u, a + ((b - a) * j) / M));
  const row = (v: number) => Array.from({length: N + 1}, (_, i) => P(i / N, v));
  const p = (q: [number, number][]) => 'M' + q.map((k) => k.map((n) => n.toFixed(1)).join(' ')).join('L');
  const out = p([...row(0), ...line(1), ...row(1).reverse(), ...line(0).reverse()]) + 'Z';
  return (
    <g>
      <clipPath id={id}><path d={out} /></clipPath>
      <path d={out} fill="#7fa6bd" opacity={0.2} transform="translate(20 14)" />
      <path d={out} fill="#fdfcf6" />
      <g clipPath={`url(#${id})`}>
        {Array.from({length: N}, (_, i) => { const u = i / N, k = wave(t, 2, ph - u * 0.55 - 0.2 + 0.25) * 0.5 + 0.5 * Math.sin(u * 31 + ph * 9), o = Math.max(0, k) * 0.34; return <path key={i} d={p([...line(u, 0.05), ...line(u + 1.15 / N, 0.05).reverse()]) + 'Z'} fill={tint} opacity={o} />; })}
        {[0.4, 0.5, 0.6, 0.7, 0.8].map((v) => <path key={v} d={p([...row(v), ...line(1, v, 1), ...row(1).reverse(), ...line(0, v, 1).reverse()]) + 'Z'} fill={tint} opacity={0.04} />)}
        {/* bukaan muka + renda, dan jahitan tudung */}
        {(() => { const el = (k: number, n = 28) => Array.from({length: n}, (_, i) => { const a = (i * TAU) / n; return P(0.5 + Math.cos(a) * 0.19 * k, 0.17 + Math.sin(a) * 0.105 * k * (Math.sin(a) < 0 ? 1.1 : 0.95)); }); return <g><path d={p(el(1.28)) + 'Z'} fill="#fff" stroke="#8fb0c6" strokeWidth={3} /><path d={p(el(1)) + 'Z'} fill={tint} opacity={0.75} /><path d={p(el(1)) + 'Z'} fill="none" stroke="#5f88a3" strokeWidth={3} />{el(1.14, 22).map(([a, b], i) => <circle key={i} cx={a} cy={b} r={3.6} fill="#c99a86" opacity={0.8} />)}<path d={p([P(0.12, 0.44), P(0.3, 0.52), P(0.5, 0.545), P(0.7, 0.52), P(0.88, 0.44)])} fill="none" stroke="#8fb0c6" strokeWidth={4} strokeDasharray="10 8" strokeLinecap="round" /></g>; })()}
        {/* renda */}
        {[0.9, 0.955].map((v, k) => <path key={v} d={p(row(v))} stroke={['#7d9fb8', '#b98a7a'][k]} strokeWidth={5} strokeDasharray={k ? '3 12' : '14 7'} strokeLinecap="round" fill="none" opacity={0.7} />)}
        {Array.from({length: 11}, (_, i) => { const [a, b] = P((i + 0.5) / 11, 0.928); return <g key={i} opacity={0.75}>{[0, 1, 2, 3, 4].map((m) => <ellipse key={m} cx={a} cy={b - 6} rx={3.2} ry={6} fill="#8fb0c6" transform={`rotate(${m * 72} ${a} ${b})`} />)}<circle cx={a} cy={b} r={2.6} fill="#d19a7e" /></g>; })}
      </g>
      <path d={out} fill="none" stroke="#6d93ab" strokeWidth={3.4} opacity={0.55} strokeLinejoin="round" />
      <path d={out} fill="none" stroke="#4f7a96" strokeWidth={1.4} opacity={0.5} transform="translate(2 1)" />
      {[0.08, 0.5, 0.92].map((u) => { const [a, b] = P(u, 0); return <g key={u} transform={`translate(${a} ${b})`}><path d="M-6 -20L6 -20L8 22L2 24L0 4L-2 24L-8 22Z" fill="#d9a06c" stroke="#9a6236" strokeWidth={2.4} opacity={0.95} /></g>; })}
    </g>
  );
};
export const M407TelekungBreeze: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#fbf8ef" />
        {WASH.map((w, i) => <path key={i} d={w.d} fill={w.c} opacity={w.o} transform={`translate(${wave(t, 1, i * 0.13) * 14} 0)`} />)}
        {/* rumah kampung */}
        <g transform="translate(1330 500)" strokeLinejoin="round">
          <path d="M-20 60L150 -96L330 60Z" fill="#b5705a" opacity={0.75} /><path d="M150 -96L330 60H470L330 -80Z" fill="#9c5c4c" opacity={0.7} /><path d="M-20 60L150 -96L330 60Z" fill="#d79a7c" opacity={0.35} transform="translate(6 8)" />
          <path d="M14 60H440V200H14Z" fill="#c9a27a" opacity={0.7} /><path d="M14 60H300V200H14Z" fill="#e0c09a" opacity={0.55} />
          <path d={Array.from({length: 14}, (_, i) => `M${30 + i * 30} 64V198`).join('')} stroke="#8a6040" strokeWidth={2} opacity={0.4} />
          <path d="M70 92H130V170H70ZM190 92H250V170H190Z" fill="#6e8ea0" opacity={0.75} /><path d="M100 92V170M220 92V170" stroke="#fbf8ef" strokeWidth={4} />
          {[30, 160, 300, 420].map((x) => <path key={x} d={`M${x} 200V280`} stroke="#8a6040" strokeWidth={12} opacity={0.65} />)}
        </g>
        {/* pokok kelapa */}
        <g>
          <path d="M1770 800C1762 620 1780 440 1730 262" stroke="#a98a68" strokeWidth={24} fill="none" opacity={0.65} strokeLinecap="round" /><path d="M1776 800C1770 620 1788 440 1736 262" stroke="#7d6248" strokeWidth={7} fill="none" opacity={0.4} />
          {[-190, -160, -125, -85, -50, -15, 15, 170].map((a, i) => <g key={a} transform={`translate(1730 262) rotate(${a + wave(t, 1, i * 0.07) * 4 + wave(t, 2, i * 0.13) * 2})`} opacity={0.72}><path d="M0 0C70 -44 160 -34 220 40C150 6 70 4 0 12Z" fill={i % 2 ? '#7fae8c' : '#5f967c'} />{Array.from({length: 9}, (_, k) => <path key={k} d={`M${26 + k * 21} ${-14 + Math.abs(k - 3) * 2.6}l12 46`} stroke={i % 2 ? '#7fae8c' : '#5f967c'} strokeWidth={6} strokeLinecap="round" />)}</g>)}
        </g>
        {BUSH.map((w, i) => <path key={i} d={w.d} fill={w.c} opacity={w.o} transform={`translate(${wave(t, 1, i * 0.21) * 5} 0)`} />)}
        <path d={`M0 800C400 780 900 806 ${W} 786V${H}H0Z`} fill="#d5e0a8" opacity={0.75} />
        {GR.map((w, i) => <path key={i} d={w.d} fill={w.c} opacity={w.o} />)}
        {/* bayang */}
        {[470, 910, 1290].map((x, i) => <ellipse key={x} cx={x + 90 + wave(t, 1, i * 0.18) * 22} cy={1000} rx={210} ry={20} fill="#6d8f6e" opacity={0.3} />)}
        {/* tiang + tali */}
        {[150, 1770].map((x) => <g key={x}><path d={`M${x} 170V1010`} stroke="#a3754e" strokeWidth={22} strokeLinecap="round" opacity={0.85} /><path d={`M${x + 5} 176V1004`} stroke="#6f4a2e" strokeWidth={6} opacity={0.45} /><path d={`M${x - 60} 236H${x + 60}`} stroke="#a3754e" strokeWidth={15} strokeLinecap="round" opacity={0.85} /></g>)}
        <path d={'M' + Array.from({length: 41}, (_, i) => { const x = 150 + i * 40.5; return `${x} ${LY(x)}`; }).join('L')} stroke="#6b6357" strokeWidth={5} fill="none" />
        <Cloth id="a" x={470} w0={220} w1={390} h={610} t={t} ph={0} tint="#8fb4cc" />
        <Cloth id="b" x={905} w0={210} w1={350} h={560} t={t} ph={0.22} tint="#b9a7c4" />
        <Cloth id="c" x={1300} w0={190} w1={310} h={500} t={t} ph={0.46} tint="#9cc0b8" />
        {SPL.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill={s.c} opacity={s.o} />)}
      </svg>
    </AbsoluteFill>
  );
};
