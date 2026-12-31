import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Hammam Uthmaniyah: cahaya dari lubang bintang pada kubah menyapu lantai marmar dan batu pusat, wap naik. */
const CX = 1130, FY = 830;
const holes: {x: number; y: number; s: number; r: number; a: number}[] = [{x: CX, y: 186, s: 21, r: 0, a: 0}];
for (const [n, r] of [[6, 1], [10, 2], [14, 3]]) for (let i = 0; i < n; i++) { const a = (i / n) * TAU + r * 0.3; holes.push({x: CX + Math.cos(a) * r * 172, y: 186 + r * r * 3 + Math.sin(a) * r * 50, s: 19 - r * 1.6, r, a}); }
const star = (s: number, k = 0.45, sy = 0.5) => 'M' + Array.from({length: 12}, (_, i) => { const a = (i * TAU) / 12, q = i % 2 ? s * k : s; return `${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q * sy).toFixed(1)}`; }).join('L') + 'Z';
const rnd = mulberry32(3);
const STEAM = Array.from({length: 26}, (_, i) => ({x: 300 + rnd() * 1500, p: rnd(), s: 0.7 + rnd() * 1.1, k: 1, i}));
const DUST = Array.from({length: 46}, () => ({x: 560 + rnd() * 1150, y: 220 + rnd() * 560, p: rnd(), k: 1 + Math.floor(rnd() * 2), r: 1.2 + rnd() * 2}));

export const M112HammamStars: React.FC = () => {
  const t = useT(), sw = wave(t, 1), sw2 = wave(t, 1, 0.25);
  const beam = (h: typeof holes[0]) => { const fx = CX + (h.x - CX) * 0.92 + sw * 250 - 70, fy = FY + 50 + (h.y - 186) * 0.6 + 20 + sw2 * 16; return {fx, fy}; };
  const lit = (h: typeof holes[0], i: number) => 0.62 + 0.3 * wave(t, 1, -h.a / TAU) + 0.08 * wave(t, 3, i * 0.21);
  return (
    <AbsoluteFill style={{background: '#0d2a33'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="dm" cx="0.59" cy="0.16" r="0.72"><stop offset="0" stopColor="#4f8f91" /><stop offset="0.5" stopColor="#235a63" /><stop offset="1" stopColor="#0b252e" /></radialGradient>
          <linearGradient id="wl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b4a54" /><stop offset="1" stopColor="#5b8f8d" /></linearGradient>
          <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7fa9a4" /><stop offset="1" stopColor="#1b3f49" /></linearGradient>
          <linearGradient id="sl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#f1f4ec" /><stop offset="0.5" stopColor="#cfdcd5" /><stop offset="1" stopColor="#7fa19f" /></linearGradient>
          <linearGradient id="bm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff6cf" stopOpacity="0.75" /><stop offset="0.6" stopColor="#f7edc4" stopOpacity="0.2" /><stop offset="1" stopColor="#f7edc4" stopOpacity="0.1" /></linearGradient>
          <radialGradient id="stm"><stop offset="0" stopColor="#e9fbf4" stopOpacity="0.34" /><stop offset="0.6" stopColor="#d5f1ea" stopOpacity="0.1" /><stop offset="1" stopColor="#d5f1ea" stopOpacity="0" /></radialGradient>
          <radialGradient id="ho"><stop offset="0" stopColor="#fffbe2" stopOpacity="0.9" /><stop offset="1" stopColor="#ffe9a8" stopOpacity="0" /></radialGradient>
          <linearGradient id="lf" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#06181f" stopOpacity="0.9" /><stop offset="0.4" stopColor="#06181f" stopOpacity="0.35" /><stop offset="0.62" stopColor="#06181f" stopOpacity="0" /></linearGradient>
          <linearGradient id="nic" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c2d38" /><stop offset="1" stopColor="#1f535c" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#dm)" />
        {/* rusuk kubah */}
        {[0.5, 1.5, 2.5, 3.5].map((k) => <ellipse key={k} cx={CX} cy={186 + k * k * 3} rx={k * 172} ry={k * 50} fill="none" stroke="#8fc4bd" strokeOpacity={0.2} strokeWidth={3} />)}
        <path d="M-60 520C240 130 640 -40 1130 -40S1900 130 2200 470" fill="none" stroke="#a9d3c8" strokeOpacity={0.25} strokeWidth={5} />
        {/* dinding bergerbang */}
        <path d={`M0 430Q${CX} 330 ${W} 430V${FY}H0Z`} fill="url(#wl)" /><path d={`M0 430Q${CX} 330 ${W} 430`} fill="none" stroke="#d3ece2" strokeOpacity={0.6} strokeWidth={9} /><path d={`M0 452Q${CX} 352 ${W} 452`} fill="none" stroke="#c98f4a" strokeOpacity={0.8} strokeWidth={5} />
        {Array.from({length: 7}, (_, i) => { const x = CX + (i - 3) * 292, y = 462 + Math.abs(i - 3) * 6; return (
          <g key={i}><path d={`M${x - 112} ${FY}V${y + 130}Q${x - 108} ${y + 40} ${x} ${y - 14}Q${x + 108} ${y + 40} ${x + 112} ${y + 130}V${FY}Z`} fill="url(#nic)" stroke="#dcefe6" strokeWidth={7} />
            <path d={`M${x - 96} ${FY}V${y + 180}H${x + 96}V${FY}Z`} fill="#3a7c80" />{Array.from({length: 4}, (_, a) => Array.from({length: 4}, (_, b) => <g key={`${a}${b}`} transform={`translate(${x - 72 + a * 48} ${y + 206 + b * 44})`}><rect x={-22} y={-20} width={44} height={40} fill={(a + b) % 2 ? '#1f6d8a' : '#e6efe2'} /><path d="M0 -14L14 0L0 14L-14 0Z" fill={(a + b) % 2 ? '#e6efe2' : '#c4573a'} /></g>))}
            <path d={`M${x - 46} ${FY - 34}Q${x} ${FY - 6} ${x + 46} ${FY - 34}V${FY - 60}H${x - 46}Z`} fill="url(#sl)" stroke="#5f8582" strokeWidth={2} /><path d={`M${x - 3} ${y + 392 - 60}h6v-22h16v-9h-38v9h16Z`} fill="#d9a04c" transform="translate(0 -40)" />
            <path d={`M${x} ${FY - 82}v26`} stroke="#d8fbff" strokeWidth={5} strokeDasharray="10 6" strokeDashoffset={-t * 16 * 30} opacity={0.9} /></g>); })}
        {/* lantai */}
        <rect y={FY} width={W} height={H - FY} fill="url(#fl)" />
        <g stroke="#e2f1ea" strokeOpacity={0.3} strokeWidth={2}>{Array.from({length: 33}, (_, i) => <path key={i} d={`M${CX + (i - 16) * 78} ${FY}L${CX + (i - 16) * 250} ${H}`} />)}{[0, 14, 36, 68, 112, 170].map((y) => <path key={y} d={`M0 ${FY + y}H${W}`} />)}</g>
        {/* tompok cahaya bintang di lantai */}
        {holes.map((h, i) => { const b = beam(h); return <path key={i} d={star(h.s * 2.3, 0.5, 0.34)} transform={`translate(${b.fx} ${b.fy})`} fill="#fff3bf" opacity={0.62 * lit(h, i)} />; })}
        {/* batu pusat (göbektaşı) */}
        <g transform={`translate(${CX} ${FY + 66})`}><ellipse cx={10} cy={86} rx={400} ry={50} fill="#06181f" opacity={0.5} /><path d="M-352 0L-250 -52H250L352 0V56L250 112H-250L-352 56Z" fill="#87a8a4" /><path d="M-352 0L-250 52H250L352 0V56L250 112H-250L-352 56Z" fill="url(#sl)" /><path d="M-250 52V112M250 52V112" stroke="#6f9390" strokeWidth={3} /><path d="M-352 0L-250 -52H250L352 0L250 52H-250Z" fill="#f4f6ee" stroke="#a7c2bb" strokeWidth={3} /><path d="M-280 0L-206 -36H206L280 0L206 36H-206Z" fill="none" stroke="#c98f4a" strokeWidth={4} /><path d={star(120, 0.62, 0.26)} fill="#1f6d8a" /><path d={star(76, 0.6, 0.26)} fill="#e9d9ae" /><path d={star(38, 0.6, 0.26)} fill="#c4573a" />
          {[-190, -115, -40, 40, 115, 190].map((x) => <path key={x} d={`M${x - 24} 100V80Q${x} 58 ${x + 24} 80V100Z`} fill="#5f8582" />)}
          <g transform="translate(236 -22)"><path d="M-34 0C-40 26 40 26 34 0Z" fill="#b8702f" /><ellipse rx={34} ry={10} fill="#e9b060" /><ellipse rx={27} ry={7} fill="#7fd0d2" /></g>
        </g>
        {holes.map((h, i) => { const b = beam(h); if (Math.abs(b.fx - CX) > 340 || Math.abs(b.fy - FY - 66) > 56) return null; return <path key={i} d={star(h.s * 2.2, 0.5, 0.34)} transform={`translate(${b.fx} ${b.fy - 14})`} fill="#fff6c9" opacity={0.75 * lit(h, i)} />; })}
        {/* jalur cahaya */}
        {holes.map((h, i) => { const b = beam(h), w = h.s * 0.7, w2 = h.s * 2.3; return <path key={i} d={`M${h.x - w} ${h.y}H${h.x + w}L${b.fx + w2} ${b.fy}H${b.fx - w2}Z`} fill="url(#bm)" opacity={0.33 * lit(h, i)} />; })}
        {holes.map((h, i) => <g key={i} transform={`translate(${h.x} ${h.y})`}><ellipse rx={h.s * 3} ry={h.s * 1.9} fill="url(#ho)" opacity={lit(h, i) * 0.8} /><path d={star(h.s * 1.25, 0.55, 0.62)} fill="#0c2d38" /><path d={star(h.s, 0.5, 0.62)} fill="#fffbe0" opacity={0.6 + 0.4 * lit(h, i)} /></g>)}
        {STEAM.map((s) => { const p = (t * s.k + s.p) % 1; return <ellipse key={s.i} cx={s.x + Math.sin(p * TAU + s.i) * 60} cy={1010 - p * 560} rx={(130 + p * 190) * s.s} ry={(60 + p * 120) * s.s} fill="url(#stm)" opacity={Math.sin(p * Math.PI)} />; })}
        {DUST.map((d, i) => <circle key={i} cx={d.x + wave(t, d.k, d.p) * 30} cy={d.y + wave(t, 1, d.p * 3) * 36} r={d.r} fill="#fff7d2" opacity={0.35 + 0.35 * wave(t, 2, d.p * 5)} />)}
        <rect width={W} height={H} fill="url(#lf)" />
      </svg>
    </AbsoluteFill>
  );
};
