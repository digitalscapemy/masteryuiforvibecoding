import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Senja: carabao menarik sisir lumpur di sawah berair, pantulan cermin dan bayang gunung. */
const GL = R(4, 70, (r) => [r() * 2400, 770 + r() ** 1.4 * 290, 60 + r() * 220, r()]);
export const G0032CarabaoHarrow: React.FC = () => {
  const t = useT(), k = 5, S = 130, tr = (S / 0.62) * k, b = wave(t, k * 2) * 4;
  const leg = (X: number, p: number, h: boolean, c: string) => { const [dx, dy] = gait(t * k + p, S, 54), fx = X + dx, fy = dy + 20, [kx, ky] = ik(X, -180 + b, fx, fy - 46, 88, 76, h ? 1 : -1); return <path key={X + p} d={tube([X, -180 + b, kx, ky, fx, fy - 42, fx, fy], h ? [58, 29, 19, 20] : [44, 27, 19, 20])} fill={c} />; };
  const animal = (refl: boolean) => <g>{leg(150, 0.25, false, '#1b1230')}{leg(-230, 0, true, '#1b1230')}<g transform={`translate(0 ${b})`}>
    <path d={tube([-320, -310, -358, -220, -350 + wave(t, 2) * 20, -120, -360 + wave(t, 2, -0.1) * 36, -50], [16, 10, 9, 18])} fill="#1b1230" />
    <path d={sm([-320, -330, -200, -356, -40, -346, 90, -380, 200, -390, 280, -330, 290, -240, 220, -150, 90, -100, -90, -84, -240, -106, -340, -190])} fill="url(#ca)" />
    <path d={sm([-320, -330, -200, -356, -40, -346, 90, -380, 200, -390, 280, -340], false)} stroke="#ffc27a" strokeWidth={8} fill="none" strokeLinecap="round" />
    <g transform={`rotate(${wave(t, k, 0.1) * 2.5 + 5} 250 -330)`}><path d={tube([330, -390, 240, -440, 120, -450, 20, -400], [25, 24, 17, 3])} fill="#2a1c42" /><path d={tube([340, -396, 300, -470, 200, -520, 90, -500], [25, 24, 17, 3])} fill="#3a2858" /><path d="M322 -460Q240 -530 110 -506" stroke="#ffc27a" strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d={sm([230, -360, 300, -410, 370, -390, 430, -310, 490, -240, 500, -200, 460, -176, 400, -196, 330, -226, 260, -240])} fill="url(#ca)" /><path d={sm([300, -408, 370, -388, 430, -310, 490, -242, 500, -206], false)} stroke="#ffc27a" strokeWidth={7} fill="none" strokeLinecap="round" /><path d={sm([290, -370, 220, -390 + wave(t, 4) * 10, 170, -360, 210, -326, 286, -336])} fill="#1b1230" stroke="#c98a6a" strokeWidth={3} /><circle cx={384} cy={-318} r={9} fill="#ffd9a0" /><path d="M462 -224q14 -2 18 -12" stroke="#ffc27a" strokeWidth={5} fill="none" /></g>
    <path d={tube([190, -400, 206, -440, 250, -430], [13, 14, 10])} fill="#7a4a2c" /><path d={tube([170, -396, 214, -280, 190, -190], [9, 9, 8])} fill="#7a4a2c" />
    {!refl && <path d={`M196 -400C0 -300 -250 -230 -480 ${-60 - b}M196 -230C0 -200 -250 -170 -480 ${-50 - b}`} stroke="#5f3a26" strokeWidth={7} fill="none" />}</g>
    <g transform={`translate(-520 ${wave(t, k * 2, 0.2) * 4})`}><path d="M-34 -150L-16 30M30 -150L12 30M-60 -150H56" stroke="#5f3a26" strokeWidth={17} strokeLinecap="round" /><path d="M-110 16H110" stroke="#7a4a2c" strokeWidth={26} strokeLinecap="round" />{Array.from({length: 8}, (_, i) => <path key={i} d={`M${-98 + i * 28} 26v44`} stroke="#4a2a1c" strokeWidth={10} strokeLinecap="round" />)}</g>
    {leg(190, 0.75, false, 'url(#ca)')}{leg(-256, 0.5, true, 'url(#ca)')}</g>;
  return (
    <AbsoluteFill style={{background: '#2b1b4a'}}><Svg>
      <defs>{lg('s', [[0, '#33205c'], [0.4, '#8a3f7a'], [0.75, '#f08a52'], [1, '#ffd083']])}{lg('w', [[0, '#ffc678'], [0.25, '#d9736a'], [1, '#2f1d52']])}{lg('ca', [[0, '#5a3c66'], [0.5, '#35234f'], [1, '#1f1438']])}{rg('su', [[0, '#fff6d0', 1], [0.25, '#ffe08f', 0.9], [1, '#ffb35a', 0]])}</defs>
      <rect width={W} height={740} fill="url(#s)" /><circle cx={560} cy={620} r={420} fill="url(#su)" /><circle cx={560} cy={620} r={96} fill="#fff3c9" />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} transform={`translate(${((t + i / 5) % 1) * 2700 - 400} ${120 + i * 84})`} d="M-260 0Q-120 -26 0 -10T280 0Q100 22 -40 14T-260 0Z" fill="#ffb98a" opacity={0.32} />)}
      <path d="M0 700C120 600 260 560 380 610C520 480 640 470 760 590C900 560 1000 620 1120 600C1300 460 1400 420 1560 560C1700 540 1820 620 1920 640V750H0Z" fill="#6b3a78" /><path d="M0 720C300 660 700 700 1000 690S1700 670 1920 700V750H0Z" fill="#3b2258" />
      {R(7, 26, (r, i) => { const x = i * 78 + r() * 40, h = 40 + r() * 66; return <g key={i}><path d={`M${x} 742q4 ${-h * 0.5} ${r() * 12 - 6} ${-h}`} stroke="#1f1238" strokeWidth={5} fill="none" />{[-60, -20, 20, 60, 160, 200].map((a) => <path key={a} transform={`translate(${x} ${742 - h}) rotate(${a + wave(t, 1, i / 9) * 4})`} d="M0 0Q16 -16 36 -6" stroke="#1f1238" strokeWidth={5} fill="none" strokeLinecap="round" />)}</g>; })}
      <rect y={736} width={W} height={344} fill="url(#w)" /><path d={`M500 740H620L${720 + wave(t, 2) * 16} 1080H${400 + wave(t, 2, 0.3) * 16}Z`} fill="#fff0bf" opacity={0.4} />
      <g transform="translate(1200 1010) scale(1.12 -.62)" opacity={0.42}>{animal(true)}</g>
      {GL.map(([x, y, l, q], i) => { const s = Math.ceil((y - 740) / 110), X = (((x - t * 2400 * (s === 3 ? 1 : s === 2 ? 1 : 0) * (1) - (s === 1 ? t * 2400 : 0)) % 2400) + 2400) % 2400 - 300; return <path key={i} d={`M${X} ${y}q${l / 2} ${-5 - q * 4} ${l} 0q${-l / 2} 7 ${-l} 0`} fill={i % 3 ? '#ffe0a8' : '#2f1d52'} opacity={0.5} />; })}
      <g transform="translate(1200 960) scale(1.12)">{[150, 190, -230, -256, -520].map((x, i) => [0, 1].map((j) => { const u = (t * k + i * 0.25 + j * 0.5) % 1; return <ellipse key={i + '' + j} cx={x - u * 110} cy={18} rx={34 + u * 110} ry={7 + u * 18} fill="none" stroke="#ffe0a8" strokeWidth={6 * (1 - u)} opacity={1 - u} />; }))}{animal(false)}
        <path d={`M-650 30Q-520 ${0 + wave(t, 10) * 8} -400 30Q-520 62 -650 30Z`} fill="#8a4a52" opacity={0.85} />{R(12, 16, (r, i) => { const u = (t * k * 2 + r()) % 1, a = r(); return <circle key={i} cx={-500 - u * 130 - a * 60} cy={16 - Math.sin(u * Math.PI) * (40 + a * 60)} r={8 * (1 - u) + 2} fill="#ffd9a0" opacity={1 - u} />; })}</g>
      {[0, 1].map((i) => { const u = (t + i / 2 + 0.2) % 1, f = wave(t, 12, i * 0.3); return <path key={i} transform={`translate(${u * 2300 - 200} ${300 + i * 90 + Math.sin(u * 9) * 20})`} d={`M0 0Q-26 ${-34 * f - 8} -76 ${-26 * f}Q-36 0 -10 14L-50 22L10 18Q40 14 54 6Q36 0 22 2Q44 ${-34 * f} 84 ${-28 * f}Q36 ${-44 * f - 6} 0 0Z`} fill="#fff3dd" opacity={0.9} />; })}
    </Svg></AbsoluteFill>
  );
};
