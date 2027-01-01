import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, useT, W, wave} from '../lib';
import {Svg, mod, sm} from './kit0104';
/** Infografik rata: pengisar jus hijau dengan pusaran dan buah jatuh. */
export const N0045GreenSmoothie: React.FC = () => {
  const t = useT(), cx = 640, wd = (y: number) => 232 - (y - 260) * 0.17;
  const fr = [<g key="0"><path d="M0 -50C60 -60 70 30 0 54C-70 30 -60 -60 0 -50Z" fill="#8dc63f" /><path d="M0 -36C40 -44 48 22 0 40C-48 22 -40 -44 0 -36Z" fill="#e6f5b0" /><circle r={15} fill="#8a5a2b" /></g>, <g key="1"><circle r={46} fill="#ff6b57" /><path d="M0 -42Q8 -66 30 -66Q26 -44 0 -42Z" fill="#3aa35a" /></g>, <g key="2"><path d="M-52 20C-40 -50 40 -64 62 -44C40 -34 10 30 -40 40Z" fill="#ffd23f" /></g>, <g key="3"><path d="M0 64C-60 30 -52 -40 0 -66C52 -40 60 30 0 64Z" fill="#2f9a55" /><path d="M0 62V-50M0 20L28 -4M0 20L-28 -4M0 -10L20 -30M0 -10L-20 -30" stroke="#a5e0a0" strokeWidth={5} /></g>, <g key="4"><rect x={-40} y={-40} width={80} height={80} rx={12} fill="#d8f0ff" /><path d="M-26 -22H10" stroke="#fff" strokeWidth={10} strokeLinecap="round" /></g>];
  return (
    <AbsoluteFill style={{background: '#fff3d6'}}>
      <Svg>
        <circle cx={cx} cy={520} r={500} fill="#ffe3a3" /><circle cx={cx} cy={520} r={385} fill="#ffd478" opacity={0.6} /><rect y={900} width={W} height={180} fill="#2f6f5b" /><rect y={900} width={W} height={16} fill="#24594a" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => { const q = mod(t * 2 + i / 7), y = -60 + q * q * 560, s = 1 - sm(0.86, 1, q); return <g key={i} transform={`translate(${cx - 120 + ((i * 97) % 240)} ${y}) rotate(${q * 240 + i * 50}) scale(${s})`}>{fr[i % 5]}</g>; })}
        <path d={`M${cx + 210} 330H${cx + 320}Q${cx + 352} 330 ${cx + 348} 370L${cx + 320} 640Q${cx + 314} 680 ${cx + 276} 680H${cx + 176}`} fill="none" stroke="#35424a" strokeWidth={34} strokeLinejoin="round" />
        <clipPath id="jar"><path d={`M${cx - wd(260)} 260L${cx - wd(770)} 770H${cx + wd(770)}L${cx + wd(260)} 260Z`} /></clipPath>
        <g clipPath="url(#jar)"><rect x={300} y={240} width={700} height={560} fill="#ffffff" opacity={0.55} /><path d={`M280 ${430 + 8 * wave(t, 2)}Q${cx - 130} ${400 - 10 * wave(t, 2)} ${cx} ${560 + 16 * wave(t, 3)}Q${cx + 130} ${400 + 10 * wave(t, 2)} 1000 ${430 - 8 * wave(t, 2)}V800H280Z`} fill="#6fbf3b" /><path d={`M280 ${452 + 8 * wave(t, 2)}Q${cx - 130} ${430 - 10 * wave(t, 2)} ${cx} ${600 + 16 * wave(t, 3)}Q${cx + 130} ${430 + 10 * wave(t, 2)} 1000 ${452 - 8 * wave(t, 2)}V800H280Z`} fill="#8ed44f" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => { const q = mod(i / 7 + t), y = 480 + q * 270, w = (210 - q * 130) * (0.6 + 0.4 * Math.sin(q * Math.PI)); return <path key={i} d={`M${cx - w} ${y}Q${cx} ${y + 46} ${cx + w} ${y}`} stroke={i % 2 ? '#c5f08a' : '#4f9a2c'} strokeWidth={13} fill="none" strokeLinecap="round" opacity={Math.sin(q * Math.PI)} strokeDasharray="110 40" strokeDashoffset={-t * 1500} />; })}
          {Array.from({length: 26}, (_, i) => { const a = TAU * (t * (2 + (i % 2)) + i * 0.17), q = ((i * 37) % 100) / 100, w = 180 - q * 110; return <circle key={i} cx={cx + Math.cos(a) * w} cy={520 + q * 230 + Math.sin(a) * 16} r={5 + (i % 4) * 2.5} fill={['#e9ffc4', '#ffd23f', '#ff6b57', '#3d8a2e'][i % 4]} />; })}
          {[0, 1].map((i) => <ellipse key={i} cx={cx} cy={742} rx={Math.abs(Math.cos(TAU * (t * 12) + i * 1.57)) * 84 + 10} ry={11} fill="#b9c6cf" />)}</g>
        <path d={`M${cx - wd(260)} 260L${cx - wd(770)} 770H${cx + wd(770)}L${cx + wd(260)} 260`} fill="none" stroke="#35424a" strokeWidth={13} strokeLinejoin="round" /><path d={`M${cx - 190} 300L${cx - 132} 720`} stroke="#fff" strokeWidth={17} strokeLinecap="round" opacity={0.85} />{[380, 460, 540, 620].map((y) => <path key={y} d={`M${cx + wd(y) - 62} ${y}h46`} stroke="#35424a" strokeWidth={8} strokeLinecap="round" />)}
        <path d={`M${cx - 170} 770H${cx + 170}L${cx + 214} 930H${cx - 214}Z`} fill="#ff6b57" /><path d={`M${cx - 170} 770H${cx + 170}L${cx + 178} 800H${cx - 178}Z`} fill="#d94a3a" /><circle cx={cx} cy={866} r={38} fill="#fff3d6" /><path d="M0 -28V-6" stroke="#35424a" strokeWidth={10} strokeLinecap="round" transform={`translate(${cx} 866) rotate(${60 + 6 * wave(t, 12)})`} />
        {[[1180, 880], [1400, 880]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><path d="M-72 -230L-56 20H56L72 -230Z" fill="#fff" opacity={0.7} /><path d={`M-66 -150Q-30 ${-162 + 7 * wave(t, 2, i * 0.3)} 0 -150T66 -150L56 20H-56Z`} fill={i ? '#ffb347' : '#8ed44f'} /><path d="M-72 -230L-56 20H56L72 -230" fill="none" stroke="#35424a" strokeWidth={10} strokeLinejoin="round" /><path d="M20 -130L54 -310L92 -322" stroke={i ? '#2f9a55' : '#ff6b57'} strokeWidth={14} fill="none" strokeLinejoin="round" strokeLinecap="round" /></g>)}
      </Svg>
    </AbsoluteFill>
  );
};
