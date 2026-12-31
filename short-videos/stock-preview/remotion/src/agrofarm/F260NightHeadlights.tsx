import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Traktor dari depan pada waktu malam: lampu menyorot kabus, tanah jalan bergerak ke arah kamera, badan bergegar ikut enjin. */
const rnd = mulberry32(260);
const STAR = Array.from({length: 130}, () => ({x: rnd() * W, y: rnd() * 470, r: 0.7 + rnd() * 1.9, p: rnd(), k: 1 + Math.floor(rnd() * 3)}));
const FOG = Array.from({length: 15}, (_, i) => ({x: i / 15, y: 610 + rnd() * 250, rx: 260 + rnd() * 260, ry: 34 + rnd() * 46, k: 1, o: 0.12 + rnd() * 0.18}));
const BUG = Array.from({length: 44}, () => ({x: rnd(), y: rnd(), p: rnd(), k: 2 + Math.floor(rnd() * 3), r: 1.5 + rnd() * 2.6}));
const ROWS = 14;

export const F260NightHeadlights: React.FC = () => {
  const t = useT();
  const jx = wave(t, 23) * 1.3, jy = wave(t, 29) * 1.6 + wave(t, 3) * 3, roll = wave(t, 2) * 0.5 + wave(t, 5, 0.3) * 0.25;
  const hz = 620;
  const beam = 0.86 + 0.08 * wave(t, 3) + 0.06 * wave(t, 7, 0.2);
  const Wheel: React.FC<{x: number; w: number; h: number; y: number; n: number; c: string}> = ({x, w, h, y, n, c}) => (
    <g transform={`translate(${x} ${y})`}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.3} fill={c} />
      {Array.from({length: n + 1}, (_, i) => { const q = (i + ((t * 20) % 1)) / n, a = (q - 0.5) * Math.PI, yy = Math.sin(a) * h * 0.47, sc = Math.cos(a); return sc > 0.05 && q <= 1 && <path key={i} d={`M${-w * 0.46} ${yy - 14 * sc}L0 ${yy + 10 * sc}L${w * 0.46} ${yy - 14 * sc}`} stroke="#2c3560" strokeWidth={11 * sc} fill="none" opacity={0.9} />; })}</g>
  );
  return (
    <AbsoluteFill style={{background: '#0b1030'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="k260" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#080b26" /><stop offset=".6" stopColor="#1c2560" /><stop offset="1" stopColor="#47509a" /></linearGradient>
          <linearGradient id="g260" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#232a5a" /><stop offset="1" stopColor="#0a0d24" /></linearGradient>
          <radialGradient id="l260"><stop offset="0" stopColor="#fffbe0" /><stop offset=".12" stopColor="#ffe9a0" stopOpacity=".9" /><stop offset=".4" stopColor="#ffc95a" stopOpacity=".28" /><stop offset="1" stopColor="#ffc95a" stopOpacity="0" /></radialGradient>
          <radialGradient id="r260" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="900"><stop offset="0" stopColor="#ffe9a8" stopOpacity=".62" /><stop offset=".5" stopColor="#ffd070" stopOpacity=".2" /><stop offset="1" stopColor="#ffd070" stopOpacity="0" /></radialGradient>
          <radialGradient id="o260"><stop offset="0" stopColor="#ff9a2e" stopOpacity=".8" /><stop offset="1" stopColor="#ff9a2e" stopOpacity="0" /></radialGradient>
          <radialGradient id="f260"><stop offset="0" stopColor="#cdd3ff" stopOpacity="1" /><stop offset="1" stopColor="#cdd3ff" stopOpacity="0" /></radialGradient>
          <radialGradient id="p260"><stop offset="0" stopColor="#ffdf90" stopOpacity=".8" /><stop offset="1" stopColor="#ffdf90" stopOpacity="0" /></radialGradient>
          <linearGradient id="b260" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5b68b8" /><stop offset=".1" stopColor="#1b2150" /><stop offset=".9" stopColor="#141941" /><stop offset="1" stopColor="#5b68b8" /></linearGradient>
        </defs>
        <rect width={W} height={hz + 40} fill="url(#k260)" />
        {STAR.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#e8ebff" opacity={0.5 + 0.4 * wave(t, s.k, s.p)} />)}
        <path d={`M0 ${hz}V560C200 520 330 545 480 552C700 500 860 540 1000 556C1260 520 1420 500 1600 548C1720 540 1820 520 1920 536V${hz + 20}H0Z`} fill="#161c4a" />
        {Array.from({length: 40}, (_, i) => { const x = i * 50 + ((i * 31) % 23), h = 46 + ((i * 47) % 70); return <path key={i} d={`M${x - 24} ${hz + 6}L${x + wave(t, 1, i * 0.07) * 2} ${hz - h}L${x + 24} ${hz + 6}Z`} fill="#0e1338" />; })}
        <rect y={hz} width={W} height={H - hz} fill="url(#g260)" />
        {/* jalan ladang dan jalur tanaman bergerak ke kamera */}
        <path d={`M900 ${hz}H1020L1500 ${H}H420Z`} fill="#141838" />
        {Array.from({length: ROWS}, (_, i) => { const q = ((i + t * 7) / ROWS) % 1, z = q * q, y = hz + z * (H - hz), w = 60 + z * 480, o = Math.min(1, q * 5); return <g key={i} opacity={o}><path d={`M${960 - w * 0.86} ${y}Q960 ${y + 14 * z + 4} ${960 + w * 0.86} ${y}`} stroke="#c69a55" strokeWidth={2 + 9 * z} strokeOpacity={0.24} fill="none" />{[-1, 1].map((s) => [1.35, 2.2, 3.3, 4.8, 6.6].map((m) => { const x = 960 + s * w * m, h = 18 + 120 * z; return <path key={`${s}${m}`} d={`M${x} ${y}q${-h * 0.1} ${-h * 0.6} ${-h * 0.5} ${-h * 0.8}M${x} ${y}q0 ${-h * 0.6} ${wave(t, 3, i / 5 + m) * h * 0.06} ${-h}M${x} ${y}q${h * 0.1} ${-h * 0.6} ${h * 0.5} ${-h * 0.8}`} stroke={m < 3 ? '#4d5a48' : '#252c5e'} strokeWidth={2 + 8 * z} fill="none" strokeLinecap="round" />; }))}</g>; })}
        <ellipse cx={960} cy={1000} rx={760} ry={150} fill="url(#p260)" opacity={0.5 * beam} />
        {/* sinar ke atas kabus */}
        {FOG.map((f, i) => <ellipse key={i} cx={((f.x + t * f.k) % 1) * (W + 1100) - 550} cy={f.y - 60} rx={f.rx} ry={f.ry} fill="url(#f260)" opacity={f.o} />)}
        {/* traktor */}
        <ellipse cx={960} cy={962} rx={440} ry={36} fill="#04061a" opacity={0.7} />
        <g transform={`translate(${960 + jx} ${jy}) rotate(${roll} 0 900)`}>
          <Wheel x={-292} w={150} h={430} y={748} n={13} c="#0a0d28" /><Wheel x={292} w={150} h={430} y={748} n={13} c="#0a0d28" />
          <path d="M-330 540C-330 500 -210 500 -206 548L-214 600H-330Z" fill="url(#b260)" /><path d="M330 540C330 500 210 500 206 548L214 600H330Z" fill="url(#b260)" />
          <path d="M-190 600L-168 258H168L190 600Z" fill="#0e1338" stroke="#5b68b8" strokeWidth={5} /><path d="M-164 560L-146 292H-8V560ZM8 560V292H146L164 560Z" fill="#26307a" /><path d="M-120 540L-30 300H-90L-150 460Z" fill="#8f9be8" opacity={0.22} />
          <path d="M-206 262C-196 212 196 212 206 262Z" fill="#1b2150" stroke="#6b78cc" strokeWidth={4} />
          {[-150, -92, 92, 150].map((x, i) => <g key={x}><circle cx={x} cy={246} r={64 * beam} fill="url(#l260)" opacity={0.75} /><rect x={x - 17} y={236} width={34} height={20} rx={6} fill="#fff6cf" /></g>)}
          <g transform="translate(0 210)"><circle r={130} fill="url(#o260)" opacity={0.25 + 0.6 * Math.max(0, wave(t, 8))} /><path d="M-15 4V-16C-15 -30 15 -30 15 -16V4Z" fill={wave(t, 8) > 0 ? '#ffb24a' : '#b8641e'} /></g>
          <path d="M-128 860L-140 560C-136 500 136 500 140 560L128 860Z" fill="url(#b260)" stroke="#6b78cc" strokeWidth={5} /><rect x={-86} y={590} width={172} height={210} rx={18} fill="#0a0d28" />{Array.from({length: 8}, (_, i) => <path key={i} d={`M-76 ${610 + i * 24}H76`} stroke="#35408c" strokeWidth={7} />)}
          <path d="M150 560V330M150 330C150 318 164 318 164 330V344" stroke="#0a0d28" strokeWidth={24} fill="none" /><path d="M143 560V334" stroke="#6b78cc" strokeWidth={4} />
          <rect x={-250} y={846} width={500} height={34} rx={8} fill="#0a0d28" /><Wheel x={-222} w={96} h={232} y={846} n={9} c="#070a20" /><Wheel x={222} w={96} h={232} y={846} n={9} c="#070a20" /><path d="M-150 852H150V900H-150Z" fill="#1b2150" stroke="#6b78cc" strokeWidth={4} />
          {[-106, 106].map((x) => <g key={x} transform={`translate(${x} 566)`}><path d="M0 0L-520 470H420Z" fill="url(#r260)" opacity={0.24 * beam} transform={x > 0 ? 'scale(-1 1)' : undefined} /><circle r={300 * beam} fill="url(#l260)" /><circle r={33} fill="#fffdf0" /><path d="M-400 0H400" stroke="#fff3c4" strokeWidth={3} opacity={0.35 * beam} /></g>)}
        </g>
        {BUG.map((b, i) => <circle key={i} cx={960 + (b.x - 0.5) * 1100 + wave(t, b.k, b.p) * 40} cy={520 + b.y * 360 + wave(t, b.k + 1, b.p * 3) * 28} r={b.r} fill="#fff1c0" opacity={0.35 + 0.3 * wave(t, 2, b.p * 5)} />)}
        {FOG.slice(0, 8).map((f, i) => <ellipse key={i} cx={((f.x * 1.9 + 0.4 + t) % 1) * (W + 1100) - 550} cy={960 + (i % 3) * 36} rx={f.rx * 1.2} ry={54} fill="url(#f260)" opacity={f.o * 0.75} />)}
      </svg>
    </AbsoluteFill>
  );
};
