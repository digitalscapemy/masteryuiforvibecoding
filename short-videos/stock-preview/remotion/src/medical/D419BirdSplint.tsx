import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Cetakan linocut: burung kecil bersayap berbalut atas dahan, kepala menoleh, daun berguguran. Ruang teks kanan. */
const K = '#1d1a1a', C = '#f4ead6', RD = '#c23b2a';
const CUTS = (() => { const r = mulberry32(5); return Array.from({length: 520}, () => { const x = r() * W, y = r() * H, a = Math.atan2(y - 520, x - 700) + Math.PI / 2; return {x, y, a, l: 16 + r() * 50, w: 2 + r() * 4, d: Math.hypot(x - 700, y - 520)}; }).filter((q) => q.d > 430); })();
const gou = (x: number, y: number, a: number, l: number, w: number) => { const c = Math.cos(a), s = Math.sin(a), p = (u: number, v: number) => `${(x + u * c - v * s).toFixed(1)} ${(y + u * s + v * c).toFixed(1)}`; return `M${p(-l / 2, 0)}Q${p(0, -w)} ${p(l / 2, 0)}Q${p(0, w)} ${p(-l / 2, 0)}Z`; };
const BG = CUTS.map((q) => gou(q.x, q.y, q.a, q.l, q.w)).join('');
const BARK = (() => { const r = mulberry32(9); let d = ''; for (let i = 0; i < 120; i++) { const x = r() * 1500; d += gou(x, 846 + Math.sin(x / 220) * 22 + (r() - 0.5) * 46, 0.05 + Math.cos(x / 220) * 0.1, 30 + r() * 60, 2.5); } return d; })();
const FEA = (() => { const r = mulberry32(11); let d = ''; for (let j = 0; j < 7; j++) for (let i = 0; i < 9; i++) d += gou(-120 + i * 34 + (j % 2) * 17, -20 + j * 34 + (r() - 0.5) * 8, 1.1, 24, 5); return d; })();
const Leaf: React.FC<{c?: string}> = ({c = RD}) => <g><path d="M0 0C-44 -30 -46 -104 0 -146C46 -104 44 -30 0 0Z" fill={c} stroke={K} strokeWidth={5} /><path d="M0 -4V-128M0 -36L-24 -60M0 -36L24 -60M0 -70L-22 -94M0 -70L22 -94" stroke={C} strokeWidth={5} strokeLinecap="round" /></g>;
export const D419BirdSplint: React.FC = () => {
  const t = useT(), look = Math.sin(TAU * t) + 0.5 * Math.sin(TAU * 3 * t), hx = look * 5, hop = Math.abs(wave(t, 2)) * 2, bl = 1 - Math.min(1, pulse(t, 0.4, 0.01) + pulse(t, 0.9, 0.01)), br = 1 + 0.012 * wave(t, 5);
  return (
    <AbsoluteFill style={{background: C}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <rect x={40} y={40} width={W - 80} height={H - 80} fill={K} /><path d={BG} fill={C} opacity={0.9} />
      <circle cx={700} cy={500} r={416} fill={RD} /><circle cx={700} cy={500} r={416} fill="none" stroke={C} strokeWidth={10} />
      {Array.from({length: 60}, (_, i) => { const a = (i / 60) * TAU + (t * TAU) / 60 * 2; return <path key={i} d={gou(700 + Math.cos(a) * 380, 500 + Math.sin(a) * 380, a, 40 + (i % 3) * 14, 5)} fill={C} />; })}
      {/* dahan */}
      <path d="M40 868C240 800 420 850 640 836C860 822 1040 862 1240 812C1340 790 1420 750 1500 690L1514 712C1440 790 1340 840 1240 866C1040 912 860 880 640 896C420 910 240 868 40 930Z" fill={K} stroke={C} strokeWidth={9} /><path d="M980 846C1060 780 1100 720 1110 640L1130 646C1130 730 1100 800 1040 858Z" fill={K} stroke={C} strokeWidth={7} /><path d={BARK} fill={C} transform="translate(0 20)" clipPath="url(#bk)" /><defs><clipPath id="bk"><path d="M40 880C240 814 420 864 640 850C860 836 1040 876 1240 826C1340 800 1420 760 1500 700L1504 706C1440 780 1340 830 1240 854C1040 900 860 868 640 884C420 898 240 856 40 916Z" /></clipPath></defs>
      {[[1500, 700, 60, 0], [1420, 770, 110, 0.2], [1118, 650, 0, 0.4], [1090, 730, -60, 0.6], [240, 838, -30, 0.1], [170, 880, 200, 0.5], [1290, 820, 24, 0.7]].map(([x, y, r, p], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r + wave(t, 2, p) * 7}) scale(${i > 3 && i < 6 ? 0.8 : 1})`}><Leaf c={i % 2 ? C : RD} />{i % 2 ? <path d="M0 -4V-128M0 -36L-24 -60M0 -36L24 -60M0 -70L-22 -94M0 -70L22 -94" stroke={K} strokeWidth={5} strokeLinecap="round" /> : null}</g>)}
      {/* burung */}
      <g transform={`translate(700 ${640 - hop}) scale(1.18)`}>
        <path d="M-30 150V196M36 150V196" stroke={C} strokeWidth={15} strokeLinecap="round" /><path d="M-30 150V196M36 150V196M-54 200H-8M12 200H60" stroke={K} strokeWidth={8} strokeLinecap="round" />
        <path d="M120 70L330 150L316 176L300 172L292 196L100 150Z" fill={K} stroke={C} strokeWidth={8} strokeLinejoin="round" /><path d="M150 100L290 156M140 124L270 172" stroke={C} strokeWidth={6} strokeLinecap="round" />
        <g transform={`scale(${br})`}><path d="M-160 -20C-170 90 -90 170 20 168C120 164 190 110 180 60C160 -10 100 -110 -20 -130C-110 -130 -156 -90 -160 -20Z" fill={C} stroke={K} strokeWidth={9} /><path d="M-150 0C-150 90 -80 158 10 158C-10 100 -60 30 -150 0Z" fill={RD} />{Array.from({length: 14}, (_, i) => <path key={i} d={gou(-120 + (i % 5) * 26, 40 + Math.floor(i / 5) * 34 + (i % 5) * 9, 0.9, 24, 5)} fill={C} />)}
          <path d="M-60 -40C10 -90 130 -40 210 86C120 118 20 120 -30 70C-60 40 -80 0 -60 -40Z" fill={K} stroke={C} strokeWidth={7} /><g clipPath="url(#wg)"><path d={FEA} fill={C} transform="translate(40 -20)" /></g><defs><clipPath id="wg"><path d="M-54 -34C10 -80 124 -34 198 82C120 110 22 112 -24 66C-52 38 -72 2 -54 -34Z" /></clipPath></defs>
          {/* balutan */}
          <path d="M6 -78L74 -66L36 128L-34 112Z" fill={C} stroke={K} strokeWidth={7} strokeLinejoin="round" />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${2 - i * 7} ${-50 + i * 30}L${66 - i * 7} ${-60 + i * 34}`} stroke={K} strokeWidth={5} />)}<g transform="translate(20 24) rotate(-12)"><path d="M0 28C-40 -2 -26 -34 0 -14C26 -34 40 -2 0 28Z" fill={RD} stroke={K} strokeWidth={5} /></g></g>
        <g transform={`translate(${-84 + hx} -140) rotate(${look * 7})`}><path d="M-86 10C-92 -70 -30 -110 30 -100C90 -90 116 -30 96 30C80 80 0 96 -50 70C-76 56 -86 36 -86 10Z" fill={C} stroke={K} strokeWidth={9} /><path d="M-70 -34C-46 -90 30 -108 74 -66C96 -40 100 0 92 28C60 0 40 -30 -10 -36C-36 -40 -56 -40 -70 -34Z" fill={K} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={gou(-20 + i * 24, -72 + i * 10, 0.4, 26, 5)} fill={C} />)}<path d="M-84 -10L-150 14L-82 34Z" fill={RD} stroke={K} strokeWidth={7} strokeLinejoin="round" /><path d="M-86 13H-140" stroke={K} strokeWidth={4} /><g transform={`translate(-30 2) scale(1 ${Math.max(0.1, bl)})`}><circle r={18} fill={K} /><circle cx={-6} cy={-6} r={6} fill={C} /></g></g>
      </g>
      {Array.from({length: 9}, (_, i) => { const r = mulberry32(i + 20), u = (r() + t) % 1, x = 1240 + r() * 560; return <g key={i} transform={`translate(${x + wave(t, 2, r()) * 60} ${90 + u * 900}) rotate(${u * 360 + r() * 360}) scale(${(0.35 + r() * 0.2) * Math.min(1, u * 9, (1 - u) * 9)})`}><Leaf c={i % 3 ? RD : C} /></g>; })}
      <rect x={40} y={40} width={W - 80} height={H - 80} fill="none" stroke={C} strokeWidth={6} /><rect x={20} y={20} width={W - 40} height={H - 40} fill="none" stroke={C} strokeWidth={40} />
    </svg></AbsoluteFill>
  );
};
