import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cat air: bilik pelayan tenggelam seperti kota purba, berlumut, ikan berenang antara rak. */
const wob = (cx: number, cy: number, rx: number, ry: number, sd: number, n = 16, k = 0.16) => { const q = mulberry32(sd), p = Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, d = 1 - k + q() * k * 2; return [cx + Math.cos(a) * rx * d, cy + Math.sin(a) * ry * d]; }); return 'M' + p.map((c, i) => { const b = p[(i + 1) % n]; return `${i ? `Q${c[0].toFixed(1)} ${c[1].toFixed(1)} ` : ''}${((c[0] + b[0]) / 2).toFixed(1)} ${((c[1] + b[1]) / 2).toFixed(1)}`; }).join('') + `Q${p[0].map((v) => v.toFixed(1)).join(' ')} ${((p[0][0] + p[1][0]) / 2).toFixed(1)} ${((p[0][1] + p[1][1]) / 2).toFixed(1)}Z`; };
const r0 = mulberry32(175);
const WASH = Array.from({length: 24}, (_, i) => ({d: wob(r0() * W, r0() * H, 200 + r0() * 360, 90 + r0() * 220, i + 5), c: ['#5fb8b0', '#3f9aa0', '#8fd6c0', '#2b7f8c', '#b4e6cf'][i % 5], o: 0.1 + r0() * 0.15}));
const SPL = Array.from({length: 80}, () => [r0() * W, r0() * H, 1 + r0() ** 3 * 8]);
const RK: [number, number, number, number, number][] = [[1180, 330, 150, 440, 3], [960, 300, 170, 500, -4], [700, 240, 210, 620, 2], [380, 170, 270, 780, -5]];
const FISH = Array.from({length: 11}, (_, i) => ({y: 260 + r0() * 520, p: r0(), k: 1, s: 0.6 + r0() * 0.8, d: i % 3 ? 1 : -1, c: ['#f0a04e', '#e8765a', '#f6d27a'][i % 3]}));

export const Y175SunkenServers: React.FC = () => {
  const t = useT();
  const fish = (f: (typeof FISH)[number], i: number) => { const u = (t * f.k + f.p) % 1, x = f.d > 0 ? -120 + u * (W + 240) : W + 120 - u * (W + 240); return <g key={i} transform={`translate(${x} ${f.y + wave(t, 2, f.p) * 26}) scale(${f.d * f.s} ${f.s})`}><path d="M62 0C40 -34 -20 -36 -52 0C-20 34 40 34 62 0Z" fill={f.c} opacity={0.8} /><path d="M40 -14C20 -30 -20 -26 -44 -4C-10 -10 20 -8 40 -14Z" fill="#fff" opacity={0.35} /><path d={`M-46 0L-92 ${-28 + wave(t, 7, f.p) * 12}Q-78 ${wave(t, 7, f.p) * 6} -92 ${28 + wave(t, 7, f.p) * 12}Z`} fill={f.c} opacity={0.65} /><path d="M2 -26C10 -48 -16 -50 -26 -38Z" fill={f.c} opacity={0.65} /><circle cx={40} cy={-5} r={5} fill="#143a40" /></g>; };
  return (
    <AbsoluteFill style={{background: '#a9dccb'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e6f7e2" /><stop offset=".45" stopColor="#8fd0c4" /><stop offset="1" stopColor="#1f6b78" /></linearGradient><linearGradient id="ry" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fffbe0" stopOpacity=".7" /><stop offset="1" stopColor="#fffbe0" stopOpacity="0" /></linearGradient><linearGradient id="rk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4d8f96" /><stop offset="1" stopColor="#134650" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />{WASH.map((w, i) => <path key={i} d={w.d} fill={w.c} opacity={w.o} transform={`translate(${wave(t, 1, i * 0.13) * 16} 0)`} />)}
        {[0, 1, 2, 3, 4].map((i) => { const x = 1980 - i * 190 + wave(t, 1, i * 0.2) * 40; return <path key={i} d={`M${x} -40L${x + 110} -40L${x - 820} 1000L${x - 1060} 940Z`} fill="url(#ry)" opacity={0.28 + 0.2 * wave(t, 1 + (i % 2), i * 0.3)} />; })}
        {/* lengkung bangunan jauh */}
        <g opacity={0.38}>{[0, 1, 2].map((i) => <path key={i} d={`M${1330 + i * 190} 880V${470 - i * 14}C${1330 + i * 190} ${400 - i * 14} ${1480 + i * 190} ${400 - i * 14} ${1480 + i * 190} ${470 - i * 14}V880H${1452 + i * 190}V${490 - i * 14}C${1452 + i * 190} ${440 - i * 14} ${1360 + i * 190} ${440 - i * 14} ${1360 + i * 190} ${490 - i * 14}V880Z`} fill="#2b7480" />)}</g>
        {FISH.filter((f) => f.s < 0.95).map(fish)}
        <path d={wob(1000, 960, 1250, 160, 77, 26, 0.05)} fill="#c9b98a" opacity={0.75} /><path d={wob(700, 1030, 1100, 130, 78, 26, 0.06)} fill="#a89a6c" opacity={0.6} />
        {RK.map(([x, y, w, h, a], n) => (
          <g key={n} transform={`rotate(${a} ${x + w / 2} ${y + h})`}>
            <path d={`M${x - 4} ${y + 3}L${x + w * 0.5} ${y - 3}L${x + w + 3} ${y + 2}L${x + w - 2} ${y + h * 0.5}L${x + w + 2} ${y + h}L${x + 2} ${y + h + 4}L${x - 3} ${y + h * 0.6}Z`} fill="url(#rk)" opacity={0.6 + n * 0.12} /><path d={`M${x + w} ${y}l${w * 0.24} ${-w * 0.1}V${y + h - 10}l${-w * 0.24} 14Z`} fill="#0f3a44" opacity={0.5 + n * 0.12} />
            {Array.from({length: Math.floor(h / (w * 0.27))}, (_, i) => { const s = w * 0.27, yy = y + 14 + i * s; return <g key={i} opacity={0.65 + n * 0.1}><path d={`M${x + 12} ${yy + 2}L${x + w - 13} ${yy}L${x + w - 11} ${yy + s * 0.7}L${x + 13} ${yy + s * 0.74}Z`} fill="#0c3038" /><circle cx={x + w - 34} cy={yy + s * 0.36} r={w * 0.026} fill={(i + n) % 4 ? '#b8ffe0' : '#ffb27a'} opacity={0.2 + 0.8 * Math.max(0, wave(t, 1 + ((i + n) % 3), i * 0.31 + n * 0.2))} /><path d={`M${x + 28} ${yy + s * 0.3}h${w * 0.4}M${x + 28} ${yy + s * 0.5}h${w * 0.3}`} stroke="#6fb8b4" strokeWidth={4} opacity={0.6} strokeLinecap="round" /></g>; })}
            {/* lumut */}
            <path d={`M${x - 8} ${y - 6}C${x + w * 0.3} ${y - 24} ${x + w * 0.7} ${y - 18} ${x + w * 1.26} ${y - w * 0.1 - 6}C${x + w * 1.2} ${y + 26} ${x + w * 0.9} ${y + 20} ${x + w * 0.84} ${y + 54}C${x + w * 0.74} ${y + 22} ${x + w * 0.5} ${y + 24} ${x + w * 0.42} ${y + 80}C${x + w * 0.34} ${y + 30} ${x + w * 0.14} ${y + 26} ${x + w * 0.06} ${y + 62}C${x} ${y + 30} ${x - 14} ${y + 20} ${x - 8} ${y - 6}Z`} fill="#6fae6a" opacity={0.85} />
            {[0.1, 0.42, 0.84].map((q, i) => <path key={i} d={`M${x + w * q} ${y + 40}q${14 + wave(t, 1, i * 0.3 + n * 0.2) * 14} 50 ${wave(t, 1, i * 0.3 + n * 0.2 - 0.12) * 26} ${100 + i * 26}`} stroke="#4f8f58" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.75} />)}
          </g>
        ))}
        {Array.from({length: 17}, (_, i) => { const x = 40 + i * 74 + (i % 3) * 20, h = 90 + ((i * 47) % 6) * 34, y = 1010 + (i % 3) * 26, a = wave(t, 1, i * 0.09) * 26, b = wave(t, 1, i * 0.09 - 0.14) * 46; return <path key={i} d={`M${x - 11} ${y}C${x - 16 + a * 0.4} ${y - h * 0.4} ${x + a} ${y - h * 0.7} ${x + b} ${y - h}C${x + a + 18} ${y - h * 0.6} ${x + 16 + a * 0.4} ${y - h * 0.3} ${x + 12} ${y}Z`} fill={['#3f8a62', '#6fae6a', '#2b6b5c'][i % 3]} opacity={0.75} />; })}
        {FISH.filter((f) => f.s >= 0.95).map(fish)}
        {SPL.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={i % 2 ? '#fff' : '#2b7f8c'} opacity={0.25} />)}
        {Array.from({length: 26}, (_, i) => { const u = (t * (1 + (i % 2)) + i * 0.29) % 1, x = 420 + ((i * 197) % 1000); return <circle key={i} cx={x + Math.sin(TAU * (u * 2 + i * 0.1)) * 16} cy={980 - u * 1000} r={6 + (i % 5) * 4} fill="#fff" fillOpacity={0.18} stroke="#fff" strokeWidth={3} opacity={0.75 * Math.min(1, u * 8, (1 - u) * 5)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
