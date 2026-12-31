import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Ukiran garis sepia: penunjuk angin ayam di puncak bumbung, dipusing tiupan angin, awan garis mengalir. */
const INK = '#3a2413', PAPER = '#f1e4c8';
const r = mulberry32(423);
// garis ufuk berombak sekitar awan: jarak garis ikut tona
const P = 1920;
const puffs = Array.from({length: 16}, () => ({x: r() * P, y: 200 + r() * 430, a: 120 + r() * 190, b: 40 + r() * 66}));
const dens = (x: number, y: number) => { let v = 0; for (const p of puffs) for (const k of [-P, 0, P]) { const dx = (x - p.x - k) / p.a, dy = (y - p.y) / p.b; const d = dx * dx + dy * dy; if (d < 2.2) v = Math.max(v, 1 - d / 2.2); } return v; };
const LINES = Array.from({length: 114}, (_, j) => { const y = 20 + j * 9.4; let segs = ''; let pen = false; for (let x = 0; x <= P; x += 12) { const v = dens(x, y), u = dens(x, y - 34), shade = v > 0.12 ? (v - u > 0.02 ? 0 : 1) : 1; const yy = y + 5 * Math.sin((x / P) * TAU * 4 + j * 0.3) * 0.7 - v * 9; if (shade) { segs += `${pen ? 'L' : 'M'}${x} ${yy.toFixed(1)}`; pen = true; } else pen = false; } return {d: segs, w: y < 200 ? 2.6 : y < 460 ? 1.9 : 1.3}; });
const rim = puffs.map((p) => { let d = ''; for (let i = 0; i <= 30; i++) { const a = Math.PI * (1.06 + (0.88 * i) / 30), b = 1 + 0.09 * Math.abs(Math.sin(i * 0.62)) ; d += `${i ? 'L' : 'M'}${(p.x + Math.cos(a) * p.a * b).toFixed(1)} ${(p.y + Math.sin(a) * p.b * b * 1.1).toFixed(1)}`; } return d; });
const hatch = (n: number, f: (i: number) => string) => Array.from({length: n}, (_, i) => f(i)).join('');
const ROOST = 'M-150 40C-196 6 -214 -60 -190 -130C-226 -120 -250 -86 -250 -40C-276 -90 -262 -160 -204 -184C-250 -190 -286 -170 -304 -130C-306 -190 -262 -236 -190 -232C-120 -226 -84 -180 -60 -130C-20 -100 24 -110 48 -150C62 -180 62 -214 74 -244C64 -262 66 -284 84 -296C86 -312 104 -318 112 -304C124 -320 142 -316 142 -300C158 -304 168 -290 160 -274C172 -262 174 -248 170 -238L206 -224L170 -212C172 -190 162 -178 150 -176C170 -100 150 0 60 40C30 54 10 58 -10 58L-16 92H8L10 104H-46L-44 92H-32L-38 58C-84 62 -120 56 -150 40Z';

export const F423WeathervaneEngraving: React.FC = () => {
  const t = useT();
  const th = 0.55 * wave(t, 1) + 0.4 * wave(t, 2, 0.15) + 0.14 * wave(t, 5, 0.3), c = Math.cos(th), s = Math.sin(th), X = 1290, Y = 470;
  const off = -((t * P) % P);
  const D = 9 * s;
  return (
    <AbsoluteFill style={{background: PAPER}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="pp" cx="0.4" cy="0.4" r="0.85"><stop offset="0" stopColor="#f9efd8" /><stop offset="0.7" stopColor="#efdfbd" /><stop offset="1" stopColor="#d6bd8c" /></radialGradient>
          <pattern id="sh" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><path d="M0 3.5H7" stroke="#f1e4c8" strokeWidth="1.9" /></pattern>
          <pattern id="sh2" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-24)"><path d="M0 4H8" stroke={INK} strokeWidth="2.2" /></pattern>
          <linearGradient id="fade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#f6ead0" stopOpacity="0.78" /><stop offset="0.42" stopColor="#f6ead0" stopOpacity="0.45" /><stop offset="0.6" stopColor="#f6ead0" stopOpacity="0" /></linearGradient>
          <clipPath id="rc"><path d={ROOST} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#pp)" />
        <g transform={`translate(${off} 0)`}>{[0, 1].map((k) => <g key={k} transform={`translate(${k * P} 0)`}>{LINES.map((l, i) => <path key={i} d={l.d} stroke={INK} strokeOpacity={0.62} strokeWidth={l.w} fill="none" />)}{rim.map((d, i) => <path key={i} d={d} stroke={INK} strokeOpacity={0.75} strokeWidth={2.6} fill="none" />)}</g>)}</g>
        <rect width={W} height={H} fill="url(#fade)" />
        {/* hembusan angin */}
        {[0, 1, 2, 3].map((i) => { const p = (t * 2 + i * 0.25) % 1, y = 300 + i * 120, x = 2050 - p * 2500; return <path key={i} transform={`translate(${x} ${y})`} d="M340 0C240 -26 140 26 40 0C-30 -18 -60 -60 -24 -78C6 -88 22 -56 -4 -48M300 26C220 8 160 40 90 26" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.75 * Math.sin(Math.PI * p)} />; })}
        {/* bumbung */}
        <path d="M560 1090L1290 790L1960 1090Z" fill={PAPER} stroke={INK} strokeWidth={5} />
        {Array.from({length: 11}, (_, j) => { const y = 812 + j * 27, a = 1290 - (y - 790) * 2.43, b = 1290 + (y - 790) * 2.23, n = Math.floor((b - a) / 44); return <g key={j}><path d={`M${a} ${y}Q1290 ${y + 8} ${b} ${y}`} stroke={INK} strokeWidth={4} fill="none" /><path d={hatch(n, (i) => { const x = a + ((i + (j % 2) * 0.5 + 0.2) / n) * (b - a); return x < b - 4 ? `M${x} ${y + 2}l0 25` : ''; })} stroke={INK} strokeWidth={3} /><path d={hatch(n * 6, (i) => { const x = a + (i / (n * 6)) * (b - a); return x > 1290 || i % 6 < 2 ? `M${x} ${y + 3}l0 ${x > 1290 ? 17 : 8}` : ''; })} stroke={INK} strokeWidth={1.7} opacity={0.8} /></g>; })}
        {/* kubah kecil */}
        <path d="M1196 836V716H1384V836L1290 872Z" fill={PAPER} stroke={INK} strokeWidth={5} /><path d="M1290 720V868L1384 832V720Z" fill="url(#sh2)" /><path d="M1290 716V870" stroke={INK} strokeWidth={4} /><path d={hatch(6, (i) => `M1212 ${744 + i * 15}L1276 ${750 + i * 16}`)} stroke={INK} strokeWidth={5} /><path d="M1206 734H1282V848" fill="none" stroke={INK} strokeWidth={3} />
        <path d="M1168 720C1220 690 1262 650 1290 596C1318 650 1360 690 1412 720Z" fill={PAPER} stroke={INK} strokeWidth={5} /><path d="M1290 600C1318 652 1360 692 1412 720H1290Z" fill="url(#sh2)" /><path d={hatch(6, (i) => `M1290 604C${1280 - i * 8} 660 ${1262 - i * 14} 694 ${1272 - i * 18} 718`)} stroke={INK} strokeWidth={2.2} fill="none" />
        <path d={`M1284 610V${Y + 96}H1296V610Z`} fill={INK} /><circle cx={1290} cy={596} r={17} fill={PAPER} stroke={INK} strokeWidth={5} /><path d="M1290 580A17 17 0 0 1 1290 612Z" fill={INK} />
        {/* silang arah dengan bebola */}
        {[0.5, 0.5 + Math.PI / 2, 0.5 + Math.PI, 0.5 + 1.5 * Math.PI].map((a, i) => <g key={i}><path d={`M1290 ${Y + 150}L${1290 + Math.cos(a) * 118} ${Y + 150 + Math.sin(a) * 26}`} stroke={INK} strokeWidth={6} /><circle cx={1290 + Math.cos(a) * 126} cy={Y + 150 + Math.sin(a) * 28} r={12} fill={i > 1 ? INK : PAPER} stroke={INK} strokeWidth={4} /></g>)}
        <circle cx={1290} cy={Y + 118} r={13} fill={INK} />
        {/* ayam + anak panah berputar */}
        <g transform={`translate(${X + D} ${Y})`}><g transform={`scale(${c} 1)`} fill={INK}><path d={ROOST} /><path d="M-330 96H300V108H-330Z" /><path d="M290 74L380 102L290 130Z" /><path d="M-330 102L-400 66H-350L-296 96V108L-350 138H-400Z" /></g></g>
        <g transform={`translate(${X} ${Y}) scale(${c} 1)`}>
          <path d="M-330 96H300V108H-330Z" fill={PAPER} stroke={INK} strokeWidth={4} /><path d="M290 74L380 102L290 130Z" fill={PAPER} stroke={INK} strokeWidth={5} /><path d="M290 102H380L290 130Z" fill={INK} /><path d="M-330 102L-400 66H-350L-296 96V108L-350 138H-400Z" fill={PAPER} stroke={INK} strokeWidth={5} /><path d="M-390 74L-330 98M-376 72L-316 98M-390 130L-330 106M-376 132L-316 108" stroke={INK} strokeWidth={3} />
          <path d={ROOST} fill={PAPER} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          <g clipPath="url(#rc)"><path d="M-260 60C-60 30 80 0 180 -200V120H-260Z" fill={INK} opacity={0.92} /><path d="M-260 60C-60 30 80 0 180 -200V120H-260Z" fill="url(#sh)" />
            <path d={hatch(7, (i) => `M${-60 + i * 4} ${-130 + i * 12}C${-100 - i * 6} ${-200 + i * 10} ${-180 - i * 6} ${-226 + i * 12} ${-300 + i * 9} ${-130 + i * 16}`)} stroke={INK} strokeWidth={3.4} fill="none" />
            <path d={hatch(9, (i) => `M${60 + i * 2} ${-150 + i * 9}q28 14 ${70} ${-6}`)} stroke={INK} strokeWidth={2.8} fill="none" />
          </g>
          <path d="M-96 -40C-40 -76 40 -70 66 -30C40 10 -30 26 -120 14C-90 4 -84 -4 -80 -10C-100 -10 -112 -14 -124 -22C-108 -26 -100 -32 -96 -40Z" fill={PAPER} stroke={INK} strokeWidth={5} /><path d={hatch(6, (i) => `M${-88 + i * 6} ${-24 + i * 6}C${-30 + i * 4} ${-46 + i * 9} ${20} ${-40 + i * 8} ${50 - i * 4} ${-22 + i * 6}`)} stroke={INK} strokeWidth={2.8} fill="none" />
          <path d="M84 -296C86 -312 104 -318 112 -304C124 -320 142 -316 142 -300C158 -304 168 -290 160 -274C140 -286 100 -290 84 -296Z" fill={INK} /><path d="M150 -210C170 -206 172 -180 154 -170C142 -182 142 -200 150 -210Z" fill={INK} /><circle cx={128} cy={-246} r={9} fill={INK} /><circle cx={131} cy={-249} r={3} fill={PAPER} />
        </g>
        <circle cx={1290} cy={Y + 102} r={11} fill={PAPER} stroke={INK} strokeWidth={4} />
      </svg>
    </AbsoluteFill>
  );
};
