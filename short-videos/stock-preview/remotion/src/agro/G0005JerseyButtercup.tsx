import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Potongan kertas berlapis: lembu Jersey mengunyah dalam padang buttercup. */
const Cut: React.FC<{d: string; f: string; e?: number}> = ({d, f, e = 9}) => <g><path d={d} fill="#3a2a12" opacity={0.16} transform={`translate(${e} ${e * 1.3})`} /><path d={d} fill="#3a2a12" opacity={0.14} transform={`translate(${e * 0.5} ${e * 0.6})`} /><path d={d} fill={f} /></g>;
const hill = (s: number, y: number, a: number) => sm(R(s, 9, (r, i) => [i * 260 - 80, y + (r() - 0.5) * a]).flat(), false) + 'L2100 1180L-100 1180Z';
const FL = (s: number, n: number, y: number, v: number, z: number) => R(s, n, (r, i) => [((i + r() * 0.8) / n) * 2040 - 50, y + r() * v, z * (0.7 + r() * 0.5), r(), r()]);
const F1 = FL(3, 30, 730, 60, 0.55), F2 = FL(5, 22, 860, 70, 0.9), F3 = FL(7, 15, 990, 70, 1.5);
const Flower: React.FC<{x: number; y: number; s: number; r: number; c: string}> = ({x, y, s, r, c}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><circle r={33} cx={5} cy={7} fill="#5d4a10" opacity={0.25} />{[0, 72, 144, 216, 288].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 0C-26 -12 -24 -42 0 -44C24 -42 26 -12 0 0Z" fill={a % 144 ? c : mix(c, '#ffffff', 0.22)} />)}<circle r={11} fill="#e08a12" /><circle r={5} fill="#b86408" /></g>;
export const G0005JerseyButtercup: React.FC = () => {
  const t = useT(), dip = wave(t, 1) * 7 - 2, chew = wave(t, 10) * 7, ear = wave(t, 3) * 7;
  const row = (F: number[][], c: string, g: string, h: number) => F.map(([x, y, s, p, q], i) => { const b = wave(t, 2, p * 0.3 - x / 2400) * 9; return <g key={i}><path d={`M${x} ${y + h}Q${x + b * 0.4} ${y + h * 0.5} ${x + b * 1.4} ${y}`} stroke={g} strokeWidth={9 * s} fill="none" strokeLinecap="round" /><path d={`M${x} ${y + h * 0.7}q${-40 * s} ${-10 * s} ${-60 * s} ${-60 * s}q${50 * s} 0 ${60 * s} ${60 * s}`} fill={g} /><Flower x={x + b * 1.4} y={y} s={s} r={b * 1.5 + q * 70} c={c} /></g>; });
  const B = '#c48a52', D = '#8a5630', LL = '#ecd0a4';
  return (
    <AbsoluteFill style={{background: '#bfe3df'}}><Svg>
      <circle cx={1540} cy={250} r={190} fill="#d9f0e8" /><circle cx={1540} cy={250} r={135} fill="#fff3c4" />
      {[[200, 150, 1], [900, 110, 0.7], [1500, 330, 0.85]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + wave(t, 1, i / 3) * 40} ${y}) scale(${s})`}><Cut d="M-170 30C-190 -10 -130 -30 -100 -16C-84 -66 0 -70 20 -26C50 -56 120 -40 122 -6C170 -10 180 30 160 36Z" f="#fff" /></g>)}
      <Cut d={hill(2, 560, 120)} f="#8fcbb0" /><Cut d={hill(4, 640, 90)} f="#6bb086" /><Cut d={hill(9, 720, 60)} f="#4f9a63" />
      {row(F1, '#ffe06a', '#3c7f4a', 120)}
      <g transform="translate(1060 800)">
        {[[-420, 1], [-330, 0], [60, 1], [150, 0]].map(([x, far], i) => <Cut key={i} e={5} d={tube([x, -120, x - 6, 60, x + 4, 260], [44, 25, 24])} f={far ? D : mix(B, D, 0.3)} />)}
        <Cut d={tube([-462, -290, -516, -180, -520 + wave(t, 2) * 30, -40, -506 + wave(t, 2, -0.1) * 50, 70], [20, 12, 10, 24])} f={D} e={6} />
        <Cut d={sm([-460, -300, -380, -352, -200, -330, -20, -330, 130, -372, 250, -400, 330, -330, 300, -180, 210, -50, 60, 10, -160, 30, -320, 10, -440, -60, -490, -190])} f={B} />
        <path d={sm([-420, -70, -320, 0, -160, 20, 50, 2, 180, -50, 40, -60, -200, -40])} fill={LL} opacity={0.75} /><path d={sm([-440, -280, -370, -310, -340, -200, -380, -80, -450, -120])} fill={D} opacity={0.35} /><path d={sm([150, -330, 240, -350, 280, -240, 200, -110, 130, -160])} fill={D} opacity={0.3} />
        <Cut d={sm([-250, 10, -180, 34, -130, 20, -150, 80, -200, 90, -240, 60])} f="#eab9a0" e={4} />
        <g transform={`rotate(${dip} 220 -300)`}>
          <Cut d={sm([170, -390, 270, -440, 350, -420, 400, -330, 360, -240, 290, -170, 190, -200])} f={B} />
          <Cut d={tube([372, -462, 388, -510, 430, -528], [16, 11, 3])} f="#f3e6c8" e={4} /><Cut d={tube([330, -458, 320, -512, 352, -548], [16, 11, 3])} f="#fff4da" e={4} />
          <Cut d={sm([310, -450, 370, -474, 430, -450, 470, -380, 520, -300, 548, -236, 530, -190, 480, -178, 410, -214, 340, -270, 300, -350])} f={mix(B, '#7a4a26', 0.25)} />
          <g transform={`translate(0 ${Math.max(0, chew)})`}><Cut e={4} d={sm([430, -226, 500, -200, 524, -176, 496, -152, 440, -170, 404, -206])} f={LL} /></g>
          <path d={sm([486, -284, 540, -262, 552, -222, 530, -188, 486, -180, 470, -226])} fill={LL} /><path d={sm([506, -272, 540, -256, 550, -228, 524, -220, 504, -242])} fill="#3b2418" /><circle cx={532} cy={-236} r={5} fill="#120b07" />
          <g transform={`rotate(${ear} 322 -420)`}><Cut e={5} d={sm([330, -424, 280, -450, 200, -440, 176, -410, 220, -380, 310, -386])} f={D} /><path d={sm([310, -412, 260, -428, 210, -418, 240, -398, 300, -396])} fill="#f0c3a4" /></g>
          <circle cx={428} cy={-372} r={31} fill={LL} /><ellipse cx={430} cy={-370} rx={21} ry={20} fill="#21130c" /><circle cx={437} cy={-378} r={6} fill="#fff" /><path d="M404 -392q24 -22 50 -4" stroke="#5f3a20" strokeWidth={6} fill="none" strokeLinecap="round" />
          <g transform={`translate(524 ${-170 + chew * 0.5}) rotate(${70 + chew * 2})`}><path d="M0 0C10 -40 30 -60 40 -90" stroke="#3c7f4a" strokeWidth={7} fill="none" /><Flower x={42} y={-96} s={0.8} r={chew * 4} c="#ffd23c" /></g>
        </g>
      </g>
      <Cut d={hill(11, 900, 30)} f="#3b8550" />{row(F2, '#ffd23c', '#27673c', 170)}<Cut d={hill(15, 1040, 24)} f="#1f5a37" />{row(F3, '#ffc61a', '#174a2c', 200)}
    </Svg></AbsoluteFill>
  );
};
