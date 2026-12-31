import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tabung kaca derma: syiling jatuh satu demi satu ke timbunan yang turun perlahan di belakang jalur kain; vektor garis tebal. */
const N = 24, PER = 6, LAY = 40, INK = '#173f3a'; // 24 syiling = 4 lapis setiap loop
const ATT = (() => { const r = mulberry32(13); return Array.from({length: N}, (_, i) => ({jx: (r() - 0.5) * 18, rot: (r() - 0.5) * 34, c: r() > 0.72, spin: (r() > 0.5 ? 1 : -1) * (1 + Math.floor(r() * 2)), i})); })();
const ORD = [2, 4, 0, 5, 1, 3];
const JX = 1240, TOP = 585;

const Coin: React.FC<{x: number; y: number; r: number; sx: number; silver: boolean}> = ({x, y, r, sx, silver}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <path d={`M-52 0A52 ${24 * sx} 0 0 0 52 0V13A52 ${24 * sx} 0 0 1 -52 13Z`} fill={silver ? '#9fb6b8' : '#d98a1c'} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <ellipse rx={52} ry={24 * sx} fill={silver ? '#e8f1ef' : '#ffcb3d'} stroke={INK} strokeWidth={6} />
    <ellipse rx={36} ry={15 * sx} fill="none" stroke={silver ? '#9fb6b8' : '#e59a22'} strokeWidth={5} />
    <path d={`M0 ${-9 * sx}L5 ${-2 * sx}L16 0L5 ${2 * sx}L0 ${9 * sx}L-5 ${2 * sx}L-16 0L-5 ${-2 * sx}Z`} fill={silver ? '#9fb6b8' : '#e59a22'} />
  </g>
);

export const M013CharityBox: React.FC = () => {
  const t = useT();
  const FALL = 1.9; // dalam unit syiling
  const landed: React.ReactNode[] = [], air: React.ReactNode[] = [];
  const p = t * N + 0.5;
  for (let n = Math.ceil(p + FALL); n >= Math.floor(p) - 46; n--) {
    const a = ATT[((n % N) + N) % N], age = p - n, slot = ORD[((n % PER) + PER) % PER], row = Math.floor(n / PER);
    const x = JX - 190 + slot * 76 + (((row % 2) + 2) % 2) * 22 - 11 + a.jx;
    const yRest = (at: number) => TOP + (at / PER) * LAY + (n - row * PER) / PER * LAY * 0.55 - 8;
    if (age >= 0) { const s = Math.exp(-age * 2.2) * Math.sin(age * 9) * 5; landed.push(<Coin key={n} x={x} y={yRest(age) + s} r={a.rot} sx={1} silver={a.c} />); }
    else if (age > -FALL) { const u = 1 + age / FALL, y0 = -90, xs = JX + (x - JX) * u * u, y = y0 + (yRest(0) - y0) * u * u; air.push(<Coin key={n} x={xs} y={y} r={a.rot * u + (1 - u) * a.spin * 220} sx={0.25 + Math.abs(Math.cos(Math.PI * (1 - u) * a.spin * 1.5)) * 0.75 + (0)} silver={a.c} />); }
  }
  const hop = Math.abs(((p % 1) - 0)) ; const sq = hop * Math.exp(-hop * 7) * 0.1;
  const jar = 'M-262 -300C-262 -340 -240 -352 -236 -376H236C240 -352 262 -340 262 -300V250C262 300 230 322 184 322H-184C-230 322 -262 300 -262 250Z';
  return (
    <AbsoluteFill style={{background: '#a6e3cd'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><clipPath id="j"><path d="M-248 -420H248V250C248 292 222 308 184 308H-184C-222 308 -248 292 -248 250Z" transform={`translate(${JX} 640)`} /></clipPath><pattern id="dt" width={54} height={54} patternUnits="userSpaceOnUse"><circle cx={13} cy={13} r={5} fill="#8fd6bd" /><circle cx={40} cy={40} r={5} fill="#8fd6bd" /></pattern></defs>
        <rect width={W} height={H} fill="#a6e3cd" /><rect width={W} height={H} fill="url(#dt)" />
        {/* cahaya suria kartun */}
        <g transform={`translate(${JX} 560) rotate(${t * 30})`}>{Array.from({length: 12}, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M0 0L-105 -1500H105Z" fill="#c6f1df" />)}</g>
        <circle cx={JX} cy={560} r={400 + 8 * wave(t, 2)} fill="#fff1c4" />
        <path d="M0 930H1920V1080H0Z" fill="#f58b6c" /><path d="M0 930H1920" stroke={INK} strokeWidth={8} /><path d="M0 968H1920" stroke="#ffb597" strokeWidth={9} strokeDasharray="120 40 30 40" />
        <ellipse cx={JX + 30} cy={966} rx={330} ry={20} fill="#c75f48" />
        {/* tasbih & kurma kecil di meja */}
        <g transform="translate(690 900)"><path d="M-150 40C-160 -6 150 -6 140 40C130 74 -140 74 -150 40Z" fill="#2aa198" stroke={INK} strokeWidth={8} /><path d="M-136 30C-130 6 124 4 128 30" fill="none" stroke="#7fe0d2" strokeWidth={8} />
          {[[-86, -4, -14], [-26, -14, 8], [36, -8, -6], [92, 0, 18], [0, -48, -4], [58, -44, 14], [-52, -44, -18]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y + 6}) rotate(${r})`}><ellipse rx={38} ry={22} fill="#8a3d1f" stroke={INK} strokeWidth={7} /><path d="M-18 -8q16 -7 32 0" stroke="#d98a5a" strokeWidth={6} fill="none" strokeLinecap="round" /></g>)}
          <path d="M-150 40C-140 90 -70 98 0 98C70 98 130 90 140 40C130 74 -140 74 -150 40Z" fill="#1f7f78" stroke={INK} strokeWidth={8} strokeLinejoin="round" /></g>
        {/* balang */}
        <path d={jar} transform={`translate(${JX} 640)`} fill="#e9fbf4" opacity={0.75} />
        <g clipPath="url(#j)"><path d={`M${JX - 260} ${TOP + 40}H${JX + 260}V980H${JX - 260}Z`} fill="#c97a17" />{landed.reverse()}</g>
        {air}
        <g transform={`translate(${JX} ${640}) scale(${1 + sq} ${1 - sq})`}>
          <path d={jar} fill="none" stroke={INK} strokeWidth={11} /><path d="M-232 -270V-40M-232 -10V20" stroke="#fff" strokeWidth={17} strokeLinecap="round" opacity={0.95} /><path d="M226 -250V-120" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.8} />
          <path d="M-250 -400H250V-366H-250Z" fill="#fff" stroke={INK} strokeWidth={10} strokeLinejoin="round" opacity={0.92} />
          {/* jalur kain + hati */}
          <path d="M-272 92C-120 122 120 122 272 92V276C120 306 -120 306 -272 276Z" fill="#ef5d73" stroke={INK} strokeWidth={10} strokeLinejoin="round" /><path d="M-266 114C-120 144 120 144 266 114M-266 256C-120 286 120 286 266 256" stroke="#ffd3d8" strokeWidth={6} fill="none" strokeDasharray="20 15" />
          <g transform={`translate(0 194) scale(${1 + 0.09 * Math.max(0, wave(t, 6)) })`}><path d="M0 56C-74 14 -72 -46 -30 -46C-12 -46 -2 -34 0 -24C2 -34 12 -46 30 -46C72 -46 74 14 0 56Z" fill="#fff" stroke={INK} strokeWidth={8} strokeLinejoin="round" /><path d="M-40 -14C-42 -26 -34 -32 -26 -32" stroke="#ffb0ba" strokeWidth={7} fill="none" strokeLinecap="round" /></g>
          {[-190, -118, 118, 190].map((x, i) => <path key={x} transform={`translate(${x} ${190 - Math.abs(x) * 0.04}) rotate(${45 + 45 * (i % 2)})`} d="M0 -26L7 -7L26 0L7 7L0 26L-7 7L-26 0L-7 -7Z" fill="#ffcb3d" stroke={INK} strokeWidth={5} strokeLinejoin="round" />)}
        </g>
        {/* percikan kilau */}
        {[[820, 330, 0], [1610, 420, 0.35], [1560, 240, 0.7], [930, 520, 0.55]].map(([x, y, q], i) => { const s = Math.max(0, wave(t, 3, q)); return <path key={i} transform={`translate(${x} ${y}) scale(${s})`} d="M0 -46C5 -12 12 -5 46 0C12 5 5 12 0 46C-5 12 -12 5 -46 0C-12 -5 -5 -12 0 -46Z" fill="#fff" stroke={INK} strokeWidth={6} />; })}
      </svg>
    </AbsoluteFill>
  );
};
