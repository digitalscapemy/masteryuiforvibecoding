import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Risograph dua warna: tirai mi dijemur pada galah buluh, beralun ditiup angin di halaman kilang. */
const OR = '#ff6b3d', BL = '#2447b2', YE = '#ffc93c';
type S = {x: number; l: number; w: number; j: number};
const strands = (seed: number, n: number, x0: number, x1: number, l: number): S[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => ({x: x0 + ((x1 - x0) * (i + 0.5)) / n, l: l * (0.94 + r() * 0.12), w: 0.75 + r() * 0.5, j: r()})); };
const RACKS = [
  {y: 300, x0: 620, x1: 1900, l: 270, a: 20, sw: 5, n: 78, c: YE, hi: '#fff0c2', s: 0.7, seed: 1},
  {y: 388, x0: 70, x1: 1130, l: 370, a: 30, sw: 7, n: 62, c: '#ffb03a', hi: '#fff0c2', s: 0.85, seed: 2},
  {y: 330, x0: 1180, x1: 2010, l: 480, a: 40, sw: 9, n: 46, c: OR, hi: '#ffe0b0', s: 1.05, seed: 3},
].map((r) => ({...r, S: strands(r.seed, r.n, r.x0 + 26, r.x1 - 26, r.l)}));

export const F463NoodleCurtain: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#fbf1dc'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="d1" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(20)"><circle cx="7" cy="7" r="3.6" fill={BL} /></pattern>
          <pattern id="d2" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(-15)"><circle cx="6" cy="6" r="2.4" fill={OR} /></pattern>
          <pattern id="d3" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="8" cy="8" r="2.6" fill={BL} /></pattern>
          <pattern id="gr" width="180" height="180" patternUnits="userSpaceOnUse">{Array.from({length: 130}, (_, i) => <circle key={i} cx={(i * 67.3) % 180} cy={(i * 113.9) % 180} r={0.6 + (i % 4) * 0.35} fill={i % 3 ? '#fbf1dc' : BL} opacity={0.4} />)}</pattern>
          <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="1" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient><mask id="mf"><rect width={W} height={520} fill="url(#fade)" /></mask>
        </defs>
        <rect width={W} height={560} fill="url(#d2)" mask="url(#mf)" />
        <g style={{mixBlendMode: 'multiply'}}>
          {/* bukit + bumbung kilang */}
          <path d="M0 640C160 520 330 470 480 560C620 640 760 520 940 470C1140 416 1290 560 1450 520C1620 476 1760 420 1920 500V800H0Z" fill="#9db4e6" /><path d="M0 700C260 610 520 650 800 640C1120 628 1500 600 1920 660V820H0Z" fill="url(#d3)" />
          <g fill={BL}><path d="M150 560L330 470L510 560V580H150Z" /><path d="M190 580H470V730H190Z" fill="#6f8bd6" /><path d="M220 610h60v50h-60zM310 610h40v120h-40zM384 610h60v50h-60z" /><path d="M430 470V400h40v88z" /></g>
          <path d={`M450 396C${430 + 20 * wave(t, 1)} 350 ${490 + 20 * wave(t, 1, 0.2)} 330 ${462 + 26 * wave(t, 1, 0.4)} 286C${440 + 26 * wave(t, 1, 0.5)} 250 ${510 + 30 * wave(t, 1, 0.6)} 220 ${500 + 34 * wave(t, 1, 0.7)} 170`} stroke={BL} strokeWidth={22} strokeLinecap="round" fill="none" opacity={0.35} />
          <path d="M0 800C400 770 1100 780 1920 790V1080H0Z" fill={OR} opacity={0.85} /><path d="M0 800C400 770 1100 780 1920 790V1080H0Z" fill="url(#d1)" opacity={0.16} />
        </g>
        {/* bayang tirai di tanah */}
        <g style={{mixBlendMode: 'multiply'}}>{RACKS.map((r, k) => { const by = [880, 930, 985][k]; return <g key={k} opacity={0.8}>{r.S.filter((_, i) => i % 2 === 0).map((s, i) => { const o = r.a * wave(t, 2, -s.x / 1400); return <path key={i} d={`M${s.x - 40 + o * 0.6} ${by}l${-46 * r.s} ${46 * r.s}`} stroke={BL} strokeWidth={8 * r.s} opacity={0.55} />; })}</g>; })}</g>
        {RACKS.map((r, k) => (
          <g key={k}>
            {/* tiang */}
            {[r.x0 + 10, r.x1 - 10].map((x) => <g key={x}><path d={`M${x} ${r.y - 40}L${x - 46 * r.s} ${[890, 945, 1005][k]}M${x} ${r.y - 40}L${x + 46 * r.s} ${[884, 935, 995][k]}`} stroke={BL} strokeWidth={15 * r.s} strokeLinecap="round" /><path d={`M${x + 4} ${r.y - 34}L${x + 46 * r.s} ${[880, 930, 990][k]}`} stroke="#8aa2e2" strokeWidth={4 * r.s} /></g>)}
            {/* helaian belakang */}
            {[0, 1].map((f) => r.S.map((s, i) => {
              const g = (q: number) => r.a * q * (wave(t, 2, -s.x / 1400 - q * 0.16 + f * 0.05) + 0.35 * wave(t, 5, -s.x / 520 + s.j * 0.12)) * q, x = s.x + (f ? 0 : 7), l = s.l * (f ? 1 : 0.96), y = r.y;
              const p = `M${x} ${y}C${x + g(0.3)} ${y + l * 0.33} ${x + g(0.66)} ${y + l * 0.62} ${x + g(1)} ${y + l}`;
              return <g key={`${f}${i}`}><path d={p} stroke={f ? r.c : BL} strokeWidth={(f ? 9 : 12) * s.w * r.s} fill="none" strokeLinecap="round" opacity={f ? 1 : 0.85} />{f === 1 && <path d={p} transform={`translate(${-2.4 * r.s} 0)`} stroke={r.hi} strokeWidth={2.6 * r.s} fill="none" strokeLinecap="round" />}</g>;
            }))}
            {/* galah buluh + gulungan mi atas galah */}
            <path d={`M${r.x0 - 40} ${r.y}H${r.x1 + 40}`} stroke={BL} strokeWidth={24 * r.s} strokeLinecap="round" /><path d={`M${r.x0 - 38} ${r.y - 5 * r.s}H${r.x1 + 38}`} stroke="#8aa2e2" strokeWidth={6 * r.s} strokeLinecap="round" />
            {r.S.map((s, i) => <path key={i} d={`M${s.x} ${r.y + 13 * r.s}C${s.x - 3} ${r.y - 17 * r.s} ${s.x + 9} ${r.y - 17 * r.s} ${s.x + 7} ${r.y + 13 * r.s}`} stroke={r.c} strokeWidth={8 * s.w * r.s} fill="none" strokeLinecap="round" />)}
            {Array.from({length: Math.floor((r.x1 - r.x0) / 190)}, (_, i) => <rect key={i} x={r.x0 - 10 + i * 190} y={r.y - 14 * r.s} width={5} height={28 * r.s} fill="#fbf1dc" opacity={0.5} />)}
          </g>
        ))}
        {/* daun ditiup */}
        {Array.from({length: 9}, (_, i) => { const p = (i / 9 + t) % 1, x = p * 2100 - 90, y = 160 + ((i * 131) % 640) + 40 * wave(t, 3, i * 0.21); return <path key={i} transform={`translate(${x} ${y}) rotate(${360 * p * 2 + i * 40})`} d="M-18 0C-8 -14 10 -12 20 0C10 10 -8 12 -18 0Z" fill={i % 2 ? BL : OR} style={{mixBlendMode: 'multiply'}} />; })}
        <rect width={W} height={H} fill="url(#gr)" />
      </svg>
    </AbsoluteFill>
  );
};
