import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Ujian tekstur tanah: balang digoncang, sedimen berpusar lalu mendap jadi lapisan pasir, kelodak dan tanah liat. */
const r = mulberry32(438);
const JX = 660, TOP = 380, BOT = 905, JW = 205; // separuh lebar dalam
type G = {x: number; y: number; s: number; c: string; l: number; a: number; q: number; k: number};
const LAY = [{y0: 770, y1: 900, s: [6, 14], c: ['#d9a566', '#b97f45', '#8f5f35', '#ecc68c', '#a3a09a'], n: 190}, {y0: 690, y1: 772, s: [4, 8], c: ['#9a6a43', '#7f5333', '#b08255'], n: 170}, {y0: 634, y1: 692, s: [3, 6], c: ['#6f4a34', '#5b3a29', '#86593d'], n: 130}, {y0: 448, y1: 470, s: [5, 10], c: ['#4a2c1b', '#6d4526', '#3d2a1c'], n: 34}];
const GR: G[] = LAY.flatMap((L, l) => Array.from({length: L.n}, () => ({x: (r() * 2 - 1) * (JW - 12), y: L.y0 + r() * (L.y1 - L.y0), s: L.s[0] + r() * (L.s[1] - L.s[0]), c: L.c[Math.floor(r() * L.c.length)], l, a: r() * TAU, q: r(), k: r() > 0.5 ? 1 : -1})));
const plank = Array.from({length: 30}, (_, i) => ({y: 924 + i * 5.4, a: r() * 5, p: r() * 6}));

export const F438SoilJar: React.FC = () => {
  const t = useT(), sm = (x: number) => { const q = Math.max(0, Math.min(1, x)); return q * q * (3 - 2 * q); };
  // goncang 0.04-0.24; mendap: pasir cepat, tanah liat lambat
  const env = sm((t - 0.03) / 0.05) * (1 - sm((t - 0.2) / 0.07)), shake = env * Math.sin(TAU * 20 * t), up = (l: number, q: number) => sm((t - 0.05 - q * 0.05) / 0.11) * (1 - sm((t - [0.24, 0.34, 0.46, 0.26][l] - q * 0.12) / [0.2, 0.28, 0.34, 0.3][l]));
  const murk = sm((t - 0.05) / 0.12) * (1 - sm((t - 0.4) / 0.5));
  const jar = 'M-168 336C-214 356 -228 388 -228 430V880C-228 916 -206 930 -170 930H170C206 930 228 916 228 880V430C228 388 214 356 168 336Z';
  const wl = (x: number) => 446 + shake * x * 0.13 + env * 9 * Math.sin(x / 30 + TAU * 9 * t) + 1.6 * Math.sin(x / 40 + TAU * 2 * t);
  let wt = ''; for (let x = -JW; x <= JW; x += 10) wt += `${wt ? 'L' : 'M'}${x} ${wl(x).toFixed(1)}`;
  const bed = (y: number, amp: number, ph: number) => { let d = ''; for (let x = -JW; x <= JW; x += 14) d += `L${x} ${(y + amp * Math.sin(x / 46 + ph)).toFixed(1)}`; return d; };
  const lv = [1 - up(0, 0.5), 1 - up(1, 0.5), 1 - up(2, 0.5)];
  const y1 = 900 - 130 * lv[0], y2 = y1 - 80 * lv[1], y3 = y2 - 56 * lv[2];
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="wl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#dfe6e4" /><stop offset="0.5" stopColor="#c3cdce" /><stop offset="1" stopColor="#95a5ab" /></linearGradient>
          <linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c08a58" /><stop offset="0.12" stopColor="#9a6438" /><stop offset="1" stopColor="#50301d" /></linearGradient>
          <linearGradient id="wa" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#e9f5f2" stopOpacity="0.9" /><stop offset="0.35" stopColor="#b9d6d6" stopOpacity="0.6" /><stop offset="1" stopColor="#7fa3aa" stopOpacity="0.75" /></linearGradient>
          <linearGradient id="gl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0.75" /><stop offset="0.12" stopColor="#fff" stopOpacity="0.1" /><stop offset="0.8" stopColor="#fff" stopOpacity="0" /><stop offset="0.95" stopColor="#23343a" stopOpacity="0.4" /><stop offset="1" stopColor="#fff" stopOpacity="0.5" /></linearGradient>
          <linearGradient id="ld" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#f2d9a0" /><stop offset="0.3" stopColor="#c79a4c" /><stop offset="0.75" stopColor="#7d5524" /><stop offset="1" stopColor="#c9a05a" /></linearGradient>
          <linearGradient id="vs" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0.24" /><stop offset="0.5" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#1c0e08" stopOpacity="0.5" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#1d0f08" stopOpacity="0.75" /><stop offset="0.6" stopColor="#1d0f08" stopOpacity="0.3" /><stop offset="1" stopColor="#1d0f08" stopOpacity="0" /></radialGradient>
          <clipPath id="in"><path d="M-168 344C-206 362 -214 392 -214 432V878C-214 906 -200 916 -170 916H170C200 916 214 906 214 878V432C214 392 206 362 168 344Z" /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#wl)" />
        {/* cahaya tingkap pada dinding */}
        <g transform="skewX(-16)" opacity={0.85}>{[0, 1, 2].map((i) => [0, 1].map((j) => <rect key={`${i}${j}`} x={860 + i * 262} y={60 + j * 340} width={236} height={312} fill="#fff8e2" opacity={0.5 + 0.06 * wave(t, 1, i * 0.1)} />))}</g>
        {Array.from({length: 7}, (_, i) => <path key={i} transform={`translate(${1330 + i * 66} ${180 + ((i * 131) % 420)}) rotate(${-50 + i * 22 + 6 * wave(t, 2, i * 0.13)})`} d="M0 0C-26 -46 -22 -110 8 -150C38 -104 34 -40 0 0Z" fill="#8fa3a6" opacity={0.3} />)}
        <rect y={905} width={W} height={175} fill="url(#wd)" />{plank.map((p, i) => <path key={i} d={`M0 ${p.y}C500 ${p.y + p.a * Math.sin(p.p)} 1300 ${p.y - p.a} 1920 ${p.y + p.a}`} stroke={i % 2 ? '#3d2213' : '#d9a56e'} strokeOpacity={0.16} strokeWidth={2} fill="none" />)}<rect y={905} width={W} height={5} fill="#f0c896" opacity={0.6} />
        <path d="M760 925L1500 925L1640 1000L840 990Z" fill="#fff3cf" opacity={0.2} />
        <ellipse cx={JX + 70} cy={932} rx={340} ry={34} fill="url(#sh)" />
        {/* sekop kecil + pasu di belakang */}
        <g transform="translate(330 905)"><ellipse cx={20} cy={8} rx={150} ry={18} fill="url(#sh)" /><path d="M-96 -150H96L74 8H-74Z" fill="#c4683f" /><path d="M20 -150H96L74 8H30Z" fill="#8f4427" /><path d="M-108 -184H108V-146H-108Z" fill="#d97f52" /><path d="M36 -184H108V-146H40Z" fill="#a8532f" /><path d="M-90 -186C-50 -200 50 -200 90 -186Z" fill="#3a2217" />{[[-34, -40, 1], [6, -8, 1.25], [40, 34, 1.05], [-6, -70, 0.8], [26, 64, 0.8]].map(([x, a, s], i) => <g key={i} transform={`translate(${x} -190) rotate(${a + 2.5 * wave(t, 2, i * 0.17)}) scale(${s})`}><path d="M0 4V-80" stroke="#5d8a48" strokeWidth={7} /><path d="M0 -60C-36 -86 -36 -140 0 -176C36 -140 36 -86 0 -60Z" fill={i % 2 ? '#6fa055' : '#527f42'} /><path d="M0 -64V-164" stroke="#c4e0a4" strokeWidth={3} /></g>)}</g>
        {/* balang */}
        <g transform={`translate(${JX + shake * 26} ${-env * 26 + 4}) rotate(${shake * 7} 0 900)`}>
          <path d={jar} fill="#eef7f6" opacity={0.42} />
          <g clipPath="url(#in)">
            <path d={wt + `L${JW + 12} 920H${-JW - 12}Z`} fill="url(#wa)" /><path d={wt + `L${JW + 12} 920H${-JW - 12}Z`} fill="#8a5a38" opacity={0.8 * murk} />
            {Array.from({length: 7}, (_, i) => <ellipse key={i} cx={(i - 3) * 50 + 30 * Math.sin(TAU * (t * 3 + i * 0.3))} cy={560 + i * 40} rx={120} ry={34} fill={i % 2 ? '#b98558' : '#5b3823'} opacity={0.3 * murk} transform={`rotate(${20 * Math.sin(TAU * (t * 2 + i * 0.2))} ${(i - 3) * 50} ${560 + i * 40})`} />)}
            <path d={`M${-JW - 12} 920${bed(y3, 5, 0.5)}L${JW + 12} 920Z`} fill="#6d4a37" /><path d={`M${-JW - 12} 920${bed(y2, 6, 2)}L${JW + 12} 920Z`} fill="#94663f" /><path d={`M${-JW - 12} 920${bed(y1, 7, 4)}L${JW + 12} 920Z`} fill="#c08d54" />
            {GR.map((g, i) => {
              const u = up(g.l, g.q), th = g.a + TAU * 3 * t * g.k * 1, R = (JW - 26) * (0.35 + 0.65 * g.q), sx = Math.cos(th) * R, sy = 660 + 190 * Math.sin(g.a * 3 + TAU * 2 * t) * (0.4 + 0.6 * g.q) - (g.l === 3 ? 60 : 0), x = g.x * (1 - u) + sx * u, y = g.y * (1 - u) + sy * u;
              return <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${g.a * 57 + u * 240})`}><path d={`M${-g.s} ${g.s * 0.2}L${-g.s * 0.3} ${-g.s * 0.8}L${g.s * 0.8} ${-g.s * 0.4}L${g.s * 0.7} ${g.s * 0.6}L${-g.s * 0.4} ${g.s * 0.8}Z`} fill={g.c} />{g.l === 0 && <path d={`M${-g.s * 0.3} ${-g.s * 0.8}L${g.s * 0.8} ${-g.s * 0.4}L0 0Z`} fill="#fff" opacity={0.28} />}</g>;
            })}
            {Array.from({length: 24}, (_, i) => { const p = (t * 4 + i / 24) % 1; return <circle key={i} cx={(((i * 67) % 380) - 190) + 8 * Math.sin(p * 9 + i)} cy={880 - p * 430} r={3 + (i % 4) * 1.6} fill="none" stroke="#fff" strokeWidth={1.8} opacity={0.75 * env * Math.sin(Math.PI * p)} />; })}
            <path d={wt} stroke="#fff" strokeOpacity={0.85} strokeWidth={5} fill="none" /><rect x={-230} y={340} width={460} height={590} fill="url(#vs)" />
          </g>
          <path d={jar} fill="url(#gl)" /><path d={jar} fill="none" stroke="#f7ffff" strokeOpacity={0.85} strokeWidth={6} /><path d="M-190 440V850" stroke="#fff" strokeOpacity={0.75} strokeWidth={15} strokeLinecap="round" /><path d="M-160 440V640" stroke="#fff" strokeOpacity={0.45} strokeWidth={7} strokeLinecap="round" />
          <path d="M-168 322H168V346H-168Z" fill="#dfecec" opacity={0.7} /><path d="M-186 244C-186 232 -178 226 -166 226H166C178 226 186 232 186 244V316C186 328 178 332 166 332H-166C-178 332 -186 328 -186 316Z" fill="url(#ld)" />{Array.from({length: 30}, (_, i) => <path key={i} d={`M${-176 + i * 12.1} 256V324`} stroke={i % 2 ? '#5b3a14' : '#fff0c4'} strokeOpacity={0.32} strokeWidth={3.4} />)}<path d="M-180 246H180" stroke="#fff3cc" strokeOpacity={0.75} strokeWidth={5} />
        </g>
        {Array.from({length: 26}, (_, i) => <circle key={i} cx={900 + ((i * 193) % 900) + 26 * wave(t, 1, i * 0.13)} cy={120 + ((i * 97) % 700) + 20 * wave(t, 1, i * 0.21)} r={1.6 + (i % 3)} fill="#fff" opacity={0.4 + 0.3 * wave(t, 2, i * 0.3)} />)}
      </svg>
    </AbsoluteFill>
  );
};
