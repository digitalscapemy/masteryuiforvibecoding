import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Jubin Delft: mural kincir angin pengisar gandum di dinding jubin; layar berputar satu suku simetri kali 3. */
const B1 = '#173f8f', B2 = '#3a6cc0', B3 = '#7fa6dd', B4 = '#c3d6f0', WH = '#f7f8f4';
const TS = 180, MX = 4, MY = 0, MW = 5; // mural 5 x 5 jubin bermula di lajur 4
const orn = 'M0 0H46C40 10 30 12 24 8C26 18 18 26 8 24C12 30 10 40 0 46Z';
const MOTIF = [
  // bulir gandum, tulip, itik, karung, ikan, bot
  <g key="a"><path d="M90 146C92 116 88 90 90 52" stroke={B1} strokeWidth={4} fill="none" />{[0, 1, 2, 3, 4].map((i) => <g key={i}><path d={`M90 ${98 - i * 13}c-20 -4 -22 -18 -20 -24c14 2 20 12 20 24c0 -12 6 -22 20 -24c2 6 0 20 -20 24Z`} fill={i % 2 ? B2 : B1} /></g>)}<path d="M90 128C70 126 58 112 54 98C74 100 86 112 90 128C92 114 104 104 122 104C118 118 106 128 90 128Z" fill={B3} /></g>,
  <g key="b"><path d="M90 146V84" stroke={B1} strokeWidth={4} /><path d="M62 52L76 64L90 46L104 64L118 52C122 78 108 92 90 92C72 92 58 78 62 52Z" fill={B2} stroke={B1} strokeWidth={3} /><path d="M90 140C64 132 58 112 60 96C78 104 88 120 90 140C92 120 102 104 120 96C122 112 116 132 90 140Z" fill={B3} stroke={B1} strokeWidth={2.4} /></g>,
  <g key="c"><path d="M48 104C52 84 72 82 86 92C100 92 104 82 104 72C104 58 126 54 130 70L146 76L130 80C130 100 126 122 98 124C70 126 50 122 48 104Z" fill={B3} stroke={B1} strokeWidth={3} /><path d="M66 100C80 96 92 102 98 110C84 118 70 114 66 100Z" fill={B2} /><circle cx={119} cy={69} r={3} fill={B1} /><path d="M38 132q14 -8 28 0t28 0t28 0t28 0" stroke={B2} strokeWidth={3.4} fill="none" /></g>,
  <g key="d"><path d="M60 138C50 108 56 82 72 70L64 52H116L108 70C124 82 130 108 120 138Z" fill={B4} stroke={B1} strokeWidth={3} /><path d="M68 70H112" stroke={B1} strokeWidth={6} /><path d="M90 122V92M90 110c-10 -2 -12 -9 -11 -13c7 1 11 6 11 13c0 -7 4 -12 11 -13c1 4 -1 11 -11 13Z" stroke={B2} strokeWidth={3} fill={B2} /></g>,
  <g key="e"><path d="M46 90C62 66 100 66 118 88L140 74V108L118 94C100 114 62 114 46 90Z" fill={B3} stroke={B1} strokeWidth={3} /><circle cx={64} cy={87} r={4} fill={B1} /><path d="M80 78q8 12 0 24M92 76q8 14 0 28M104 80q6 10 0 20" stroke={B1} strokeWidth={2.4} fill="none" /></g>,
  <g key="f"><path d="M46 112H136C130 130 118 134 104 134H76C62 134 52 128 46 112Z" fill={B2} stroke={B1} strokeWidth={3} /><path d="M88 106V44" stroke={B1} strokeWidth={4} /><path d="M92 48C116 60 126 82 126 102H92Z" fill={B4} stroke={B1} strokeWidth={3} /><path d="M84 56C68 70 62 88 62 102H84Z" fill={WH} stroke={B1} strokeWidth={3} /></g>,
];

export const F239DelftWindmill: React.FC = () => {
  const t = useT(), X0 = MX * TS + 60, Y0 = 90, cols = 12, rows = 7;
  const r0 = mulberry32(11), tiles = Array.from({length: cols * rows}, (_, i) => ({c: i % cols, r: Math.floor(i / cols), k: r0(), v: r0(), m: Math.floor(r0() * 6)}));
  const sail = t * 360 * 3 / 4 * 2; // 6 x 90 darjah: simetri 4
  const HX = X0 + 450, HY = 400;
  const cloud = (x: number, y: number, s: number) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-120 20C-134 -4 -104 -24 -78 -12C-70 -46 -20 -52 -4 -24C22 -44 66 -30 66 -4C96 -10 120 6 108 20Z" fill={WH} stroke={B2} strokeWidth={4} /><path d="M-90 12H76M-60 0C-54 -18 -34 -22 -22 -10M10 -6C22 -18 40 -14 46 -2" stroke={B3} strokeWidth={5} fill="none" strokeLinecap="round" /></g>;
  return (
    <AbsoluteFill style={{background: '#c9ccc6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="tl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.5" stopColor="#f3f5f1" /><stop offset="1" stopColor="#dfe4e4" /></linearGradient>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9dbbe6" /><stop offset="0.6" stopColor="#e6eefa" /><stop offset="1" stopColor={WH} /></linearGradient>
          <linearGradient id="bd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={B3} /><stop offset="0.35" stopColor="#dfe9f7" /><stop offset="1" stopColor={B1} /></linearGradient>
          <clipPath id="mu"><rect x={X0} y={Y0} width={MW * TS} height={MW * TS} /></clipPath>
          <linearGradient id="gls" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="0.5" stopColor="#fff" stopOpacity="0.5" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="#b9bdb8" />
        {tiles.map((q, i) => { const x = q.c * TS + 60 - TS, y = q.r * TS + 90 - TS; const inM = x >= X0 - 1 && x < X0 + MW * TS - 1 && y >= Y0 - 1 && y < Y0 + MW * TS - 1; if (inM) return null; const mot = q.k > 0.55 || x > X0 + 800; return <g key={i} transform={`translate(${x} ${y})`}><rect x={3} y={3} width={TS - 6} height={TS - 6} rx={5} fill="url(#tl)" /><rect x={3} y={3} width={TS - 6} height={TS - 6} rx={5} fill="#a9bcd8" opacity={q.v * 0.12} />{mot && <g><path d={orn} fill={B2} transform="translate(9 9)" /><path d={orn} fill={B2} transform="translate(171 9) scale(-1 1)" /><path d={orn} fill={B2} transform="translate(9 171) scale(1 -1)" /><path d={orn} fill={B2} transform="translate(171 171) scale(-1 -1)" /><g transform={`rotate(${wave(t, 1, q.v) * 3} 90 140)`}>{MOTIF[q.m]}</g></g>}</g>; })}
        {/* mural */}
        <g clipPath="url(#mu)">
          <rect x={X0} y={Y0} width={900} height={900} fill="url(#sk)" />
          {[0, 1].map((k) => <g key={k} transform={`translate(${X0 + (t + k) * 1100 - 1100} 0)`}>{cloud(190, 210, 1)}{cloud(640, 170, 1.25)}{cloud(960, 300, 0.8)}</g>)}
          {[0, 1, 2, 3].map((i) => { const x = X0 + 160 + i * 40 + wave(t, 1, 0.2) * 40, y = 330 + Math.abs(i - 1) * 16, f = wave(t, 8, i * 0.2) * 8; return <path key={i} d={`M${x - 18} ${y - f}Q${x - 6} ${y - 8} ${x} ${y}Q${x + 6} ${y - 8} ${x + 18} ${y - f}`} stroke={B1} strokeWidth={4} fill="none" strokeLinecap="round" />; })}
          {/* rumah jauh */}
          <path d={`M${X0} 700C${X0 + 260} 676 ${X0 + 600} 690 ${X0 + 900} 672V1000H${X0}Z`} fill={B4} stroke={B2} strokeWidth={4} />{[[70, 694], [150, 690], [770, 682], [850, 680]].map(([x, y], i) => <g key={i} transform={`translate(${X0 + x} ${y})`}><path d="M-34 0V-40L0 -74L34 -40V0Z" fill={i % 2 ? WH : B4} stroke={B1} strokeWidth={4} /><path d="M-34 -40L0 -74L34 -40L22 -40L0 -58L-22 -40Z" fill={B2} /><path d="M-8 0V-24H8V0Z" fill={B1} /></g>)}
          {/* kincir */}
          <g transform={`translate(${HX} 0)`}>
            <path d="M-96 420L-150 820H150L96 420Z" fill="url(#bd)" stroke={B1} strokeWidth={6} />{Array.from({length: 13}, (_, i) => { const y = 446 + i * 29, w = 97 + (y - 420) * 0.135; return <path key={i} d={`M${-w} ${y}Q0 ${y + 16} ${w} ${y}`} stroke={B1} strokeWidth={2.4} fill="none" opacity={0.45} />; })}
            <path d="M-108 424C-110 350 -60 310 0 306C60 310 110 350 108 424Z" fill={B2} stroke={B1} strokeWidth={6} />{[-60, -20, 20, 60].map((x) => <path key={x} d={`M${x} 420C${x} 380 ${x * 0.7} 340 ${x * 0.3} 316`} stroke={WH} strokeWidth={3} fill="none" opacity={0.6} />)}
            <path d="M-206 660H206V684H-206Z" fill={B1} />{Array.from({length: 12}, (_, i) => <path key={i} d={`M${-198 + i * 36} 660V618`} stroke={B1} strokeWidth={5} />)}<path d="M-206 618H206" stroke={B1} strokeWidth={7} /><path d="M-170 684L-130 744M170 684L130 744" stroke={B1} strokeWidth={8} />
            <path d="M-34 820V730Q0 696 34 730V820Z" fill={B1} /><path d="M0 712V820" stroke={B3} strokeWidth={3} />{[[-52, 520], [44, 520], [0, 590]].map(([x, y], i) => <g key={i}><rect x={x - 17} y={y - 22} width={34} height={44} fill={WH} stroke={B1} strokeWidth={5} /><path d={`M${x} ${y - 22}V${y + 22}M${x - 17} ${y}H${x + 17}`} stroke={B1} strokeWidth={3} /></g>)}
            {[[-130, 810], [-176, 818], [178, 814]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><path d="M-26 0C-34 -30 -26 -52 -14 -60H14C26 -52 34 -30 26 0Z" fill={WH} stroke={B1} strokeWidth={4} /><path d="M-15 -56H15" stroke={B2} strokeWidth={6} /></g>)}
          </g>
          {/* ladang gandum + terusan */}
          <path d={`M${X0} 800C${X0 + 240} 780 ${X0 + 620} 826 ${X0 + 900} 800V1000H${X0}Z`} fill={B3} />
          {Array.from({length: 60}, (_, i) => { const r = mulberry32(i + 8), row = Math.floor(i / 20), x = X0 + (i % 20) * 47 + row * 16 + r() * 14, y = 846 + row * 26, s = wave(t, 2, x / 700) * 7; return <g key={i}><path d={`M${x} ${y + 24}Q${x} ${y} ${x + s} ${y - 32}`} stroke={B1} strokeWidth={3} fill="none" />{[0, 1, 2].map((j) => <path key={j} d={`M${x + s} ${y - 26 - j * 10}c-9 -2 -10 -9 -9 -12c7 1 9 6 9 12c0 -6 3 -11 9 -12c1 4 0 10 -9 12Z`} fill={j % 2 ? B2 : B1} />)}</g>; })}
          <path d={`M${X0} 922C${X0 + 260} 900 ${X0 + 600} 936 ${X0 + 900} 912V1000H${X0}Z`} fill={WH} stroke={B1} strokeWidth={4} />{[0, 1, 2].map((i) => <path key={i} d={`M${X0 - 120 + ((t * (i + 1)) % 1) * 120} ${942 + i * 17}${'q30 -12 60 0t60 0'.repeat(10)}`} stroke={i % 2 ? B3 : B2} strokeWidth={4} fill="none" />)}
          {/* layar */}
          <g transform={`translate(${HX} ${HY}) rotate(${sail})`}>
            {[0, 90, 180, 270].map((a) => <g key={a} transform={`rotate(${a})`}><path d="M-7 0L-5 -318H5L7 0Z" fill={B1} /><path d="M7 -70H66V-312H7Z" fill={WH} fillOpacity={0.94} stroke={B1} strokeWidth={5} />{Array.from({length: 9}, (_, i) => <path key={i} d={`M7 ${-96 - i * 27}H66`} stroke={B1} strokeWidth={3} />)}<path d="M26 -70V-312M46 -70V-312" stroke={B2} strokeWidth={2.4} /><path d="M7 -70H40V-312H7Z" fill={B3} opacity={0.5} /></g>)}
            <circle r={25} fill={B1} /><circle r={12} fill={B4} />
          </g>
        </g>
        {/* garisan sambungan jubin mural + bingkai */}
        {Array.from({length: MW + 1}, (_, i) => <g key={i} stroke="#b9bdb8" strokeWidth={5}><path d={`M${X0 + i * TS} ${Y0}V${Y0 + 900}`} /><path d={`M${X0} ${Y0 + i * TS}H${X0 + 900}`} /></g>)}{Array.from({length: MW}, (_, i) => Array.from({length: MW}, (_, j) => <path key={i + '-' + j} d={`M${X0 + i * TS + 6} ${Y0 + (j + 1) * TS - 6}V${Y0 + j * TS + 6}H${X0 + (i + 1) * TS - 6}`} stroke="#fff" strokeWidth={3} fill="none" opacity={0.75} />))}
        {/* kilau bergerak */}
        <g transform={`translate(${-700 + t * 3400} 0) skewX(-18)`}><rect width={260} height={H} fill="url(#gls)" opacity={0.7} /></g>
        <rect width={W} height={H} fill="#20304a" opacity={0.03 + 0.02 * Math.sin(TAU * t)} />
      </svg>
    </AbsoluteFill>
  );
};
