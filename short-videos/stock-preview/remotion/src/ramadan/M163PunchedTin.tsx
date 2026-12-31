import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kepingan timah ditebuk paku satu demi satu; setiap lubang membocorkan cahaya ambar. */
const CX = 660, CY = 520, N = 24, T0 = 0.06, S = 0.031;
const sm = (v: number) => { const x = Math.max(0, Math.min(1, v)); return x * x * (3 - 2 * x); };
const star = (n: number, r1: number, r2: number, per: number) => { const v = Array.from({length: n * 2}, (_, i) => { const a = (i * Math.PI) / n - Math.PI / 2, r = i % 2 ? r2 : r1; return [Math.cos(a) * r, Math.sin(a) * r]; }); return v.flatMap((p, i) => { const q = v[(i + 1) % v.length]; return Array.from({length: per}, (_, k) => [p[0] + ((q[0] - p[0]) * k) / per, p[1] + ((q[1] - p[1]) * k) / per]); }); };
const FIX: number[][] = [...star(8, 330, 216, 5), ...star(8, 140, 84, 2), ...Array.from({length: 8}, (_, i) => { const a = (i * TAU) / 8 + TAU / 16; return [Math.cos(a) * 292, Math.sin(a) * 292]; }), ...Array.from({length: 48}, (_, i) => { const a = (i * TAU) / 48; return [Math.cos(a) * 402, Math.sin(a) * 402]; }), [0, 0]];
const NEW = Array.from({length: N}, (_, i) => { const a = (i * TAU) / N - Math.PI / 2; return [Math.cos(a) * 180, Math.sin(a) * 180]; });
const SCR = (() => { const r = mulberry32(7); return Array.from({length: 120}, () => ({x: r() * 1040 - 520, y: r() * 940 - 470, a: r() * 180, l: 10 + r() * 90, o: 0.03 + r() * 0.08})); })();
const HAZE = (() => { const r = mulberry32(17); return Array.from({length: 40}, () => ({x: 1150 + r() * 740, y: r() * H, p: r(), s: 2 + r() * 4})); })();

const Hole: React.FC<{x: number; y: number; o: number; r?: number}> = ({x, y, o, r = 9}) => <g transform={`translate(${x} ${y})`}><circle r={r + 5} fill="#1d2a3a" /><path d={`M${-r - 4} 2A${r + 4} ${r + 4} 0 0 0 ${r + 4} 2`} stroke="#90a9c0" strokeWidth={2.5} fill="none" opacity={0.55} /><circle r={r} fill="#060b12" /><circle r={r * 5.5} fill="url(#gl)" opacity={o * 0.8} /><circle r={r} fill="#ffe7a8" opacity={o} /></g>;

export const M163PunchedTin: React.FC = () => {
  const t0 = useT(), t = (t0 + 0.8) % 1, n = (t - T0) / S, lit = 1 - sm((t - 0.9) / 0.06) + sm((t - 0.99) / 0.01) * 0, base = t > 0.9 ? 1 - sm((t - 0.9) / 0.06) : sm((t + 0.0) / 0.05);
  const fl = 0.93 + 0.04 * wave(t0, 5) + 0.03 * wave(t0, 8, 0.3), done = Math.max(0, Math.min(N, Math.floor(n) + 1));
  const i0 = Math.max(0, Math.min(N - 1, Math.floor(n))), u = n < 0 ? 0 : n >= N ? 1 : n - Math.floor(n), i1 = Math.min(N - 1, i0 + 1), k = n >= 0 && n < N - 1 ? sm((u - 0.2) / 0.55) : 0;
  const wr = n > N - 1 ? sm((n - N + 1) / 3) : 0;
  const nx = NEW[i0][0] + (NEW[i1][0] - NEW[i0][0]) * k + (NEW[0][0] - NEW[N - 1][0]) * wr, ny = NEW[i0][1] + (NEW[i1][1] - NEW[i0][1]) * k + (NEW[0][1] - NEW[N - 1][1]) * wr;
  const rest = n < 0 ? 1 - sm((t - T0 + 0.05) / 0.05) : n > N - 1 ? sm((n - N + 1) / 3) : 0, lift = Math.max(rest * 330, n >= 0 && n < N - 1 ? Math.sin(Math.PI * Math.min(1, u)) * 34 : 0);
  return (
    <AbsoluteFill style={{background: '#0a1626'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#10233b" /><stop offset="1" stopColor="#060d18" /></linearGradient>
          <linearGradient id="tin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6d86a0" /><stop offset="0.3" stopColor="#42596f" /><stop offset="0.55" stopColor="#5c7690" /><stop offset="1" stopColor="#243546" /></linearGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#ffcf6a" stopOpacity="0.85" /><stop offset="0.35" stopColor="#ff9a2c" stopOpacity="0.32" /><stop offset="1" stopColor="#ff8a1c" stopOpacity="0" /></radialGradient>
          <radialGradient id="halo" gradientUnits="userSpaceOnUse" cx={CX} cy={CY} r={980}><stop offset="0.35" stopColor="#ffa63c" stopOpacity="0.55" /><stop offset="0.62" stopColor="#c8631a" stopOpacity="0.16" /><stop offset="1" stopColor="#c8631a" stopOpacity="0" /></radialGradient>
          <linearGradient id="nl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f0f5fa" /><stop offset="0.45" stopColor="#a4b4c4" /><stop offset="1" stopColor="#3d4a58" /></linearGradient>
          <linearGradient id="ray" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffbe5a" stopOpacity="0.3" /><stop offset="1" stopColor="#ffbe5a" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M0 ${i * 128 + 60}H${W}`} stroke="#000" strokeOpacity={0.3} strokeWidth={4} />)}
        <rect width={W} height={H} fill="url(#halo)" opacity={base * fl} />
        <g transform={`translate(${CX} ${CY}) rotate(-3)`}>
          <rect x={-505} y={-462} width={1040} height={966} rx={18} fill="#02060c" opacity={0.6} />
          <rect x={-520} y={-480} width={1040} height={960} rx={16} fill="url(#tin)" stroke="#a7bccf" strokeWidth={3} />
          {SCR.map((s, i) => <path key={i} transform={`translate(${s.x * 0.9} ${s.y * 0.92}) rotate(${s.a})`} d={`M0 0h${s.l * 0.5}`} stroke={i % 2 ? '#fff' : '#0a121c'} strokeOpacity={s.o} strokeWidth={2.5} />)}
          <rect x={-490} y={-450} width={980} height={900} rx={8} fill="none" stroke="#1d2a3a" strokeWidth={4} strokeDasharray="2 14" strokeLinecap="round" />
          {[-1, 1].flatMap((a) => [-1, 1].map((b) => <g key={`${a}${b}`} transform={`translate(${a * 440} ${b * 400})`}>{[[0, 0], [-30, 0], [30, 0], [0, -30], [0, 30]].map(([x, y], i) => <Hole key={i} x={x} y={y} o={base * fl} r={7} />)}</g>))}
          {FIX.map(([x, y], i) => <Hole key={i} x={x} y={y} o={base * fl * (0.88 + 0.12 * wave(t0, 4, i * 0.13))} r={i < 80 ? 8 : 9} />)}
          {NEW.map(([x, y], i) => i < done && lit > 0 ? <g key={i} opacity={Math.min(1, lit * 1.5)}><Hole x={x} y={y} o={lit * fl} r={10} />{(() => { const v = (n - i) / 3; return v < 1 ? <circle cx={x} cy={y} r={14 + v * 74} fill="none" stroke="#ffe0a0" strokeWidth={5 * (1 - v)} opacity={1 - v} /> : null; })()}</g> : <circle key={i} cx={x} cy={y} r={3} fill="#1d2a3a" opacity={0.7} />)}
          {/* paku penebuk */}
          <g transform={`translate(${nx + lift * 1.3} ${ny + lift * 0.62}) rotate(26)`}>
            <path d="M10 12L90 26H520V60H90Z" fill="#02060c" opacity={0.45} transform={`translate(${10 - lift * 0.05} ${26 + lift * 0.6})`} />
            <path d="M0 0L84 -17H470V17H84Z" fill="url(#nl)" /><path d="M84 -17V17" stroke="#3d4a58" strokeWidth={2} /><path d="M466 -30H500C512 -30 512 30 500 30H466Z" fill="url(#nl)" />{[150, 170, 190, 210, 230, 250].map((x) => <path key={x} d={`M${x} -17l10 34`} stroke="#4c5a69" strokeWidth={4} />)}
            <path d="M0 0L84 -17H200" stroke="#ffcf7a" strokeWidth={3} fill="none" opacity={base * 0.8} />
          </g>
        </g>
        {HAZE.map((h, i) => <circle key={i} cx={h.x + wave(t0, 1, h.p) * 30} cy={h.y + wave(t0, 1, h.p * 3) * 30} r={h.s} fill="#ffca7a" opacity={base * (0.12 + 0.1 * wave(t0, 2, h.p))} />)}
      </svg>
    </AbsoluteFill>
  );
};
