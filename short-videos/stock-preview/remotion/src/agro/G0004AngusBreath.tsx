import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Lembu Angus hitam, cahaya rim emas, nafas berwap dalam kabus beku. */
const PUFF = R(5, 46, (r) => [r(), r(), r()]);
const ICE = R(7, 120, (r) => [r() * W, r() * H, r(), 1 + r() * 3]);
const GRS = R(9, 130, (r, i) => [i * 15 - 10, 40 + r() * 130, (r() - 0.5) * 60, r()]);
const FACE = [1180, 250, 1120, 268, 1060, 330, 1006, 420, 930, 530, 868, 610, 848, 660, 862, 706, 910, 726, 980, 720, 1060, 700, 1130, 706, 1190, 730, 1260, 820, 1330, 940, 1380, 1100, 1960, 1100, 1960, 300, 1800, 250, 1620, 226, 1440, 236, 1320, 262, 1240, 236];
const RIM = FACE.slice(0, 18), TOP = FACE.slice(-12);
const FUR = R(21, 260, (r) => [1120 + r() * 800, 300 + r() * 760, r(), r()]);
export const G0004AngusBreath: React.FC = () => {
  const t = useT(), nod = wave(t, 1) * 1.4, fl = gate(t * 2, 0.5, 0.56, 0.6, 0.72) * Math.sin(t * TAU * 10) * 20, bl = Math.max(0, 1 - Math.abs(((t * 2 + 0.3) % 1) - 0.5) / 0.02);
  const ear = sm([1236, 300, 1290, 250 + fl, 1400, 222 + fl * 1.6, 1452, 250 + fl * 1.6, 1420, 312 + fl, 1320, 356, 1250, 350]);
  return (
    <AbsoluteFill style={{background: '#0d1830'}}><Svg>
      <defs>{lg('s', [[0, '#0b1733'], [0.55, '#2c3f66'], [0.78, '#b98a66'], [1, '#3b3a4e']])}{rg('g', [[0, '#ffdf9b', 0.95], [0.35, '#ffb765', 0.5], [1, '#ffb765', 0]])}{rg('v', [[0, '#ffeccb', 0.5], [0.6, '#dfe3f0', 0.2], [1, '#dfe3f0', 0]])}{lg('bk', [[0, '#1a1b24'], [0.5, '#0a0b12'], [1, '#05060b']])}{lg('f', [[0, '#cdd3e6', 0], [0.5, '#cdd3e6', 0.45], [1, '#cdd3e6', 0]])}</defs>
      <rect width={W} height={H} fill="url(#s)" /><ellipse cx={760} cy={820} rx={1200} ry={620} fill="url(#g)" opacity={0.8} />
      {R(3, 26, (r, i) => <path key={i} d={`M${i * 78 - 20} 860l${20 + r() * 20} -${90 + r() * 140}l${24 + r() * 20} ${90 + r() * 150}Z`} fill="#26304d" opacity={0.75} />)}
      {[0, 1, 2].map((i) => <rect key={i} x={-400 + wave(t, 1, i / 3) * 160} y={680 + i * 90} width={2800} height={190} fill="url(#f)" />)}
      <g transform={`rotate(${nod} 1700 900)`}>
        <path d={sm(FACE, true, 0.16)} fill="url(#bk)" />
        <path d={FUR.map(([x, y, q, p]) => `M${x} ${y}q${-14 - q * 12} ${10 + p * 14} ${-10 - q * 20 + wave(t, 2, x / 900) * 4} ${30 + p * 20}`).join('')} stroke="#4a5272" strokeWidth={2.4} opacity={0.4} fill="none" strokeLinecap="round" />
        <path d="M1130 706C1250 690 1330 620 1350 480M1180 560C1120 600 1090 650 1092 690" stroke="#5a5f7c" strokeWidth={10} opacity={0.25} fill="none" strokeLinecap="round" />
        <path d={sm(RIM, false)} stroke="#ffc77d" strokeWidth={7} fill="none" strokeLinecap="round" /><path d={sm(RIM, false)} stroke="#fff2d0" strokeWidth={2.5} fill="none" strokeLinecap="round" /><path d={hairs(RIM.slice(0, 12), 60, 18, 2, 0.2, false)} transform="translate(0 2)" stroke="#ffc77d" strokeWidth={2.4} fill="none" opacity={0.75} />
        <path d={hairs(TOP, 130, 22, 4, 0.5, false)} stroke="#f0b06c" strokeWidth={3} fill="none" opacity={0.8} /><path d={sm(FACE.slice(18, 30), false)} stroke="#e39a5c" strokeWidth={4} fill="none" opacity={0.7} />
        <path d={ear} fill="#0c0d15" stroke="#e8a566" strokeWidth={4} /><path d={hairs([1290, 268 + fl, 1400, 246 + fl * 1.5, 1446, 262 + fl * 1.5], 26, 30, 8, -0.3, false)} stroke="#ffcf8f" strokeWidth={2.4} fill="none" />
        <path d={hairs([1150, 262, 1200, 246, 1250, 262], 40, 42, 3, -0.4, false)} stroke="#2b2b38" strokeWidth={6} fill="none" strokeLinecap="round" />
        <g transform="translate(1092 436)"><ellipse rx={34} ry={27} fill="#000" /><ellipse cx={-4} rx={24} ry={20} fill="#2c1a12" /><circle cx={-14} cy={-8} r={7} fill="#ffe9bd" /><path d={`M-40 ${-10 + bl * 26}Q-4 ${-40 + bl * 40} 40 ${-8 + bl * 24}`} stroke="#1b1c27" strokeWidth={12 + bl * 18} fill="none" strokeLinecap="round" /><path d="M-36 -22Q-6 -44 30 -24" stroke="#b5835a" strokeWidth={3} fill="none" /></g>
        <path d={sm([880, 628, 906, 616, 918, 640, 896, 656])} fill="#000" stroke="#c9905e" strokeWidth={3} /><path d="M858 690C900 690 940 676 964 660" stroke="#3a3a4c" strokeWidth={6} fill="none" strokeLinecap="round" />
      </g>
      {PUFF.map(([p, q, z], i) => { const k = 2, u = (t * k + Math.floor(p * 2) * 0 + p * 0.42) % 1, o = Math.sin(Math.PI * Math.min(1, u * 1.02)) * (1 - u) * 1.5; return <circle key={i} cx={880 - u * (420 + q * 260)} cy={650 + (z - 0.5) * 40 + u * (q - 0.55) * 380 - u * u * 120} r={20 + u * (110 + z * 110)} fill="url(#v)" opacity={Math.max(0, o)} />; })}
      {ICE.map(([x, y, p, r], i) => <circle key={i} cx={(x + wave(t, 1, p) * 30)} cy={(((y / H + t) % 1) * 1120) - 20} r={r} fill="#fff3d8" opacity={(0.25 + 0.75 * Math.max(0, wave(t, 4, p))) * Math.min(1, x / 300 + 0.3)} />)}
      {GRS.map(([x, h, b, q], i) => { const s = wave(t, 1, -x / 2000) * 10; return <g key={i}><path d={`M${x} 1090Q${x + b * 0.3} ${1060 - h * 0.6} ${x + b + s} ${1060 - h}`} stroke={q > 0.5 ? '#151a2c' : '#2b314b'} strokeWidth={6} fill="none" /><path d={`M${x + b * 0.4} ${1060 - h * 0.66}Q${x + b * 0.7} ${1060 - h * 0.85} ${x + b + s} ${1060 - h}`} stroke="#ffe2b0" strokeWidth={2} opacity={0.6} fill="none" /></g>; })}
    </Svg></AbsoluteFill>
  );
};
