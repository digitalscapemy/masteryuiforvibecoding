import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Dakwat dan basuhan: gugusan kawanan lebah bergayut pada dahan berbunga, permukaannya beralun, pengakap berlegar. */
const r = mulberry32(444);
const CX = 1240, TOP = 285, LEN = 610;
const half = (u: number) => 205 * Math.sin(Math.PI * Math.min(1, u * 0.86 + 0.1) ** 0.8) ** 0.8;
type B = {x: number; y: number; a: number; s: number; d: number; p: number; z: number};
const BEES: B[] = [];
for (let n = 0; n < 6000 && BEES.length < 330; n++) { const u = r(), h = half(u), x = (r() * 2 - 1) * h * 1.0, y = u * LEN; if (BEES.some((b) => (b.x - x) ** 2 + (b.y - y) ** 2 < 24 ** 2)) continue; const e = Math.abs(x) / h; BEES.push({x, y, a: 90 + (r() - 0.5) * 130 + x * 0.12, s: 0.86 + r() * 0.24 - e * 0.1, d: e, p: r(), z: y + r() * 30}); }
BEES.sort((a, b) => a.z - b.z);
const wash = Array.from({length: 26}, () => ({x: (r() - 0.5) * 360, y: r() * LEN, s: 50 + r() * 80, o: 0.1 + r() * 0.16}));
const splat = Array.from({length: 70}, () => ({x: 700 + r() * 1150, y: 120 + r() * 880, s: 1 + r() * r() * 8}));
const petals = Array.from({length: 13}, (_, i) => [[930, 262, 1.1], [1010, 210, 0.8], [1420, 212, 1.15], [1500, 160, 0.85], [1610, 226, 1.0], [1700, 110, 1.1], [1790, 200, 0.8], [840, 330, 0.8], [1120, 180, 0.95], [1330, 150, 0.8], [1580, 60, 0.75], [1860, 90, 1], [770, 250, 0.62]][i] as [number, number, number]);
const scouts = Array.from({length: 15}, (_, i) => ({a: 270 + r() * 260, b: 190 + r() * 230, k: 1 + (i % 3), p: r(), s: 0.95 + r() * 0.6, y: 430 + r() * 260, d: i % 2 ? 1 : -1}));
const fibre = Array.from({length: 150}, () => [r() * W, r() * H, 14 + r() * 40, r() * 6]);

const Bee: React.FC<{f: number}> = ({f}) => <g><path d={`M-2 -4C-14 ${-16 * f} -26 ${-20 * f} -31 ${-12 * f}C-28 -4 -14 -1 -2 -2ZM-2 4C-14 ${16 * f} -26 ${20 * f} -31 ${12 * f}C-28 4 -14 1 -2 2Z`} fill="#fbf6e8" fillOpacity={0.8} stroke="#2b221c" strokeWidth={1.3} /><path d="M-26 0C-22 -10 -8 -10 -1 -6V6C-8 10 -22 10 -26 0Z" fill="#e9a72b" /><path d="M-19 -7.4C-21 -2 -21 2 -19 7.4L-15 8.4C-16.4 2 -16.4 -2 -15 -8.4ZM-11 -8.8C-12 -2 -12 2 -11 8.8L-7 8.4C-8 2 -8 -2 -7 -8.4Z" fill="#231a16" /><circle cx={5} r={8} fill="#3a2a20" /><path d="M0 -5q6 -5 10 0" stroke="#d9a04a" strokeWidth={2.6} fill="none" /><circle cx={15} r={5.4} fill="#1d1512" /><path d="M18 -3l8 -5M18 3l8 5" stroke="#1d1512" strokeWidth={1.5} strokeLinecap="round" /></g>;

export const F444BeeSwarm: React.FC = () => {
  const t = useT(), sw = 1.5 * wave(t, 1);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="pp" cx="0.45" cy="0.42" r="0.85"><stop offset="0" stopColor="#fcf8ec" /><stop offset="0.7" stopColor="#f4ecd8" /><stop offset="1" stopColor="#dccfb0" /></radialGradient>
          <radialGradient id="ws"><stop offset="0" stopColor="#2b221c" stopOpacity="0.9" /><stop offset="0.7" stopColor="#4a3a2c" stopOpacity="0.5" /><stop offset="1" stopColor="#4a3a2c" stopOpacity="0" /></radialGradient>
          <radialGradient id="yl"><stop offset="0" stopColor="#f0b63c" stopOpacity="0.55" /><stop offset="0.7" stopColor="#f0b63c" stopOpacity="0.25" /><stop offset="1" stopColor="#f0b63c" stopOpacity="0" /></radialGradient>
          <radialGradient id="pk"><stop offset="0" stopColor="#d9536b" stopOpacity="0.75" /><stop offset="0.5" stopColor="#f0a4ae" stopOpacity="0.8" /><stop offset="1" stopColor="#f8d5d5" stopOpacity="0.9" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#pp)" />{fibre.map((f, i) => <path key={i} d={`M${f[0]} ${f[1]}q${f[2] / 2} ${f[3]} ${f[2]} 0`} stroke="#a58c5e" strokeOpacity={0.14} strokeWidth={1.4} fill="none" />)}
        <ellipse cx={1240} cy={620} rx={560} ry={440} fill="url(#yl)" opacity={0.75} /><ellipse cx={1640} cy={300} rx={330} ry={260} fill="url(#yl)" opacity={0.4} />
        {splat.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill={i % 3 ? '#2b221c' : '#d98f22'} opacity={0.32} />)}
        {/* dahan sapuan berus */}
        <g transform={`rotate(${sw * 0.25} 1920 100)`}>
          <path d="M1940 60C1780 120 1660 168 1500 196C1380 218 1300 232 1200 250C1060 274 940 280 800 330C760 344 730 350 700 372C740 318 800 292 880 270C1000 238 1100 232 1210 206C1340 176 1440 160 1540 124C1700 66 1820 30 1940 -10Z" fill="#2f251e" /><path d="M1920 40C1740 110 1600 160 1460 184C1300 212 1100 246 900 284" stroke="#8c7660" strokeWidth={5} strokeDasharray="60 16 22 30" fill="none" opacity={0.6} />
          <path d="M1540 150C1520 100 1540 50 1600 10M1010 262C1000 220 960 190 900 180M1720 100C1760 160 1800 190 1860 210M1130 226C1120 200 1130 170 1160 140" stroke="#2f251e" strokeWidth={11} fill="none" strokeLinecap="round" />
          {[[880, 180, -30], [1160, 140, 20], [1600, 14, 10], [1860, 210, 60], [712, 366, -70], [1460, 176, -10], [1330, 206, 20]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + 5 * wave(t, 2, i * 0.13)})`}><path d="M0 0C-20 -26 -18 -66 4 -92C26 -62 24 -24 0 0Z" fill="#5d7a4a" opacity={0.75} /><path d="M2 -2C2 -34 4 -60 4 -88" stroke="#2b3a22" strokeWidth={2.6} fill="none" /><path d="M0 0C24 -12 58 -10 76 8C52 24 20 20 0 0Z" fill="#7d9a5c" opacity={0.7} /></g>)}
          {petals.map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${i * 47 + 5 * wave(t, 2, i * 0.11)})`}>{[0, 72, 144, 216, 288].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 0C-26 -12 -30 -44 -8 -54C-2 -50 2 -50 8 -54C30 -44 26 -12 0 0Z" fill="url(#pk)" stroke="#8f3a4a" strokeOpacity={0.5} strokeWidth={1.6} />)}{Array.from({length: 9}, (_, k) => <g key={k} transform={`rotate(${k * 40})`}><path d="M0 0V-21" stroke="#8f3a4a" strokeWidth={1.6} /><circle cy={-22} r={3} fill="#e0a02c" /></g>)}</g>)}
        </g>
        {/* gugusan */}
        <g transform={`rotate(${sw} ${CX} ${TOP - 40})`}><g transform={`translate(${CX} ${TOP - 62})`}>
          <path d={`M-150 10C-250 160 -230 420 -110 560C-50 640 50 640 110 560C230 420 250 160 150 10C60 -40 -60 -40 -150 10Z`} fill="#3a2a1e" opacity={0.86} />{wash.map((w, i) => <circle key={i} cx={w.x} cy={w.y} r={w.s} fill="url(#ws)" opacity={w.o * 1.6} />)}
          {BEES.map((b, i) => {
            const ph = b.y / 420 - Math.abs(b.x) / 900, w = wave(t, 4, -ph), out = 1 + 0.045 * w, x = b.x * out, y = b.y + 5 * wave(t, 4, -ph + 0.2), lift = Math.max(0, w), wig = 9 * wave(t, 8, b.p) * (0.4 + lift);
            return <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(b.a + wig).toFixed(1)}) scale(${(b.s * (1 + 0.07 * lift)).toFixed(3)})`}><ellipse cx={-6} cy={5} rx={25} ry={10} fill="#1a120d" opacity={0.4} /><Bee f={0.6 + 0.75 * lift} />{b.d > 0.72 && b.x > 0 ? <ellipse cx={-6} rx={30} ry={13} fill="#2b1c12" opacity={0.36} /> : null}</g>;
          })}
        </g></g>
        {scouts.map((s, i) => { const a = TAU * (s.d * t * s.k + s.p), pos = (q: number) => [CX + Math.cos(q) * s.a * 1.45 + 30 * Math.sin(q * 3), s.y + Math.sin(q) * s.b * 0.82 + 34 * Math.sin(q * 2 + s.p * 6)], [x, y] = pos(a), [x2, y2] = pos(a + 0.02 * s.d), tr = [1, 2, 3, 4, 5].map((k) => pos(a - 0.05 * k * s.d)); return <g key={i}>{tr.map((p, k) => <circle key={k} cx={p[0]} cy={p[1]} r={2.6 - k * 0.35} fill="#2b221c" opacity={0.4 - k * 0.06} />)}<g transform={`translate(${x} ${y}) rotate(${(Math.atan2(y2 - y, x2 - x) * 180) / Math.PI}) scale(${s.s * 1.15})`}><Bee f={1.2 + 0.5 * wave(t, 80 + i)} /></g></g>; })}
        {Array.from({length: 9}, (_, i) => { const p = (t * 1 + i / 9) % 1; return <path key={i} transform={`translate(${900 + ((i * 197) % 900) - p * 160 + 40 * Math.sin(p * 8 + i)} ${220 + p * 820}) rotate(${p * 420 + i * 60}) scale(${Math.min(1, p * 8, (1 - p) * 8)})`} d="M0 10C-14 4 -16 -10 -4 -16C0 -13 2 -13 5 -16C16 -8 12 6 0 10Z" fill="#ee9aa8" stroke="#8f3a4a" strokeOpacity={0.4} strokeWidth={1.3} />; })}
      </svg>
    </AbsoluteFill>
  );
};
