import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = clamp((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const f1 = (n: number) => Math.round(n * 100) / 100;
const Svg: React.FC<{bg?: string; children?: React.ReactNode}> = ({bg, children}) => (
  <AbsoluteFill style={{background: bg}}>
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <defs>
        <radialGradient id="hi" cx="0.34" cy="0.28" r="0.5"><stop offset="0" stopColor="#fff" stopOpacity="0.85" /><stop offset="0.25" stopColor="#fff" stopOpacity="0.3" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        <radialGradient id="sh" cx="0.4" cy="0.35" r="0.68"><stop offset="0.35" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#0a0620" stopOpacity="0.55" /></radialGradient>
        <radialGradient id="sd"><stop offset="0" stopColor="#05030f" stopOpacity="0.55" /><stop offset="0.6" stopColor="#05030f" stopOpacity="0.22" /><stop offset="1" stopColor="#05030f" stopOpacity="0" /></radialGradient>
      </defs>
      {children}
    </svg>
  </AbsoluteFill>
);
const Rg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} cx={a[0]} cy={a[1]} r={a[2]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</radialGradient>;
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;
const Glow: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'g' + c.slice(1)}><stop offset="0" stopColor={c} stopOpacity="0.95" /><stop offset="0.18" stopColor={c} stopOpacity="0.55" /><stop offset="0.5" stopColor={c} stopOpacity="0.16" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#g${c.slice(1)})`} /></g>;

export const X0534TubeLantern: React.FC = () => {
  const t = useT(), X = 620, Y = 540, N = 12, on = (i: number) => { const a = 0.02 + i * 0.035, q = t, f = q > a && q < a + 0.03 ? (Math.sin((q - a) * 1400) > 0 ? 0.9 : 0.25) : 0; return Math.max(f, ss(a + 0.03, a + 0.045, q)) * (1 - ss(0.93, 0.985, q)) * (0.94 + 0.06 * wave(t, 17, i * 0.3)); }, O = ar(N, on), all = O.reduce((a: number, b: number) => a + b, 0) / N;
  const e = (u: number) => `M${X + u * 90} ${Y - 218}C${X + u * 360} ${Y - 150} ${X + u * 360} ${Y + 150} ${X + u * 90} ${Y + 218}`;
  const S: [string, string, number][] = [[e(-1), '#ff3a4a', 0], [e(1), '#ff3a4a', 1], [e(-0.62), '#ff3a4a', 2], [e(0.62), '#ff3a4a', 3], [e(-0.24), '#ff3a4a', 4], [e(0.24), '#ff3a4a', 5], [`M${X - 96} ${Y - 236}H${X + 96}V${Y - 268}H${X - 96}Z`, '#ffc83c', 6], [`M${X - 96} ${Y + 236}H${X + 96}V${Y + 268}H${X - 96}Z`, '#ffc83c', 7], [`M${X} ${Y - 284}V${Y - 360}C${X - 50} ${Y - 360} ${X - 50} ${Y - 420} ${X} ${Y - 420}C${X + 50} ${Y - 420} ${X + 50} ${Y - 360} ${X} ${Y - 360}`, '#ffc83c', 8], [ar(5, (i) => `M${X + (i - 2) * 34} ${Y + 286}V${Y + 420 - Math.abs(i - 2) * 16}`).join(''), '#ff3a4a', 9], [`M${X - 430} ${Y + 150}C${X - 470} ${Y + 150} ${X - 480} ${Y + 96} ${X - 436} ${Y + 90}C${X - 430} ${Y + 40} ${X - 360} ${Y + 40} ${X - 350} ${Y + 84}C${X - 300} ${Y + 80} ${X - 300} ${Y + 150} ${X - 340} ${Y + 150}Z`, '#4ae0ff', 10], [`M${X + 330} ${Y - 130}C${X + 290} ${Y - 130} ${X + 284} ${Y - 184} ${X + 326} ${Y - 190}C${X + 334} ${Y - 240} ${X + 404} ${Y - 240} ${X + 414} ${Y - 196}C${X + 464} ${Y - 200} ${X + 464} ${Y - 130} ${X + 424} ${Y - 130}Z`, '#4ae0ff', 11]];
  return (
    <Svg bg="#150a18">
      <defs><pattern id="br" width={160} height={92} patternUnits="userSpaceOnUse"><rect width={160} height={92} fill="#170b1a" /><rect x={3} y={3} width={154} height={40} rx={3} fill="#2c1628" /><rect x={-77} y={49} width={154} height={40} rx={3} fill="#28132a" /><rect x={83} y={49} width={154} height={40} rx={3} fill="#301830" /><path d="M3 5H157M-77 51H77M83 51H160" stroke="#472440" strokeWidth={2.4} opacity={0.6} /></pattern><Rg id="vg" a={[X, Y, 1300]} u s={[[0, '#0a0410', 0], [0.45, '#0a0410', 0.4], [1, '#07030c', 0.92]]} /></defs>
      <Full f="url(#br)" /><Full f="url(#vg)" /><Glow x={X} y={Y} r={760} c="#ff3a4a" o={f1(0.62 * all)} /><Glow x={X} y={Y - 300} r={330} c="#ffb83c" o={f1(0.4 * (O[6] + O[8]) / 2)} /><Glow x={X - 390} y={Y + 100} r={300} c="#3ad0ff" o={f1(0.45 * O[10])} /><Glow x={X + 374} y={Y - 180} r={300} c="#3ad0ff" o={f1(0.45 * O[11])} />
      {S.map(([d, c, i]) => <g key={i} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke="#07030c" strokeWidth={15} opacity={0.6} transform="translate(9 12)" /><path d={d} stroke="#5a4454" strokeWidth={12} /><g opacity={f1(O[i])}><path d={d} stroke={c} strokeWidth={46} opacity={0.12} /><path d={d} stroke={c} strokeWidth={28} opacity={0.26} /><path d={d} stroke={c} strokeWidth={14} /><path d={d} stroke="#fff4e8" strokeWidth={5.5} /></g></g>)}
      {[[X - 90, Y - 190], [X + 90, Y + 190], [X - 290, Y], [X + 290, Y], [X, Y - 345]].map(([x, y], i) => <path key={i} d={`M${x - 11} ${y}h22`} stroke="#1c1420" strokeWidth={11} strokeLinecap="round" />)}<path d={`M${X - 96} ${Y + 268}C${X - 200} ${Y + 380} ${X - 300} ${Y + 300} ${X - 330} 1080`} stroke="#07030c" strokeWidth={8} fill="none" />
    </Svg>
  );
};
