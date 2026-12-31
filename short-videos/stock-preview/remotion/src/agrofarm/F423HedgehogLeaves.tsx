import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Buku cerita guas: landak kebun berjalan mengendus di lantai dusun musim luruh, daun ditolak dan berguguran. */
const P = 1920, GY = 850;
const r = mulberry32(423);
const LC = ['#d9622b', '#f0a03a', '#b8432a', '#e9c15a', '#8f5a2c', '#c97f2e'];
const LF = ['M0 0C-30 -16 -40 -52 0 -92C40 -52 30 -16 0 0Z', 'M0 0C-12 -10 -40 -8 -46 -24C-36 -28 -38 -40 -52 -50C-34 -54 -30 -66 -26 -84C-14 -76 -8 -82 0 -104C8 -82 14 -76 26 -84C30 -66 34 -54 52 -50C38 -40 36 -28 46 -24C40 -8 12 -10 0 0Z', 'M0 0C-46 -20 -44 -74 0 -80C44 -74 46 -20 0 0Z'];
const mk = (n: number, y0: number, y1: number, s0: number, s1: number) => Array.from({length: n}, (_, i) => ({x: ((i + r()) / n) * P, y: y0 + r() * (y1 - y0), s: s0 + r() * (s1 - s0), a: r() * 360, c: Math.floor(r() * 6), k: Math.floor(r() * 3), p: r(), f: 0.35 + r() * 0.5})).sort((a, b) => a.y - b.y);
const BACK = mk(150, GY - 46, GY + 34, 0.32, 0.56), FRONT = mk(118, GY + 60, GY + 220, 0.6, 1.15);
const fall = Array.from({length: 22}, () => ({x: r() * W, p: r(), k: 1 + Math.floor(r() * 2), s: 0.34 + r() * 0.42, c: Math.floor(r() * 6), l: Math.floor(r() * 3), a: r() * 360, d: 60 + r() * 100}));
const spines = Array.from({length: 460}, () => { const u = r(), v = r(), a = Math.PI * (0.98 - 0.86 * u); return {a, d: 0.12 + 0.92 * Math.sqrt(v), l: 44 + r() * 26, w: r(), z: v}; }).sort((a, b) => b.d - a.d);
const strokes = Array.from({length: 190}, () => ({x: r() * P, y: r() * 800, l: 60 + r() * 200, w: 14 + r() * 34, k: r()}));
const trees = Array.from({length: 7}, (_, i) => ({x: 90 + i * 274 + (r() - 0.5) * 90, s: 0.8 + r() * 0.4, c: i % 3}));

const Leaf: React.FC<{k: number; c: number}> = ({k, c}) => <g><path d={LF[k]} fill="#4a2413" opacity={0.28} transform="translate(5 7)" /><path d={LF[k]} fill={LC[c]} /><path d="M0 12V-76M0 -22L-20 -40M0 -22L20 -40M0 -46L-16 -62M0 -46L16 -62" stroke="#fff0c8" strokeOpacity={0.5} strokeWidth={4} fill="none" strokeLinecap="round" /></g>;

export const F423HedgehogLeaves: React.FC = () => {
  const t = useT(), HX = 900, step = 12, bob = Math.abs(wave(t, step)) * 7, sn = wave(t, 5) * 5 + wave(t, 13) * 2;
  const Scroll: React.FC<{n: number; children: React.ReactNode}> = ({n, children}) => <g transform={`translate(${-((t * n * P) % P)} 0)`}>{[0, 1].map((k) => <g key={k} transform={`translate(${k * P} 0)`}>{children}</g>)}</g>;
  const near = (x: number) => { const s = (((x * 1.25 - t * 2400) % 2400) + 2400) % 2400; return s - 240; };
  const foot = (x: number, ph: number, c: string) => { const q = (((t * step + ph) % 1) + 1) % 1, dx = q < 0.6 ? 34 - (q / 0.6) * 68 : -34 + ((q - 0.6) / 0.4) * 68, l = q < 0.6 ? 0 : Math.sin(((q - 0.6) / 0.4) * Math.PI) * 18; return <g><path d={`M${x} -56L${x + dx * 0.6} ${-18 - l}`} stroke={c} strokeWidth={34} strokeLinecap="round" /><path d={`M${x + dx * 0.6 - 10} ${-8 - l}H${x + dx * 0.6 + 26}`} stroke={c} strokeWidth={20} strokeLinecap="round" /></g>; };
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fbe9c4" /><stop offset="0.6" stopColor="#f6cf92" /><stop offset="1" stopColor="#e09a56" /></linearGradient>
          <linearGradient id="gd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a8652f" /><stop offset="1" stopColor="#5a2f1a" /></linearGradient>
          <radialGradient id="fc" cx="0.45" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff0d0" /><stop offset="0.6" stopColor="#e9c592" /><stop offset="1" stopColor="#b98650" /></radialGradient>
          <radialGradient id="bd" cx="0.45" cy="0.3" r="0.8"><stop offset="0" stopColor="#8a5a3c" /><stop offset="1" stopColor="#3f2418" /></radialGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#2f150a" stopOpacity="0.7" /><stop offset="1" stopColor="#2f150a" stopOpacity="0" /></radialGradient>
          <radialGradient id="sn" cx="0.24" cy="0.2" r="0.6"><stop offset="0" stopColor="#fffbe6" stopOpacity="0.85" /><stop offset="1" stopColor="#fffbe6" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <g>{strokes.map((s, i) => <path key={i} d={`M${s.x} ${s.y}q${s.l / 2} -12 ${s.l} 4`} stroke={s.k > 0.6 ? '#fff4d6' : s.k > 0.3 ? '#f0b469' : '#e8a27a'} strokeOpacity={0.17} strokeWidth={s.w} strokeLinecap="round" fill="none" />)}</g>
        <rect width={W} height={H} fill="url(#sn)" />
        <path d="M0 700C300 660 640 690 960 668C1300 650 1600 690 1920 660V900H0Z" fill="#e8ab62" opacity={0.8} />
        <Scroll n={1}>{trees.map((q, i) => <g key={i} transform={`translate(${q.x} 800) scale(${q.s})`}><path d="M-20 40C-10 -60 -16 -150 -30 -230L-8 -236C-2 -200 2 -190 6 -180C14 -210 30 -240 54 -262L68 -248C40 -210 24 -160 22 40Z" fill="#8f5a3a" opacity={0.75} />{[[-60, -290, 86], [50, -320, 98], [0, -380, 84], [-90, -230, 54], [110, -250, 60]].map(([x, y, s], k) => <circle key={k} cx={x + 4 * wave(t, 2, k * 0.1 + i * 0.2)} cy={y} r={s} fill={['#efa862', '#e88f56', '#f3bd70'][(k + q.c) % 3]} opacity={0.96} />)}{[[-70, -310], [30, -350], [70, -290], [-10, -270], [-100, -240]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r={13} fill="#cf5a3c" />)}</g>)}</Scroll>
        <path d={`M0 ${GY - 60}C400 ${GY - 80} 900 ${GY - 50} 1920 ${GY - 70}V1080H0Z`} fill="url(#gd)" />
        <Scroll n={1}>{BACK.map((l, i) => <g key={i} transform={`translate(${l.x} ${l.y}) rotate(${l.a}) scale(${l.s} ${l.s * l.f})`}><Leaf k={l.k} c={l.c} /></g>)}{[[260, 1], [980, 0.8], [1560, 1.1]].map(([x, s], i) => <g key={i} transform={`translate(${x} ${GY - 10}) scale(${s})`}><circle r={34} cy={-30} fill="#c8372a" /><path d="M-14 -56C-28 -44 -30 -26 -24 -12" stroke="#ffb09a" strokeWidth={7} fill="none" strokeLinecap="round" /><path d="M0 -62q2 -14 10 -20" stroke="#4a2a18" strokeWidth={6} strokeLinecap="round" fill="none" /></g>)}</Scroll>
        <ellipse cx={HX + 20} cy={GY + 36} rx={330} ry={34} fill="url(#sh)" />
        <g transform={`translate(${HX} ${GY + 34 - bob})`}>
          <g transform={`translate(0 ${bob})`}>{foot(-96, 0.5, '#6b4229')}{foot(120, 0, '#6b4229')}</g>
          <path d="M-250 -60C-270 -190 -160 -300 -10 -296C120 -292 200 -220 226 -130C230 -70 190 -30 120 -24H-170C-220 -26 -246 -36 -250 -60Z" fill="url(#bd)" /><path d="M-190 -30C-120 -80 60 -84 150 -40C140 -26 120 -22 100 -22H-160C-176 -22 -186 -26 -190 -30Z" fill="#d9ae78" />
          <g transform={`rotate(${sn * 0.7} 150 -110)`}>
            <path d="M120 -196C190 -214 250 -170 286 -118C310 -96 334 -86 348 -76C352 -58 338 -50 318 -48C270 -36 200 -26 140 -40C96 -60 90 -160 120 -196Z" fill="url(#fc)" /><path d="M200 -50C250 -42 290 -44 318 -48" stroke="#a87444" strokeWidth={5} fill="none" strokeLinecap="round" />
            <circle cx={352 + sn * 0.5} cy={-76} r={17} fill="#2b1712" /><circle cx={347 + sn * 0.5} cy={-82} r={5} fill="#fff" opacity={0.85} /><circle cx={244} cy={-122} r={14} fill="#1f110d" /><circle cx={249} cy={-127} r={5} fill="#fff" /><ellipse cx={218} cy={-84} rx={22} ry={13} fill="#e98d68" opacity={0.5} />
            <path d="M296 -66l34 12M292 -60l28 20" stroke="#fff6e0" strokeWidth={2.6} strokeLinecap="round" />
          </g>
          {spines.map((s, i) => { const rx = 268, ry = 262, x = -20 + Math.cos(s.a) * rx * s.d, y = -58 - Math.sin(s.a) * ry * s.d, o = Math.atan2(-Math.sin(s.a) * ry - 30, Math.cos(s.a) * rx - 120) + 0.09 * wave(t, step, -s.a / 5 + s.d * 0.2), l = s.l; return <g key={i}><path d={`M${x} ${y}l${Math.cos(o) * l} ${Math.sin(o) * l}`} stroke={['#4a2a1a', '#6d4128', '#2f1a10'][i % 3]} strokeWidth={10} strokeLinecap="round" /><path d={`M${x + Math.cos(o) * l * 0.5} ${y + Math.sin(o) * l * 0.5}l${Math.cos(o) * l * 0.48} ${Math.sin(o) * l * 0.48}`} stroke={s.w > 0.4 ? '#f3dcae' : '#c99a5c'} strokeWidth={5} strokeLinecap="round" /></g>; })}
          <ellipse cx={136} cy={-196} rx={27} ry={33} fill="#c98f5e" transform={`rotate(${18 + sn} 136 -196)`} /><ellipse cx={139} cy={-192} rx={15} ry={20} fill="#f0b592" transform={`rotate(${18 + sn} 139 -192)`} />
          <g transform="translate(-60 -318) rotate(-16)"><g transform={`rotate(${4 * wave(t, step, 0.2)}) scale(0.9)`}><Leaf k={1} c={1} /></g></g><g transform="translate(-170 -250) rotate(-54) scale(0.62)"><Leaf k={0} c={3} /></g>
          <g transform={`translate(0 ${bob})`}>{foot(-150, 0, '#8f5f3c')}{foot(76, 0.5, '#8f5f3c')}</g>
        </g>
        {/* daun ditolak muncung */}
        {FRONT.map((l, i) => { const x = near(l.x), d = (x - (HX + 290)) / 120, push = l.y < GY + 110 ? Math.exp(-d * d) : 0; return <g key={i} transform={`translate(${x} ${l.y - push * 60}) rotate(${l.a + push * 130}) scale(${l.s} ${l.s * (l.f + push * (1 - l.f))})`}><Leaf k={l.k} c={l.c} /></g>; })}
        {fall.map((f, i) => { const p = (t * f.k + f.p) % 1; return <g key={i} transform={`translate(${f.x - p * 240 + f.d * Math.sin(TAU * (p * 2 + f.p))} ${-80 + p * (GY + 100)}) rotate(${f.a + 60 * Math.sin(TAU * p * 2) + p * 360}) scale(${f.s} ${f.s * (0.35 + 0.65 * Math.abs(Math.cos(TAU * p * 2)))})`} opacity={Math.min(1, (1 - p) * 10)}><Leaf k={f.l} c={f.c} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
