import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kartun dakwat 1930-an: mesin taip pejabat menaip sendiri tanpa sesiapa, kekunci melompat, gelongsor bergerak dan kertas naik. */
const K = '#1b1714', C = '#f3e7c9', R = '#c8402c', G = '#8d8470', r = mulberry32(325);
const SPK = Array.from({length: 130}, () => ({x: r() * W, y: r() * H, s: 1 + r() * 2.6}));
export const W325LonelyTypewriter: React.FC = () => {
  const t = useT(), LN = 3, q = (t * LN) % 1, car = q < 0.8 ? q / 0.8 : 1 - ((q - 0.8) / 0.2) ** 0.6 * 1, hop = Math.abs(Math.sin(TAU * t * 9)), sq = 1 + 0.035 * wave(t, 18), cx = 190 - car * 380;
  const rows = Math.floor(t * LN), pap = (rows + (q > 0.8 ? (q - 0.8) / 0.2 : 0)) * 46, all = t > 0.94 ? 1 - (t - 0.94) / 0.06 : 1;
  const jit = 1.2 * wave(t, 30);
  return (
    <AbsoluteFill style={{background: C}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="v325" cx=".6" cy=".48" r=".78"><stop offset="0" stopColor="#fbf3da" /><stop offset=".6" stopColor="#efe0bc" /><stop offset="1" stopColor="#c2ad80" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#v325)" />
      <g transform="translate(1240 560)" opacity={0.5}>{Array.from({length: 24}, (_, i) => <path key={i} d="M0 -470L22 -1500H-22Z" fill="#dcc795" transform={`rotate(${i * 15 + t * 15})`} />)}</g>
      <path d="M-10 860C400 846 1500 850 1930 862V1090H-10Z" fill={G} /><path d="M-10 860C400 846 1500 850 1930 862" stroke={K} strokeWidth={10} fill="none" />{[920, 985, 1045].map((y, i) => <path key={y} d={`M${60 + i * 90} ${y}C600 ${y - 12} 1200 ${y + 10} ${1850 - i * 60} ${y}`} stroke={K} strokeWidth={4} opacity={0.35} fill="none" />)}
      <ellipse cx={1240} cy={900} rx={500} ry={34} fill={K} opacity={0.45} />
      <g transform={`translate(1240 ${890 - hop * 7 + jit * 0.3}) scale(${1 / sq} ${sq})`} stroke={K} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round">
        {/* gelongsor + kertas */}
        <g transform={`translate(${cx} -470)`}><g transform={`translate(0 ${-pap * all})`}><path d="M-170 40V-230C-172 -250 -160 -256 -120 -252C-40 -262 60 -246 170 -256V40Z" fill="#fffdf2" />{Array.from({length: 4}, (_, i) => i <= rows || all < 1 ? <path key={i} d={`M-130 ${i * 46 - 6}H${i < rows ? 130 : -130 + Math.max(0.02, Math.min(1, q / 0.8)) * 260}`} strokeWidth={9} strokeDasharray="26 18" opacity={i <= rows ? all : 0} /> : null)}{[-200, -154, -108, -62].map((y, i) => <path key={y} d={`M-130 ${y}H${[120, 90, 126, 60][i]}`} strokeWidth={9} strokeDasharray="26 18" opacity={0.85} />)}</g>
          <rect x={-300} y={10} width={600} height={70} rx={35} fill="#4a443b" /><path d="M-270 28H200" stroke="#a79d86" strokeWidth={8} /><rect x={-344} y={-6} width={50} height={102} rx={16} fill={R} /><rect x={294} y={-6} width={50} height={102} rx={16} fill={R} /><path d={`M-344 20C-420 10 -440 -30 -430 -70`} fill="none" strokeWidth={16} /><circle cx={-430} cy={-78} r={20} fill={R} /></g>
        {/* badan */}
        <path d="M-380 -20C-400 -120 -340 -210 -290 -270C-260 -380 -230 -400 -180 -400H180C230 -400 260 -380 290 -270C340 -210 400 -120 380 -20C370 10 -370 10 -380 -20Z" fill={R} /><path d="M-340 -40C-346 -120 -300 -190 -262 -240" stroke="#f59b80" strokeWidth={14} fill="none" /><path d="M-180 -390C-140 -300 140 -300 180 -390Z" fill={K} />
        {/* tukul taip */}
        {[-3, -2, -1, 0, 1, 2, 3].map((i) => { const f = Math.max(0, Math.sin(TAU * (t * 18 + i * 0.29))) ** 6; return <path key={i} d={`M${i * 26} -318L${i * 26 * (1 - f)} ${-336 - f * 90}`} stroke={f > 0.3 ? '#fff6dd' : '#a79d86'} strokeWidth={7} />; })}
        <rect x={-120} y={-300} width={240} height={30} rx={12} fill={C} />
        {/* kekunci melompat */}
        {[0, 1, 2].map((y) => Array.from({length: 8 - (y % 2)}, (_, x) => { const h = Math.max(0, wave(t, 9, x * 0.31 + y * 0.43)) ** 4 * 34, X = (x - (7 - (y % 2)) / 2) * (68 + y * 8), Y = -218 + y * 66; return <g key={`${y}${x}`}><path d={`M${X} ${Y + 20}V${Y - h}`} strokeWidth={9} /><ellipse cx={X} cy={Y - h} rx={27} ry={19} fill={(x + y) % 5 ? '#fff6dd' : '#e9b64a'} strokeWidth={8} /><path d={`M${X - 10} ${Y - h - 4}h14`} strokeWidth={4} opacity={0.5} /></g>; }))}
        <rect x={-190} y={-40 + 8 * hop} width={380} height={34} rx={17} fill="#fff6dd" />
        {[-310, 310].map((x) => <path key={x} d={`M${x - 40} -6C${x - 46} 26 ${x + 46} 26 ${x + 40} -6Z`} fill={K} />)}
      </g>
      {/* garisan bunyi */}
      {[[-1, 700], [1, 1790]].map(([s, x]) => [0, 1, 2].map((i) => { const a = Math.max(0, wave(t, 9, i * 0.12)); return <path key={`${s}${i}`} d={`M${x} ${420 + i * 70}l${s * (40 + a * 40)} ${(i - 1) * 24}`} stroke={K} strokeWidth={10} strokeLinecap="round" opacity={0.3 + 0.7 * a} />; }))}
      {/* kerusi kosong kecil di kiri */}
      <g transform={`translate(400 880) rotate(${3 * wave(t, 2)})`} stroke={K} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round"><path d="M0 0V-110M-70 4C-50 -26 50 -26 70 4" fill="none" /><path d="M-86 -112H86C92 -140 -92 -140 -86 -112Z" fill={G} /><path d="M-70 -136C-96 -190 -92 -250 -84 -290C-70 -304 -46 -300 -40 -288C-46 -240 -50 -190 -36 -136Z" fill={G} />{[-76, 76].map((x) => <circle key={x} cx={x} cy={10} r={12} fill={K} />)}</g>
      {SPK.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill={K} opacity={0.12} />)}
    </svg></AbsoluteFill>
  );
};
