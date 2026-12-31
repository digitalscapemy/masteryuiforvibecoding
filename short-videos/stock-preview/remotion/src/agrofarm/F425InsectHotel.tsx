import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Hotel serangga kayu di dinding kebun: lebah soliter terbang keluar masuk lubang buluh dan kayu gerek. */
const r = mulberry32(425);
const OX = 700;
type Hole = [number, number, number];
const pack = (x0: number, y0: number, w: number, h: number, rad: number, n: number, seed: number) => { const q = mulberry32(seed), o: Hole[] = []; for (let i = 0; i < 6000 && o.length < n; i++) { const s = rad * (0.65 + q() * 0.6), x = x0 + s + q() * (w - 2 * s), y = y0 + s + q() * (h - 2 * s); if (!o.some((p) => Math.hypot(p[0] - x, p[1] - y) < p[2] + s + 1)) o.push([x, y, s]); } return o; };
const BAM = pack(-330, 30, 310, 220, 26, 60, 1), BAM2 = pack(20, 540, 310, 190, 21, 80, 5);
const LOG = pack(-150, -190, 300, 180, 66, 12, 9);
const bore = LOG.flatMap(([x, y, s], k) => { const q = mulberry32(k + 40); return Array.from({length: Math.round(s / 8)}, (_, i) => { const a = i * 2.4 + q(), d = s * 0.62 * Math.sqrt((i + 0.4) / (s / 8)); return [x + Math.cos(a) * d, y + Math.sin(a) * d, 4 + q() * 5] as Hole; }); });
const straw = Array.from({length: 120}, () => ({x: 26 + r() * 298, y: 34 + r() * 212, a: -16 + r() * 32, l: 50 + r() * 80, c: Math.floor(r() * 4)}));
const twig = Array.from({length: 26}, (_, i) => ({x: -322 + i * 12.2, w: 9 + r() * 7, c: Math.floor(r() * 4)}));
const cones = [[-268, 350], [-180, 352], [-92, 348], [-224, 440], [-136, 442], [-52, 438]];
const brick = Array.from({length: 12}, (_, i) => [62 + (i % 4) * 74, 342 + Math.floor(i / 4) * 58]);
const TARGETS = [BAM[4], BAM[13], BAM2[9], BAM[8], BAM2[2], BAM[1], BAM2[16]];
const ivy = Array.from({length: 40}, (_, i) => ({x: -40 + (i % 10) * 26 + r() * 40 + Math.floor(i / 10) * 8, y: 60 + i * 26 + r() * 20, s: 0.7 + r() * 0.8, a: r() * 360, p: r(), c: i % 3}));

const Bee: React.FC<{t: number; k: number}> = ({t, k}) => { const f = wave(t, 90 + k, 0) * 0.5 + 0.7; return <g><ellipse cx={-6} cy={-20} rx={12} ry={26 * f} fill="#fff" opacity={0.8} transform="rotate(-24)" /><ellipse cx={8} cy={-18} rx={9} ry={20 * f} fill="#e4f4ff" opacity={0.75} transform="rotate(10)" /><path d="M-34 2C-32 -16 -6 -18 6 -10C10 4 -6 16 -20 14C-28 12 -34 8 -34 2Z" fill="#f5b52e" /><path d="M-24 -11C-28 0 -26 8 -22 14M-12 -14C-16 -2 -14 8 -10 13" stroke="#3a2418" strokeWidth={6} fill="none" /><circle cx={4} cy={-1} r={12} fill="#b9742c" /><circle cx={19} cy={2} r={9} fill="#3a2418" /><path d="M24 -4l9 -9M22 -6l5 -11" stroke="#3a2418" strokeWidth={2.4} strokeLinecap="round" /></g>; };

export const F425InsectHotel: React.FC = () => {
  const t = useT();
  const T = (h: Hole, k: number) => <g key={k}><circle cx={h[0]} cy={h[1]} r={h[2]} fill={['#d9b36a', '#c99a52', '#e6c885', '#b98945'][k % 4]} /><circle cx={h[0]} cy={h[1]} r={h[2]} fill="none" stroke="#7b5426" strokeWidth={2} /><circle cx={h[0]} cy={h[1]} r={h[2] * 0.66} fill="#2d1b12" />{k % 7 === 3 ? <circle cx={h[0]} cy={h[1]} r={h[2] * 0.64} fill="#a9784f" /> : <path d={`M${h[0] - h[2] * 0.6} ${h[1] + h[2] * 0.22}A${h[2] * 0.64} ${h[2] * 0.64} 0 0 0 ${h[0] + h[2] * 0.6} ${h[1] + h[2] * 0.22}`} stroke="#8a6236" strokeWidth={2.4} fill="none" />}</g>;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#cfeadb" /><stop offset="1" stopColor="#8fcab4" /></linearGradient>
          <linearGradient id="wd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#e0a566" /><stop offset="0.5" stopColor="#c8854a" /><stop offset="1" stopColor="#a86434" /></linearGradient>
          <linearGradient id="rf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e4715a" /><stop offset="1" stopColor="#b1443c" /></linearGradient>
          <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff9df" stopOpacity="0.5" /><stop offset="0.6" stopColor="#fff9df" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 14}, (_, i) => <g key={i}><path d={`M${i * 142 - 10} 0V1080`} stroke="#6fb09c" strokeWidth={5} opacity={0.55} /><path d={`M${i * 142 - 4} 0V1080`} stroke="#e9faf0" strokeWidth={3} opacity={0.6} />{[0, 1, 2].map((k) => <path key={k} d={`M${i * 142 + 34 + k * 34} ${(i * 211 + k * 370) % 900}q8 70 -2 150`} stroke="#6fb09c" strokeWidth={3} opacity={0.35} fill="none" />)}</g>)}
        <g transform={`translate(${OX} 250)`}>
          <path d="M-350 -10L30 -250L420 0V800H-310Z" fill="#2f6b5c" opacity={0.3} transform="translate(26 26)" />
          <path d="M-360 790V0L0 -240L360 0V790Z" fill="url(#wd)" /><path d="M-334 764V12L0 -212L334 12V764Z" fill="#4a2b1b" />
          {/* bumbung dalam: kayu gerek */}
          {LOG.map(([x, y, s], i) => { const k = (Math.abs(x) + s) / 334 > (y + 212) / 224 + 0.12; return k ? null : <g key={i}><circle cx={x} cy={y} r={s} fill="#6d4226" /><circle cx={x} cy={y} r={s * 0.88} fill={i % 2 ? '#e3b078' : '#d49b62'} />{[0.68, 0.46, 0.24].map((q) => <circle key={q} cx={x} cy={y} r={s * q} fill="none" stroke="#a86d3c" strokeWidth={2.4} />)}</g>; })}
          {bore.map((h, i) => <circle key={i} cx={h[0]} cy={h[1]} r={h[2]} fill="#2d1b12" opacity={(Math.abs(h[0]) + 40) / 334 > (h[1] + 212) / 224 + 0.12 ? 0 : 1} />)}
          {BAM.map(T)}
          {straw.map((s, i) => <path key={i} transform={`translate(${Math.min(300, s.x)} ${s.y}) rotate(${s.a})`} d={`M${-s.l / 2 + 20} 0H${s.l / 2 - 20}`} stroke={['#f0cf7a', '#d9ab4a', '#f8e2a0', '#b9852f'][s.c]} strokeWidth={7} strokeLinecap="round" />)}
          {twig.map((s, i) => <path key={i} d={`M${s.x} 545L${s.x + (i % 3) * 2} 728`} stroke={['#8a5a3a', '#a9754c', '#6b4129', '#c2946a'][s.c]} strokeWidth={s.w} strokeLinecap="round" />)}
          {cones.map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${i % 2 ? 12 : -14})`}><ellipse rx={38} ry={47} fill="#5b3722" />{[-30, -14, 2, 18, 32].map((v, j) => [-2, -1, 0, 1, 2].map((u) => Math.abs(u) * 14 + Math.abs(v) * 0.5 < 38 ? <path key={`${u}${v}`} d={`M${u * 15 - 10 + (j % 2) * 4} ${v}q10 -13 20 0q-10 11 -20 0Z`} fill={j % 2 ? '#a9744a' : '#8a5836'} /> : null))}</g>)}
          {brick.map(([x, y], i) => <g key={i}><rect x={x - 33} y={y - 25} width={68} height={50} rx={4} fill={i % 3 ? '#cf6a4c' : '#b95640'} />{[-16, 6, 0].map((q, j) => j < 2 ? <circle key={j} cx={x + q * 1.1 + 4} cy={y} r={9} fill="#3b1a14" /> : null)}<path d={`M${x - 30} ${y - 22}h60`} stroke="#f0a184" strokeWidth={3} /></g>)}
          {BAM2.map(T)}
          {/* rangka */}
          {[[-346, 2, 692, 22], [-346, 254, 692, 24], [-346, 506, 692, 24], [-346, 742, 692, 26]].map(([x, y, w, h], i) => <g key={i}><rect x={x} y={y + 8} width={w} height={h} fill="#1f100a" opacity={0.45} /><rect x={x} y={y} width={w} height={h} fill="url(#wd)" /><path d={`M${x} ${y + 3}h${w}`} stroke="#ffd9a0" strokeWidth={3.4} opacity={0.8} /></g>)}
          <rect x={-12} y={20} width={24} height={740} fill="url(#wd)" /><path d="M-9 24V740" stroke="#ffd9a0" strokeWidth={3} opacity={0.8} />
          <rect x={-360} y={0} width={28} height={790} fill="url(#wd)" /><rect x={332} y={0} width={28} height={790} fill="#a86434" />
          <path d="M-420 34L0 -262L420 34L398 66L0 -212L-398 66Z" fill="url(#rf)" /><path d="M-418 34L0 -260L418 34" stroke="#ffb39a" strokeWidth={6} fill="none" /><path d="M-398 70L0 -206L398 70" stroke="#1f100a" strokeOpacity={0.4} strokeWidth={12} fill="none" />
        </g>
        {ivy.map((l, i) => <g key={i} transform={`translate(${l.x - 20} ${l.y}) rotate(${l.a * 0.2 - 30 + 6 * wave(t, 2, l.p)}) scale(${l.s})`}><path d="M0 0C-50 -14 -60 -50 -36 -62C-30 -84 -10 -92 0 -104C10 -92 30 -84 36 -62C60 -50 50 -14 0 0Z" fill="#1f5a48" opacity={0.25} transform="translate(8 10)" /><path d="M0 0C-50 -14 -60 -50 -36 -62C-30 -84 -10 -92 0 -104C10 -92 30 -84 36 -62C60 -50 50 -14 0 0Z" fill={['#3f9466', '#5bb277', '#2f7f5c'][l.c]} /><path d="M0 0V-88M0 -24L-34 -46M0 -24L34 -46" stroke="#c9eebf" strokeWidth={3} fill="none" opacity={0.7} /></g>)}
        {[[1210, 1], [1290, 0.8], [180, 0.75]].map(([x, s], i) => <g key={i} transform={`translate(${x} 1090) scale(${s}) rotate(${3 * wave(t, 2, i * 0.3)})`}><path d="M0 0C-6 -90 6 -170 0 -260" stroke="#2f7f5c" strokeWidth={9} fill="none" /><path d="M0 -70C-50 -80 -80 -120 -84 -160C-40 -150 -10 -120 0 -70ZM0 -110C50 -120 76 -150 84 -190C40 -184 8 -160 0 -110Z" fill="#3f9466" />{Array.from({length: 12}, (_, k) => <ellipse key={k} transform={`translate(0 -262) rotate(${k * 30}) translate(0 -44)`} rx={13} ry={34} fill={i === 1 ? '#ffd45e' : i ? '#ff9fb0' : '#fff'} />)}<circle cy={-262} r={24} fill="#f0a030" /></g>)}
        {TARGETS.map((h, i) => {
          const p = (t + i / TARGETS.length) % 1, hx = OX + h[0], hy = 250 + h[1], sx = i % 2 ? 1 : -1;
          // 0-.42 keluar terbang gelung, .42-.55 di luar? balik ke lubang, sembunyi .86-1
          if (p > 0.84) return null; const q = p / 0.84, e = Math.sin(Math.PI * q), a = q * TAU + (sx > 0 ? 0 : Math.PI), R1 = 260 + 70 * (i % 3), pos = (u: number) => { const g = Math.sin(Math.PI * u); return [hx + (sx > 0 ? 1 : 0.55) * g * (R1 + 90 * Math.sin(u * TAU * 2 + i)) * Math.cos((u - 0.5) * 2.2) + (sx < 0 ? -g * 520 * (i % 4 === 1 ? 0 : 0.7) : g * 190), hy + g * 150 * Math.sin(u * TAU) - g * 90 + 14 * Math.sin(u * TAU * 5) * g]; };
          const [x, y] = pos(q), [x2] = pos(q + 0.004), s = Math.min(1, q * 9, (1 - q) * 9); void e; void a;
          return <g key={i}><ellipse cx={x + 24} cy={y + 34} rx={24 * s} ry={8 * s} fill="#1f4a3c" opacity={0.18} /><g transform={`translate(${x} ${y}) scale(${(x2 >= x ? 1 : -1) * s * 1.25} ${s * 1.25})`}><Bee t={t} k={i} /></g></g>;
        })}
        <rect width={W} height={H} fill="url(#lg)" />
      </svg>
    </AbsoluteFill>
  );
};
