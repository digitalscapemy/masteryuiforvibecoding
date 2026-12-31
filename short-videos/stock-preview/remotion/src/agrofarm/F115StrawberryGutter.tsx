import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Strawberi atas para gantung, isometrik: buah membesar dan memerah bergilir, titisan baja mengalir. */
const I = (x: number, y: number, z: number): [number, number] => [960 + (x - y) * 0.866, 560 + (x + y) * 0.5 - z];
const P = (...p: [number, number, number][]) => 'M' + p.map((q) => I(...q).map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';
const Box: React.FC<{x: number; y: number; z: number; a: number; b: number; c: number; t: string; l: string; r: string}> = ({x, y, z, a, b, c, t, l, r}) => (
  <g><path d={P([x, y + b, z], [x + a, y + b, z], [x + a, y + b, z + c], [x, y + b, z + c])} fill={l} /><path d={P([x + a, y, z], [x + a, y + b, z], [x + a, y + b, z + c], [x + a, y, z + c])} fill={r} /><path d={P([x, y, z + c], [x + a, y, z + c], [x + a, y + b, z + c], [x, y + b, z + c])} fill={t} /></g>
);
const mixc = (a: number[], b: number[], k: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(',')})`;
const sm = (a: number, b: number, x: number) => { const u = Math.max(0, Math.min(1, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
const Berry: React.FC<{u: number; sw: number}> = ({u, sw}) => {
  const g = 0.18 + 0.82 * sm(0.12, 0.6, u) * (1 - sm(0.94, 1, u)), rd = sm(0.42, 0.72, u), fl = (1 - sm(0.08, 0.2, u)) + sm(0.95, 1, u), c1 = mixc([196, 214, 120], [232, 44, 52], rd), c2 = mixc([150, 178, 82], [176, 18, 44], rd), L = 30 + 26 * g;
  return (
    <g transform={`rotate(${sw})`}><path d={`M0 0Q9 ${L * 0.4} 0 ${L}`} stroke="#6fa045" strokeWidth={3.4} fill="none" />
      <g transform={`translate(0 ${L}) scale(${g})`}><path d="M0 -4C20 -10 33 6 26 26C20 44 8 58 0 60C-8 58 -20 44 -26 26C-33 6 -20 -10 0 -4Z" fill={c1} /><path d="M4 -4C22 -8 33 8 26 26C20 44 8 58 0 60C14 44 20 20 4 -4Z" fill={c2} opacity={0.8} />{[[-13, 10], [-3, 16], [8, 10], [17, 16], [-17, 24], [-7, 29], [4, 27], [14, 30], [-9, 41], [2, 42]].map(([x, y], i) => <path key={i} d={`M${x} ${y - 2.6}q2.4 2.6 0 5q-2.4 -2.4 0 -5Z`} fill="#ffe27a" />)}<path d="M-17 4C-20 12 -18 20 -15 26" stroke="#fff" strokeWidth={4} strokeLinecap="round" fill="none" opacity={0.55} /><path d="M0 -8L-20 4L-10 -4L-9 10L0 0L9 10L10 -4L20 4Z" fill="#4f8f3a" /></g>
      {fl > 0.02 && <g transform={`translate(0 ${L + 4}) scale(${fl * 0.95})`}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-11} rx={8.4} ry={9.6} fill="#fff" stroke="#e6e2d2" strokeWidth={1} transform={`rotate(${a})`} />)}<circle r={6.4} fill="#f7c83a" /></g>}
    </g>
  );
};
const Leaf: React.FC<{a: number; l: number; c: string; d: string}> = ({a, l, c, d}) => (
  <g transform={`rotate(${a})`}><path d={`M0 0V${-l}`} stroke="#6fa045" strokeWidth={3.6} />{[-58, 58, 0].map((q) => <g key={q} transform={`translate(0 ${-l}) rotate(${q})`}><path d="M0 2C-9 -2 -21 -10 -18 -20L-20 -27L-13 -30L-11 -38L-3 -38L0 -43L3 -38L11 -38L13 -30L20 -27L18 -20C21 -10 9 -2 0 2Z" fill={c} /><path d="M0 2C9 -2 21 -10 18 -20L20 -27L13 -30L11 -38L3 -38L0 -43Z" fill={d} /><path d="M0 0V-38M0 -12L-11 -22M0 -12L11 -22M0 -22L-8 -31M0 -22L8 -31" stroke="#cfe89a" strokeWidth={1.4} fill="none" opacity={0.8} /></g>)}</g>
);
const ROWS = [-420, -150, 120, 390], X0 = -500, X1 = 520;
const PL = (() => { const r = mulberry32(7); return ROWS.map((y, j) => Array.from({length: 9}, (_, i) => ({x: X0 + 62 + i * 112, p: r(), a: r(), b: Array.from({length: 3}, (_, k) => ({o: -34 + k * 32 + r() * 10, ph: (r() * 0.5 + i * 0.11 + j * 0.23 + k * 0.31) % 1}))}))); })();

export const F115StrawberryGutter: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#cfe7dd'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#eef8f1" /><stop offset="0.5" stopColor="#cbe6da" /><stop offset="1" stopColor="#a2cfc3" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <g transform="translate(330 150) scale(.86)">
        <path d={P([-640, -600, -190], [700, -600, -190], [700, 640, -190], [-640, 640, -190])} transform="translate(0 26)" fill="#5c9c8e" opacity={0.35} />
        <Box x={-640} y={-600} z={-210} a={1340} b={1240} c={20} t="#f5fbf4" l="#b7d8c9" r="#93c2b2" />
        {Array.from({length: 11}, (_, i) => <path key={i} d={P([-640, -600 + i * 124, -190], [700, -600 + i * 124, -190])} stroke="#d5ebe0" strokeWidth={2.5} />)}{Array.from({length: 11}, (_, i) => <path key={i} d={P([-640 + i * 134, -600, -190], [-640 + i * 134, 640, -190])} stroke="#d5ebe0" strokeWidth={2.5} />)}
        {ROWS.map((y, j) => (
          <g key={j}>
            <path d={P([X0 + 20, y - 10, -190], [X1 + 20, y - 10, -190], [X1 + 20, y + 110, -190], [X0 + 20, y + 110, -190])} fill="#4f9484" opacity={0.26} />
            {[X0 + 60, X1 - 90].map((x) => <g key={x}><Box x={x} y={y + 26} z={-190} a={14} b={14} c={190} t="#fff" l="#d5dedd" r="#a9b9ba" /><Box x={x - 14} y={y + 12} z={-190} a={42} b={42} c={8} t="#e8eeee" l="#c1cccc" r="#98a9aa" /></g>)}
            <Box x={X0} y={y} z={0} a={X1 - X0} b={66} c={56} t="#6b4a36" l="#ffffff" r="#cfdad9" />
            <path d={P([X0, y, 56], [X1, y, 56], [X1, y + 7, 56], [X0, y + 7, 56])} fill="#fff" /><path d={P([X0, y + 59, 56], [X1, y + 59, 56], [X1, y + 66, 56], [X0, y + 66, 56])} fill="#fff" />
            {/* paip titis */}
            <path d={`M${I(X0 - 30, y + 33, 66).join(' ')}L${I(X1, y + 33, 66).join(' ')}`} stroke="#22525a" strokeWidth={7} strokeLinecap="round" /><path d={`M${I(X0 - 30, y + 33, 69).join(' ')}L${I(X1, y + 33, 69).join(' ')}`} stroke="#7fe0ea" strokeWidth={3.4} strokeLinecap="round" strokeDasharray="22 48" strokeDashoffset={-70 * 7 * t} />
            {PL[j].map((p, i) => { const [bx, by] = I(p.x, y + 33, 58), [fx, fy] = I(p.x, y + 68, 52), sw = wave(t, 1, p.p) * 4 + wave(t, 2, p.a) * 2; return (
              <g key={i}>
                <ellipse cx={bx} cy={by + 4} rx={42} ry={18} fill="#3a2518" opacity={0.5} />
                <g transform={`translate(${bx} ${by}) rotate(${sw})`}>{[-78, 72, -48, 44, -18, 16].map((a, k) => <Leaf key={k} a={a + p.p * 12 - 6} l={26 + (k > 1 ? 16 : 6) + p.a * 8} c={k % 2 ? '#4d9a45' : '#3b8640'} d={k % 2 ? '#3a8039' : '#2c6f36'} />)}</g>
                {p.b.map((b, k) => { const [x, yy] = [fx + b.o * 0.866, fy + b.o * 0.5]; return <g key={k} transform={`translate(${x} ${yy})`}><path d={`M${(bx - fx) * 0.75} ${(by - fy) * 0.75}Q0 -16 0 0`} stroke="#6fa045" strokeWidth={3.4} fill="none" /><Berry u={(b.ph + t) % 1} sw={wave(t, 2, b.ph) * 5} /></g>; })}
              </g>); })}
          </g>
        ))}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
