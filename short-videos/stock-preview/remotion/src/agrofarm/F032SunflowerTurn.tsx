import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Gouache blok warna: ladang bunga matahari menoleh serentak dari kiri ke kanan mengikut cahaya, dengan lengah gelombang. */
const sm = (x: number) => { const k = Math.min(1, Math.max(0, x)); return k * k * k * (k * (k * 6 - 15) + 10); };
const yawOf = (t: number) => { const u = ((t % 1) + 1) % 1; return -1 + 2 * (sm((u - 0.06) / 0.38) - sm((u - 0.56) / 0.38)); };
const SEED = (() => Array.from({length: 150}, (_, i) => { const r = Math.sqrt((i + 0.5) / 150), a = i * 2.39996; return {x: r * Math.cos(a), y: r * Math.sin(a), r}; }))();
const ROWS = (() => { const r = mulberry32(32); return [{y: 640, s: 0.34, n: 13}, {y: 760, s: 0.55, n: 8}, {y: 900, s: 0.86, n: 5}].map((q, k) => Array.from({length: q.n}, (_, i) => ({x: ((i + 0.5 + (r() - 0.5) * 0.24) / q.n) * (W + 120) - 60, y: q.y + (r() - 0.5) * 50 * (k + 1) * 0.6, s: q.s * (0.9 + r() * 0.2), p: r(), k}))).flat(); })();
const STROKE = (() => { const r = mulberry32(33); return Array.from({length: 120}, () => ({x: r() * W, y: r() * 600, w: 80 + r() * 280, h: 14 + r() * 34, c: r(), a: -8 + r() * 6})); })();

const Head: React.FC<{y: number; k: number; r1: number}> = ({y, k}) => {
  // yaw y -1..1 -> sudut
  const a = y * 0.95, c = Math.cos(a), s = Math.sin(a), R = 100;
  const petals = (n: number, l: number, w: number, off: number, z: number, col: [string, string]) => Array.from({length: n}, (_, i) => { const th = ((i + off) / n) * TAU, bx = R * 0.8 * Math.cos(th), by = R * 0.8 * Math.sin(th), tx = (R + l) * Math.cos(th), ty = (R + l) * Math.sin(th), nx = -Math.sin(th) * w, ny = Math.cos(th) * w, P = (x: number, yy: number, d: number) => `${(x * c + d * s).toFixed(1)} ${yy.toFixed(1)}`, mx = (bx + tx) / 2, my = (by + ty) / 2; const lit = Math.cos(th) * y > 0; return <path key={`${z}-${i}`} d={`M${P(bx, by, z)}Q${P(mx + nx, my + ny, z + 6)} ${P(tx, ty, z + 26)}Q${P(mx - nx, my - ny, z + 6)} ${P(bx, by, z)}Z`} fill={lit ? col[0] : col[1]} />; });
  const far = k === 0;
  return <g>
    <ellipse cx={-26 * s} rx={R * 0.9 * c + 16} ry={R * 0.92} fill="#2f6b46" />
    {petals(far ? 13 : 18, 78, 30, 0.5, -8, ['#f59a1f', '#d9731c'])}{petals(far ? 13 : 18, 66, 27, 0, 8, ['#ffd23c', '#f7b021'])}
    <ellipse cx={14 * s} rx={86 * c} ry={86} fill="#4a2338" /><ellipse cx={18 * s} rx={78 * c} ry={78} fill="#6e3428" />
    {far ? <ellipse cx={22 * s} rx={44 * c} ry={44} fill="#9a4d25" /> : SEED.map((q, i) => <ellipse key={i} cx={q.x * 76 * c + (18 + 12 * (1 - q.r * q.r)) * s} cy={q.y * 76} rx={5.200 * c + 0.8} ry={5.200} fill={q.r < 0.4 ? '#b8c04a' : q.r < 0.72 ? '#a5562a' : i % 2 ? '#2f1626' : '#e09a3a'} />)}
  </g>; };

export const F032SunflowerTurn: React.FC = () => {
  const t = useT(), g = yawOf(t), lx = 960 + 760 * g;
  return (
    <AbsoluteFill style={{background: '#3a4a9c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="f32l"><stop offset="0" stopColor="#fff0b8" stopOpacity="0.85" /><stop offset="0.35" stopColor="#ffc37a" stopOpacity="0.5" /><stop offset="1" stopColor="#ff9f6a" stopOpacity="0" /></radialGradient>
          <pattern id="f32p" width={140} height={140} patternUnits="userSpaceOnUse">{Array.from({length: 46}, (_, i) => <path key={i} d={`M${(i * 61) % 140} ${(i * 37 + i * i) % 140}h${10 + (i % 5) * 8}`} stroke={i % 2 ? '#fff' : '#1d1640'} strokeWidth={1 + (i % 3) * 0.7} opacity={0.09} strokeLinecap="round" />)}</pattern></defs>
        <rect width={W} height={H} fill="#4356a8" />
        {STROKE.map((s, i) => <rect key={i} x={-s.w / 2} y={-s.h / 2} width={s.w} height={s.h} rx={s.h * 0.4} transform={`translate(${s.x} ${s.y}) rotate(${s.a})`} fill={s.y < 200 ? (s.c > 0.5 ? '#3a4a9c' : '#5266b8') : s.y < 400 ? (s.c > 0.5 ? '#6b78c2' : '#8a7fc0') : s.c > 0.5 ? '#e79a8e' : '#f4b48c'} opacity={0.6} />)}
        <ellipse cx={lx} cy={430} rx={860} ry={520} fill="url(#f32l)" />
        {/* awan gouache */}
        {[[360, 170, 1.1, 0], [1080, 120, 0.8, 0.35], [1600, 230, 1.2, 0.7]].map(([x, y, s, p], i) => { const lit = (lx - x) / 900; return <g key={i} transform={`translate(${x + 34 * wave(t, 1, p)} ${y}) scale(${s})`}><path d="M-190 40C-210 0 -150 -20 -116 -8C-96 -66 -10 -70 14 -30C50 -62 130 -44 130 4C176 -2 196 28 176 44Z" fill="#e8b9c4" /><path d="M-176 26C-180 2 -142 -10 -112 0C-90 -56 -14 -58 12 -22C46 -50 116 -36 120 8C70 2 -100 6 -176 26Z" fill="#fff1dc" transform={`translate(${10 * lit} 0)`} /></g>; })}
        <path d="M0 560C300 500 520 540 800 520C1100 500 1400 560 1920 500V800H0Z" fill="#6f6aa8" /><path d="M0 610C320 570 700 600 1000 580C1340 560 1600 600 1920 570V900H0Z" fill="#3f6f6a" /><path d="M0 660C500 630 1300 650 1920 634V1080H0Z" fill="#2f6b46" />
        {Array.from({length: 60}, (_, i) => <circle key={i} cx={(i * 131) % W} cy={636 + ((i * 47) % 40)} r={7 + (i % 3) * 2} fill={i % 3 ? '#f7b021' : '#ffd23c'} />)}
        {ROWS.map((f, i) => {
          const y = yawOf(t - f.x / 16000 - f.p * 0.012 - f.k * 0.006), sw = 2.500 * wave(t, 2, f.p), g2 = [['#3f7f52', '#2f6b46', '#5a9a5a'], ['#3b8a4c', '#2a6a42', '#6bb052'], ['#2f7d46', '#1f5a3a', '#7cc058']][f.k], hx = 34 * y + sw * 2;
          return <g key={i} transform={`translate(${f.x} ${f.y + 330 * f.s}) scale(${f.s})`}>
            <path d={`M-14 420C-20 200 ${-14 + hx * 0.2} 0 ${hx - 9} -300H${hx + 11}C${16 + hx * 0.2} 0 20 200 16 420Z`} fill={g2[0]} /><path d={`M2 420C0 200 ${hx * 0.2} 0 ${hx + 2} -300H${hx + 11}C${16 + hx * 0.2} 0 20 200 16 420Z`} fill={g2[1]} />
            {[[-60, -1], [40, 1], [150, -1], [250, 1]].map(([yy, d], q) => <g key={q} transform={`translate(${hx * 0.12} ${yy}) rotate(${4 * wave(t, 2, f.p + q * 0.2)})`}><path d={`M0 0C${d * 30} -70 ${d * 130} -90 ${d * 190} -40C${d * 160} 30 ${d * 70} 50 0 0Z`} fill={g2[2]} /><path d={`M0 0C${d * 60} -20 ${d * 130} -36 ${d * 190} -40C${d * 160} 30 ${d * 70} 50 0 0Z`} fill={g2[1]} /><path d={`M0 0Q${d * 90} -28 ${d * 180} -40`} stroke="#c9e08a" strokeWidth={5} fill="none" opacity={0.8} /></g>)}
            <g transform={`translate(${hx} -330) rotate(${y * 7 + sw})`}><Head y={y} k={f.k} r1={0} /></g>
          </g>; })}
        <path d="M0 1040C400 1000 900 1030 1300 1010C1600 1000 1800 1020 1920 1008V1080H0Z" fill="#1f4a3a" />
        {/* lebah kecil */}
        {[0, 1, 2].map((i) => { const x = 960 + (560 - i * 120) * Math.sin(TAU * (t + i * 0.31)), y = 500 + i * 60 + 70 * Math.sin(TAU * (2 * t + i * 0.2)); return <g key={i} transform={`translate(${x} ${y}) scale(${Math.cos(TAU * (t + i * 0.31)) > 0 ? 1 : -1} 1)`}><ellipse cx={-2} cy={-13} rx={9} ry={13 * Math.abs(wave(t, 40, i * 0.2)) + 3} fill="#fff" opacity={0.8} /><ellipse rx={17} ry={11} fill="#ffd23c" /><path d="M-5 -10V10M4 -10.500V10.500" stroke="#2f1626" strokeWidth={5} /><circle cx={15} r={6.500} fill="#2f1626" /></g>; })}
        <rect width={W} height={H} fill="url(#f32p)" />
      </svg>
    </AbsoluteFill>
  );
};
