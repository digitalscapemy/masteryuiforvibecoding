import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** "Backdoor": pintu belakang bangunan terbuka pada waktu malam dan troli kotak fail bergolek keluar sendiri. */
const ss = (a: number, b: number, x: number) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
const R = mulberry32(213);
const BR = Array.from({length: 150}, () => ({c: Math.floor(R() * 21), r: Math.floor(R() * 13), o: R()}));
const DX = 900, DW = 250, DY = 380, DB = 860;

const Cart: React.FC<{rot: number; j: number; t: number}> = ({rot, j, t}) => (
  <g transform={`translate(0 ${j})`}>
    {[[-104, -178, 118, 96, '#d79a4e', '#f0bd74'], [18, -164, 98, 82, '#c98742', '#e3a65d'], [-72, -262, 112, 84, '#e3a65d', '#f7cb8a']].map(([x, y, w, h, a, b], i) => (
      <g key={i} transform={`rotate(${wave(t, 6, i * 0.2) * 0.8} ${x as number} ${(y as number) + (h as number)})`}><rect x={x as number} y={y as number} width={w as number} height={h as number} fill={a as string} /><rect x={(x as number) - 5} y={y as number} width={(w as number) + 10} height={22} fill={b as string} /><rect x={(x as number) + (w as number) / 2 - 18} y={(y as number) + 40} width={36} height={12} rx={6} fill="#5c3414" /><path d={`M${(x as number) + 12} ${y as number}l6 -20h28l5 9h${(w as number) - 74}l5 11z`} fill="#fff4d8" /><path d={`M${(x as number) + 24} ${y as number}l4 -12h${(w as number) - 50}l4 12z`} fill="#ffd257" /></g>
    ))}
    <rect x={-130} y={-82} width={266} height={16} rx={6} fill="#ff7a59" /><rect x={-130} y={-82} width={266} height={5} rx={2} fill="#ffb39c" />
    <path d="M-124 -78L-160 -250H-196" stroke="#ff7a59" strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    {[-88, 94].map((x) => <g key={x}><path d={`M${x} -68V-30`} stroke="#8a96c9" strokeWidth={12} /><g transform={`translate(${x} -27) rotate(${rot})`}><circle r={27} fill="#10183a" /><circle r={14} fill="#aeb9e6" /><path d="M-12 0H12M0 -12V12" stroke="#10183a" strokeWidth={4} /></g></g>)}
  </g>
);

export const Y213BackDoorCart: React.FC = () => {
  const t = (useT() + 0.45) % 1;
  const u = ss(0.12, 0.9, t) * 0.5 + 0.5 * Math.min(1, Math.max(0, (t - 0.12) / 0.78)), cx = 690 + u * 1490;
  const op = ss(0.02, 0.14, t) * (1 - ss(0.58, 0.72, t)), dw = DW * (1 - 0.86 * op), lit = 0.18 + 0.82 * op;
  const fl = 0.92 + 0.05 * wave(t, 9) + 0.03 * wave(t, 23);
  return (
    <AbsoluteFill style={{background: '#121b46'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="wl" x1="0" x2="1"><stop offset="0" stopColor="#1a2559" /><stop offset="0.6" stopColor="#2a3a7c" /><stop offset="1" stopColor="#1d2963" /></linearGradient>
          <linearGradient id="bm" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#ffe08a" stopOpacity="0.62" /><stop offset="1" stopColor="#ffe08a" stopOpacity="0.04" /></linearGradient>
          <linearGradient id="fl" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#ffd35e" stopOpacity="0.85" /><stop offset="1" stopColor="#ffd35e" stopOpacity="0" /></linearGradient>
          <clipPath id="out"><path d={`M${DX} ${DY}H${W + 400}V${H}H${DX}Z`} /></clipPath>
        </defs>
        <rect width={W} height={870} fill="url(#wl)" />
        {BR.map((b, i) => <rect key={i} x={b.c * 96 + (b.r % 2) * 48 - 40} y={b.r * 66 + 14} width={86} height={26} rx={4} fill={b.o > 0.5 ? '#3a4c96' : '#141d4b'} opacity={0.5} />)}
        {/* tingkap berjeriji gelap */}
        {[1330, 1600].map((x, i) => <g key={x}><rect x={x - 12} y={148} width={204} height={174} fill="#111a44" /><rect x={x} y={160} width={180} height={150} fill={i ? '#22306d' : '#2c3d82'} /><path d={`M${x + 20} 310L${x + 100} 160h40L${x + 60} 310z`} fill="#4359a8" opacity={0.7} />{[36, 72, 108, 144].map((d) => <path key={d} d={`M${x + d} 156V314`} stroke="#0d1538" strokeWidth={9} />)}<rect x={x - 22} y={318} width={224} height={16} fill="#4b60b0" /></g>)}
        {/* paip dan kotak elektrik */}
        <path d="M250 0V870" stroke="#0f173f" strokeWidth={34} /><path d="M243 0V870" stroke="#4359a8" strokeWidth={9} />{[180, 520, 800].map((y) => <rect key={y} x={224} y={y} width={52} height={20} fill="#5a70c0" />)}
        <rect y={860} width={W} height={220} fill="#0e1538" /><path d="M0 860H1920V884H0Z" fill="#35478f" />
        {Array.from({length: 9}, (_, i) => <path key={i} d={`M${i * 260 - 80} 884L${i * 330 - 420} 1080`} stroke="#1c2758" strokeWidth={6} />)}
        {/* lampu di atas pintu */}
        <path d={`M${DX + DW / 2 - 40} 300L${DX - 150} 870H${DX + DW + 150}L${DX + DW / 2 + 40} 300Z`} fill="url(#bm)" opacity={fl} />
        <path d={`M${DX + DW / 2 - 66} 306Q${DX + DW / 2 - 60} 244 ${DX + DW / 2} 240Q${DX + DW / 2 + 60} 244 ${DX + DW / 2 + 66} 306Z`} fill="#ff7a59" /><path d={`M${DX + DW / 2} 242V206H${DX + DW / 2 + 70}`} stroke="#8a96c9" strokeWidth={12} fill="none" /><ellipse cx={DX + DW / 2} cy={307} rx={50} ry={14} fill="#fff6cf" />
        {/* pintu */}
        <rect x={DX - 26} y={DY - 26} width={DW + 52} height={DB - DY + 26} fill="#5a70c0" />
        <rect x={DX} y={DY} width={DW} height={DB - DY} fill="#ffd35e" />
        <g opacity={0.95}><rect x={DX} y={DY} width={DW} height={DB - DY} fill="#f2a53c" opacity={0.35} />{[0, 1, 2].map((r) => <g key={r}><rect x={DX + 50} y={DY + 90 + r * 118} width={DW - 60} height={12} fill="#a8641c" />{[0, 1, 2].map((c) => <rect key={c} x={DX + 66 + c * 58} y={DY + 40 + r * 118} width={46} height={50} fill={(r + c) % 2 ? '#c9822f' : '#dd9a40'} />)}</g>)}</g>
        <path d={`M${DX} ${DB}H${DX + DW}L${DX + DW + 500} 1080H${DX - 80}Z`} fill="url(#fl)" opacity={lit} />
        <g clipPath="url(#out)">
          <ellipse cx={cx} cy={934} rx={160} ry={13} fill="#060a20" opacity={0.65} />
          <g transform={`translate(${cx} 934)`}><Cart rot={(cx - 690) * 2.12} j={-Math.abs(wave(t, 14)) * 3} t={t} /></g>
        </g>
        {/* daun pintu terbuka (engsel kiri) */}
        <path d={`M${DX} ${DY}L${DX + dw} ${DY - 34 * op}V${DB + 34 * op}L${DX} ${DB}Z`} fill={op > 0.4 ? '#3c4f9e' : '#46a6a0'} /><path d={`M${DX} ${DY}L${DX + dw} ${DY - 34 * op}V${DB + 34 * op}L${DX} ${DB}Z`} fill="#46a6a0" opacity={1 - op * 0.55} />
        <path d={`M${DX + dw * 0.16} ${DY + 44}L${DX + dw * 0.84} ${DY + 44 - 24 * op}V${DY + 210}L${DX + dw * 0.16} ${DY + 210}ZM${DX + dw * 0.16} ${DY + 262}H${DX + dw * 0.84}V${DB - 40 + 24 * op}L${DX + dw * 0.16} ${DB - 40}Z`} fill="#2f7f80" /><circle cx={DX + dw * 0.86} cy={DY + 238} r={12} fill="#ffe08a" />
        {/* tong sampah + kucing tiada; beg */}
        <g transform="translate(560 900)"><path d="M-92 -190H92L78 30H-78Z" fill="#33458c" /><path d="M-104 -214H104V-184H-104Z" fill="#5a70c0" /><path d="M-60 -170L-52 10M-20 -170L-18 10M20 -170L18 10M60 -170L52 10" stroke="#22306d" strokeWidth={9} /><rect x={-34} y={-232} width={68} height={20} rx={8} fill="#5a70c0" /></g>
        {Array.from({length: 7}, (_, i) => { const a = (t * (2 + (i % 2)) + i * 0.21) % 1; return <circle key={i} cx={DX + DW / 2 + Math.cos(a * 6.283) * (30 + i * 13)} cy={330 + Math.sin(a * 12.566) * (12 + i * 4)} r={4} fill="#fff2b8" />; })}
      </svg>
    </AbsoluteFill>
  );
};
