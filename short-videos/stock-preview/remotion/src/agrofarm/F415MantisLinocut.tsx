import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Linocut tiga warna: cengkadak pada tangkai bendi, berayun seperti daun dan menyambar dengan kaki hadapan. */
const G = '#1d4a34', K = '#0f2a20', P = '#f3e7cd', R = '#c84a2f', Y = '#e2a93b';
const r = mulberry32(415);
const cuts = Array.from({length: 420}, () => { const x = r() * W, y = r() * H, a = Math.atan2(y - 420, x - 620); return {x, y, a: (a * 180) / Math.PI, l: 16 + r() * 60, w: 2 + r() * 4}; }).filter((c) => Math.hypot(c.x - 620, c.y - 420) > 470 && (c.x < 1150 || c.x > 1840 || c.y > 960 || c.y < 60));
const strike = (t: number, c: number) => { const d = (((t - c) % 1) + 1) % 1; return d < 0.03 ? d / 0.03 : d < 0.07 ? 1 : d < 0.17 ? 1 - (d - 0.07) / 0.1 : 0; };
const ss = (x: number) => x * x * (3 - 2 * x);
const hatch = (x0: number, y0: number, dx: number, dy: number, n: number, lx: number, ly: number) => Array.from({length: n}, (_, i) => `M${x0 + dx * i} ${y0 + dy * i}l${lx * (0.7 + 0.5 * Math.abs(Math.sin(i * 2.3)))} ${ly * (0.7 + 0.5 * Math.abs(Math.sin(i * 2.3)))}`).join('');

const Leaf: React.FC<{x: number; y: number; a: number; s: number; f?: boolean}> = ({x, y, a, s, f}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${f ? -s : s} ${s})`}>
    <path d="M0 0L60 -10" stroke={K} strokeWidth={12} /><path d="M50 -10C70 -80 130 -150 190 -190C200 -150 200 -130 210 -104C260 -130 320 -140 380 -130C350 -90 320 -70 290 -50C330 -30 360 0 372 34C310 40 260 30 220 10C216 50 190 90 150 110C120 70 70 40 50 -10Z" fill={G} />
    <path d="M56 -10L186 -176M60 -10L364 -126M60 -8L358 30M58 -4L150 96" stroke={P} strokeWidth={5} strokeLinecap="round" /><path d={hatch(100, -60, 14, -17, 6, 24, -4) + hatch(130, -36, 30, -11, 7, 8, 14) + hatch(120, 2, 28, 4, 7, 4, -14) + hatch(80, 20, 10, 11, 5, 18, 0)} stroke={P} strokeWidth={3.6} strokeLinecap="round" />
  </g>
);

export const F415MantisLinocut: React.FC = () => {
  const t = useT(), sw = wave(t, 2) * 3.4 + wave(t, 6, 0.1) * 0.7, s = ss(Math.max(strike(t, 0.3), strike(t, 0.78))), hd = wave(t, 1, 0.1) * 12 + wave(t, 3) * 3;
  const fore = (o: number, c: string) => {
    // bahu (0,0) -> coxa -> femur -> tibia
    const a1 = 38 - s * 46 + o, a2 = -112 + s * 88, a3 = 148 - s * 128;
    return <g transform={`rotate(${a1})`}><path d="M-10 -12L96 -9L100 11L-6 14Z" fill={c} /><g transform={`translate(96 0) rotate(${a2})`}><path d="M-8 -14C50 -34 110 -26 146 -10L146 8C100 14 40 14 -8 12Z" fill={c} /><path d="M20 10l5 16l7 -17M44 12l5 17l7 -18M68 12l5 17l7 -18M92 12l5 15l7 -16M114 10l4 13l7 -13" fill={c} stroke={c} strokeWidth={3} /><path d={hatch(14, -12, 17, -0.6, 7, 9, 10)} stroke={P} strokeWidth={3.4} strokeLinecap="round" /><g transform={`translate(142 0) rotate(${a3})`}><path d="M-6 -9C40 -12 84 -8 116 12C80 6 40 10 -6 9Z" fill={c} /><path d="M112 10l46 22" stroke={c} strokeWidth={6} strokeLinecap="round" /></g></g></g>;
  };
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="ink" width="90" height="90" patternUnits="userSpaceOnUse">{Array.from({length: 60}, (_, i) => <circle key={i} cx={(i * 53) % 90} cy={(i * 31 + i * i) % 90} r={0.7 + (i % 4) * 0.35} fill={P} opacity={0.45} />)}</pattern></defs>
        <rect width={W} height={H} fill={P} />
        <circle cx={620} cy={420} r={400} fill={Y} /><circle cx={620} cy={420} r={424} fill="none" stroke={Y} strokeWidth={9} strokeDasharray="38 12" />
        {cuts.map((c, i) => <path key={i} transform={`translate(${c.x} ${c.y}) rotate(${c.a})`} d={`M0 0L${c.l} ${-c.w / 2}L${c.l} ${c.w / 2}Z`} fill={R} opacity={0.75} />)}
        <path d="M0 1080V1000C200 960 420 990 640 976C900 960 1200 1000 1500 980C1700 968 1840 984 1920 970V1080Z" fill={K} /><path d={hatch(20, 1010, 38, 0, 50, 26, -10) + hatch(0, 1046, 44, 0, 44, 30, 6)} stroke={P} strokeWidth={4.5} strokeLinecap="round" />
        <g transform={`rotate(${sw * 0.3} 420 1080)`}>
          <Leaf x={452} y={640} a={6} s={1.05} f /><Leaf x={410} y={880} a={-8} s={0.9} /><Leaf x={486} y={300} a={-30} s={0.72} f />
          <path d="M392 1090C400 860 440 500 520 -20L556 -20C482 500 452 860 446 1090Z" fill={G} /><path d={hatch(420, 1040, 4.6, -46, 22, 16, -12)} stroke={P} strokeWidth={5} strokeLinecap="round" />
          {[[520, 160, 24, 0.9], [452, 470, -30, 1]].map(([x, y, a, q], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + wave(t, 2, i * 0.3) * 2}) scale(${q})`}><path d="M-22 0C-34 -80 -26 -170 6 -250C30 -170 34 -80 22 0Z" fill={R} /><path d="M-10 -10C-18 -80 -12 -150 4 -214M8 -10C14 -80 14 -150 6 -214" stroke={P} strokeWidth={5} fill="none" strokeLinecap="round" /><path d="M-30 6C-20 -22 20 -22 30 6Z" fill={K} /></g>)}
        </g>
        <g transform={`rotate(${sw} 470 760)`}>
          {/* kaki jauh */}
          <path d="M764 506L690 430L474 640M700 520L800 600L474 742" stroke={K} strokeWidth={11} fill="none" strokeLinejoin="round" strokeLinecap="round" />
          {/* abdomen + sayap */}
          <path d="M752 470C700 560 600 700 470 860C450 890 470 900 494 884C640 800 780 640 812 520Z" fill={R} /><path d={hatch(724, 620, -30, 34, 8, 26, 14)} stroke={P} strokeWidth={5} strokeLinecap="round" />
          <path d="M784 440C690 520 560 680 440 890C560 800 720 660 808 520Z" fill={G} /><path d="M776 458C680 560 580 690 470 856M790 474C710 580 610 700 500 830M800 496C740 590 660 680 560 776" stroke={P} strokeWidth={4.6} fill="none" strokeLinecap="round" />
          <g transform="translate(884 262)" ><g transform="translate(10 22)">{fore(-16, K)}</g></g>
          {/* protoraks */}
          <path d="M770 520C752 470 790 400 850 320L890 236C900 214 936 226 928 252L900 350C872 430 836 500 812 530Z" fill={G} /><path d={hatch(800, 470, 11, -23, 9, 20, 8)} stroke={P} strokeWidth={5} strokeLinecap="round" />
          <g transform={`translate(918 226) rotate(${hd})`}>
            <path d="M-6 -50C-40 -130 -60 -170 -120 -210M14 -52C20 -130 20 -180 -10 -240" stroke={K} strokeWidth={5} fill="none" strokeLinecap="round" />
            <path d="M-20 14C-60 -10 -66 -46 -50 -62C-20 -58 20 -60 46 -70C70 -56 66 -20 40 4L60 44C52 60 34 56 22 48Z" fill={G} /><ellipse cx={-46} cy={-38} rx={19} ry={27} fill={R} transform="rotate(-24 -46 -38)" /><ellipse cx={46} cy={-44} rx={21} ry={29} fill={R} transform="rotate(20 46 -44)" /><circle cx={50} cy={-44} r={7} fill={K} /><circle cx={-46} cy={-38} r={6} fill={K} /><path d="M-18 -34L18 -38M-12 -20L24 -24M0 -4L30 -10M20 14L36 8" stroke={P} strokeWidth={4.4} strokeLinecap="round" />
          </g>
          <g transform="translate(876 292)">{fore(0, G)}</g>
          {/* kaki dekat */}
          <path d="M770 510L830 650L456 700M786 524L890 720L440 846" stroke={G} strokeWidth={13} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d="M456 700l-34 6M440 846l-34 8M484 640l-24 6M474 742l-26 6" stroke={G} strokeWidth={8} strokeLinecap="round" />
        </g>
        <rect width={W} height={H} fill="url(#ink)" />
      </svg>
    </AbsoluteFill>
  );
};
