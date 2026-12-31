import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Poster retro: kanister penyedut asma ditekan dua kali, kabus menyembur ke kiri. */
const r = mulberry32(8);
const PUFF = Array.from({length: 46}, () => ({a: (r() - 0.5) * 0.62, d: 380 + r() * 760, s: 26 + r() * 62, l: r() * 0.16, c: r()}));
const smooth = (a: number, b: number, x: number) => {const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k);};

export const D204InhalerPuff: React.FC = () => {
  const t = useT(), c = (t * 2 + 0.36) % 1, press = smooth(0.08, 0.16, c) * (1 - smooth(0.34, 0.5, c));
  return (
    <AbsoluteFill style={{background: '#f7e7c6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="ht" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="7" cy="7" r="2.6" fill="#0f3d54" /></pattern><clipPath id="cp"><rect x={40} y={40} width={W - 80} height={H - 80} rx={26} /></clipPath></defs>
        <g clipPath="url(#cp)">
          <rect width={W} height={H} fill="#f4a24c" />
          <g transform={`translate(1330 560) rotate(${t * 30})`}>
            {Array.from({length: 24}, (_, i) => <path key={i} transform={`rotate(${i * 15})`} d="M0 0L1800 -118L1800 118Z" fill={i % 2 ? '#f7bd62' : '#ee8537'} />)}
          </g>
          <circle cx={1330} cy={560} r={430} fill="#f7e7c6" /><circle cx={1330} cy={560} r={396} fill="none" stroke="#e2633a" strokeWidth={10} />
          {/* kabus */}
          {PUFF.map((p, i) => {
            const u = Math.min(1, Math.max(0, (c - 0.1 - p.l) / 0.66)), e = 1 - (1 - u) ** 2.4, d = e * p.d, s = p.s * (0.25 + e * 1.25) * Math.min(1, (1 - u) * 3) * Math.min(1, u * 12);
            return s > 0.5 ? <circle key={i} cx={1010 - Math.cos(p.a) * d} cy={742 - Math.sin(p.a) * d - e * 40} r={s} fill={p.c > 0.6 ? '#ffffff' : p.c > 0.25 ? '#d8f0ef' : '#9ed6dc'} /> : null;
          })}
          {/* penyedut */}
          <g transform="translate(1350 570) rotate(-6)">
            <path d="M-122 -60H132C150 -60 158 -46 158 -28V240C158 292 128 322 84 322H-300C-322 322 -336 306 -336 286V160C-336 140 -322 128 -304 126L-150 104C-134 100 -128 90 -128 74Z" fill="#0f3d54" transform="translate(20 22)" opacity={0.35} />
            <g transform={`translate(0 ${press * 62})`}>
              <rect x={-84} y={-330} width={186} height={330} rx={30} fill="#d9dfdc" /><rect x={-84} y={-330} width={54} height={330} rx={26} fill="#f8faf4" /><rect x={56} y={-330} width={46} height={330} rx={22} fill="#8fa3a8" />
              <path d="M-84 -280H102" stroke="#8fa3a8" strokeWidth={6} /><rect x={-84} y={-210} width={186} height={120} fill="#e2633a" /><rect x={-84} y={-210} width={54} height={120} fill="#f0805a" />
              <path d="M9 -192v84M-33 -150h84" stroke="#fff6e4" strokeWidth={22} strokeLinecap="round" />
              <ellipse cx={9} cy={-326} rx={80} ry={12} fill="#b9c6c6" />
            </g>
            <path d="M-122 -60H132C150 -60 158 -46 158 -28V240C158 292 128 322 84 322H-300C-322 322 -336 306 -336 286V160C-336 140 -322 128 -304 126L-150 104C-134 100 -128 90 -128 74Z" fill="#1c86a6" />
            <path d="M100 -60H132C150 -60 158 -46 158 -28V240C158 292 128 322 84 322H-60C60 316 100 270 100 210Z" fill="#0f5e7d" />
            <path d="M100 -60H132C150 -60 158 -46 158 -28V240C158 292 128 322 84 322H-60C60 316 100 270 100 210Z" fill="url(#ht)" opacity={0.5} />
            <path d="M-104 -34V70C-104 96 -118 112 -142 118L-296 142" stroke="#5fc3d6" strokeWidth={13} fill="none" strokeLinecap="round" />
            <rect x={-352} y={134} width={42} height={180} rx={18} fill="#0f3d54" /><ellipse cx={-350} cy={224} rx={15} ry={66} fill="#072534" />
            <rect x={-60} y={150} width={130} height={92} rx={18} fill="#0f5e7d" /><rect x={-50} y={160} width={110} height={72} rx={12} fill="#f7e7c6" />
            {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-40 + i * 20} y={174} width={12} height={44} rx={4} fill={i < 4 - Math.floor(press * 1.2) ? '#e2633a' : '#d9c8a2'} />)}
            {[0, 1, 2, 3].map((i) => <path key={i} d={`M-250 ${176 + i * 28}h64`} stroke="#0f5e7d" strokeWidth={9} strokeLinecap="round" />)}
          </g>
          {/* garis tekan */}
          {[-1, 0, 1].map((k) => <path key={k} d={`M${1310 + k * 110} ${150 - Math.abs(k) * -24 - press * 6}v${-54 + press * 34}`} stroke="#0f3d54" strokeWidth={13} strokeLinecap="round" />)}
          <path d="M0 960C500 930 1200 950 1920 930V1080H0Z" fill="#0f3d54" /><path d="M0 960C500 930 1200 950 1920 930V950C1200 970 500 950 0 980Z" fill="#e2633a" />
          <ellipse cx={1330} cy={960} rx={330} ry={18} fill="#072534" opacity={0.6} />
        </g>
        <rect x={40} y={40} width={W - 80} height={H - 80} rx={26} fill="none" stroke="#0f3d54" strokeWidth={10} />
        <rect width={W} height={H} fill="none" stroke="#f7e7c6" strokeWidth={70} />
      </svg>
    </AbsoluteFill>
  );
};
void TAU;
