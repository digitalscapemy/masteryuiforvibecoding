import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Bandar kubus lembah M'zab gaya kubisme: satu hari penuh berlalu, cahaya bertukar muka kubus dan tingkap menyala bila malam. */
const N = 15, S = 62, OX = 960, OY = 700;
const r = mulberry32(8);
type C = {x: number; y: number; h: number; c: [number, number, number]; w: boolean; w2: boolean; p: number; dome: boolean};
const PAL: [number, number, number][] = [[233, 188, 128], [242, 214, 170], [214, 150, 104], [120, 168, 196], [238, 170, 160], [250, 232, 200], [198, 128, 98], [158, 196, 206]];
const CUBES: C[] = [];
for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const d = Math.hypot(x - 7, y - 7) / 7.4; if (d > 1.02) continue; const base = Math.round((1 - d) * 7.2) * 34 + 26; CUBES.push({x, y, h: base + (r() > 0.6 ? 22 : 0) + r() * 12, c: PAL[Math.floor(r() * PAL.length)], w: r() > 0.32, w2: r() > 0.4, p: r(), dome: r() > 0.93}); }
CUBES.sort((a, b) => a.x + a.y - b.x - b.y);
const P = (x: number, y: number, z: number) => `${(OX + (x - y) * S * 0.866).toFixed(1)} ${(OY + (x + y - 14) * S * 0.42 - z).toFixed(1)}`;
const SHARD = Array.from({length: 46}, (_, i) => { const cx = (i % 9) * 240 + r() * 90 - 40, cy = Math.floor(i / 9) * 190 + r() * 60 - 60, q = (): string => `${(cx + (r() - 0.5) * 560).toFixed(0)} ${(cy + (r() - 0.5) * 420).toFixed(0)}`; return {d: `M${q()}L${q()}L${q()}Z`, k: r(), o: 0.1 + r() * 0.22}; });
const lerp = (a: number[], b: number[], k: number) => a.map((v, i) => v + (b[i] - v) * k);
const rgb = (c: number[]) => `rgb(${c.map((v) => Math.round(Math.max(0, Math.min(255, v)))).join(' ')})`;
// kunci langit: subuh, tengah hari, senja, malam
const KEYS = [{t: 0, a: [246, 170, 130], b: [120, 140, 196]}, {t: 0.25, a: [214, 236, 232], b: [86, 162, 206]}, {t: 0.5, a: [250, 150, 90], b: [148, 84, 138]}, {t: 0.75, a: [58, 58, 118], b: [18, 20, 60]}, {t: 1, a: [246, 170, 130], b: [120, 140, 196]}];

export const M132MzabCubes: React.FC = () => {
  const t = (useT() + 0.09) % 1;
  const i = Math.min(3, Math.floor(t * 4)), k0 = t * 4 - i, k = k0 * k0 * (3 - 2 * k0), a = lerp(KEYS[i].a, KEYS[i + 1].a, k), b = lerp(KEYS[i].b, KEYS[i + 1].b, k);
  const el = Math.sin(TAU * t), az = -Math.cos(TAU * t); // el>0 siang; az -1 kiri .. 1 kanan
  const day = Math.max(0, Math.min(1, el * 2.6 + 0.5)), warm = Math.exp(-((el / 0.4) ** 2));
  const top = 0.32 + 0.72 * Math.max(0, el) + 0.12 * day, left = 0.34 + 0.62 * day * Math.max(0, -az * 0.85 + 0.12) + 0.06, right = 0.34 + 0.62 * day * Math.max(0, az * 0.85 + 0.12);
  const night = 1 - day;
  const sh = (c: number[], l: number) => { const w = lerp([1, 1, 1], [1.12, 0.94, 0.78], warm * day), q = lerp([l, l, l], [l * 0.52, l * 0.58, l * 1.05], night); return rgb(c.map((v, j) => v * w[j] * q[j] + (j === 2 ? 26 : 12) * (1 - l))); };
  const sx = 960 + az * 820, sy = 620 - el * 520;
  return (
    <AbsoluteFill style={{background: rgb(b)}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={rgb(b)} /><stop offset="0.75" stopColor={rgb(a)} /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#sk)" />
        {SHARD.map((s, j) => <path key={j} d={s.d} fill={rgb(lerp(s.k > 0.5 ? [255, 250, 230] : a, b, s.k > 0.5 ? 0 : 0.2 + s.k))} opacity={s.o * (0.35 + 0.65 * day)} />)}
        {/* bintang belah ketupat */}
        {Array.from({length: 26}, (_, j) => { const x = (j * 397) % 1920, y = 30 + ((j * 173) % 380), q = 4 + (j % 3) * 2.6; return <path key={j} d={`M${x} ${y - q * 1.7}L${x + q * 0.6} ${y}L${x} ${y + q * 1.7}L${x - q * 0.6} ${y}Z`} fill="#fff3cf" opacity={night * (0.6 + 0.4 * Math.sin(TAU * (4 * t + j * 0.21)))} />; })}
        {/* matahari dipecah kubis */}
        <g transform={`translate(${sx} ${sy})`} opacity={Math.min(1, Math.max(0, (el + 0.32) * 5))}>{Array.from({length: 8}, (_, j) => { const q = (j * TAU) / 8, w = ((j + 1) * TAU) / 8; return <path key={j} d={`M0 0L${Math.cos(q) * 94} ${Math.sin(q) * 94}L${Math.cos((q + w) / 2) * 104} ${Math.sin((q + w) / 2) * 104}L${Math.cos(w) * 94} ${Math.sin(w) * 94}Z`} fill={['#ffd25a', '#ffbe3c', '#ffe48c', '#ff9f3c'][j % 4]} />; })}</g>
        {/* bukit batu */}
        {[[0, 760, 420, 560, 760, 800], [1920, 780, 1560, 580, 1180, 810], [300, 820, 700, 640, 1000, 820], [1700, 830, 1320, 620, 900, 830]].map((q, j) => <g key={j}><path d={`M${q[0]} ${q[1] + 60}L${q[2]} ${q[3]}L${q[4]} ${q[5] + 60}Z`} fill={sh([196, 142, 112], j % 2 ? right * 0.8 : left * 0.8)} /><path d={`M${q[2]} ${q[3]}L${q[4]} ${q[5] + 60}L${q[2] + (q[4] - q[2]) * 0.2} ${q[5] + 60}Z`} fill={sh([170, 112, 100], j % 2 ? left * 0.75 : right * 0.75)} /></g>)}
        <rect y={820} width={W} height={260} fill={sh([214, 164, 118], (top + 0.3) * 0.7)} />{Array.from({length: 14}, (_, j) => <path key={j} d={`M${j * 160 - 100} 820L${j * 210 - 300} 1080H${j * 210 - 140}L${j * 160 - 20} 820Z`} fill={sh([232, 188, 140], (j % 2 ? top : left) * 0.72)} opacity={0.55} />)}
        {CUBES.map((c, j) => { const {x, y, h} = c, z0 = -40; return (
          <g key={j}>
            <path d={`M${P(x, y + 1, h)}L${P(x + 1, y + 1, h)}L${P(x + 1, y + 1, z0)}L${P(x, y + 1, z0)}Z`} fill={sh(c.c, left)} /><path d={`M${P(x, y + 1, h)}L${P(x + 1, y + 1, h * 0.35)}L${P(x, y + 1, z0)}Z`} fill={sh(c.c, left * 1.1)} opacity={0.65} />
            <path d={`M${P(x + 1, y, h)}L${P(x + 1, y + 1, h)}L${P(x + 1, y + 1, z0)}L${P(x + 1, y, z0)}Z`} fill={sh(c.c, right)} /><path d={`M${P(x + 1, y, h)}L${P(x + 1, y + 1, h * 0.35)}L${P(x + 1, y, z0)}Z`} fill={sh(c.c, right * 1.12)} opacity={0.65} />
            <path d={`M${P(x, y, h)}L${P(x + 1, y, h)}L${P(x + 1, y + 1, h)}L${P(x, y + 1, h)}Z`} fill={sh(c.c, top)} /><path d={`M${P(x + 0.18, y + 0.18, h)}L${P(x + 0.82, y + 0.18, h)}L${P(x + 0.82, y + 0.82, h)}Z`} fill={sh(c.c, top * 0.84)} />
            {c.w && h > 40 && <path d={`M${P(x + 0.36, y + 1, h - 13)}L${P(x + 0.6, y + 1, h - 13)}L${P(x + 0.6, y + 1, h - 30)}L${P(x + 0.36, y + 1, h - 30)}Z`} fill={rgb(lerp([70, 60, 84], [255, 206, 104], Math.max(0, Math.min(1, night * 1.8 - c.p * 0.7))))} />}
            {c.w2 && h > 40 && <path d={`M${P(x + 1, y + 0.4, h - 13)}L${P(x + 1, y + 0.64, h - 13)}L${P(x + 1, y + 0.64, h - 30)}L${P(x + 1, y + 0.4, h - 30)}Z`} fill={rgb(lerp([60, 50, 76], [255, 190, 88], Math.max(0, Math.min(1, night * 1.8 - (1 - c.p) * 0.7))))} />}
            {c.dome && (() => { const [dx, dy] = P(x + 0.5, y + 0.5, h).split(' ').map(Number); return <g transform={`translate(${dx} ${dy})`}><path d="M-22 4C-22 -24 -8 -32 0 -36V14C-12 14 -22 10 -22 4Z" fill={sh([250, 240, 220], left)} /><path d="M22 4C22 -24 8 -32 0 -36V14C12 14 22 10 22 4Z" fill={sh([250, 240, 220], right)} /></g>; })()}
            {x === 7 && y === 7 && (() => { const [mx, my] = P(7.5, 7.5, h).split(' ').map(Number), T = 300; return ( // menara tirus empat jari
              <g transform={`translate(${mx} ${my})`}><path d={`M-52 0L-24 ${-T}L0 ${-T + 12}V26Z`} fill={sh([240, 206, 156], left)} /><path d={`M-52 0L-24 ${-T}L-12 ${-T + 6}L-20 16Z`} fill={sh([240, 206, 156], left * 1.14)} opacity={0.7} /><path d={`M52 0L24 ${-T}L0 ${-T + 12}V26Z`} fill={sh([240, 206, 156], right)} /><path d={`M24 ${-T}L52 0L30 11Z`} fill={sh([240, 206, 156], right * 0.84)} />
                <path d={`M-24 ${-T}L0 ${-T - 12}L24 ${-T}L0 ${-T + 12}Z`} fill={sh([240, 206, 156], top)} />{[[-20, -T], [0, -T - 10], [20, -T], [0, -T + 10]].map(([fx, fy], q) => <g key={q}><path d={`M${fx - 6} ${fy + 2}L${fx} ${fy - 38}V${fy + 5}Z`} fill={sh([240, 206, 156], left)} /><path d={`M${fx + 6} ${fy + 2}L${fx} ${fy - 38}V${fy + 5}Z`} fill={sh([240, 206, 156], right)} /></g>)}
                {[-80, -150, -220].map((q) => <g key={q}><path d={`M-24 ${q}l9 4v-20l-8 -3Z`} fill={rgb(lerp([70, 60, 84], [255, 214, 120], night))} /><path d={`M23 ${q}l-9 4v-20l8 -3Z`} fill={rgb(lerp([60, 50, 76], [255, 196, 96], night))} /></g>)}</g>); })()}
          </g>); })}
      </svg>
    </AbsoluteFill>
  );
};
