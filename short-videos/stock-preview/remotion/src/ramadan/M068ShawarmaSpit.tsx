import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Shawarma pada pencucuk menegak berputar, panel haba di belakang. Vektor rata. */
const CX = 640, ROW = 13, NP = 10;
const RAD = (j: number) => 128 + 138 * Math.sin(((j + 1.4) / (ROW + 2.6)) * Math.PI * 0.62);
const SEEDS = Array.from({length: ROW}, (_, j) => { const r = mulberry32(100 + j); const base = Array.from({length: 5}, () => ({a: r() * 0.7, h: 0.35 + r() * 0.5, w: 0.35 + r() * 0.5, c: ['#8a3a16', '#d9803a', '#f2a85a', '#6d2a10', '#c4622a'][Math.floor(r() * 5)], dy: r() * 0.5})); return {base, off: r() * TAU}; });
const SH = (() => { const r = mulberry32(7); return Array.from({length: 16}, () => ({x: -170 + r() * 340, k: 2 + Math.floor(r() * 2), ph: r(), s: 0.7 + r() * 0.7, a: r() * 360, y: 380 + r() * 330})); })();
const PILE = (() => { const r = mulberry32(8); return Array.from({length: 60}, () => { const x = (r() + r() - 1) * 300; return {x, y: -8 - (1 - Math.abs(x) / 300) * 66 * r(), a: r() * 60 - 30, s: 0.7 + r() * 0.6, c: Math.floor(r() * 3)}; }); })();

export const M068ShawarmaSpit: React.FC = () => {
  const t = useT(), rot = (TAU / NP) * 4 * t;
  return (
    <AbsoluteFill style={{background: '#f6b63c'}}>
      <svg viewBox={`0 0 ${W} ${H}`}>
        <defs><clipPath id="stk"><path d={`M${CX - 420} 100H${CX + 420}V960H${CX - 420}Z`} /></clipPath></defs>
        <rect width={W} height={H} fill="#f8bd45" /><path d="M0 0H1920V1080H1180L960 0Z" fill="#fbcb62" />
        <circle cx={1560} cy={560} r={330} fill="#fdd98a" opacity={0.5} />
        {/* kabinet */}
        <rect x={210} y={90} width={860} height={890} rx={28} fill="#5b2230" /><rect x={236} y={116} width={808} height={838} rx={18} fill="#7a2c36" />
        {/* panel haba */}
        {[0, 1, 2, 3].map((i) => [0, 1].map((k) => { const g = 0.72 + 0.28 * wave(t, 2, i * 0.13 + k * 0.4); return <g key={`${i}${k}`}><rect x={k ? CX + 208 : CX - 372} y={150 + i * 186} width={164} height={168} rx={12} fill="#3d1520" /><rect x={k ? CX + 218 : CX - 362} y={160 + i * 186} width={144} height={148} rx={8} fill="#e8351f" /><rect x={k ? CX + 218 : CX - 362} y={160 + i * 186} width={144} height={148} rx={8} fill="#ff9a2a" opacity={g * 0.75} />{[0, 1, 2, 3, 4].map((n) => <rect key={n} x={k ? CX + 230 : CX - 350} y={172 + i * 186 + n * 27} width={120} height={9} rx={4} fill="#ffe08a" opacity={g} />)}</g>; }))}
        <rect x={CX - 11} y={60} width={22} height={860} fill="#d9dfe2" /><rect x={CX + 2} y={60} width={9} height={860} fill="#98a5ab" />
        {/* tomato + bawang + cili atas */}
        <ellipse cx={CX} cy={236} rx={86} ry={26} fill="#f4e9f2" /><path d={`M${CX - 86} 212Q${CX - 90} 250 ${CX} 262Q${CX + 90} 250 ${CX + 86} 212Q${CX + 70} 160 ${CX} 160Q${CX - 70} 160 ${CX - 86} 212Z`} fill="#e63b2c" /><path d={`M${CX - 62} 200Q${CX - 48} 176 ${CX - 20} 174`} stroke="#ffb09a" strokeWidth={10} strokeLinecap="round" fill="none" /><path d={`M${CX} 164L${CX - 34} 150L${CX - 8} 146L${CX} 124L${CX + 10} 146L${CX + 36} 150Z`} fill="#3f8a3a" />
        <path d={`M${CX} 60L${CX - 11} 80H${CX + 11}Z`} fill="#d9dfe2" />
        {/* lapisan daging */}
        <g clipPath="url(#stk)">
          {SEEDS.map((q, j) => ROW - 1 - j).map((j) => { const R0 = RAD(ROW - 1 - j), y = 250 + j * 46, R = 268 - 130 * Math.pow(j / (ROW - 1), 1.5) + 0 * R0, h = 50; const S = SEEDS[j]; return (
            <g key={j}>
              <path d={`M${CX - R} ${y + 4}Q${CX - R - 16} ${y + h * 0.5} ${CX - R + 8} ${y + h}Q${CX} ${y + h + 26} ${CX + R - 8} ${y + h}Q${CX + R + 16} ${y + h * 0.5} ${CX + R} ${y + 4}Q${CX} ${y + 26} ${CX - R} ${y + 4}Z`} fill={j % 2 ? '#a84a1e' : '#b9562a'} />
              {Array.from({length: NP}, (_, n) => S.base.map((b, k) => { const a = rot + S.off + (n / NP) * TAU + b.a * 0.8; const c = Math.cos(a); if (c < 0.06) return null; const x = CX + Math.sin(a) * R * 0.985, w = R * 0.16 * b.w * c, yy = y + 14 + b.dy * 26 + c * 13; return <ellipse key={`${n}${k}`} cx={x} cy={yy} rx={w} ry={9 * b.h + 2} fill={b.c} />; }))}
              <path d={`M${CX - R + 4} ${y + 6}Q${CX} ${y + 28} ${CX + R - 4} ${y + 6}`} stroke="#6d2a10" strokeWidth={6} fill="none" opacity={0.7} />
            </g>); })}
          <path d={`M${CX + 280} 240C${CX + 260} 560 ${CX + 180} 760 ${CX + 130} 880H${CX + 50}C${CX + 130} 720 ${CX + 170} 500 ${CX + 170} 250Z`} fill="#4a1408" opacity={0.28} />
          <path d={`M${CX - 236} 290C${CX - 226} 470 ${CX - 190} 620 ${CX - 150} 740`} stroke="#ffd08a" strokeWidth={15} strokeLinecap="round" fill="none" opacity={0.6} />
        </g>
        {/* titik lemak & hirisan jatuh */}
        {SH.map((s, i) => { const p = (t * s.k + s.ph) % 1, y = s.y + p * p * (880 - s.y); return <g key={i} transform={`translate(${CX + s.x * (1 + p * 0.5)} ${y}) rotate(${s.a + p * 220}) scale(${s.s * Math.min(1, p * 7) * Math.min(1, (1 - p) * 9)})`}><path d="M-34 -7Q0 -22 36 -5Q30 12 0 9Q-28 12 -34 -7Z" fill="#c4622a" /><path d="M-26 -6Q0 -16 28 -4" stroke="#f2a85a" strokeWidth={5} fill="none" /></g>; })}
        {/* dulang */}
        <g transform={`translate(${CX} 916)`}><path d="M-380 -20H380L350 44H-350Z" fill="#98a5ab" /><rect x={-392} y={-30} width={784} height={18} rx={9} fill="#e5eaec" />
          <g transform="translate(0 -24)">{PILE.map((p, i) => <path key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.a}) scale(${p.s})`} d="M-34 -7Q0 -22 36 -5Q30 12 0 9Q-28 12 -34 -7Z" fill={['#c4622a', '#a84a1e', '#e0934a'][p.c]} />)}</g></g>
        <rect y={980} width={W} height={100} fill="#8e2a2c" /><rect y={980} width={W} height={14} fill="#fbe6b8" />
        {/* kanopi */}
        {Array.from({length: 13}, (_, i) => <path key={i} d={`M${i * 150 - 10} 0H${i * 150 + 140}V${66 + wave(t, 1, i / 13) * 6}A75 ${44 + wave(t, 1, i / 13) * 8} 0 0 1 ${i * 150 - 10} ${66 + wave(t, 1, i / 13) * 6}Z`} fill={i % 2 ? '#fff1d6' : '#d9372c'} />)}
        {/* pita roti di kaunter */}
        <g transform="translate(1530 976)"><ellipse cy={8} rx={250} ry={16} fill="#5b1719" />{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${(i % 2) * 14 - 8} ${-i * 32})`}><rect x={-206 + i * 8} y={-34} width={412 - i * 16} height={38} rx={19} fill="#e9b566" /><rect x={-196 + i * 8} y={-34} width={392 - i * 16} height={14} rx={7} fill="#fbdfa4" /><ellipse cx={-60 + i * 40} cy={-10} rx={36} ry={6} fill="#c98a3e" /></g>)}</g>
      </svg>
    </AbsoluteFill>
  );
};
