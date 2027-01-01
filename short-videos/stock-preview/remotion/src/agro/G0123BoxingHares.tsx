import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Batik: dua arnab liar bertinju antara sulur, isen titik, retak lilin. */
const IN = '#16305a', SG = '#9c5a22', CR = '#f4e6c6', LB = '#5f86b5';
const CK = R(4, 46, (r) => { let x = r() * W, y = r() * H, d = `M${x} ${y}`; for (let i = 0; i < 6; i++) { x += (r() - 0.5) * 170; y += (r() - 0.5) * 170; d += `L${x} ${y}`; } return d; });
const DT = R(5, 420, (r) => [r() * W, r() * H, 2.4 + r() * 3]);
export const G0123BoxingHares: React.FC = () => {
  const t = useT(), k = 5;
  const hare = (s: number, ph: number, c: string, c2: string) => { const u = ((t * k + ph) % 1 + 1) % 1, pn = Math.exp(-(((u - 0.3) / 0.12) ** 2)), p2 = Math.exp(-(((u - 0.72) / 0.12) ** 2)), ln = (pn + p2) * 9 - 4, er = -(pn + p2) * 14; return <g transform={`translate(960 860) scale(${s} 1)`} stroke={CR} strokeWidth={6} strokeLinejoin="round"><g transform={`rotate(${ln} -250 0)`}>
    <path d={sm([-370, -70, -420, -96, -430, -50, -386, -36])} fill={CR} /><path d={tube([-300, -130, -350, -60, -300, -26, -210, -8], [70, 50, 24, 20])} fill={c} /><path d={sm([-330, -60, -360, -180, -320, -310, -250, -410, -180, -430, -130, -380, -140, -270, -180, -150, -220, -50])} fill={c} /><path d={sm([-200, -360, -150, -360, -160, -260, -200, -150, -236, -130, -220, -260])} fill={CR} strokeWidth={3} />
    {Array.from({length: 22}, (_, i) => <circle key={i} cx={-310 + (i % 4) * 30 + (i % 2) * 8} cy={-330 + Math.floor(i / 4) * 48} r={5.4} fill={CR} stroke="none" />)}{[0, 1, 2].map((i) => <path key={i} d={`M${-340 + i * 8} ${-90 - i * 34}q40 24 90 -6`} stroke={c2} strokeWidth={7} fill="none" />)}
    <path d={tube([-170, -350, -100 + p2 * 60, -340 - p2 * 30, -60 + p2 * 110, -370 - p2 * 40], [22, 18, 18])} fill={c2} /><path d={tube([-190, -330, -110 + pn * 60, -300 - pn * 40, -50 + pn * 110, -350 - pn * 30], [26, 20, 21])} fill={c} />
    <g transform={`rotate(${er * 0.3} -170 -440)`}><path d={`M-230 -520C-290 ${-620 - er} ${-320 + er} -700 ${-350 + er} -730C-280 -720 -200 -640 -186 -540Z`} fill={c} /><path d={`M-220 -540C-260 -620 ${-290 + er} -680 ${-326 + er} -710C-270 -690 -216 -620 -204 -550Z`} fill={c2} strokeWidth={3} /><path d={`M-190 -530C-220 -640 ${-230 + er} -720 ${-250 + er} -760C-190 -730 -140 -640 -146 -534Z`} fill={c} /><path d={sm([-240, -470, -230, -530, -170, -556, -110, -530, -70, -480, -66, -450, -110, -420, -180, -410, -230, -430])} fill={c} /><path d={sm([-110, -470, -70, -476, -66, -450, -110, -424, -150, -420])} fill={CR} strokeWidth={3} /><circle cx={-150} cy={-490} r={13} fill={CR} strokeWidth={0} /><circle cx={-147} cy={-490} r={7} fill={IN} stroke="none" /><path d="M-86 -450l-70 24M-86 -444l-60 36" strokeWidth={3} /></g></g></g>; };
  const sul = (x: number, y: number, s: number, f: number, k2: number) => <g key={k2} transform={`translate(${x} ${y}) scale(${s * f} ${s}) rotate(${wave(t, 1, k2 * 0.15) * 4})`} fill="none" strokeLinecap="round"><path d="M0 0C80 -40 190 -60 210 -160C224 -240 130 -280 90 -220C66 -170 120 -130 150 -166" stroke={CR} strokeWidth={22} /><path d="M0 0C80 -40 190 -60 210 -160C224 -240 130 -280 90 -220C66 -170 120 -130 150 -166" stroke={SG} strokeWidth={11} />{[[60, -30, -60], [140, -66, -30], [204, -120, 40], [196, -226, 120], [110, -260, 190]].map(([X, Y, a], i) => <g key={i} transform={`translate(${X} ${Y}) rotate(${a})`}><path d="M0 0C20 -34 70 -44 100 -20C76 20 30 26 0 0Z" fill={i % 2 ? LB : SG} stroke={CR} strokeWidth={5} /><path d="M10 -2Q50 -16 90 -18" stroke={CR} strokeWidth={3.4} /></g>)}</g>;
  return (
    <AbsoluteFill style={{background: IN}}><Svg>
      <rect width={W} height={H} fill={IN} /><path d={DT.map(([x, y, r]) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`).join('')} fill={CR} opacity={0.55} />
      <g transform="translate(960 420)"><circle r={330} fill={SG} stroke={CR} strokeWidth={9} /><circle r={290} fill="#c9833a" stroke={CR} strokeWidth={4} /><g transform={`rotate(${t * 30})`}>{Array.from({length: 24}, (_, i) => <g key={i} transform={`rotate(${i * 15})`}><path d="M-20 -336L0 -400L20 -336Z" fill={i % 2 ? CR : LB} stroke={CR} strokeWidth={4} /><circle cy={-310} r={7} fill={CR} /></g>)}</g></g>
      {[[90, 520, 1.3, 1], [1830, 520, 1.3, -1], [60, 1010, 1.15, 1], [1860, 1010, 1.15, -1], [470, 260, 0.8, -1], [1450, 260, 0.8, 1]].map(([x, y, s, f], i) => sul(x, y, s, f, i))}
      <path d="M0 860C300 830 700 880 960 856S1620 830 1920 860V1080H0Z" fill={SG} stroke={CR} strokeWidth={8} />{Array.from({length: 3}, (_, j) => <path key={j} d={Array.from({length: 27}, (_, i) => `M${i * 76 - 20 + (j % 2) * 38} ${920 + j * 50}a30 30 0 0 1 60 0`).join('')} stroke={CR} strokeWidth={5} fill="none" opacity={0.85} />)}
      {[520, 700, 1230, 1420].map((x, i) => <g key={x} transform={`translate(${x} 866) rotate(${wave(t, 2, i * 0.2) * 5})`}>{[-36, -12, 14, 38].map((a) => <path key={a} transform={`rotate(${a})`} d="M-9 0Q-12 -70 0 -120Q12 -70 9 0Z" fill={a % 14 ? '#3f6f8f' : LB} stroke={CR} strokeWidth={4} />)}</g>)}
      {hare(1, 0, '#8a4a1c', '#c9833a')}{hare(-1, 0.5, '#2f5f96', '#7fa5cf')}
      {[0, 1].map((i) => { const u = (t * k * 2 + i * 0.5) % 1; return <g key={i} transform="translate(960 480)" opacity={Math.min(1, u * 9) * (1 - u)}>{Array.from({length: 8}, (_, j) => <path key={j} transform={`rotate(${j * 45 + i * 22})`} d={`M0 ${-40 - u * 60}v-26`} stroke={CR} strokeWidth={10 * (1 - u)} strokeLinecap="round" />)}</g>; })}
      <path d={CK.join('')} stroke={LB} strokeWidth={2.6} opacity={0.4} fill="none" />
    </Svg></AbsoluteFill>
  );
};
