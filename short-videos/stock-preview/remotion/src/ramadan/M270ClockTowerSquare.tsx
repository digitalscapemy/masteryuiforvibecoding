import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Menara jam Uthmaniyah gaya risograph dua warna: jarum berpusing, kawan merpati mengelilingi menara di hadapan dan belakang. */
const X = 1270, PK = '#ff5a7a', BL = '#2a3fa8', YE = '#ffc83d', PA = '#fbf3e6';
const rn = mulberry32(16);
const BIRD = Array.from({length: 26}, () => ({p: rn(), r: 330 + rn() * 260, y: 180 + rn() * 260, s: 0.7 + rn() * 0.7, k: 7 + Math.floor(rn() * 4), n: 1 + Math.floor(rn() * 2)}));
const HOUSE = Array.from({length: 15}, (_, i) => ({x: i * 138 - 30, w: 126 + rn() * 26, h: 110 + rn() * 170, r: rn() > 0.5}));

export const M270ClockTowerSquare: React.FC = () => {
  const t = useT();
  const birds = BIRD.map((b, i) => { const a = TAU * (b.n * t + b.p), d = Math.sin(a); return {i, x: X + b.r * Math.cos(a), y: b.y + d * 70 + wave(t, 2, b.p) * 14, d, s: b.s * (1 + 0.3 * d), dir: Math.sin(a) > 0 ? 1 : -1, f: wave(t, b.k, b.p), v: -Math.sin(a)}; });
  const Bird = ({b}: {b: (typeof birds)[0]}) => <g transform={`translate(${b.x} ${b.y}) scale(${b.v > 0 ? b.s : -b.s} ${b.s})`} style={{mixBlendMode: 'multiply'}}><path d={`M-34 6C-20 -8 6 -10 22 -4C30 -10 40 -8 44 0L54 4L42 8C30 16 0 16 -14 10L-44 18L-36 6Z`} fill={BL} /><path d={`M8 -4C-4 ${-30 * b.f - 8} -24 ${-52 * b.f} -40 ${-54 * b.f}C-34 ${-24 * b.f} -22 4 -8 6Z`} fill={PK} /></g>;
  const L = {bk: birds.filter((b) => b.d < 0), fr: birds.filter((b) => b.d >= 0)};
  const arch = (x: number, y: number, w: number, h: number) => `M${x - w} ${y}V${y - h}C${x - w} ${y - h - w * 0.9} ${x - w * 0.3} ${y - h - w} ${x} ${y - h - w * 1.6}C${x + w * 0.3} ${y - h - w} ${x + w} ${y - h - w * 0.9} ${x + w} ${y - h}V${y}Z`;
  return (
    <AbsoluteFill style={{background: PA}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="ht" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="7" cy="7" r="4.6" fill={PK} /></pattern>
          <pattern id="ht2" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="6" cy="6" r="3" fill={PK} /></pattern>
          <pattern id="hb" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(60)"><circle cx="5.5" cy="5.500" r="3.4" fill={BL} /></pattern>
          <pattern id="hb2" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="10" height="4" fill={BL} /></pattern>
          <linearGradient id="fd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={PA} stopOpacity="1" /><stop offset="1" stopColor={PA} stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill={PA} />
        <rect y={300} width={W} height={560} fill="url(#ht2)" /><rect y={298} width={W} height={420} fill="url(#fd)" /><circle cx={X} cy={430} r={420 + wave(t, 1) * 10} fill={YE} /><circle cx={X} cy={430} r={420 + wave(t, 1) * 10} fill="url(#ht2)" opacity={0.55} />
        {/* awan */}
        {[[240, 250, 1.1, 0], [1700, 170, 0.9, 0.4], [640, 150, 0.7, 0.7]].map(([x, y, s, p], i) => <g key={i} transform={`translate(${x + wave(t, 1, p) * 34} ${y}) scale(${s})`}><path d="M-150 30C-160 0 -110 -20 -80 -4C-60 -60 20 -60 40 -14C70 -40 130 -20 126 14C156 14 160 34 144 40H-136Z" fill={PA} stroke={BL} strokeWidth={5} /><path d="M-136 40C-60 24 60 24 144 40Z" fill="url(#hb2)" /></g>)}
        {L.bk.map((b) => <Bird key={b.i} b={b} />)}
        {/* rumah belakang */}
        <g style={{mixBlendMode: 'multiply'}}>{HOUSE.map((h, i) => <g key={i}><rect x={h.x} y={880 - h.h} width={h.w} height={h.h} fill={h.r ? PK : '#ff9fb0'} />{h.r ? <path d={`M${h.x - 10} ${880 - h.h}L${h.x + h.w / 2} ${830 - h.h}L${h.x + h.w + 10} ${880 - h.h}Z`} fill={BL} /> : <rect x={h.x - 6} y={866 - h.h} width={h.w + 12} height={14} fill={BL} />}{[0, 1].map((c) => [0, 1].map((r) => <path key={`${c}${r}`} d={arch(h.x + h.w * (0.3 + c * 0.4), 850 - h.h + 84 + r * 78, 13, 26)} fill={(i + c + r) % 3 ? BL : YE} />))}</g>)}</g>
        <g transform="translate(7 -5)" opacity={0.6} style={{mixBlendMode: 'multiply'}}>{HOUSE.map((h, i) => i % 2 ? <rect key={i} x={h.x} y={880 - h.h} width={h.w * 0.4} height={h.h} fill="url(#hb2)" opacity={0.5} /> : null)}</g>
        {/* menara */}
        <g>
          <path d={`M${X - 170} 930V880H${X + 170}V930ZM${X - 140} 880V850H${X + 140}V880Z`} fill={PA} stroke={BL} strokeWidth={6} />
          <path d={`M${X - 112} 850L${X - 100} 610H${X + 100}L${X + 112} 850Z`} fill={PA} stroke={BL} strokeWidth={6} /><path d={arch(X, 850, 42, 120)} fill={BL} /><path d={arch(X, 850, 28, 108)} fill={PK} />{[-76, 76].map((d) => <path key={d} d={arch(X + d, 780, 15, 60)} fill="url(#hb)" stroke={BL} strokeWidth={4} />)}
          <path d={`M${X - 122} 610H${X + 122}V584H${X - 122}Z`} fill={PK} stroke={BL} strokeWidth={6} />
          <path d={`M${X - 92} 584V390H${X + 92}V584Z`} fill={PA} stroke={BL} strokeWidth={6} /><path d={`M${X + 30} 584V390H${X + 92}V584ZM${X + 34} 850V610H${X + 100}L${X + 112} 850Z`} fill="url(#hb2)" opacity={0.75} />
          <circle cx={X + 5} cy={492} r={74} fill={PK} style={{mixBlendMode: 'multiply'}} /><circle cx={X} cy={487} r={70} fill={PA} stroke={BL} strokeWidth={8} />{Array.from({length: 12}, (_, i) => <rect key={i} x={X - 3} y={427} width={6} height={i % 3 ? 10 : 18} fill={BL} transform={`rotate(${i * 30} ${X} 487)`} />)}
          <g transform={`rotate(${t * 360} ${X} 487)`}><path d={`M${X - 5} 498V434H${X + 5}V498Z`} fill={PK} /></g><g transform={`rotate(118 ${X} 487)`}><path d={`M${X - 6} 496V450H${X + 6}V496Z`} fill={BL} /></g><circle cx={X} cy={487} r={8} fill={BL} />
          <path d={`M${X - 112} 390H${X + 112}V366H${X - 112}Z`} fill={PK} stroke={BL} strokeWidth={6} />{[-66, -22, 22, 66].map((d) => <path key={d} d={`M${X + d - 7} 366V282H${X + d + 7}V366Z`} fill={PA} stroke={BL} strokeWidth={5} />)}<circle cx={X} cy={330} r={15} fill={YE} stroke={BL} strokeWidth={5} /><path d={`M${X - 92} 282H${X + 92}V262H${X - 92}Z`} fill={PA} stroke={BL} strokeWidth={6} />
          <path d={`M${X - 84} 262C${X - 92} 190 ${X - 30} 172 ${X} 112C${X + 30} 172 ${X + 92} 190 ${X + 84} 262Z`} fill={PK} stroke={BL} strokeWidth={6} /><path d={`M${X + 6} 126C${X + 34} 176 ${X + 88} 194 ${X + 80} 260H${X + 34}C${X + 40} 210 ${X + 26} 170 ${X + 6} 126Z`} fill="url(#hb)" /><path d={`M${X} 112V78`} stroke={BL} strokeWidth={7} /><path d={`M${X + 9} 34A20 20 0 1 0 ${X + 9} 68A15 15 0 1 1 ${X + 9} 34Z`} fill={BL} />
        </g>
        {/* dataran */}
        <path d="M0 928H1920V1080H0Z" fill={YE} /><path d="M0 928H1920V1080H0Z" fill="url(#ht)" opacity={0.55} /><path d="M0 928H1920" stroke={BL} strokeWidth={6} />{Array.from({length: 17}, (_, i) => <path key={i} d={`M${X + (i - 8) * 90} 930L${X + (i - 8) * 260} 1080`} stroke={BL} strokeWidth={3} />)}<path d="M0 966H1920M0 1018H1920" stroke={BL} strokeWidth={3} />
        {[180, 420, 660].map((x, i) => <g key={x} transform={`translate(${x} 940)`}><path d="M0 0V-250" stroke={BL} strokeWidth={9} /><path d="M-24 -250H24L16 -300H-16Z" fill={YE} stroke={BL} strokeWidth={5} /><path d="M-22 -300L0 -330L22 -300Z" fill={BL} /><circle cy={-276} r={64} fill={YE} opacity={0.4 + 0.15 * wave(t, 2, i * 0.3)} style={{mixBlendMode: 'multiply'}} /><path d="M-22 0H22V-14H-22Z" fill={BL} /></g>)}
        {[[880, 1000], [980, 1030], [1560, 1012], [1680, 1040], [770, 1046]].map(([x, y], i) => { const pk = Math.max(0, wave(t, 3, i * 0.21)) * 26; return <g key={i} transform={`translate(${x} ${y}) scale(${i % 2 ? -1.15 : 1.15} 1.15)`}><path d="M-6 0V-14M6 0V-14" stroke={PK} strokeWidth={4} /><path d="M-46 -20C-30 -44 6 -46 20 -30C22 -16 6 -8 -12 -10L-50 -8Z" fill={BL} /><g transform={`rotate(${pk} 10 -30)`}><path d="M6 -26C10 -44 14 -60 28 -60C40 -58 38 -46 48 -44C38 -40 32 -30 20 -22Z" fill={BL} /><circle cx={29} cy={-51} r={3} fill={PA} /></g></g>; })}
        {L.fr.map((b) => <Bird key={b.i} b={b} />)}
      </svg>
    </AbsoluteFill>
  );
};
