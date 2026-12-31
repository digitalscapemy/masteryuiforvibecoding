import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Jalan liku gunung waktu malam: jejak lampu putih naik, merah turun; kampung bertanglung di puncak. */
type P = [number, number];
// titik liku dari bawah ke atas, mengecil ikut jarak
const ROAD: P[] = (() => { const o: P[] = []; let y = 1130, w = 1.0; for (let i = 0; i < 8; i++) { const s = i % 2 ? 1 : -1, cx = 720 + i * 36, hw = 560 * w, h = 118 * w; const n = 26; for (let k = 0; k < n; k++) { const u = k / n; o.push([cx - s * hw + 2 * s * hw * u, y - h * 0.62 * u - 14 * w * Math.sin(u * Math.PI * 2 + i)]); } const ex = cx + s * hw, ey = y - h * 0.62, rr = h * 0.44; for (let k = 0; k < 12; k++) { const a = (k / 12) * Math.PI; o.push([ex + s * rr * 1.5 * Math.sin(a), ey - rr * (1 - Math.cos(a))]); } y = ey - rr * 2; w *= 0.835; } return o; })();
const width = (y: number) => 6 + 34 * Math.max(0, (y - 330) / 760) ** 1.15;
const strip = (a: number, b: number, off: number, wk: number) => { const L: string[] = [], R: string[] = []; for (let i = a; i <= b; i++) { const p = ROAD[i], q = ROAD[Math.min(ROAD.length - 1, i + 1)], z = ROAD[Math.max(0, i - 1)], dx = q[0] - z[0], dy = q[1] - z[1], l = Math.hypot(dx, dy) || 1, w = width(p[1]), nx = -dy / l, ny = dx / l, c = off * w, h = wk * w; L.push(`${(p[0] + nx * (c - h)).toFixed(1)} ${(p[1] + ny * (c - h)).toFixed(1)}`); R.unshift(`${(p[0] + nx * (c + h)).toFixed(1)} ${(p[1] + ny * (c + h)).toFixed(1)}`); } return `M${L.join('L')}L${R.join('L')}Z`; };
const CUM = (() => { const o = [0]; for (let i = 1; i < ROAD.length; i++) o.push(o[i - 1] + Math.hypot(ROAD[i][0] - ROAD[i - 1][0], ROAD[i][1] - ROAD[i - 1][1]) / width(ROAD[i][1])); return o.map((v) => v / o[o.length - 1]); })();
const NS = ROAD.length - 1;
export const M345Switchback: React.FC = () => {
  const t = useT(), r = mulberry32(6);
  // jejak: denyut cahaya sepanjang jalan; keamatan setiap segmen ikut kedudukan
  const trail = (dir: number, n: number, k: number, off: number, cols: [string, string]) => Array.from({length: NS}, (_, i) => { const u = CUM[i], q = (((dir * u - k * t / 1) * n) % 1 + 1) % 1, v = Math.max(0, 1 - q / 0.72) ** 1.3 * (1), head = q < 0.07 ? 1 : 0; const o = Math.min(1, 0.1 + v); return <g key={i}><path d={strip(i, i + 1, off, 0.3)} fill={cols[0]} opacity={o * 0.55} /><path d={strip(i, i + 1, off, 0.15)} fill={head ? '#fff' : cols[1]} opacity={o} /></g>; });
  const trees = Array.from({length: 330}, () => { const y = 380 + r() ** 0.8 * 720, x = r() * W, s = 0.18 + ((y - 330) / 760) * 0.9; return {x, y, s, v: r()}; }).filter((q) => ROAD.every((p) => Math.abs(p[0] - q.x) > width(p[1]) * 1.4 + 12 * q.s || p[1] - q.y > width(p[1]) * 0.9 + 6 + 0 * q.s || q.y - 96 * q.s - p[1] > width(p[1]) * 0.7)).filter((q) => q.y > 400 + Math.abs(q.x - 1010) * 0.13).sort((a, b) => a.y - b.y);
  return (
    <AbsoluteFill style={{background: '#070b24'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#060a22" /><stop offset="0.3" stopColor="#1d2a62" /><stop offset="0.5" stopColor="#5a4a86" /></linearGradient>
          <linearGradient id="mt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2f3a72" /><stop offset="0.35" stopColor="#1c2a50" /><stop offset="1" stopColor="#070d20" /></linearGradient>
          <radialGradient id="gw"><stop offset="0" stopColor="#ffd68a" stopOpacity="0.7" /><stop offset="1" stopColor="#ffb85a" stopOpacity="0" /></radialGradient>
          <radialGradient id="mw"><stop offset="0" stopColor="#d9c8ff" stopOpacity="0.4" /><stop offset="1" stopColor="#9fb0ff" stopOpacity="0" /></radialGradient>
          <linearGradient id="fg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6a78b8" stopOpacity="0" /><stop offset="0.5" stopColor="#6a78b8" stopOpacity="0.4" /><stop offset="1" stopColor="#6a78b8" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#s)" />
        {Array.from({length: 26}, (_, i) => <ellipse key={i} transform={`translate(${1860 - i * 30 + wave(t, 1, i * 0.05) * 8} ${-30 + i * 22}) rotate(-40)`} rx={150 - (i % 4) * 22} ry={62 - (i % 3) * 14} fill="url(#mw)" opacity={0.5} />)}
        {Array.from({length: 240}, (_, i) => { const x = r() * W, y = r() * 470, s = 0.8 + r() * 2.2; return <circle key={i} cx={x} cy={y} r={s} fill={i % 5 ? '#e9edff' : '#ffe2b0'} opacity={0.5 + 0.45 * wave(t, 1 + (i % 4), r())} />; })}
        {(() => { const u = ((t + 0.3) % 1) / 0.12; return u < 1 ? <path d={`M${1750 - u * 380} ${70 + u * 150}l110 -44`} stroke="#fff" strokeWidth={3.4} strokeLinecap="round" opacity={Math.sin(u * Math.PI)} /> : null; })()}
        <path transform="translate(1600 170) scale(0.72)" d="M34 -80A88 88 0 1 0 80 36A71 71 0 1 1 34 -80Z" fill="#fff0c8" />
        <path d="M0 520L180 400L330 460L520 330L690 420L820 360L1000 440L1260 330L1430 420L1600 350L1760 440L1920 380V700H0Z" fill="#4a4380" /><path d="M520 330L560 400L600 380L690 420ZM1260 330L1300 400L1430 420ZM1600 350L1630 410L1760 440Z" fill="#8a7ab8" opacity={0.5} />
        {/* gunung utama */}
        <path d="M-20 1100V760C200 660 420 560 640 470C780 410 900 350 1010 318C1120 350 1240 420 1380 500C1580 610 1780 700 1940 740V1100Z" fill="url(#mt)" /><path d="M1010 318C1120 350 1240 420 1380 500C1580 610 1780 700 1940 740V1100H1500C1500 800 1200 560 1010 318Z" fill="#050a1c" opacity={0.4} />
        {Array.from({length: 26}, (_, i) => { const y = 420 + i * 26; return <path key={i} d={`M${1000 - (y - 330) * 1.5} ${y + 40}Q${1010} ${y - 14 - (i % 3) * 8} ${1020 + (y - 330) * 1.4} ${y + 44}`} stroke="#7a88c8" strokeWidth={1.6} fill="none" opacity={0.12} />; })}
        {/* kampung puncak */}
        <ellipse cx={1012} cy={330} rx={230} ry={90} fill="url(#gw)" opacity={0.8 + 0.1 * wave(t, 2)} />
        {[[930, 352, 34, 24], [972, 338, 36, 30], [1052, 338, 40, 28], [1100, 356, 34, 22], [890, 370, 30, 20], [1140, 376, 30, 18]].map(([x, y, w, h], i) => <g key={i}><rect x={x - w / 2} y={y - h} width={w} height={h + 8} fill="#2a2450" /><path d={`M${x - w / 2 - 4} ${y - h}L${x} ${y - h - 15}L${x + w / 2 + 4} ${y - h}Z`} fill="#4a3a70" />{[-0.24, 0.24].map((k, j) => <rect key={k} x={x + k * w - 4} y={y - h + 7} width={8} height={10} fill="#ffdf8a" opacity={0.75 + 0.25 * wave(t, 1 + ((i + j) % 3), i * 0.27)} />)}</g>)}
        <g transform="translate(1012 330)"><path d="M-20 4V-18C-24 -34 -8 -40 0 -54C8 -40 24 -34 20 -18V4Z" fill="#3f8f92" /><rect x={26} y={-76} width={11} height={82} fill="#e9d2b0" /><path d="M23 -76L31.500 -98L40 -76Z" fill="#3f8f92" /><circle cx={31.5} cy={-66} r={4} fill="#fff0b0" /><path d="M-7 4V-6Q0 -16 7 -6V4Z" fill="#ffdf8a" /></g>
        {/* jalan */}
        <path d={strip(0, NS, 0, 1.25)} fill="#040814" opacity={0.6} transform="translate(0 6)" /><path d={strip(0, NS, 0, 1.06)} fill="#7a80b0" /><path d={strip(0, NS, 0, 0.98)} fill="#262c50" />
        <g>{trail(1, 8, 0.25, 0.5, ['#ffd98a', '#fff3cf'])}</g><g>{trail(-1, 8, 0.25, -0.5, ['#ff3b3b', '#ff8a6a'])}</g>
        {ROAD.map((p, i) => (i % 5 === 0 ? <circle key={i} cx={p[0]} cy={p[1] + width(p[1]) * 0.98} r={1 + width(p[1]) * 0.06} fill="#ffcf7a" opacity={0.8} /> : null))}
        {/* pokok */}
        {trees.map((q, i) => { const c = Math.min(1, (q.y - 380) / 640), sw = wave(t, 1, q.x / 1600 + q.v * 0.1) * 3 * q.s; return <g key={i} transform={`translate(${q.x} ${q.y}) scale(${q.s})`}><path d={`M-34 0L-14 -36H-24L-8 -66H-15L${sw} -104L15 -66H8L24 -36H14L34 0Z`} fill={`rgb(${Math.round(44 - 34 * c)},${Math.round(66 - 46 * c)},${Math.round(98 - 60 * c)})`} /><path d={`M${sw} -104L15 -66H8L24 -36H14L34 0H6Z`} fill="#040814" opacity={0.35} /></g>; })}
        {[0, 1, 2].map((i) => { const u = (t + i / 3) % 1; return <ellipse key={i} cx={-500 + u * 2900} cy={470 + i * 130} rx={620} ry={60} fill="url(#fg)" opacity={0.8 * Math.sin(u * Math.PI)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
