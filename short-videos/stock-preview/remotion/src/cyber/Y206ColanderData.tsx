import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Risograph dua warna: penapis dapur gagal menahan data, butir data jatuh melalui lubangnya. */
const P = '#ff4f8b', B = '#2f57c9', PAPER = '#f7efdf';
const R = mulberry32(61);
const CX = 1230, CY = 430;
const HOLES = [[0, 9], [1, 9], [2, 8], [3, 6]].flatMap(([r, n]) => Array.from({length: n}, (_, i) => { const y = CY + 60 + r * 62, hw = 330 * Math.sqrt(Math.max(0, 1 - ((y - CY) / 330) ** 2)) * 0.86; return {x: CX + ((i + 0.5) / n * 2 - 1) * hw, y}; }));
const DROPS = HOLES.flatMap((h) => Array.from({length: 4}, () => ({...h, p: R(), k: 2 + Math.floor(R() * 2), s: 9 + R() * 13, sh: Math.floor(R() * 3), c: R() > 0.5 ? P : B})));
const FALL = Array.from({length: 60}, () => ({x: CX + (R() - 0.5) * 420, p: R(), k: 2 + Math.floor(R() * 2), s: 12 + R() * 16, sh: Math.floor(R() * 3), c: R() > 0.5 ? P : B}));
const HEAP = Array.from({length: 220}, () => { const a = (R() + R() + R()) / 1.5 - 1; const h = 150 * Math.exp(-a * a * 3.2); return {x: CX + a * 470, y: 965 - R() * h, s: 10 + R() * 14, sh: Math.floor(R() * 3), c: R() > 0.5 ? P : B, q: R()}; }).sort((a, b) => a.y - b.y);
const GR = Array.from({length: 620}, () => ({x: R() * W, y: R() * H, r: 0.8 + R() * 1.8}));
const Bit: React.FC<{x: number; y: number; s: number; sh: number; c: string; r?: number}> = ({x, y, s, sh, c, r = 0}) =>
  sh === 0 ? <circle cx={x} cy={y} r={s / 2} fill={c} /> : sh === 1 ? <rect x={-s / 2} y={-s / 2} width={s} height={s} fill={c} transform={`translate(${x} ${y}) rotate(${r})`} /> : <circle cx={x} cy={y} r={s / 2 - 2} fill="none" stroke={c} strokeWidth={4} />;

export const Y206ColanderData: React.FC = () => {
  const t = useT();
  const tilt = wave(t, 2) * 3.2, dx = wave(t, 2, 0.25) * 12;
  const bowl = `M${CX - 330} ${CY}A330 330 0 0 0 ${CX + 330} ${CY}Z`;
  return (
    <AbsoluteFill style={{background: PAPER}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="d1" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="8" cy="8" r="4.2" fill={B} /></pattern>
          <pattern id="d2" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(-15)"><circle cx="7" cy="7" r="3" fill={P} /></pattern>
          <linearGradient id="fd" x1="0" x2="1"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#fff" /></linearGradient>
          <mask id="mk"><rect x={CX - 340} y={CY} width={680} height={340} fill="url(#fd)" /></mask>
          <radialGradient id="gm"><stop offset="0.5" stopColor="#fff" /><stop offset="1" stopColor="#000" /></radialGradient>
          <mask id="m2"><circle cx={CX} cy={500} r={560} fill="url(#gm)" /></mask>
        </defs>
        <g mask="url(#m2)"><circle cx={CX} cy={500} r={560} fill="url(#d2)" opacity={0.55} /></g>
        <path d="M0 968H1920V1080H0Z" fill={B} /><path d="M0 968H1920V984H0Z" fill={P} opacity={0.85} transform="translate(0 6)" />
        {HEAP.map((h, i) => <Bit key={i} {...h} r={h.q * 90} y={h.y + Math.max(0, wave(t, 5, h.q)) * -3} />)}
        {FALL.map((f, i) => { const u = (f.p + t * f.k) % 1; return <Bit key={i} x={CX + (f.x - CX) * 0.55} y={-60 + u * 440} s={f.s} sh={f.sh} c={f.c} r={u * 360} />; })}
        {DROPS.map((d, i) => { const u = (d.p + t * d.k) % 1, y0 = d.y + 6; return <Bit key={i} x={d.x + dx * (1 - u) + (d.x - CX) * 0.16 * u} y={y0 + (900 - y0) * (0.15 * u + 0.85 * u * u)} s={d.s * Math.min(1, u * 6) * Math.min(1, (1 - u) * 14)} sh={d.sh} c={d.c} r={u * 270} />; })}
        <g transform={`translate(${dx} 0) rotate(${tilt} ${CX} ${CY})`}>
          {/* isi di atas bibir */}
          {Array.from({length: 46}, (_, i) => { const a = (i / 45) * 2 - 1; return <Bit key={i} x={CX + a * 290 + Math.sin(i * 7) * 12} y={CY - 10 - (1 - a * a) * 62 * (0.4 + 0.6 * ((i * 37) % 10) / 10) + 5 * wave(t, 4, i * 0.13)} s={20 + (i % 4) * 5} sh={i % 3} c={i % 2 ? P : B} r={i * 31} />; })}
          <path d={bowl} fill={PAPER} /><path d={bowl} fill={P} opacity={0.9} transform="translate(-7 5)" />
          <g mask="url(#mk)"><path d={bowl} fill="url(#d1)" /></g>
          <path d={`M${CX - 270} ${CY + 40}A290 290 0 0 0 ${CX - 130} ${CY + 250}`} stroke={PAPER} strokeWidth={17} fill="none" strokeLinecap="round" />
          {HOLES.map((h, i) => <g key={i}><ellipse cx={h.x - 3} cy={h.y + 2} rx={14} ry={13} fill={B} /><ellipse cx={h.x} cy={h.y} rx={11} ry={10} fill={PAPER} /></g>)}
          <rect x={CX - 372} y={CY - 22} width={744} height={40} rx={20} fill={B} /><rect x={CX - 360} y={CY - 16} width={690} height={9} rx={4} fill={PAPER} opacity={0.75} />
          <path d={`M${CX - 366} ${CY}C${CX - 480} ${CY - 34} ${CX - 480} ${CY + 80} ${CX - 330} ${CY + 60}M${CX + 366} ${CY}C${CX + 480} ${CY - 34} ${CX + 480} ${CY + 80} ${CX + 330} ${CY + 60}`} stroke={B} strokeWidth={24} fill="none" strokeLinecap="round" />
        </g>
        {GR.map((g, i) => <circle key={i} cx={g.x} cy={g.y} r={g.r} fill={i % 3 ? PAPER : B} opacity={i % 3 ? 0.7 : 0.22 + 0.1 * Math.sin(TAU * (t + i * 0.1))} />)}
      </svg>
    </AbsoluteFill>
  );
};
