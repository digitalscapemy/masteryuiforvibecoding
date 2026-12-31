import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Pandangan X-ray: barang di atas sawat; dalam sampul tersorok mata kail logam. */
const GAP = 720, SET = 3 * GAP;
const O = '#ef8a2c', G = '#3fa86a', B = '#2358b8', D = '#0f2f7a';
const fuzz = (() => { const r = mulberry32(131); return Array.from({length: 60}, () => [r() * W, r() * H, r()]); })();

const Bag: React.FC = () => (
  <g><path d="M-250 -150H250Q290 -150 290 -110V200Q290 240 250 240H-250Q-290 240 -290 200V-110Q-290 -150 -250 -150Z" fill={O} opacity={0.24} stroke={O} strokeWidth={9} /><path d="M-90 -150V-210Q-90 -232 -66 -232H66Q90 -232 90 -210V-150" fill="none" stroke={B} strokeWidth={17} opacity={0.75} /><path d="M-290 10H290" stroke={O} strokeWidth={7} opacity={0.6} />
    <rect x={-230} y={-90} width={270} height={180} rx={12} fill={G} opacity={0.34} stroke={G} strokeWidth={7} /><rect x={-210} y={-70} width={230} height={120} fill={B} opacity={0.3} />{Array.from({length: 18}, (_, i) => <rect key={i} x={-206 + (i % 6) * 38} y={-64 + Math.floor(i / 3) % 3 * 38} width={26} height={24} fill={B} opacity={0.35} />)}
    <path d="M90 -110C70 -20 70 90 96 200H170C196 90 196 -20 176 -110Z" fill={O} opacity={0.45} /><path d="M112 -110V-140H154V-110" stroke={G} strokeWidth={12} fill="none" opacity={0.7} /><circle cx={-160} cy={160} r={42} fill="none" stroke={B} strokeWidth={11} opacity={0.7} /><circle cx={-60} cy={160} r={42} fill="none" stroke={B} strokeWidth={11} opacity={0.7} /><path d="M-118 160H-102M-202 150L-250 120M-18 150L30 120" stroke={B} strokeWidth={9} opacity={0.7} /></g>
);
const Parcel: React.FC = () => (
  <g><path d="M-240 -120H240V220H-240Z" fill={O} opacity={0.3} stroke={O} strokeWidth={9} /><path d="M-240 -40H240M0 -120V-40" stroke={O} strokeWidth={26} opacity={0.35} />
    <path d="M-120 200C-190 130 -190 60 -120 40C-150 -20 -90 -60 -50 -30C-20 -70 40 -60 40 -10C110 -20 130 60 90 100C120 150 90 200 40 200Z" fill={O} opacity={0.42} /><circle cx={-60} cy={30} r={10} fill={B} opacity={0.8} /><circle cx={10} cy={30} r={10} fill={B} opacity={0.8} />{[[130, 60], [170, 130], [150, 190], [-190, 170]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><circle r={26} fill={G} opacity={0.35} /><circle r={26} fill="none" stroke={G} strokeWidth={6} opacity={0.8} /><circle r={8} fill={G} opacity={0.8} /></g>)}</g>
);
const Mail: React.FC<{hot: number}> = ({hot}) => (
  <g transform="translate(0 30)"><rect x={-300} y={-190} width={600} height={380} rx={16} fill={O} opacity={0.2} /><rect x={-300} y={-190} width={600} height={380} rx={16} fill="none" stroke={O} strokeWidth={10} /><path d="M-296 -184L0 50L296 -184M-296 184L-60 6M296 184L60 6" stroke={O} strokeWidth={9} fill="none" opacity={0.75} />{[0, 1, 2, 3].map((i) => <rect key={i} x={-200} y={-120 + i * 62} width={i === 3 ? 200 : 400} height={15} fill={O} opacity={0.35} />)}
    <g fill="none" strokeLinecap="round" transform="rotate(14)"><circle cx={96} cy={-130} r={27} stroke={D} strokeWidth={18} /><path d="M96 -100V60C96 190 -100 190 -100 60V10" stroke={D} strokeWidth={36} /><path d="M96 -100V60C96 190 -100 190 -100 60V10" stroke={B} strokeWidth={17} /><path d="M-134 40L-100 -50L-52 48Z" fill={D} stroke={D} strokeWidth={8} strokeLinejoin="round" /></g>
    <g opacity={hot} stroke="#e8203a" strokeWidth={11} fill="none"><path d="M-210 -150V-210H-150M170 -210H230V-150M230 160V220H170M-150 220H-210V160" /></g></g>
);

export const Y131BaggageXray: React.FC = () => {
  const t = useT();
  const items = Array.from({length: 6}, (_, i) => ({k: i % 3, x: -GAP * 2 + ((i * GAP + t * SET + GAP) % (SET * 2)) - 400})).sort((a, b) => a.x - b.x);
  return (
    <AbsoluteFill style={{background: '#eef5f2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f9fdfb" /><stop offset="1" stopColor="#d5e6e2" /></linearGradient><linearGradient id="bm" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#25c08c" stopOpacity="0" /><stop offset=".5" stopColor="#25c08c" stopOpacity=".32" /><stop offset="1" stopColor="#25c08c" stopOpacity="0" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 33}, (_, i) => <path key={i} d={`M${i * 60} 0V${H}`} stroke="#8fb5ae" strokeWidth={1.5} opacity={0.22} />)}{Array.from({length: 18}, (_, i) => <path key={i} d={`M0 ${i * 60}H${W}`} stroke="#8fb5ae" strokeWidth={1.5} opacity={0.22} />)}
        {fuzz.map(([x, y, p], i) => <rect key={i} x={x} y={y} width={3 + p * 40} height={2.5} fill="#5b8f86" opacity={0.12 + 0.1 * wave(t, 3, p)} />)}
        {/* sawat + penggelek */}
        <rect y={884} width={W} height={26} fill={B} opacity={0.4} /><rect y={884} width={W} height={6} fill={D} opacity={0.6} />
        {Array.from({length: 13}, (_, i) => <g key={i} transform={`translate(${i * 160} 962) rotate(${t * 360 * 4})`}><circle r={46} fill={B} opacity={0.2} /><circle r={46} fill="none" stroke={B} strokeWidth={8} opacity={0.6} /><circle r={12} fill={D} opacity={0.6} /><path d="M0 -40V-18M0 40V18M-40 0H-18M40 0H18" stroke={B} strokeWidth={7} opacity={0.55} /></g>)}
        {items.map((m, i) => { const hot = m.k === 1 ? Math.exp(-(((m.x - 1010) / 330) ** 4)) * (0.6 + 0.4 * wave(t, 12)) : 0; return <g key={i} transform={`translate(${m.x} ${m.k === 1 ? 660 : 642})`}>{m.k === 0 ? <Bag /> : m.k === 1 ? <Mail hot={hot} /> : <Parcel />}</g>; })}
        <g transform={`translate(${1010 + wave(t, 2) * 120} 0)`}><rect x={-150} width={300} height={H} fill="url(#bm)" /><path d={`M0 0V${H}`} stroke="#0f9d6c" strokeWidth={5} opacity={0.7} /></g>
        <rect width={W} height={70} fill="#143a4a" /><rect y={1040} width={W} height={40} fill="#143a4a" />{Array.from({length: 9}, (_, i) => <rect key={i} x={60 + i * 34} y={26} width={22} height={20} rx={4} fill={i < 5 + 3 * wave(t, 2) ? '#25c08c' : '#2b5a6a'} />)}<circle cx={1850} cy={36} r={13} fill="#e8203a" opacity={0.55 + 0.45 * wave(t, 5)} />
      </svg>
    </AbsoluteFill>
  );
};
