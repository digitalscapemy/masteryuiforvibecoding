import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Seni garis: kincir angin besi mengepam air ke tangki di savana; satu warna aksen oren. */
const K = '#1d1a16', O = '#ee7a3a', BG = '#f5ecd9';
const TX = 1310, TT = 330, TB = 930;
const GR = (() => { const r = mulberry32(29); return Array.from({length: 190}, () => ({x: r() * W, y: 925 + r() ** 1.3 * 150, h: 14 + r() * 34, p: r()})); })();
const hatch = (x: number, y: number, w: number, n: number, dy: number, sl: number) => Array.from({length: n}, (_, i) => `M${x + (i % 3) * 4} ${y + i * dy}l${w - (i % 4) * 9} ${sl}`).join('');

const Acacia: React.FC<{x: number; y: number; s: number; t: number; p: number}> = ({x, y, s, t, p}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={K} strokeLinecap="round" strokeLinejoin="round" strokeWidth={4 / s ** 0.4}>
    <path d="M-8 0C-4 -40 -10 -80 -34 -120M8 0C6 -40 14 -76 44 -118M-14 -84C-4 -100 2 -116 4 -140M20 -80C10 -100 8 -120 10 -140M-2 -8C0 -40 2 -60 2 -90" />
    <g transform={`translate(${3 * wave(t, 1, p)} 0)`}>{[0, 1, 2].map((q) => <path key={q} d={`M${-150 + q * 30} ${-128 - q * 22}C${-130 + q * 24} ${-168 - q * 14} ${-60} ${-176 - q * 14} 0 ${-172 - q * 16}C70 ${-180 - q * 12} ${140 - q * 20} ${-164 - q * 16} ${158 - q * 30} ${-126 - q * 22}C${100} ${-138 - q * 20} ${-90} ${-142 - q * 18} ${-150 + q * 30} ${-128 - q * 22}Z`} fill={BG} />)}{Array.from({length: 26}, (_, i) => <path key={i} d={`M${-130 + i * 10.500} ${-138 - (i % 4) * 14}q5 -8 10 0`} strokeWidth={2.600} />)}</g>
  </g>);

export const F029Windpump: React.FC = () => {
  const t = useT(), rot = 360 * 3 * t, stroke = 15 * Math.sin(TAU * 6 * t), yaw = 2 * wave(t, 1);
  const lat = Array.from({length: 7}, (_, i) => { const a = i / 7, b = (i + 1) / 7, w = (q: number) => 26 + 94 * q, y = (q: number) => TT + 40 + (TB - TT - 40) * q; return `M${TX - w(a)} ${y(a)}L${TX + w(b)} ${y(b)}M${TX + w(a)} ${y(a)}L${TX - w(b)} ${y(b)}M${TX - w(b)} ${y(b)}H${TX + w(b)}`; }).join('');
  return (
    <AbsoluteFill style={{background: BG}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <circle cx={1010} cy={640} r={232} fill={O} />{Array.from({length: 9}, (_, i) => <path key={i} d={`M770 ${668 + i * 19 + i * i * 1.2}H1250`} stroke={BG} strokeWidth={2 + i * 1.500} />)}
        <g fill="none" stroke={K} strokeLinecap="round" strokeLinejoin="round">
          {/* awan garis */}
          {[[330, 210, 1, 0], [700, 130, 0.7, 0.4], [1660, 170, 0.9, 0.7]].map(([x, y, s, p], i) => <g key={i} transform={`translate(${x + 46 * wave(t, 1, p)} ${y}) scale(${s})`} strokeWidth={4.500}><path d="M-160 40H150M-150 40C-178 14 -140 -16 -108 -4C-96 -50 -26 -56 -6 -22C24 -50 92 -32 88 6C130 -2 152 22 140 40" /><path d="M-110 58H60M-60 74H20M-90 14q14 -12 28 0M10 6q18 -14 34 2" strokeWidth={3.200} /></g>)}
          {/* bukit + ufuk */}
          <path d={`M0 846C120 800 200 780 300 812C380 770 470 742 560 800C640 840 740 842 860 846`} strokeWidth={4} fill={BG} /><path d={hatch(250, 806, 60, 6, 7, 6) + hatch(500, 786, 90, 8, 7, 8)} strokeWidth={2.400} />
          <path d={`M0 860C500 842 1200 858 ${W} 846V${H}H0Z`} fill={BG} strokeWidth={5} />
        </g>
        <Acacia x={210} y={880} s={1.25} t={t} p={0} /><Acacia x={560} y={864} s={0.6} t={t} p={0.3} /><Acacia x={1800} y={872} s={0.95} t={t} p={0.6} />
        {/* burung */}
        {[0, 1, 2, 3].map((i) => { const f = 13 * wave(t, 8, i * 0.23), x = 520 + i * 70 + 60 * wave(t, 1, 0.1), y = 400 - (i % 2) * 40 + 20 * wave(t, 1, 0.35); return <path key={i} d={`M${x - 26} ${y - f}Q${x - 10} ${y - 9 - f * 0.4} ${x} ${y}Q${x + 10} ${y - 9 - f * 0.4} ${x + 26} ${y - f}`} stroke={K} strokeWidth={4.500} fill="none" strokeLinecap="round" />; })}
        {/* tangki batu */}
        <g stroke={K} strokeLinejoin="round" strokeLinecap="round"><path d="M1490 900V776A190 44 0 0 1 1870 776V900A190 44 0 0 1 1490 900Z" fill={BG} strokeWidth={5.500} /><ellipse cx={1680} cy={776} rx={190} ry={44} fill={BG} strokeWidth={5.500} /><ellipse cx={1680} cy={784} rx={168} ry={33} fill="#dfe9e4" strokeWidth={3.500} />
          {[0, 1, 2].map((j) => <path key={j} d={`M1490 ${806 + j * 32}A190 44 0 0 0 1870 ${806 + j * 32}`} fill="none" strokeWidth={3.200} />)}{Array.from({length: 26}, (_, i) => { const a = Math.PI * (0.04 + ((i % 9) + (i % 2) * 0.5) / 9.6), j = Math.floor(i / 9), x = 1680 + 190 * Math.cos(a), y = 776 + 44 * Math.sin(a) + j * 32; return <path key={i} d={`M${x} ${y + 2}v28`} strokeWidth={3} />; })}
          {[0, 1, 2].map((i) => { const u = (3 * t + i / 3) % 1; return <ellipse key={i} cx={1600} cy={786} rx={12 + 74 * u} ry={3 + 15 * u} fill="none" strokeWidth={3} opacity={Math.sin(Math.PI * u)} />; })}
          {/* paip + air */}
          <path d={`M${TX + 10} 900H1420V716H1600V736`} fill="none" strokeWidth={21} /><path d={`M${TX + 10} 900H1420V716H1600V736`} fill="none" stroke={BG} strokeWidth={12} /></g>
        <path d={`M1592 740C${1594 + 2 * wave(t, 6)} 752 1592 768 1592 784H1608C1608 768 ${1606 - 2 * wave(t, 6)} 752 1608 740Z`} fill={O} /><path d="M1600 740V784" stroke={BG} strokeWidth={4} strokeDasharray="7 9" strokeDashoffset={-16 * 24 * t} />{[0, 1, 2, 3, 4].map((i) => { const u = (6 * t + i / 5) % 1, d = i % 2 ? 1 : -1; return <circle key={i} cx={1600 + d * 34 * u} cy={782 - 60 * u * (1 - u)} r={4 * Math.sin(Math.PI * u)} fill={O} />; })}
        {/* menara */}
        <g fill="none" stroke={K} strokeLinecap="round" strokeLinejoin="round"><path d={lat} strokeWidth={3.800} /><path d={`M${TX - 26} ${TT + 40}L${TX - 124} ${TB + 14}M${TX + 26} ${TT + 40}L${TX + 124} ${TB + 14}`} strokeWidth={9} /><path d={`M${TX - 8} ${TT + 40}L${TX - 40} ${TB}M${TX + 8} ${TT + 40}L${TX + 40} ${TB}`} strokeWidth={3} />
          <path d={`M${TX - 62} ${TT + 96}H${TX + 62}M${TX - 62} ${TT + 96}V${TT + 70}M${TX + 62} ${TT + 96}V${TT + 70}M${TX - 66} ${TT + 70}H${TX + 66}`} strokeWidth={5} />
          <path d={`M${TX} ${TT + 30 + stroke}V${TB - 40 + stroke}`} strokeWidth={5} stroke={O} /><rect x={TX - 15} y={TB - 52} width={30} height={66} fill={BG} strokeWidth={5} /><path d={`M${TX - 24} ${TB - 40 + stroke}H${TX + 24}`} strokeWidth={8} stroke={O} /></g>
        {/* roda + ekor */}
        <g transform={`translate(${TX} ${TT}) rotate(${yaw})`} stroke={K} strokeLinejoin="round" strokeLinecap="round">
          <path d="M0 -4L250 -20M0 6L250 -6" strokeWidth={5} fill="none" /><path d="M236 -78L372 -96L346 -12L372 66L236 48L252 -14Z" fill={O} strokeWidth={5.500} /><path d="M262 -60L346 -72M266 -36L336 -42M268 12L338 18M262 32L346 42" strokeWidth={3} fill="none" />
          <g transform="scale(0.93 1)"><g transform={`rotate(${rot})`}>{Array.from({length: 18}, (_, i) => <g key={i} transform={`rotate(${i * 20})`}><path d="M-9 -66L-26 -204Q0 -216 24 -202L9 -66Z" fill={i % 6 === 0 ? O : BG} strokeWidth={4.500} /><path d="M2 -76L10 -196" strokeWidth={2.400} fill="none" /></g>)}<circle r={132} fill="none" strokeWidth={4.500} /><circle r={66} fill="none" strokeWidth={4.500} />{Array.from({length: 6}, (_, i) => <path key={i} d="M0 0V-132" strokeWidth={4} transform={`rotate(${i * 60 + 10})`} />)}<circle r={24} fill={BG} strokeWidth={5.500} /><circle r={8} fill={K} /></g></g>
        </g>
        {/* rumput + batu */}
        <g stroke={K} fill="none" strokeLinecap="round">{GR.map((g, i) => { const s = 9 * wave(t, 3, -g.x / 700 + g.p * 0.1) + 5; return <path key={i} d={`M${g.x} ${g.y}Q${g.x + s * 0.2} ${g.y - g.h * 0.6} ${g.x + s} ${g.y - g.h}M${g.x + 5} ${g.y}Q${g.x + 9 + s * 0.2} ${g.y - g.h * 0.5} ${g.x + 15 + s} ${g.y - g.h * 0.75}M${g.x - 5} ${g.y}Q${g.x - 8} ${g.y - g.h * 0.4} ${g.x - 9 + s * 0.6} ${g.y - g.h * 0.66}`} strokeWidth={3.200} />; })}<path d="M700 980C710 950 770 946 790 976C800 990 690 996 700 980ZM780 990C790 972 830 972 838 990" strokeWidth={4.500} fill={BG} /></g>
        {/* angin */}
        {[0, 1, 2].map((i) => { const y = 230 + i * 130; return <path key={i} d={`M${640 + i * 50} ${y}C${760} ${y - 24} ${860} ${y + 20} ${960 + i * 20} ${y - 6}`} stroke={O} strokeWidth={5} fill="none" strokeLinecap="round" pathLength={100} strokeDasharray="34 166" strokeDashoffset={-200 * ((3 * t + i / 3) % 1) + 40} />; })}
      </svg>
    </AbsoluteFill>
  );
};
