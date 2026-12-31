import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Ukiran buku sains lama: balang loceng, tiub Y, dua belon dan diafragma getah yang ditarik turun. */
const r = mulberry32(6);
const SPOT = Array.from({length: 46}, () => ({x: r() * W, y: r() * H, s: 2 + r() * 26, o: 0.03 + r() * 0.08}));
const INK = '#3b2a1c';

export const D208BellJarLungs: React.FC = () => {
  const t = useT(), b = 0.5 - 0.5 * Math.cos(TAU * (3 * t + 0.36)), pull = b * 150, bs = 0.6 + b * 0.4;
  // belon: garis lintang + arsir
  const balloon = (sx: number) => {
    const A = 92 * bs, B = 128 * bs;
    return (
      <g transform={`translate(${sx * 108} -16)`}>
        <path d={`M-9 0C-14 20 ${-A} ${B * 0.35} ${-A} ${B * 1.05}C${-A} ${B * 1.75} ${-A * 0.45} ${B * 2.05} 0 ${B * 2.05}C${A * 0.45} ${B * 2.05} ${A} ${B * 1.75} ${A} ${B * 1.05}C${A} ${B * 0.35} 14 20 9 0Z`} fill="#c9624e" stroke={INK} strokeWidth={5} />
        {Array.from({length: 17}, (_, i) => {const v = (i + 1) / 18, y = B * 2.05 * v, w = A * Math.sqrt(Math.max(0, 1 - ((v - 0.52) / 0.5) ** 2)) * (v < 0.3 ? 0.75 + v * 0.8 : 1); return <path key={i} d={`M${w * 0.02} ${y + 7}Q${w * 0.55} ${y + 10} ${w * 0.95} ${y - 5}`} stroke={INK} strokeWidth={2.6} fill="none" opacity={0.8} />;})}
        {Array.from({length: 9}, (_, i) => {const v = 0.5 + i * 0.05, y = B * 2.05 * v, w = A * Math.sqrt(Math.max(0, 1 - ((v - 0.52) / 0.5) ** 2)); return <path key={i} d={`M${-w * 0.94} ${y - 4}Q${-w * 0.7} ${y + 6} ${-w * 0.42} ${y + 8}`} stroke={INK} strokeWidth={2} fill="none" opacity={0.6} />;})}
        <path d={`M${-A * 0.6} ${B * 0.8}C${-A * 0.62} ${B * 0.55} ${-A * 0.4} ${B * 0.4} ${-A * 0.26} ${B * 0.36}`} stroke="#ffe9d2" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.85} />
        <rect x={-15} y={-14} width={30} height={20} rx={5} fill="#e9d6ad" stroke={INK} strokeWidth={4} />
      </g>
    );
  };
  return (
    <AbsoluteFill style={{background: '#ecdcb6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="pg" cx="0.5" cy="0.45" r="0.75"><stop offset="0" stopColor="#f6eacb" /><stop offset="0.7" stopColor="#ead7ab" /><stop offset="1" stopColor="#c4a56d" /></radialGradient>
          <pattern id="hx" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><path d="M0 5H10" stroke={INK} strokeWidth={1.8} /></pattern>
          <pattern id="hy" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-32)"><path d="M0 4H9" stroke={INK} strokeWidth={1.5} /></pattern>
          <linearGradient id="gl" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#8fae9c" stopOpacity="0.55" /><stop offset="0.3" stopColor="#dfe5cc" stopOpacity="0.2" /><stop offset="0.75" stopColor="#b7c6ad" stopOpacity="0.2" /><stop offset="1" stopColor="#6d8d7d" stopOpacity="0.6" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#pg)" />
        {SPOT.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill="#8a6430" opacity={s.o} />)}
        <rect x={46} y={46} width={W - 92} height={H - 92} fill="none" stroke={INK} strokeWidth={5} /><rect x={62} y={62} width={W - 124} height={H - 124} fill="none" stroke={INK} strokeWidth={1.8} />
        <g transform="translate(660 70)">
          {/* meja & kaki besi */}
          <path d="M-400 800H400V826H-400Z" fill="#a97e4a" stroke={INK} strokeWidth={5} /><path d="M-400 826H400V880H-400Z" fill="url(#hx)" opacity={0.5} />
          {/* cincin penyokong */}
          <path d="M-300 640H-262M262 640H352V96" stroke={INK} strokeWidth={17} fill="none" /><path d="M-300 640H-262M262 640H352V96" stroke="#8d7a5c" strokeWidth={8} fill="none" />
          <path d="M352 640V800" stroke={INK} strokeWidth={17} /><path d="M352 640V800" stroke="#8d7a5c" strokeWidth={8} /><path d="M282 800C292 776 412 776 422 800Z" fill="#6f5f48" stroke={INK} strokeWidth={5} />
          <path d="M352 130H52" stroke={INK} strokeWidth={13} /><circle cx={352} cy={130} r={19} fill="#8d7a5c" stroke={INK} strokeWidth={5} />
          {/* balang */}
          <path d="M-42 132C-46 176 -70 192 -130 210C-232 244 -262 320 -262 420V640H262V420C262 320 232 244 130 210C70 192 46 176 42 132Z" fill="url(#gl)" stroke={INK} strokeWidth={7} />
          {/* tiub Y */}
          <path d="M0 20V268M0 268C0 312 -108 300 -108 372M0 268C0 312 108 300 108 372" stroke={INK} strokeWidth={31} fill="none" /><path d="M0 22V268C0 312 -108 300 -108 372M0 268C0 312 108 300 108 372" stroke="#efe2bd" strokeWidth={21} fill="none" />
          <path d="M7 24V262M114 372C112 316 20 312 6 280" stroke={INK} strokeWidth={2.4} fill="none" />
          <g transform="translate(0 388)">{balloon(-1)}{balloon(1)}</g>
          {/* gabus */}
          <path d="M-52 96H52L42 172H-42Z" fill="#c29358" stroke={INK} strokeWidth={6} /><path d="M6 98H50L41 170H6Z" fill="url(#hy)" opacity={0.7} />
          {/* kilat kaca + arsir */}
          <path d="M-226 420C-226 330 -204 280 -150 250" stroke="#fff9e4" strokeWidth={15} fill="none" strokeLinecap="round" /><path d="M-228 470V600" stroke="#fff9e4" strokeWidth={11} strokeLinecap="round" />
          {Array.from({length: 24}, (_, i) => <path key={i} d={`M${254} ${380 + i * 11}l${-34 - (i % 3) * 9} 9`} stroke={INK} strokeWidth={2} opacity={0.65} />)}
          {/* diafragma */}
          <path d={`M-268 640C-200 ${648 + pull * 0.35} -90 ${640 + pull} 0 ${640 + pull}C90 ${640 + pull} 200 ${648 + pull * 0.35} 268 640Z`} fill="#b5503f" stroke={INK} strokeWidth={6} />
          {Array.from({length: 13}, (_, i) => {const x = -200 + i * 33, y = 640 + pull * (1 - (x / 260) ** 2) ** 1.6; return <path key={i} d={`M${x} 646L${x * 0.93} ${Math.max(648, y - 6)}`} stroke={INK} strokeWidth={2.2} opacity={0.6} />;})}
          <rect x={-278} y={626} width={556} height={25} rx={12} fill="#d9bd84" stroke={INK} strokeWidth={5} />
          {Array.from({length: 40}, (_, i) => <path key={i} d={`M${-266 + i * 13.6} 630l6 17`} stroke={INK} strokeWidth={1.8} opacity={0.7} />)}
          <circle cy={640 + pull + 21} r={17} fill="none" stroke={INK} strokeWidth={8} /><circle cy={640 + pull + 21} r={17} fill="none" stroke="#c9ad74" strokeWidth={3} />
          {/* anak panah udara */}
          {[-1, 1].map((s) => {const y = -6 + (b - 0.5) * 34; return <g key={s} transform={`translate(${s * 64} ${y + 40})`} opacity={0.9}><path d="M0 -40V8M-15 -8L0 10L15 -8" stroke="#a23b2e" strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" transform={Math.sin(TAU * (3 * t + 0.36)) > 0 ? '' : 'rotate(180 0 -14)'} /></g>;})}
        </g>
        {/* hiasan halaman kanan: garis petunjuk kosong */}
        {[[1090, 330], [1090, 470], [1090, 760]].map(([x, y], i) => <g key={i}><path d={`M${[700, 850, 780][i]} ${[372, 560, 742][i]}L${x} ${y}H${x + 70}`} stroke={INK} strokeWidth={2.4} fill="none" strokeDasharray="10 6" /><circle cx={x + 82} cy={y} r={11} fill="none" stroke={INK} strokeWidth={3} /><circle cx={x + 82} cy={y} r={4 + 2.5 * Math.sin(TAU * (2 * t + i / 3))} fill="#a23b2e" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
