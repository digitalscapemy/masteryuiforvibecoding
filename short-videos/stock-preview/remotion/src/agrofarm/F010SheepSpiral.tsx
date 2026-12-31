import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pandangan udara minimal: empat lengan kawan biri-biri berpusar masuk ke bawah bumbung kandang bulat; anjing gembala mengelilingi. */
const CX = 1150, CY = 540, ARMS = 4, PER = 120;
const P = (a: number, s: number): [number, number] => { const r = 128 + 1180 * s ** 1.25, th = (a / ARMS) * TAU + 4.6 * Math.log(1 + 5 * s) + 0.4; return [CX + r * Math.cos(th), CY + r * Math.sin(th) * 0.98]; };
const SH = (() => { return Array.from({length: ARMS * PER}, (_, i) => ({a: i % ARMS, i: Math.floor(i / ARMS)})).map((h, _, all) => { void all; const q = mulberry32(7 + h.a * 50 + (h.i % 12)); q(); return {...h, dx: q() - 0.5, dy: q() - 0.5, s: 0.85 + q() * 0.3, w: q() < 0.06, p: q()}; }); })();
const TUFT = (() => { const r = mulberry32(44); return Array.from({length: 240}, () => ({x: r() * W, y: r() * H, s: 0.6 + r(), c: r() > 0.5 ? '#a9c08b' : '#7f9f68'})); })();

export const F010SheepSpiral: React.FC = () => {
  const t = useT(), adv = 12;
  const list = SH.map((h) => {
    const s = (((h.i - adv * t) / PER) % 1 + 1) % 1, [x, y] = P(h.a, s), [x2, y2] = P(h.a, Math.max(0, s - 0.006)), k = Math.min(1, s * 6) * (1 - 0.0), sp = 34 + 120 * s;
    return {h, s, x: x + h.dx * sp * k, y: y + h.dy * sp * k, an: (Math.atan2(y2 - y, x2 - x) * 180) / Math.PI + 7 * wave(t, 4, h.p), bob: 1 + 0.05 * wave(t, 12, h.p)};
  }).filter((q) => q.x > -40 && q.x < W + 40 && q.y > -40 && q.y < H + 40);
  const da = TAU * (0.1 - t), dr = 392, dx = CX + dr * Math.cos(da), dy = CY + dr * Math.sin(da), dan = (da * 180) / Math.PI - 90;
  return (
    <AbsoluteFill style={{background: '#93b079'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="f10g" cx="0.6" cy="0.5" r="0.8"><stop offset="0" stopColor="#b6cb97" /><stop offset="0.55" stopColor="#9ab981" /><stop offset="1" stopColor="#7a9c69" /></radialGradient>
          <radialGradient id="f10w" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#fffefa" /><stop offset="0.65" stopColor="#f3ede0" /><stop offset="1" stopColor="#c9c0ae" /></radialGradient>
          <symbol id="f10s" viewBox="-30 -24 60 48" overflow="visible"><path d="M17 -7L29 -6.500C33 -3 33 3 29 6.500L17 7Z" fill="#3c332e" /><path d="M19 -9l-3 -6M19 9l-3 6" stroke="#3c332e" strokeWidth={4} strokeLinecap="round" /><path d="M-22 -4C-26 -14 -14 -18 -9 -14C-4 -20 6 -18 8 -14C16 -17 23 -9 19 -3C24 2 20 12 12 12C8 18 -3 18 -7 13C-14 18 -24 12 -21 5C-26 3 -26 -2 -22 -4Z" fill="url(#f10w)" /><path d="M-13 -5q4 -5 8 0q4 5 8 0M-10 6q4 -5 8 0q4 4 7 0" stroke="#d3cab8" strokeWidth={1.800} fill="none" /></symbol>
        </defs>
        <rect width={W} height={H} fill="url(#f10g)" />
        {/* jalur ragut pudar mengikut pusaran */}
        {Array.from({length: ARMS}, (_, a) => <path key={a} d={'M' + Array.from({length: 90}, (_, i) => P(a, i / 89).map((v) => v.toFixed(1)).join(' ')).join('L')} stroke="#c7cf9f" strokeWidth={70} fill="none" opacity={0.42} strokeLinecap="round" />)}
        {Array.from({length: ARMS}, (_, a) => <path key={a} d={'M' + Array.from({length: 90}, (_, i) => P(a + 0.5, i / 89).map((v) => v.toFixed(1)).join(' ')).join('L')} stroke="#6f9160" strokeWidth={26} fill="none" opacity={0.16} />)}
        {TUFT.map((f, i) => <path key={i} d="M-5 0q2 -7 0 -11M0 0q0 -9 2 -14M5 0q0 -6 5 -10" transform={`translate(${f.x} ${f.y}) scale(${f.s}) rotate(${10 * wave(t, 2, f.x / 900)})`} stroke={f.c} strokeWidth={2.500} fill="none" />)}
        {/* bayang awan lembut */}
        <g fill="#33502f" opacity={0.13} transform={`translate(${60 * wave(t, 1)} ${26 * wave(t, 1, 0.25)})`}><path d="M80 180C120 60 330 40 420 120C540 60 680 160 640 260C620 380 380 400 300 340C180 400 40 320 80 180Z" /></g>
        {list.map((q, i) => <ellipse key={i} cx={q.x + 11} cy={q.y + 13} rx={27 * q.h.s} ry={18 * q.h.s} fill="#2f4a2a" opacity={0.3} transform={`rotate(${q.an} ${q.x + 11} ${q.y + 13})`} />)}
        {list.map((q, i) => <g key={i} transform={`translate(${q.x} ${q.y}) rotate(${q.an}) scale(${q.h.s * q.bob * 1.08} ${q.h.s * 1.08})`}><use href="#f10s" x={-30} y={-24} width={60} height={48} />{q.h.w ? <path d="M-22 -4C-26 -14 -14 -18 -9 -14C-4 -20 6 -18 8 -14C16 -17 23 -9 19 -3C24 2 20 12 12 12C8 18 -3 18 -7 13C-14 18 -24 12 -21 5C-26 3 -26 -2 -22 -4Z" fill="#4b3f39" /> : null}</g>)}
        {/* anjing gembala */}
        <g transform={`translate(${dx} ${dy}) rotate(${dan})`}><ellipse cx={8} cy={12} rx={30} ry={11} fill="#2f4a2a" opacity={0.3} />
          {[[-14, 0], [12, 0.5]].map(([x, p], i) => <path key={i} d={`M${x} -7l${11 * wave(t, 40, p)} -8M${x} 7l${11 * wave(t, 40, p + 0.5)} 8`} stroke="#222026" strokeWidth={5} strokeLinecap="round" />)}
          <path d={`M-22 0Q-36 ${8 * wave(t, 20)} -46 ${12 * wave(t, 20)}`} stroke="#222026" strokeWidth={7} strokeLinecap="round" fill="none" /><ellipse rx={25} ry={10} fill="#222026" /><ellipse cx={15} rx={7} ry={10} fill="#fff" /><path d="M20 -8L36 -6L45 0L36 6L20 8Z" fill="#222026" /><path d="M30 -2.500L45 0L30 2.500Z" fill="#fff" /></g>
        {/* bumbung kandang bulat */}
        <ellipse cx={CX + 30} cy={CY + 36} rx={176} ry={172} fill="#2b4226" opacity={0.36} />
        <circle cx={CX} cy={CY} r={166} fill="#8c4330" />
        {Array.from({length: 16}, (_, i) => { const a = (i / 16) * TAU, b = ((i + 1) / 16) * TAU, l = 0.5 + 0.5 * Math.cos(a + 2.4); return <path key={i} d={`M${CX} ${CY}L${CX + 166 * Math.cos(a)} ${CY + 166 * Math.sin(a)}A166 166 0 0 1 ${CX + 166 * Math.cos(b)} ${CY + 166 * Math.sin(b)}Z`} fill={`rgb(${Math.round(150 + 78 * l)},${Math.round(64 + 58 * l)},${Math.round(44 + 42 * l)})`} stroke="#6f3020" strokeWidth={2} />; })}
        {[60, 98, 134].map((r) => <circle key={r} cx={CX} cy={CY} r={r} fill="none" stroke="#6f3020" strokeWidth={2.500} opacity={0.4} />)}
        <circle cx={CX + 5} cy={CY + 6} r={30} fill="#5d2618" opacity={0.5} /><circle cx={CX} cy={CY} r={26} fill="#f1e4cd" />
        <g transform={`translate(${CX} ${CY}) rotate(${35 * wave(t, 1)})`}><path d="M-46 0H40" stroke="#3b2b26" strokeWidth={6} /><path d="M40 -11L62 0L40 11Z" fill="#3b2b26" /><path d="M-60 -14L-40 0L-60 14Z" fill="#3b2b26" /></g>
      </svg>
    </AbsoluteFill>
  );
};
