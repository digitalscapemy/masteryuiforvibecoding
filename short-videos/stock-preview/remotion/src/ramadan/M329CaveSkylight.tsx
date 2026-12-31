import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Gua batu kapur: tiang cahaya dari bukaan bumbung menyapu kolam biru, titisan jatuh, akar bergantung. */
const OX = 1230;
const rock = (sd: number, pts: [number, number][], j: number) => { const r = mulberry32(sd); let d = ''; pts.forEach((p, i) => { const n = pts[i + 1]; d += `${d ? 'L' : 'M'}${p[0]} ${p[1]}`; if (n) for (let k = 1; k < 7; k++) { const u = k / 7; d += `L${(p[0] + (n[0] - p[0]) * u + (r() - 0.5) * j).toFixed(1)} ${(p[1] + (n[1] - p[1]) * u + (r() - 0.5) * j).toFixed(1)}`; } }); return d; };
export const M329CaveSkylight: React.FC = () => {
  const t = useT(), r = mulberry32(8), sx = wave(t, 1) * 130, px = OX + sx * 1.0, PY = 800;
  const stal = Array.from({length: 26}, (_, i) => { const x = i * 78 - 20 + r() * 40, d = Math.abs(x - OX); return {x, l: d < 290 ? 0 : 110 + r() * 230, w: 26 + r() * 34, y: 70 + r() * 30, p: r()}; }).filter((s) => s.l);
  const drops = [[430, 330], [780, 300], [1640, 350]];
  return (
    <AbsoluteFill style={{background: '#04141c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bk" gradientUnits="userSpaceOnUse" cx={OX} cy="330" r="1150"><stop offset="0" stopColor="#5fc2b4" /><stop offset="0.24" stopColor="#2a7f86" /><stop offset="0.55" stopColor="#10424f" /><stop offset="1" stopColor="#051a24" /></radialGradient>
          <linearGradient id="bm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fffbe0" stopOpacity="0.85" /><stop offset="0.6" stopColor="#d9ffe9" stopOpacity="0.3" /><stop offset="1" stopColor="#aef7e6" stopOpacity="0.12" /></linearGradient>
          <linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1c7f8c" /><stop offset="0.5" stopColor="#0c4a5e" /><stop offset="1" stopColor="#041c28" /></linearGradient>
          <radialGradient id="pl"><stop offset="0" stopColor="#d8fff0" stopOpacity="0.95" /><stop offset="0.35" stopColor="#5fe6d6" stopOpacity="0.6" /><stop offset="1" stopColor="#1ea5ad" stopOpacity="0" /></radialGradient>
          <linearGradient id="st" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#0a2a35" /><stop offset="0.6" stopColor="#2b6f74" /><stop offset="1" stopColor="#0d3440" /></linearGradient><linearGradient id="st2" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stopColor="#0a2a35" /><stop offset="0.6" stopColor="#2b6f74" /><stop offset="1" stopColor="#0d3440" /></linearGradient>
          <linearGradient id="fg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0d3440" /><stop offset="1" stopColor="#020c12" /></linearGradient>
          <clipPath id="wc"><path d={`M0 760Q960 738 ${W} 760V${H}H0Z`} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bk)" />
        {/* lapisan dinding */}
        {Array.from({length: 7}, (_, i) => { const k = i / 6; return <path key={i} d={`${rock(30 + i, [[-20, 300 + i * 60], [360, 250 + i * 70], [760, 330 + i * 64], [1160, 300 + i * 70], [1540, 270 + i * 66], [1940, 330 + i * 58]], 30)}V800H-20Z`} fill={i % 2 ? '#0b3a48' : '#2f8a8a'} opacity={0.17 + 0.05 * k} />; })}
        {Array.from({length: 60}, (_, i) => { const x = r() * W, y = 240 + r() * 480; return <path key={i} d={`M${x} ${y}q${20 + r() * 40} ${-10 - r() * 14} ${50 + r() * 90} ${r() * 16 - 4}`} stroke={i % 2 ? '#9fe8d6' : '#04202a'} strokeWidth={2 + r() * 4} fill="none" opacity={0.22} strokeLinecap="round" />; })}
        {/* kolam */}
        <path d={`M0 760Q960 738 ${W} 760V${H}H0Z`} fill="url(#w)" />
        <g clipPath="url(#wc)">
          <ellipse cx={px} cy={PY + 60} rx={560} ry={190} fill="url(#pl)" />
          {/* kaustik */}
          {Array.from({length: 46}, (_, i) => { const a = i * 2.399, q = Math.sqrt((i + 1) / 46), x = px + q * 430 * Math.cos(a), y = PY + 66 + q * 128 * Math.sin(a), l = 40 + 40 * (1 - q), w = wave(t, 2, i * 0.17) * 9; return <path key={i} d={`M${x - l} ${y}Q${x - l * 0.3} ${y - 13 - w} ${x} ${y + w * 0.5}T${x + l} ${y - w * 0.4}`} stroke="#eafff6" strokeWidth={3.4} fill="none" opacity={(0.62 + 0.36 * wave(t, 3, i * 0.29)) * (1 - q * 0.75)} strokeLinecap="round" />; })}
          {Array.from({length: 44}, (_, i) => { const y = 770 + ((i * 43) % 300), k = (y - 760) / 320, x = ((i * 337) % 2100) - 90 + wave(t, 1, i * 0.19) * 34; return <path key={i} d={`M${x} ${y}q${60 + 60 * k} ${-6 - 5 * k} ${130 + 120 * k} 0q${-60 - 60 * k} ${5 + 4 * k} ${-130 - 120 * k} 0Z`} fill={i % 2 ? '#7fe3d8' : '#032029'} opacity={0.2 + 0.1 * wave(t, 2, i * 0.27)} />; })}
        </g>
        {/* tiang cahaya */}
        {[[-150, 150, 330, 1], [-90, 40, 190, 0.8], [20, 120, 230, 0.7]].map(([a, b, w, o], i) => <path key={i} d={`M${OX + a} 40H${OX + b}L${px + b + w * 0.8} ${PY + 60}H${px + a - w * 0.8}Z`} fill="url(#bm)" opacity={(0.42 + 0.08 * wave(t, 2, i * 0.3)) * o} />)}
        {Array.from({length: 70}, (_, i) => { const u = (r() + t * (1 + (i % 2)) * (i % 3 ? 1 : -1) + 2) % 1, y = 110 + u * 640, k = (y - 40) / 800, x = OX + sx * k + (r() - 0.5) * (260 + 420 * k) + wave(t, 1, r()) * 20; return <circle key={i} cx={x} cy={y} r={1.6 + r() * 3.4} fill="#fffde4" opacity={0.8 * Math.sin(u * Math.PI)} />; })}
        {stal.map((s, i) => <g key={i}><path d={`M${s.x - s.w} ${s.y + 60}C${s.x - s.w * 0.5} ${s.y + 90} ${s.x - 6} ${s.y + 60 + s.l * 0.6} ${s.x} ${s.y + 90 + s.l}C${s.x + 6} ${s.y + 60 + s.l * 0.6} ${s.x + s.w * 0.5} ${s.y + 90} ${s.x + s.w} ${s.y + 60}Z`} fill={s.x < OX ? 'url(#st)' : 'url(#st2)'} /><path d={`M${s.x + (s.x < OX ? 5 : -5)} ${s.y + 90}Q${s.x + (s.x < OX ? 4 : -4)} ${s.y + 90 + s.l * 0.5} ${s.x} ${s.y + 80 + s.l}`} stroke="#a9f0de" strokeWidth={3} fill="none" opacity={0.45} /></g>)}
        {/* bumbung + bukaan */}
        <path d={`${rock(3, [[-20, 190], [260, 230], [560, 170], [860, 190], [OX - 210, 120], [OX - 170, 40], [OX - 190, -20]], 34)}H-20Z`} fill="url(#fg)" /><path d={`${rock(5, [[OX + 200, -20], [OX + 170, 50], [OX + 230, 130], [1600, 200], [1800, 170], [1940, 240]], 34)}V-20Z`} fill="url(#fg)" />
        <path d={rock(3, [[-20, 190], [260, 230], [560, 170], [860, 190], [OX - 210, 120], [OX - 170, 40], [OX - 190, -20]], 34)} stroke="#7fd9c8" strokeWidth={4} fill="none" opacity={0.5} /><path d={rock(5, [[OX + 200, -20], [OX + 170, 50], [OX + 230, 130], [1600, 200], [1800, 170], [1940, 240]], 34)} stroke="#7fd9c8" strokeWidth={4} fill="none" opacity={0.5} />
        <path d={`M${OX - 190} -10H${OX + 200}L${OX + 172} 50Q${OX} 74 ${OX - 172} 44Z`} fill="#fffbe0" opacity={0.95} />
        {/* akar + pakis dari bukaan */}
        {[-176, -140, -96, 110, 150, 190].map((q, i) => { const l = 180 + ((i * 97) % 220), e = wave(t, 1, i * 0.17) * 24; return <g key={q}><path d={`M${OX + q} 20C${OX + q - 10} ${20 + l * 0.4} ${OX + q + e * 0.5 + 12} ${20 + l * 0.7} ${OX + q + e} ${20 + l}`} stroke="#0a2a2c" strokeWidth={7 - (i % 3)} fill="none" strokeLinecap="round" />{Array.from({length: 6}, (_, k) => { const u = (k + 1) / 6.5; return <path key={k} transform={`translate(${OX + q + e * u * u} ${20 + l * u}) rotate(${(k % 2 ? 30 : 150) + wave(t, 2, u + i) * 7})`} d="M0 0Q16 -16 44 0Q16 14 0 0Z" fill={k % 2 ? '#2f8a62' : '#1c5f4a'} />; })}</g>; })}
        {[-1, 1].map((q) => Array.from({length: 7}, (_, i) => <path key={`${q}${i}`} transform={`translate(${OX + q * 176} 46) rotate(${(q > 0 ? 180 : 0) + q * (10 + i * 17) * -1 + (q > 0 ? 0 : 0) + wave(t, 2, i * 0.07) * 4 + 40 * (q > 0 ? -1 : 1)})`} d="M0 0Q60 -34 130 -4Q60 -6 0 12Z" fill={i % 2 ? '#4fb07a' : '#2f8a62'} />))}
        {/* stalagmit hadapan + titisan */}
        {drops.map(([x, y], i) => { const u = (2 * t + i * 0.33) % 1, f = Math.min(1, u / 0.45), yy = y + f * f * (850 - y + i * 20), v = Math.max(0, (u - 0.45) / 0.55); return <g key={i}>{u < 0.45 && <path d={`M${x} ${yy - 20}Q${x + 8} ${yy} ${x} ${yy + 6}Q${x - 8} ${yy} ${x} ${yy - 20}Z`} fill="#d8fff4" />}{v > 0 && [0, 0.3].map((q) => { const z = Math.max(0, v - q); return <ellipse key={q} cx={x} cy={850 + i * 20} rx={z * 150} ry={z * 32} fill="none" stroke="#c9fff0" strokeWidth={4} opacity={(1 - v) * (z > 0 ? 1 : 0)} />; })}</g>; })}
        <path d={`${rock(11, [[-20, 830], [120, 780], [250, 880], [420, 960], [640, 1010], [860, 1090]], 40)}H-20Z`} fill="url(#fg)" /><path d={`${rock(12, [[1500, 1090], [1620, 990], [1740, 930], [1830, 800], [1940, 770]], 40)}V1090Z`} fill="url(#fg)" />
        {[[90, 800, 60, 210], [220, 880, 44, 130], [1810, 830, 54, 190], [1690, 960, 40, 120]].map(([x, y, w, h], i) => <g key={i}><path d={`M${x - w} ${y + 60}C${x - w * 0.5} ${y} ${x - 14} ${y - h * 0.5} ${x} ${y - h}C${x + 14} ${y - h * 0.5} ${x + w * 0.5} ${y} ${x + w} ${y + 60}Z`} fill={x < OX ? 'url(#st)' : 'url(#st2)'} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
