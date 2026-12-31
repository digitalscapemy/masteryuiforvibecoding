import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Isometrik: terowong cuci paket. Kiub kotor berpepijat masuk, berus berputar dan buih, kiub keluar bersih berkilat. */
const OX = 1010, OY = 560, I = (x: number, y: number, z = 0) => [OX + (x - y) * 0.866, OY + (x + y) * 0.5 - z];
const P = (p: number[][]) => 'M' + p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';
const Box: React.FC<{x: number; y: number; z: number; w: number; d: number; h: number; c: string[]; o?: number}> = ({x, y, z, w, d, h, c, o = 1}) => <g strokeLinejoin="round" opacity={o}><path d={P([I(x, y, z + h), I(x + w, y, z + h), I(x + w, y + d, z + h), I(x, y + d, z + h)])} fill={c[0]} /><path d={P([I(x, y + d, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x, y + d, z + h)])} fill={c[1]} /><path d={P([I(x + w, y, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x + w, y, z + h)])} fill={c[2]} /></g>;
const R = mulberry32(278), BB = Array.from({length: 46}, () => ({x: -190 + R() * 380, y: 60 + R() * 150, p: R(), k: 1 + Math.floor(R() * 2), r: 8 + R() * 22, h: 60 + R() * 170}));
const CUBE = [['#ffd98a', '#f2b14a', '#cf8a2a'], ['#ffb8c6', '#f58aa3', '#cf5f7c'], ['#b9c6ff', '#8c9df0', '#6575cc'], ['#a5ecd4', '#66cfae', '#3fa588']];
const DIRT = Array.from({length: 4}, () => Array.from({length: 7}, () => [R(), R(), 7 + R() * 9, R()]));

export const Y278PacketCarwash: React.FC = () => {
  const t = useT(), N = 7, GAP = 190;
  const cubes = Array.from({length: N}, (_, i) => { const u = (i / N + t * 1) % 1, x = -N * GAP / 2 + u * N * GAP; return {i, x, u, c: i % 4, o: Math.min(1, u * 14, (1 - u) * 14)}; }).sort((a, b) => a.x - b.x);
  const Cube = (q: typeof cubes[0]) => { const cl = Math.min(1, Math.max(0, (q.x + 170) / 300)), s = 92, y = 88, z = 34, F = (u: number, v: number) => I(q.x + s * u, y + s, z + s * v), G = (u: number, v: number) => I(q.x + s, y + s * (1 - u), z + s * v), T = (u: number, v: number) => I(q.x + s * u, y + s * v, z + s); return <g key={q.i} opacity={q.o}><path d={P([I(q.x + 6, y + s + 8, 30), I(q.x + s + 8, y + s + 8, 30), I(q.x + s + 8, y + 6, 30), I(q.x + 6, y + 6, 30)])} fill="#123" opacity={0.25} /><Box x={q.x} y={y} z={z} w={s} d={s} h={s} c={CUBE[q.c]} />
    {cl < 1 ? <g opacity={1 - cl}><Box x={q.x} y={y} z={z} w={s} d={s} h={s} c={['#8a7b5c', '#6e6047', '#574a37']} o={0.55} />{DIRT[q.c].map(([a, b, r, k], j) => { const p = j < 3 ? F(0.12 + a * 0.76, 0.12 + b * 0.76) : j < 5 ? G(0.12 + a * 0.76, 0.12 + b * 0.76) : T(0.15 + a * 0.7, 0.15 + b * 0.7); return k > 0.45 ? <ellipse key={j} cx={p[0]} cy={p[1]} rx={r} ry={r * 0.7} fill="#3f3324" /> : <g key={j} transform={`translate(${p[0]} ${p[1]}) rotate(${20 * wave(t, 6, a)})`}><path d="M-12 -7l-7 -4M-13 1h-8M-11 8l-7 5M12 -7l7 -4M13 1h8M11 8l7 5" stroke="#7a1420" strokeWidth={3.4} strokeLinecap="round" /><ellipse rx={12} ry={10} fill="#e5383b" /><path d="M0 -10V10" stroke="#7a1420" strokeWidth={2.6} /></g>; })}</g> : null}
    {cl >= 1 ? <g><path d={`M${F(0.14, 0.86)}L${F(0.14, 0.3)}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.85} /><path d={`M${F(0.3, 0.86)}L${F(0.3, 0.68)}`} stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.7} />{(() => { const p = T(0.5, 0.5); return <path transform={`translate(${p[0]} ${p[1]}) scale(1 0.6)`} d="M-19 0L-6 14L20 -15" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />; })()}{[0, 1].map((k) => { const v = (t * 6 + k * 0.5 + q.i * 0.13) % 1, p = k ? F(0.9, 0.95) : T(0.1, 0.1), e = Math.sin(Math.PI * v); return <path key={k} transform={`translate(${p[0]} ${p[1]}) scale(${e})`} d="M0 -24Q3 -3 24 0Q3 3 0 24Q-3 3 -24 0Q-3 -3 0 -24Z" fill="#fff" />; })}</g> : null}</g>; };
  const Brush = ({x, y, h}: {x: number; y: number; h: number}) => { const [a, b] = I(x, y, 34); return <g><path d={`M${a - 6} ${b - h - 26}V${b}H${a + 6}V${b - h - 26}Z`} fill="#8b98a8" />{Array.from({length: 9}, (_, k) => { const yy = b - 12 - (k * (h - 18)) / 8, ph = (t * 8 + k * 0.11) * 6.2832, w = 33 + 5 * Math.sin(ph); return <g key={k}><ellipse cx={a} cy={yy} rx={w} ry={15} fill={k % 2 ? '#3f7fd8' : '#ff7f6a'} /><path d={`M${a - w} ${yy}Q${a + 16 * Math.cos(ph)} ${yy + 20} ${a + w} ${yy}`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.65} /></g>; })}</g>; };
  const FR = ['#ffffff', '#d5e2f0', '#aebfd4'];
  return (
    <AbsoluteFill style={{background: '#cfe7f7'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#e6f5fd" /><stop offset="1" stopColor="#93c3e6" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {[[250, 180, 1], [1640, 200, 0.8]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + 30 * wave(t, 1, i * 0.4)} ${y}) scale(${s})`} fill="#fff" opacity={0.65}><rect x={-120} y={-10} width={240} height={46} rx={23} /><circle cx={-34} cy={-10} r={46} /><circle cx={36} cy={-18} r={58} /></g>)}
        <path d={P([I(-760, 330, -60), I(760, 330, -60), I(760, -80, -60), I(-760, -80, -60)])} fill="#4f86b8" opacity={0.3} />
        <Box x={-740} y={-60} z={-50} w={1480} d={370} h={50} c={['#f2f8fd', '#bcd2e6', '#93b1cc']} />
        {/* longkang air */}
        <path d={P([I(-250, 232), I(250, 232), I(250, 286), I(-250, 286)])} fill="#5fb7e8" />{[0, 1, 2, 3].map((i) => { const u = (t * 2 + i / 4) % 1, a = I(-250 + u * 500, 259); return <ellipse key={i} cx={a[0]} cy={a[1]} rx={26} ry={10} fill="#fff" opacity={Math.sin(Math.PI * u) * 0.75} />; })}
        {/* sawat */}
        <Box x={-740} y={60} z={0} w={1480} d={148} h={30} c={['#50617a', '#ffb347', '#d98a26']} />{Array.from({length: 24}, (_, i) => { const x = -740 + ((i * 62 + t * N * GAP) % 1480); return <path key={i} d={`M${I(x, 64, 30)}L${I(x, 204, 30)}`} stroke="#6f829c" strokeWidth={5} />; })}{Array.from({length: 15}, (_, i) => { const p = I(-700 + i * 100, 208, 15); return <circle key={i} cx={p[0]} cy={p[1]} r={8} fill="#fff" />; })}
        {/* dinding belakang terowong */}
        <Box x={-250} y={-20} z={0} w={500} d={34} h={310} c={FR} />{[0, 1, 2].map((i) => <path key={i} d={P([I(-216 + i * 156, 14, 80), I(-96 + i * 156, 14, 80), I(-96 + i * 156, 14, 230), I(-216 + i * 156, 14, 230)])} fill="#8fd0f2" opacity={0.75} />)}
        {[-150, 20, 180].map((x) => <Brush key={x} x={x} y={44} h={190} />)}
        {cubes.map(Cube)}
        {/* sembur air dari atas */}
        {[-190, -70, 60, 180].map((x, i) => { const a = I(x, 130, 280), b = I(x, 130, 60); return <g key={x}>{[-2, -1, 0, 1, 2].map((k) => <path key={k} d={`M${a[0]} ${a[1]}L${a[0] + k * 27} ${b[1]}`} stroke="#eafaff" strokeWidth={6} strokeDasharray="22 26" strokeDashoffset={-t * 48 * 24 - k * 9 - i * 13} opacity={0.85} strokeLinecap="round" />)}</g>; })}
        {[-80, 100].map((x) => <Brush key={x} x={x} y={228} h={150} />)}
        {BB.map((b, i) => { const u = (b.p + t * b.k) % 1, a = I(b.x + 30 * u, b.y, 40 + b.h * u), r = b.r * Math.sin(Math.PI * Math.min(1, u * 1.04)); return <g key={i}><circle cx={a[0]} cy={a[1]} r={r} fill="#fff" opacity={0.75} /><circle cx={a[0]} cy={a[1]} r={r} fill="none" stroke="#a5dcf5" strokeWidth={3} /><circle cx={a[0] - r * 0.3} cy={a[1] - r * 0.35} r={r * 0.2} fill="#fff" /></g>; })}
        {/* rangka hadapan + bumbung */}
        {[-250, 216].map((x) => <Box key={x} x={x} y={262} z={0} w={34} d={34} h={310} c={FR} />)}
        <Box x={-270} y={-40} z={310} w={540} d={356} h={46} c={['#5ea2ea', '#3f7fd8', '#2c61b3']} />{[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <path key={i} d={P([I(-262 + i * 60, 316, 312), I(-232 + i * 60, 316, 312), I(-232 + i * 60, 316, 354), I(-262 + i * 60, 316, 354)])} fill="#fff" opacity={0.9} />)}
        {(() => { const p = I(0, 130, 356); return <g transform={`translate(${p[0]} ${p[1]})`}><g transform="scale(1 0.6)"><circle r={92} fill="#fff" /><circle r={78} fill="#66cfae" /><path d="M0 -52C16 -43 32 -41 46 -42C48 -4 34 32 0 52C-34 32 -48 -4 -46 -42C-32 -41 -16 -43 0 -52Z" fill="#fff" /></g></g>; })()}
        {/* lampu masuk/keluar */}
        {[[-262, '#ff6a5a'], [250, '#5fe08f']].map(([x, c], i) => { const p = I(x as number, 300, 370); return <g key={i}><circle cx={p[0]} cy={p[1]} r={32} fill={c as string} opacity={0.3 + 0.2 * wave(t, 3, i * 0.5)} /><circle cx={p[0]} cy={p[1]} r={17} fill={c as string} /><circle cx={p[0] - 5} cy={p[1] - 6} r={5} fill="#fff" opacity={0.85} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
