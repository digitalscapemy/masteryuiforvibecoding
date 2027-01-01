import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Isometrik: rak ladang cengkerik, karton telur, cengkerik melompat antara dulang. */
const A = 0.866, pr = (x: number, y: number, z: number) => [(x - z) * A, (x + z) * 0.5 - y];
const pg = (P: number[][]) => 'M' + P.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';
const bx = (x: number, y: number, z: number, a: number, h: number, b: number, c: string, k: string) => <g key={k} stroke={mix(c, '#1f2a30', 0.45)} strokeWidth={2.5} strokeLinejoin="round"><path d={pg([pr(x, y + h, z + b), pr(x + a, y + h, z + b), pr(x + a, y, z + b), pr(x, y, z + b)])} fill={mix(c, '#1f2a30', 0.1)} /><path d={pg([pr(x + a, y + h, z), pr(x + a, y + h, z + b), pr(x + a, y, z + b), pr(x + a, y, z)])} fill={mix(c, '#1f2a30', 0.28)} /><path d={pg([pr(x, y + h, z), pr(x + a, y + h, z), pr(x + a, y + h, z + b), pr(x, y + h, z + b)])} fill={mix(c, '#ffffff', 0.25)} /></g>;
const CR = R(5, 30, (r) => [r(), r(), r(), r()]);
export const G0090CricketFarm: React.FC = () => {
  const t = useT(), K = '#3a2a1c';
  const cricket = (s: number, j: number, f: number, k: string | number) => <g key={k} transform={`scale(${s * f} ${s})`}><path d={`M-22 -4L${-46 - j * 26} ${-34 + j * 30}L${-60 - j * 50} ${6 + j * 20}`} stroke={K} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={sm([-44, -4, -20, -18, 16, -18, 36, -10, 34, 6, 0, 12, -36, 8])} fill="#8a5f34" stroke={K} strokeWidth={4} /><path d={sm([-54, 2, -20, -18, 14, -16, 6, -2, -30, 6])} fill="#b58648" stroke={K} strokeWidth={3} /><circle cx={38} cy={-6} r={13} fill="#6b4524" stroke={K} strokeWidth={4} /><circle cx={43} cy={-9} r={4} fill="#fff" /><path d={`M46 -14Q${70} ${-50 + wave(t, 7) * 10} ${104} ${-44 + wave(t, 7, 0.2) * 16}M44 -16Q62 -60 84 ${-70 + wave(t, 7, 0.3) * 12}`} stroke={K} strokeWidth={3} fill="none" /><path d="M10 8l10 16M-4 10l-2 16M24 4l16 14" stroke={K} strokeWidth={4.5} strokeLinecap="round" /></g>;
  const carton = (x: number, y: number, z: number, n: number, m: number, k: string) => <g key={k}>{bx(x, y, z, n * 34, 14, m * 34, '#b9b6ac', k + 'b')}{Array.from({length: n * m}, (_, i) => { const a = i % n, b = Math.floor(i / n), [X, Y] = pr(x + a * 34 + 17, y + 14, z + b * 34 + 17); return <path key={i} d={`M${X - 15} ${Y}Q${X - 8} ${Y - 26} ${X} ${Y - 26}T${X + 15} ${Y}Q${X} ${Y + 10} ${X - 15} ${Y}Z`} fill={(a + b) % 2 ? '#d6d3c8' : '#c6c3b8'} stroke="#8a877c" strokeWidth={2} />; })}</g>;
  const LV = [0, 250, 500], off = [[560, 0], [-20, 0]];
  return (
    <AbsoluteFill style={{background: '#cfe28a'}}><Svg>
      <defs>{rg('b', [[0, '#eaf3bd'], [1, '#a9c75a']], 0.5, 0.4, 0.8)}{rg('lp', [[0, '#fff6c0', 0.8], [1, '#fff6c0', 0]])}</defs><rect width={W} height={H} fill="url(#b)" /><path d={Array.from({length: 46}, (_, i) => { const q = -2200 + i * 100, a = pr(q, 0, -2400), b = pr(q, 0, 2400), c = pr(-2400, 0, q), d = pr(2400, 0, q); return `M${960 + a[0]} ${760 + a[1]}L${960 + b[0]} ${760 + b[1]}M${960 + c[0]} ${760 + c[1]}L${960 + d[0]} ${760 + d[1]}`; }).join('')} stroke="#8fb045" strokeWidth={2.5} opacity={0.35} />
      {off.map(([ox], m) => <g key={m} transform={`translate(${m ? 620 : 1330} ${m ? 790 : 800}) scale(${m ? 0.95 : 0.95})`}>
        <ellipse cx={0} cy={60} rx={480} ry={180} fill="#6f8a35" opacity={0.35} />{[[-220, -140], [220, -140], [-220, 140]].map(([x, z], i) => <g key={i}>{bx(x - 9, 0, z - 9, 18, 730, 18, '#8a9aa5', 'p' + i + ox)}</g>)}
        {LV.map((y, l) => <g key={l}>{bx(-220, y + 20, -140, 440, 14, 280, '#e9e4d2', 's' + l)}{bx(-206, y + 34, -126, 412, 46, 10, '#f6f2e2', 'w' + l)}{bx(-206, y + 34, -116, 10, 46, 236, '#f6f2e2', 'v' + l)}{carton(-180, y + 36, -100, 5, 3, 'c' + l)}{carton(20, y + 36, 6, 5, 3, 'd' + l)}{bx(-150, y + 36, 50, 70, 12, 50, '#5fae5a', 'f' + l)}{[0, 1, 2, 3].map((i) => { const [X, Y] = pr(-136 + i * 14, y + 50, 74 + (i % 2) * 12); return <path key={i} d={`M${X} ${Y}q-10 -18 0 -30q12 12 0 30`} fill="#8fd06a" stroke="#3f7f3a" strokeWidth={2} />; })}
          {CR.slice(l * 5 + m * 15, l * 5 + m * 15 + 5).map(([a, b, q, z], i) => { const k = 2, u = (t * k + q) % 1, jp = u < 0.3 ? Math.sin((u / 0.3) * Math.PI) : 0, mv = u < 0.3 ? ease(u / 0.3) : 1, cy = Math.floor(t * k + q) % 2, p0 = cy ? 1 : 0, p1 = 1 - p0, v = p0 + (p1 - p0) * mv, x = -170 + a * 250 + v * 90 * (z > 0.5 ? 1 : -1) + 40, zz = -80 + b * 150, [X, Y] = pr(x, y + 62 + jp * 90, zz); return <g key={i} transform={`translate(${X} ${Y})`}>{cricket(0.56, jp, (p1 > p0 ? 1 : -1) * (z > 0.5 ? 1 : -1), i)}</g>; })}{bx(-206, y + 34, 116, 412, 40, 10, '#dfeaf0', 'g' + l)}</g>)}
        {bx(220 - 9, 0, 140 - 9, 18, 730, 18, '#a5b3bc', 'pf' + ox)}{bx(-230, 730, -150, 460, 14, 300, '#c9d3d8', 'top' + ox)}
        {(() => { const [X, Y] = pr(0, 720, 0); return <ellipse cx={X} cy={Y + 60} rx={260} ry={110} fill="url(#lp)" opacity={0.6 + 0.2 * wave(t, 2, m * 0.5)} />; })()}</g>)}
      {[0, 1].map((i) => { const u = (t * 2 + i / 2) % 1, jp = Math.abs(Math.sin(u * Math.PI * 3)), x = 240 + u * 1500; return <g key={i} transform={`translate(${x} ${1020 - jp * 120}) rotate(${-Math.cos(u * Math.PI * 3) * Math.sign(Math.sin(u * Math.PI * 3)) * 16})`} opacity={Math.min(1, u * 12, (1 - u) * 12)}>{cricket(1.5, jp, 1, i)}</g>; })}
    </Svg></AbsoluteFill>
  );
};
