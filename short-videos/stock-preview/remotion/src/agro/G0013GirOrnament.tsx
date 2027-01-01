import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Art deco: kepala lembu Gir dahi kubah, telinga berpintal, sinar dan lengkung emas. */
const GO = 'url(#gd)';
export const G0013GirOrnament: React.FC = () => {
  const t = useT(), sw = wave(t, 1), nd = sw * 2, bl = Math.max(0, 1 - Math.abs(((t * 2) % 1) - 0.62) / 0.02);
  const ear = (s: number) => { const q = sw * 16 * 1, z = wave(t, 1, -0.12) * 26; return [s * 168, 420, s * 262, 470, s * (306) + q * 0.5, 590, s * 300 + q, 720, s * 268 + z, 830, s * 240 + z * 1.2, 872]; };
  const fan = (x: number, y: number, r: number, ph: number) => <g key={x + '' + y} transform={`translate(${x} ${y})`}>{[1, 0.78, 0.56, 0.34].map((k, i) => <path key={k} d={`M${-r * k} 0A${r * k} ${r * k} 0 0 1 ${r * k} 0`} fill={i % 2 ? '#6d1530' : '#4a0c22'} stroke={GO} strokeWidth={5} opacity={0.5 + 0.5 * Math.max(0, wave(t, 2, ph - i * 0.12))} />)}</g>;
  return (
    <AbsoluteFill style={{background: '#3a0819'}}><Svg>
      <defs>{lg('gd', [[0, '#fff0b8'], [0.4, '#e2ad4c'], [0.7, '#a86e22'], [1, '#f3cf7a']], 1, 1)}{rg('bg', [[0, '#8f1f40'], [0.6, '#56102a'], [1, '#2c0613']], 0.5, 0.5, 0.7)}{lg('hd', [[0, '#a5422a'], [0.5, '#8a2f20'], [1, '#5f1d17']])}{lg('er', [[0, '#8a2f20'], [1, '#4f1612']])}</defs>
      <rect width={W} height={H} fill="url(#bg)" />
      <g transform="translate(960 560)">{Array.from({length: 48}, (_, i) => <path key={i} transform={`rotate(${i * 7.5 + t * 15})`} d="M-14 -470L0 -1300L14 -470Z" fill={GO} opacity={i % 2 ? 0.5 : 0.16} />)}<circle r={468} fill="#4a0c22" stroke={GO} strokeWidth={10} /><circle r={440} fill="none" stroke={GO} strokeWidth={3} />{Array.from({length: 36}, (_, i) => <path key={i} transform={`rotate(${-i * 10 - t * 60})`} d="M0 -434L14 -404L0 -374L-14 -404Z" fill={GO} opacity={0.5 + 0.5 * wave(t, 2, i / 6)} />)}<circle r={366} fill="#6d1530" stroke={GO} strokeWidth={5} /></g>
      {[0, 1].map((m) => <g key={m} transform={m ? `translate(${W} 0) scale(-1 1)` : ''}>{[0, 1, 2, 3, 4].map((j) => [0, 1].map((i) => fan(j % 2 ? 190 - 190 + i * 380 : i * 380 - 0 + 190, 1080 - j * 74 * (1), 190 * (i === 1 && j > 2 ? 0 : 1) * (i ? (j > 1 ? 0 : 1) : 1), i * 0.2 + j * 0.13)))}<path d={`M40 40H360M40 40V560M64 64H300M64 64V500M88 88H230M88 88V430`} stroke={GO} strokeWidth={6} /></g>)}
      <g transform={`rotate(${nd} 960 1100)`}><g transform="translate(960 60)">
        <path d={sm([-210, 760, -330, 900, -420, 1100, 420, 1100, 330, 900, 210, 760])} fill="#7a2719" stroke={GO} strokeWidth={6} /><path d={sym([0, 860, 90, 850, 120, 940, 60, 1100, 0, 1100])} fill="#8f3a26" stroke={GO} strokeWidth={4} />
        {[-1, 1].map((s) => <g key={s}><path d={tube([s * 150, 300, s * 240, 340, s * 330, 300, s * 350, 200, s * 290, 130], [32, 31, 25, 16, 3])} fill="#3b2a26" stroke={GO} strokeWidth={6} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${s * (230 + i * 28)} ${314 - i * i * 4}q${s * 14} 24 ${s * 4} ${56 - i * 8}`} stroke={GO} strokeWidth={3} fill="none" />)}
          <path d={tube(ear(s), [30, 52, 56, 46, 28, 4])} fill="url(#er)" stroke={GO} strokeWidth={6} /><path d={tube(ear(s).map((v, i) => i % 2 ? v + 6 : v + s * 8), [10, 26, 30, 22, 10, 2])} fill="#e39a72" opacity={0.75} /><path d={sm(ear(s).slice(2, 12), false)} stroke="#4f1612" strokeWidth={5} fill="none" /></g>)}
        <path d={sym([0, 190, 110, 206, 184, 290, 196, 400, 158, 500, 126, 620, 112, 740, 118, 810, 74, 864, 0, 876])} fill="url(#hd)" stroke={GO} strokeWidth={8} />
        <path d={sym([0, 214, 90, 228, 150, 300, 160, 390, 100, 440, 0, 470])} fill="#c0593a" opacity={0.55} /><path d={sym([0, 220, 46, 232, 70, 290, 50, 350, 0, 380])} fill="#e08a5e" opacity={0.5} />
        <path d={sym([0, 260, 34, 320, 0, 400])} fill="none" stroke={GO} strokeWidth={5} /><circle cy={324} r={11 + wave(t, 2) * 2} fill={GO} /><path d="M0 420V660M-24 440V620M24 440V620" stroke={GO} strokeWidth={4} strokeLinecap="round" />
        {[-1, 1].map((s) => <g key={s} transform={`translate(${s * 126} 512)`}><path d={sm([s * -44, 6, s * -10, -24, s * 34, -18, s * 46, 8, s * 10, 26])} fill="#1b0a0a" stroke={GO} strokeWidth={5} /><circle cx={0} cy={0} r={12} fill="#6d3a1f" /><circle cx={-4} cy={-5} r={5} fill="#fff" />{bl > 0.05 && <path d={sm([s * -44, 6, s * -10, -24, s * 34, -18, s * 46, 8, s * 10, 26])} fill="#8a2f20" opacity={bl} />}<path d={`M${s * -50} -18Q0 -56 ${s * 52} -22`} stroke={GO} strokeWidth={5} fill="none" strokeLinecap="round" /></g>)}
        <path d={sym([0, 720, 92, 726, 116, 800, 74, 862, 0, 874])} fill="#3b1512" stroke={GO} strokeWidth={5} />{[-1, 1].map((s) => <path key={s} d={sm([s * 30, 776, s * 62, 764, s * 76, 786, s * 50, 806])} fill="#0d0404" stroke={GO} strokeWidth={4} />)}<path d="M-56 838Q0 862 56 838" stroke={GO} strokeWidth={5} fill="none" strokeLinecap="round" />
        <path d="M-190 800Q-150 990 0 1010Q150 990 190 800" stroke={GO} strokeWidth={10} fill="none" />{[-0.8, -0.4, 0, 0.4, 0.8].map((u, i) => <g key={i} transform={`translate(${u * 190} ${1006 - u * u * 180}) rotate(${wave(t, 3, i * 0.14) * 12})`}><path d="M-18 6H18L26 54H-26Z" fill={GO} stroke="#5f3a10" strokeWidth={3} /><circle cy={60} r={9} fill={GO} /></g>)}
      </g></g>
      <path d="M40 1040H1880" stroke={GO} strokeWidth={6} />
    </Svg></AbsoluteFill>
  );
};
