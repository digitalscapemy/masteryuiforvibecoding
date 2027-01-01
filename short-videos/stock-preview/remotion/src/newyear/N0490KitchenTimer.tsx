import React from 'react';
import {TAU, useT, wave} from '../lib';
import {cl, ez, fr, lerp, LG, mix, RG, Svg} from './N0401Kit';

/** Claymation labu pemasa: dail berpusing berundur ke tanda merah berlangkah (12 fps), kemudian berdering melompat dengan squash. Tekstur cap jari. */
export const N0490KitchenTimer: React.FC = () => {
  const t = fr(Math.floor(useT() * 120) / 120 + 0.3), run = cl((t - 0.02) / 0.5), rg = t > 0.53 && t < 0.86 ? 1 : 0, rew = ez(t, 0.88, 0.99), turn = lerp(150, 0, run) + 150 * rew, hp = rg ? fr((t - 0.53) / 0.0825) : 0, y = rg ? 190 * 4 * hp * (1 - hp) : 0, sq = rg ? (hp < 0.12 || hp > 0.88 ? 0.86 : 1.06) : 1 + 0.012 * wave(t, 6), rot = rg ? 9 * wave(t, 30) : 0, X = 1180, Y = 860;
  const seg = (u: number) => { const a = u * Math.PI - Math.PI / 2; return X + 330 * Math.sin(a); };
  const ribs = Array.from({length: 12}, (_, i) => ((i / 12 + turn / 360) % 1 + 1) % 1).map((u) => u * 2 - 0.5).filter((u) => u > -0.02 && u < 1.02);
  const fp = (x: number, yy: number, r: number, o = 0.055) => [1, 0.72, 0.45].map((k) => <ellipse key={`${x}${yy}${k}`} cx={x} cy={yy} rx={r * k} ry={r * 0.72 * k} fill="none" stroke="#000" strokeWidth={2.4} opacity={o} transform={`rotate(${x % 50} ${x} ${yy})`} />);
  return (
    <Svg bg="#a8d5e6">
      <defs><RG i="bg" s={['#cfeaf4', '#a3d2e6@0.6', '#7ab4d0']} c={[0.5, 0.4, 0.8]} /><RG i="pk" s={['#ffbe5c', '#ff8f2a@0.45', '#d9640f@0.85', '#a8450a']} c={[0.38, 0.3, 0.8]} /><LG i="gr" s={['#8fc44f', '#4f8a2c']} /><RG i="cr" s={['#fffaf0', '#e9dcc4']} /><RG i="sh" s={['#1f4a66/0.5', '#1f4a66/0']} /><LG i="ct" s={['#fff6e6', '#e6d3b4']} /></defs>
      <rect width={1920} height={1080} fill="url(#bg)" />{Array.from({length: 10}, (_, i) => Array.from({length: 5}, (_, j) => <rect key={`${i}${j}`} x={i * 200 - 40 + 8} y={j * 170 + 8} width={184} height={154} rx={26} fill={(i + j) % 2 ? '#b9e0ef' : '#98cbe0'} opacity={0.6} />))}
      <path d="M0 850Q500 838 960 850T1920 846V1080H0Z" fill="url(#ct)" />{fp(200, 960, 90)}{fp(1700, 1000, 110)}{fp(760, 1010, 70)}
      <ellipse cx={X} cy={Y + 16} rx={360 - y * 0.6} ry={36 - y * 0.06} fill="url(#sh)" />
      <g transform={`translate(${X} ${Y - y}) rotate(${rot}) scale(${2 - sq} ${sq}) translate(${-X} ${-Y})`}>
        <path d={`M${X - 330} ${Y - 190}Q${X - 350} ${Y - 10} ${X} ${Y}Q${X + 350} ${Y - 10} ${X + 330} ${Y - 190}Z`} fill="url(#pk)" />{[-0.78, -0.48, -0.16, 0.16, 0.48, 0.78].map((u) => <path key={u} d={`M${X + 330 * u} ${Y - 190}Q${X + 350 * u} ${Y - 50} ${X + 190 * u} ${Y - 6}`} stroke="#b3500c" strokeWidth={11} fill="none" opacity={0.6} strokeLinecap="round" />)}
        <rect x={X - 338} y={Y - 216} width={676} height={44} rx={20} fill="url(#cr)" />{Array.from({length: 24}, (_, i) => ((i / 24 + turn / 360) % 1 + 1) % 1).map((u, i) => { const p = u * 2 - 0.5; return p > 0.02 && p < 0.98 && <rect key={i} x={seg(p) - 4} y={Y - 210} width={i % 6 ? 7 : 13} height={i % 6 ? 16 : 30} rx={3} fill={i === 0 ? '#e0322c' : '#5b4a3a'} opacity={Math.sin(Math.PI * p) ** 0.5} />; })}<path d={`M${X} ${Y - 168}l-20 34h40Z`} fill="#e0322c" />
        <path d={`M${X - 330} ${Y - 216}Q${X - 350} ${Y - 440} ${X} ${Y - 450}Q${X + 350} ${Y - 440} ${X + 330} ${Y - 216}Z`} fill="url(#pk)" />{ribs.map((u, i) => <path key={i} d={`M${seg(u)} ${Y - 218}Q${X + (seg(u) - X) * 1.03} ${Y - 400} ${X + (seg(u) - X) * 0.14} ${Y - 440}`} stroke="#b3500c" strokeWidth={4 + 9 * Math.sin(Math.PI * cl(u))} fill="none" opacity={0.6} strokeLinecap="round" />)}
        <ellipse cx={X - 140} cy={Y - 360} rx={66} ry={34} fill="#fff" opacity={0.4} transform={`rotate(-28 ${X - 140} ${Y - 360})`} />
        <path d={`M${X - 110} ${Y - 436}Q${X - 60} ${Y - 400} ${X - 40} ${Y - 428}Q${X} ${Y - 392} ${X + 34} ${Y - 428}Q${X + 66} ${Y - 402} ${X + 112} ${Y - 438}Q${X + 60} ${Y - 474} ${X} ${Y - 472}Q${X - 60} ${Y - 474} ${X - 110} ${Y - 436}Z`} fill="url(#gr)" /><path d={`M${X - 24} ${Y - 462}Q${X - 20} ${Y - 530} ${X + 26 + 8 * Math.sin(turn * 0.05)} ${Y - 566}L${X + 64} ${Y - 544}Q${X + 26} ${Y - 520} ${X + 26} ${Y - 462}Z`} fill="#5f9434" /><ellipse cx={X + 46} cy={Y - 556} rx={25} ry={14} fill="#8fc44f" transform={`rotate(28 ${X + 46} ${Y - 556})`} />{fp(X + 180, Y - 320, 44)}{fp(X - 170, Y - 90, 50)}</g>
      {rg > 0 && [-1, 1].map((d) => [0, 1, 2].map((i) => <path key={`${d}${i}`} d={`M${X + d * (410 + i * 54)} ${Y - 420 - i * 26 - y * 0.6}q${d * 46} 70 0 ${140 + i * 50}`} stroke="#fff" strokeWidth={17} fill="none" strokeLinecap="round" opacity={(Math.floor(t * 120) + i) % 3 === 0 ? 0.25 : 0.95} />))}
      {/* telur, sudu, tepung */}
      <g transform="translate(330 870)"><ellipse cx={20} cy={14} rx={220} ry={24} fill="url(#sh)" /><path d="M-190 -60H190Q180 20 90 30H-90Q-180 20 -190 -60Z" fill="#e0564a" /><ellipse cy={-60} rx={190} ry={40} fill="#b83c34" />{[[-90, -84, 0], [0, -100, 1], [88, -82, 2], [-44, -66, 3], [46, -64, 4]].map(([x, yy, k]) => <ellipse key={k} cx={x} cy={yy + (rg ? 9 * wave(t, 20, k * 0.2) : 0)} rx={46} ry={56} fill={mix('#fff3e0', '#e9c9a0', k * 0.2)} transform={`rotate(${(k - 2) * 14} ${x} ${yy})`} />)}<path d="M-190 -60A190 40 0 0 0 190 -60Q180 20 90 30H-90Q-180 20 -190 -60Z" fill="#e0564a" />{fp(-80, -14, 34)}</g>
      <g transform="translate(1690 930) rotate(-24)"><rect x={-14} y={-60} width={28} height={290} rx={14} fill="#c98a52" /><ellipse cy={-110} rx={56} ry={78} fill="#c98a52" /><ellipse cy={-106} rx={38} ry={56} fill="#a86c38" /></g>{0 * TAU}
    </Svg>
  );
};
