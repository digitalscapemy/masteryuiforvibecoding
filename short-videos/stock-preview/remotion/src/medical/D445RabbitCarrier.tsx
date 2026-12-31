import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

/** Komik garis tebal: arnab menjenguk dari bakul pembawa haiwan, hidung bergerak, pintu berayun. Ruang teks kanan. */
const N = '#1c2250';
export const D445RabbitCarrier: React.FC = () => {
  const t = useT(), pk = wave(t, 1), nx = 30 + pk * 34, ny = wave(t, 2, 0.1) * 6, ns = wave(t, 16) * 3, e1 = wave(t, 2) * 7 + pulse(t, 0.4, 0.02) * 22, e2 = wave(t, 2, 0.2) * 6, bl = 1 - Math.min(1, pulse(t, 0.18, 0.011) + pulse(t, 0.62, 0.011)), dr = 14 + 10 * wave(t, 1, 0.1), s = {stroke: N, strokeWidth: 13, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
  return (
    <AbsoluteFill style={{background: '#ff9fbc'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><pattern id="dt" width="46" height="46" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="23" cy="23" r="10" fill="#ff86aa" /></pattern><linearGradient id="fa" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" /><stop offset="0.7" stopColor="#fff" stopOpacity="0.1" /></linearGradient><mask id="mk"><rect width={W} height={840} fill="url(#fa)" /></mask><clipPath id="cv"><rect x={250} y={352} width={560} height={450} rx={70} /></clipPath></defs>
      <rect width={W} height={840} fill="url(#dt)" mask="url(#mk)" />
      {Array.from({length: 18}, (_, i) => { const a = (i / 18) * 360 + t * 20; return <path key={i} transform={`translate(560 540) rotate(${a})`} d="M0 -470L70 -1700H-70Z" fill="#ffc2d4" opacity={0.8} />; })}
      <path d="M0 850H1920V1080H0Z" fill="#ffe27a" /><path d="M0 850H1920" {...s} fill="none" /><path d="M0 930H280M420 990H980M1200 920H1500M1600 1010H1920" stroke="#f3bf3c" strokeWidth={13} strokeLinecap="round" />
      <ellipse cx={600} cy={938} rx={530} ry={34} fill="#d99a28" opacity={0.6} />
      {/* bakul */}
      <path d="M430 262C430 170 660 170 660 262" fill="none" stroke={N} strokeWidth={56} strokeLinecap="round" /><path d="M430 262C430 170 660 170 660 262" fill="none" stroke="#3fc4c0" strokeWidth={32} strokeLinecap="round" />
      <path d="M180 352C180 290 230 262 290 262H930C990 262 1030 300 1030 352V560H180Z" fill="#3fc4c0" {...s} /><path d="M180 560H1030V850C1030 900 1000 920 950 920H270C220 920 180 900 180 850Z" fill="#fff" {...s} /><path d="M840 270H930C990 262 1030 300 1030 352V554H840Z" fill="#2a9f9f" /><path d="M840 566H1023V850C1023 896 1000 913 950 913H840Z" fill="#d5dcf0" />
      <path d="M160 540H1050V586H160Z" fill="#ffcf3f" {...s} />{[232, 978].map((x) => <rect key={x} x={x - 28} y={516} width={56} height={94} rx={14} fill="#ff6f61" {...s} />)}{[0, 1, 2, 3].map((i) => <rect key={i} x={884} y={320 + i * 48} width={96} height={22} rx={11} fill={N} />)}{[0, 1, 2, 3].map((i) => <rect key={i} x={884} y={646 + i * 48} width={96} height={22} rx={11} fill={N} opacity={0.85} />)}
      <rect x={236} y={338} width={588} height={478} rx={84} fill="#ffcf3f" {...s} /><rect x={262} y={364} width={536} height={426} rx={64} fill="#2c2f63" stroke={N} strokeWidth={10} />
      <g clipPath="url(#cv)"><path d="M262 720C360 690 700 690 800 720V800H262Z" fill="#ffd9a8" />{Array.from({length: 13}, (_, i) => <path key={i} d={`M${280 + i * 42} 800l${(i % 3 - 1) * 24} -${60 + (i % 4) * 16}`} stroke="#e8a94c" strokeWidth={10} strokeLinecap="round" />)}</g>
      {/* arnab */}
      <g transform={`translate(${500 + nx} ${620 + ny})`}>
        <g transform={`rotate(${-13 - e2} -50 -120)`}><path d="M-84 -120C-122 -220 -120 -350 -78 -368C-34 -376 -20 -230 -26 -126Z" fill="#fff" {...s} /><path d="M-72 -150C-92 -230 -92 -310 -74 -326C-54 -318 -46 -230 -46 -152Z" fill="#ffb3c7" /></g>
        <g transform={`rotate(${15 + e1} 50 -120)`}><path d="M84 -120C122 -220 120 -350 78 -368C34 -376 20 -230 26 -126Z" fill="#fff" {...s} /><path d="M72 -150C92 -230 92 -310 74 -326C54 -318 46 -230 46 -152Z" fill="#ffb3c7" /></g>
        <path d="M-146 170C-160 110 -140 60 -100 40H110C150 60 170 110 156 170Z" fill="#fff" {...s} />
        <path d="M-150 -20C-150 -110 -80 -150 4 -150C90 -150 158 -110 156 -20C156 60 90 98 4 98C-84 98 -150 60 -150 -20Z" fill="#fff" {...s} /><path d="M90 -128C140 -100 152 -60 150 -18C150 40 110 78 60 90C120 40 130 -60 90 -128Z" fill="#dfe5f7" />
        <path d="M-150 -20C-150 -84 -114 -122 -66 -140C-50 -80 -70 -20 -110 34C-136 20 -150 0 -150 -20Z" fill="#c98b5e" /><path d="M-138 -40C-132 -84 -108 -110 -78 -126" stroke="#e3b088" strokeWidth={9} fill="none" strokeLinecap="round" />
        {[-66, 76].map((x) => <g key={x} transform={`translate(${x} -30) scale(1 ${Math.max(0.09, bl)})`}><ellipse rx={27} ry={33} fill={N} /><circle cx={9} cy={-12} r={11} fill="#fff" /><circle cx={-8} cy={12} r={5} fill="#fff" /></g>)}{[-104, 116].map((x) => <ellipse key={x} cx={x} cy={26} rx={24} ry={15} fill="#ff9fbc" />)}
        <g transform={`translate(6 ${22 + ns})`}><path d="M-22 -10H22C22 6 8 14 0 16C-8 14 -22 6 -22 -10Z" fill="#ff6f91" stroke={N} strokeWidth={8} strokeLinejoin="round" /><path d="M0 16V32M-28 34Q-12 52 0 32Q12 52 28 34" stroke={N} strokeWidth={8} fill="none" strokeLinecap="round" /></g><path d={`M-12 ${66 + ns * 0.4}H24V${88 + ns * 0.4}Q6 ${96 + ns * 0.4} -12 ${88 + ns * 0.4}Z`} fill="#fff" stroke={N} strokeWidth={7} strokeLinejoin="round" /><path d={`M6 ${66 + ns * 0.4}V${90 + ns * 0.4}`} stroke={N} strokeWidth={5} />
        {[-1, 1].map((q) => [0, 1].map((i) => <path key={`${q}${i}`} d={`M${6 + q * 56} ${34 + i * 16}L${6 + q * 118} ${26 + i * 28 + ns}`} stroke={N} strokeWidth={5} strokeLinecap="round" />))}
        {[-74, 60].map((x) => <g key={x}><path d={`M${x - 40} 176C${x - 48} 120 ${x + 48} 120 ${x + 40} 176C${x + 40} 206 ${x - 40} 206 ${x - 40} 176Z`} fill="#fff" {...s} /><path d={`M${x - 12} 184v14M${x + 12} 184v14`} stroke={N} strokeWidth={7} strokeLinecap="round" /></g>)}
      </g>
      <path d="M236 800C236 812 240 816 320 816H740C820 816 824 812 824 800V826H236Z" fill="#ffcf3f" /><path d="M250 790H810" stroke={N} strokeWidth={13} strokeLinecap="round" />
      {/* pintu jeriji */}
      <g transform={`translate(252 0) skewY(${-dr * 0.45}) scale(${-0.3 - dr * 0.006} 1)`}><rect x={0} y={380} width={540} height={400} rx={50} fill="none" stroke={N} strokeWidth={26} /><rect x={0} y={380} width={540} height={400} rx={50} fill="none" stroke="#c9d4f0" strokeWidth={9} />{[1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${i * 90} 380V780`} stroke={N} strokeWidth={26} />)}{[1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${i * 90} 384V776`} stroke="#c9d4f0" strokeWidth={9} />)}</g>
      {/* lobak */}
      <g transform={`translate(1200 880) rotate(${64 + wave(t, 1) * 3})`}><path d="M-34 -20C-44 60 -20 140 0 180C20 140 44 60 34 -20C20 -44 -20 -44 -34 -20Z" fill="#ff8a3a" {...s} /><path d="M-28 20H-6M10 60H26M-20 90H-4" stroke={N} strokeWidth={7} strokeLinecap="round" />{[-34, 0, 34].map((r) => <path key={r} transform={`translate(0 -34) rotate(${r})`} d="M0 0C-26 -24 -22 -80 0 -100C22 -80 26 -24 0 0Z" fill="#3fbf7a" {...s} strokeWidth={9} />)}</g>
      {[0, 1, 2].map((i) => { const u = (t * 2 + i / 3) % 1; return <path key={i} transform={`translate(${860 + i * 60 + wave(t, 2, i / 3) * 16} ${260 - u * 190}) scale(${1.25 * Math.sin(Math.PI * u)})`} d="M0 30C-46 -4 -28 -42 0 -18C28 -42 46 -4 0 30Z" fill="#ff4f6d" {...s} strokeWidth={9} />; })}
    </svg></AbsoluteFill>
  );
};
