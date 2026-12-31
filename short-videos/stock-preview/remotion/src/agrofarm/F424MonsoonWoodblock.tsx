import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cetak blok kayu gaya Jepun: tirai hujan monsun serong melintasi gunung, sawah beralun dan pokok pain condong. */
const INK = '#16233f';
const ridge = (seed: number, y: number, amp: number, n: number) => { const q = mulberry32(seed), pk: [number, number][] = [[-60, y]]; for (let i = 0; i <= n; i++) pk.push([(i / n) * (W + 120) - 60, y - (i % 2 ? amp * (0.55 + q() * 0.45) : amp * 0.2 * q())]); pk.push([W + 60, y]); let d = `M-60 1100L-60 ${pk[1][1]}`; for (let i = 1; i < pk.length - 2; i++) { const [a, b] = pk[i], [c, e] = pk[i + 1], m = (a + c) / 2; d += `C${a + (m - a) * 0.8} ${b} ${m} ${(b + e) / 2 + 10} ${m} ${(b + e) / 2}S${c - (c - m) * 0.6} ${e} ${c} ${e}`; } return d + 'V1100Z'; };
const M1 = ridge(4, 660, 250, 6), M2 = ridge(9, 720, 170, 8), M3 = ridge(15, 770, 110, 10);
const r = mulberry32(424);
const rain = [0, 1, 2].map((k) => Array.from({length: [90, 64, 36][k]}, () => ({x: r() * 2500, y: r(), l: [150, 230, 340][k] * (0.6 + r() * 0.6)})));
const wood = Array.from({length: 46}, (_, i) => ({y: i * 24 + r() * 12, a: 4 + r() * 10, p: r() * 6, w: 1 + r() * 3}));
const PH = 1500;

export const F424MonsoonWoodblock: React.FC = () => {
  const t = useT();
  const cloud = (y: number, s: number, k: number, P: number, seed: number) => { const q = mulberry32(seed), n = 5, off = -((t * k * P) % P); const parts: React.ReactNode[] = []; for (let c = 0; c < Math.ceil(W / P) + 1; c++) { const qq = mulberry32(seed); void q; for (let i = 0; i < n; i++) { const x = c * P + ((i + qq() * 0.5) / n) * P + off, w = (230 + qq() * 220) * s, yy = y + (qq() - 0.5) * 60 * s; parts.push(<g key={`${c}${i}`} transform={`translate(${x} ${yy})`}><path d={`M0 0C-26 0 -26 ${-34 * s} 6 ${-34 * s}H${w * 0.3}C${w * 0.3} ${-74 * s} ${w * 0.75} ${-74 * s} ${w * 0.75} ${-34 * s}H${w}C${w + 34} ${-34 * s} ${w + 34} 0 ${w} 0Z`} fill="url(#cl)" stroke={INK} strokeWidth={3.4} /><path d={`M${w * 0.2} ${-14 * s}H${w * 0.62}M${w * 0.4} ${-50 * s}H${w * 0.62}`} stroke={INK} strokeOpacity={0.45} strokeWidth={3} strokeLinecap="round" /></g>); } } return parts; };
  const rn = (k: number) => rain[k].map((d, i) => { const p = (d.y + t * [6, 7, 9][k]) % 1, y = -360 + p * PH, x = d.x - p * PH * 0.36; return `M${x.toFixed(1)} ${y.toFixed(1)}l${(-d.l * 0.36).toFixed(1)} ${d.l.toFixed(1)}`; void i; }).join('');
  const water = (y: number, h: number, n: number, k: number, f: string) => { let d = `M-20 ${y + h}L`; for (let x = -20; x <= W + 20; x += 20) d += `${x} ${(y + 7 * Math.sin((x / W) * TAU * n + TAU * k * t) + 3 * Math.sin((x / W) * TAU * n * 2 - TAU * t * 2)).toFixed(1)}L`; return <path d={d + `${W + 20} ${y + h}Z`} fill={f} stroke={INK} strokeWidth={3.4} />; };
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1d3560" /><stop offset="0.12" stopColor="#4d6f98" /><stop offset="0.36" stopColor="#c9d0c2" /><stop offset="0.6" stopColor="#f6d9b4" /><stop offset="0.75" stopColor="#f2b48c" /></linearGradient>
          <linearGradient id="cl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fbf3e0" /><stop offset="1" stopColor="#a9bccb" /></linearGradient>
          {([['m1', '#6e93ab', '#dfd3bb'], ['m2', '#2f5a80', '#a9bfb8'], ['m3', '#1d4a52', '#7fa58c'], ['w1', '#dfe6d2', '#93b8b4'], ['w2', '#bcd6cc', '#5d95a4'], ['w3', '#8fbdc0', '#2b6286']] as const).map(([i, a, b]) => <linearGradient key={i} id={i} gradientUnits={i[0] === 'm' ? 'userSpaceOnUse' : 'objectBoundingBox'} x1="0" y1={i[0] === 'm' ? (i === 'm1' ? 400 : i === 'm2' ? 550 : 660) : 0} x2="0" y2={i[0] === 'm' ? (i === 'm1' ? 640 : i === 'm2' ? 730 : 790) : 1}><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient>)}
        </defs>
        <rect width={W} height={H} fill="url(#sk)" />
        <circle cx={1450} cy={330} r={104} fill="#d9513c" /><circle cx={1450} cy={330} r={104} fill="none" stroke={INK} strokeWidth={3} />
        {cloud(250, 0.9, 1, 1920, 3)}
        <path d={M1} fill="url(#m1)" stroke={INK} strokeWidth={3.4} />{cloud(610, 0.55, 1, 1920, 8)}
        <path d={M2} fill="url(#m2)" stroke={INK} strokeWidth={3.4} />
        <path d={rn(0)} stroke="#eef2e6" strokeOpacity={0.55} strokeWidth={2.2} />
        <path d={M3} fill="url(#m3)" stroke={INK} strokeWidth={3.4} />
        {Array.from({length: 30}, (_, i) => <path key={i} transform={`translate(${i * 68 + 14} ${768 + 10 * Math.sin(i * 2.1)}) scale(${0.8 + 0.3 * Math.abs(Math.sin(i * 1.3))})`} d="M-3 10L0 -56L3 10ZM-20 -2L0 -30L20 -2ZM-15 -20L0 -46L15 -20Z" fill="#123b40" stroke={INK} strokeWidth={2} />)}
        {water(800, 90, 6, -1, 'url(#w1)')}{water(864, 110, 5, 1, 'url(#w2)')}{water(946, 160, 4, -1, 'url(#w3)')}
        {[[826, 0.6, 60], [896, 0.85, 50], [990, 1.2, 40]].map(([y, s, n], k) => Array.from({length: n}, (_, i) => { const x = ((i + 0.5) / n) * W + (k % 2) * 14, b = wave(t, 4, -x / 1100 + k * 0.2) * 9 * s + -10 * s; return <path key={`${k}${i}`} transform={`translate(${x} ${y + 7 * Math.sin(i * 1.7)})`} d={`M0 8Q${-4 * s} ${-16 * s} ${-16 * s + b} ${-32 * s}M0 8Q0 ${-22 * s} ${-2 * s + b} ${-44 * s}M0 8Q${5 * s} ${-14 * s} ${14 * s + b} ${-30 * s}`} stroke={k === 2 ? '#1a4a3c' : '#2c6a50'} strokeWidth={4 * s} fill="none" strokeLinecap="round" />; }))}
        <path d={rn(1)} stroke="#f4f4e8" strokeOpacity={0.62} strokeWidth={3} />
        {/* pondok sawah */}
        <g transform="translate(1210 872)"><path d="M-70 26V-34M70 26V-34M-30 26V-34M30 26V-34" stroke={INK} strokeWidth={8} /><path d="M-84 -26H84V-8H-84Z" fill="#a8653e" stroke={INK} strokeWidth={3} /><path d="M-60 -26V-74H60V-26Z" fill="#d79a62" stroke={INK} strokeWidth={3} /><path d="M-16 -26V-62H16V-26Z" fill="#ffd98a" stroke={INK} strokeWidth={3} /><path d="M-112 -62C-60 -90 -30 -126 0 -146C30 -126 60 -90 112 -62C60 -54 -60 -54 -112 -62Z" fill="#8a4a35" stroke={INK} strokeWidth={3.4} />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${(i - 4) * 4} -134L${(i - 4) * 24} -62`} stroke={INK} strokeOpacity={0.5} strokeWidth={2.4} />)}</g>
        {/* pain condong */}
        <g transform={`rotate(${0.7 * wave(t, 2)} 150 1090)`}>
          <path d="M60 1100C110 960 120 840 220 720C290 640 330 560 440 500L452 516C370 580 340 660 280 750C210 850 200 960 190 1100Z" fill="#6b3b2c" stroke={INK} strokeWidth={4} /><path d="M216 750C170 700 120 690 60 676M330 606C300 560 250 530 200 520" stroke="#6b3b2c" strokeWidth={17} fill="none" strokeLinecap="round" /><path d="M110 1060C140 960 150 870 226 770M150 1040C168 960 190 880 246 790" stroke={INK} strokeOpacity={0.55} strokeWidth={3.6} fill="none" />
          {[[450, 486, 1.2], [560, 520, 0.8], [350, 440, 0.9], [200, 504, 1.05], [100, 540, 0.7], [56, 660, 1.15], [180, 640, 0.8], [330, 560, 0.7]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + 5 * wave(t, 3, i * 0.13)} ${y}) scale(${s})`}><path d="M-104 14C-112 -10 -86 -24 -70 -18C-62 -46 -22 -52 -8 -34C10 -56 54 -48 58 -20C84 -28 112 -8 102 14C50 26 -50 26 -104 14Z" fill="#1f5a48" stroke={INK} strokeWidth={3.4} />{Array.from({length: 9}, (_, k) => <path key={k} d={`M${-84 + k * 21} 12l-9 -20M${-84 + k * 21} 12l0 -25M${-84 + k * 21} 12l9 -20`} stroke="#8fc09a" strokeWidth={2.4} strokeLinecap="round" />)}</g>)}
        </g>
        <path d={rn(2)} stroke={INK} strokeOpacity={0.42} strokeWidth={3} />
        {wood.map((w, i) => <path key={i} d={`M0 ${w.y}C480 ${w.y + w.a * Math.sin(w.p)} 1200 ${w.y - w.a} 1920 ${w.y + w.a * Math.cos(w.p)}`} stroke={i % 2 ? '#fff6e0' : INK} strokeOpacity={0.07} strokeWidth={w.w} fill="none" />)}
        <rect x={14} y={14} width={W - 28} height={H - 28} fill="none" stroke="#f7ead0" strokeWidth={28} /><rect x={28} y={28} width={W - 56} height={H - 56} fill="none" stroke={INK} strokeWidth={4} />
      </svg>
    </AbsoluteFill>
  );
};
