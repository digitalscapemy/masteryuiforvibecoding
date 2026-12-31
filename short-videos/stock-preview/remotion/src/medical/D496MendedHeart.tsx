import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Kartun rata kanak-kanak: hati retak bertampal plaster melantun di atas bukit kecil, bintang dan awan berayun. Ruang teks kanan. */
const HT = 'M0 178C-250 20 -216 -168 -92 -170C-36 -170 -6 -134 0 -100C6 -134 36 -170 92 -170C216 -168 250 20 0 178Z';
const Pl: React.FC<{x: number; y: number; a: number; s?: number; c?: string}> = ({x, y, a, s = 1, c = '#ffd7a3'}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><rect x={-88} y={-27} width={176} height={54} rx={27} fill="#7d1c2d" opacity={0.25} transform="translate(4 8)" /><rect x={-88} y={-27} width={176} height={54} rx={27} fill={c} /><rect x={-31} y={-27} width={62} height={54} fill="#fff1d9" />{[-14, 0, 14].map((p) => [-11, 11].map((q) => <circle key={`${p}${q}`} cx={p} cy={q} r={3.6} fill="#d99f62" />))}{[-68, -50, 50, 68].map((p) => <circle key={p} cx={p} r={3.6} fill="#d99f62" />)}</g>;
export const D496MendedHeart: React.FC = () => {
  const t = useT(), u = (t * 5) % 1, j = 4 * u * (1 - u), sq = Math.max(0, 1 - Math.min(u, 1 - u) / 0.13) ** 1.5, y = 604 - j * 150, sx = 1 + sq * 0.17 - j * 0.03, sy = 1 - sq * 0.17 + j * 0.03, r = 5 * wave(t, 1) + 3 * wave(t, 2, 0.2);
  const star = (x: number, Y: number, s: number, k: number) => <path key={k} transform={`translate(${x} ${Y + wave(t, 1, k * 0.2) * 14}) rotate(${wave(t, 1, k * 0.31) * 24}) scale(${s * (1 + 0.17 * wave(t, 3, k * 0.27))})`} d="M0 -34C6 -34 10 -14 14 -11C18 -8 36 -10 37 -5C38 1 20 9 18 14C17 19 26 34 21 37C16 40 5 25 0 25C-5 25 -16 40 -21 37C-26 34 -17 19 -18 14C-20 9 -38 1 -37 -5C-36 -10 -18 -8 -14 -11C-10 -14 -6 -34 0 -34Z" fill="#ffd45e" />;
  const cl = (p: number, Y: number, s: number, k: number) => <g key={k} transform={`translate(${((p + t) % 1) * (W + 700) - 350} ${Y}) scale(${s})`} fill="#fff"><path d="M-150 34C-196 34 -196 -26 -146 -26C-140 -84 -56 -92 -38 -48C-14 -84 58 -72 58 -26C112 -44 146 34 96 34Z" opacity={0.9} /></g>;
  return (
    <AbsoluteFill style={{background: '#b9cde0'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <circle cx={620} cy={500} r={560} fill="#c9d9e8" /><circle cx={620} cy={500} r={410} fill="#d8e5f0" />{cl(0.08, 190, 1.15, 1)}{cl(0.52, 130, 0.8, 2)}{cl(0.76, 330, 0.95, 3)}
      <path d="M0 860C420 700 980 760 1920 900V1080H0Z" fill="#8fa9c2" /><path d="M-20 1100C60 850 320 772 620 776C930 780 1210 890 1330 1100Z" fill="#6f8fae" /><path d="M120 900C240 820 420 786 620 790" stroke="#8fabc6" strokeWidth={15} fill="none" strokeLinecap="round" /><path d="M900 1100C1160 960 1560 930 1940 990V1100Z" fill="#587a9b" />
      {[[330, 850], [880, 830], [1130, 950], [1480, 985], [1740, 1000], [190, 950]].map(([x, Y], i) => <g key={i} transform={`translate(${x} ${Y}) rotate(${wave(t, 2, i * 0.2) * 7})`}><path d="M0 34V-26" stroke="#3f6282" strokeWidth={7} strokeLinecap="round" /><path d="M0 10C-26 8 -32 -8 -30 -20C-10 -18 0 -4 0 10Z" fill="#3f6282" />{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Math.cos((a * TAU) / 360) * 14} cy={-40 + Math.sin((a * TAU) / 360) * 14} r={11} fill={i % 2 ? '#ff9c9c' : '#fff'} />)}<circle cy={-40} r={9} fill="#ffd45e" /></g>)}
      {star(190, 330, 1.4, 0)}{star(320, 640, 0.9, 1)}{star(980, 250, 1.3, 2)}{star(1070, 560, 1, 3)}{star(620, 110, 0.85, 4)}{star(150, 690, 0.75, 5)}
      <ellipse cx={620} cy={806} rx={190 - j * 74} ry={23 - j * 8} fill="#36567a" opacity={0.42 - j * 0.16} />
      <g transform={`translate(620 ${y + 186}) scale(${sx} ${sy}) rotate(${r * j}) translate(0 -178) scale(1.12)`}>
        <path d={HT} fill="#b3203a" transform="translate(9 10)" /><path d={HT} fill="#ee3d50" /><path d="M-150 -92C-140 -132 -112 -142 -86 -140" stroke="#ff9aa0" strokeWidth={21} fill="none" strokeLinecap="round" /><circle cx={-160} cy={-52} r={10} fill="#ff9aa0" />
        <path d="M0 -100L-26 -58L16 -22L-20 24L18 66L-6 112" stroke="#8e1429" strokeWidth={13} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d="M16 -22L52 -30M-20 24L-58 34" stroke="#8e1429" strokeWidth={9} strokeLinecap="round" />
        <Pl x={4} y={-34} a={-24} s={1.05} /><Pl x={-4} y={56} a={22} s={0.92} c="#ffe28a" />
      </g>
      {[0, 1, 2].map((i) => { const v = (t * 5 + i / 3) % 1; return <path key={i} transform={`translate(${430 + i * 190 + (i - 1) * v * 60} ${450 - v * 190}) scale(${0.12 + 0.09 * v})`} d={HT} fill="#ff8c96" opacity={Math.sin(Math.PI * v) * 0.9} />; })}
    </svg></AbsoluteFill>
  );
};
