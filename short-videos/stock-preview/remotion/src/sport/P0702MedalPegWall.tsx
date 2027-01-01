import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';
import {G, mix, seq, Sv} from './P0601StartCorral';

const M = [['#f0b93c', '#e2574c', 0], ['#c9d2dc', '#3f86c9', 1], ['#d08a4e', '#3fa58a', 2], ['#f0b93c', '#7d5fc0', 3], ['#c9d2dc', '#f08a3c', 4], ['#f0b93c', '#3f86c9', 5], ['#d08a4e', '#e2574c', 6]] as const;
/** Pingat tergantung pada rel kayu; berayun bergilir seperti angin lalu. */
export const P0702MedalPegWall: React.FC = () => {
  const t = useT();
  const face = (k: number, c: string) => { const l = mix(c, '#ffffff', 0.55), d = mix(c, '#4a2f10', 0.4); return [
    <path key="0" d={seq(10, (i) => { const a = (i / 10) * TAU - Math.PI / 2, q = i % 2 ? 24 : 54; return `${i ? 'L' : 'M'}${Math.cos(a) * q} ${Math.sin(a) * q}`; }).join('') + 'Z'} fill={l} />,
    <path key="1" d="M-58 34L-22 -26L0 6L26 -44L62 34Z" fill={l} />, <g key="2">{[-1, 1].map((e) => seq(6, (i) => <ellipse key={`${e}${i}`} cx={e * 44 * Math.cos(-0.9 + i * 0.42)} cy={46 * Math.sin(-0.9 + i * 0.42)} rx={8} ry={16} fill={l} transform={`rotate(${e * (20 + i * 22)} ${e * 44 * Math.cos(-0.9 + i * 0.42)} ${46 * Math.sin(-0.9 + i * 0.42)})`} />))}</g>,
    <path key="3" d="M-52 6C-24 -44 -6 46 16 4S44 -30 56 0" stroke={l} strokeWidth={15} fill="none" strokeLinecap="round" />, <path key="4" d="M-6 -56L-38 8H-6L-14 58L36 -14H4L16 -56Z" fill={l} />, <g key="5">{[50, 34, 18].map((q, i) => <circle key={q} r={q} fill="none" stroke={i % 2 ? d : l} strokeWidth={9} />)}</g>, <path key="6" d="M0 46C-62 6 -46 -44 -16 -40C-6 -38 0 -28 0 -22C0 -28 6 -38 16 -40C46 -44 62 6 0 46Z" fill={l} />][k]; };
  return (
    <Sv>
      <defs><G id="b" a={[0, 0, 1, 1]} s={[[0, '#d6efe4'], [1, '#a9d9c9']]} /><G id="w" s={[[0, '#c98f5a'], [0.5, '#a86f3e'], [1, '#7d4d28']]} /><G id="sun" a={[0, 0, 1, 1]} s={[[0, '#fff8dc', 0.75], [1, '#fff8dc', 0]]} /></defs>
      <rect width={W} height={H} fill="url(#b)" />{seq(13, (i) => <rect key={i} x={i * 160} width={80} height={H} fill="#fff" opacity={0.14} />)}
      {/* cahaya tingkap + bayang daun */}
      <g transform={`translate(${26 * wave(t, 1)} 0)`}>{[0, 1].map((i) => <path key={i} d={`M${260 + i * 330} 0H${540 + i * 330}L${160 + i * 330} ${H}H${-120 + i * 330}Z`} fill="url(#sun)" />)}</g>
      <rect y={920} width={W} height={160} fill="#f3e4c9" /><rect y={906} width={W} height={18} fill="#fff" />
      <rect x={120} y={196} width={1690} height={76} rx={14} fill="#3a6b5a" opacity={0.25} transform="translate(10 20)" /><rect x={120} y={190} width={1690} height={76} rx={14} fill="url(#w)" />{seq(4, (i) => <path key={i} d={`M140 ${204 + i * 15}C600 ${198 + i * 17} 1200 ${212 + i * 13} 1790 ${204 + i * 15}`} stroke="#6b3f1f" strokeWidth={2.5} fill="none" opacity={0.45} />)}{[170, 1760].map((x) => <circle key={x} cx={x} cy={228} r={9} fill="#e9d6b5" />)}
      {M.map(([c, rb, k], i) => { const x = 270 + i * 230, L = [300, 380, 330, 410, 320, 390, 310][i], e = Math.exp(-((((t * 2 - i * 0.09) % 1 + 1) % 1) * 3.2)), a = 13 * e * Math.sin(TAU * 8 * t - i * 1.6) * 1 + 1.6 * wave(t, 2, i * 0.13), fl = Math.cos(a * 0.06) ; return (
        <g key={i}>
          <g transform={`translate(${x + 18} 256) rotate(${a})`} opacity={0.2}><path d={`M-34 0L-10 ${L}H10L34 0Z`} fill="#1f4a3c" /><circle cy={L + 84} r={92} fill="#1f4a3c" /></g>
          <rect x={x - 11} y={214} width={22} height={40} rx={9} fill="#e9c794" />
          <g transform={`translate(${x} 234) rotate(${a})`}>
            <path d={`M-40 0L-16 ${L}H2L-8 0Z`} fill={mix(rb, '#14202b', 0.25)} /><path d={`M40 0L16 ${L}H-2L8 0Z`} fill={rb} /><path d={`M28 0L11 ${L}H4L16 0Z`} fill="#fff" opacity={0.75} /><path d={`M-30 0L-12 ${L}H-6L-18 0Z`} fill="#fff" opacity={0.5} /><path d="M-42 -8Q0 -26 42 -8L40 8Q0 -8 -40 8Z" fill={mix(rb, '#ffffff', 0.15)} />
            <rect x={-20} y={L - 8} width={40} height={24} rx={7} fill={mix(c, '#4a2f10', 0.25)} />
            <g transform={`translate(0 ${L + 92}) scale(${fl} 1)`}><circle r={90} fill={mix(c, '#4a2f10', 0.3)} cy={5} /><circle r={90} fill={c} /><circle r={78} fill={mix(c, '#4a2f10', 0.16)} /><circle r={78} fill="none" stroke={mix(c, '#ffffff', 0.5)} strokeWidth={4} strokeDasharray={k % 2 ? '5 9' : undefined} />{face(k, c)}<path d="M-64 -50A82 82 0 0 1 -10 -80" stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.7} /></g>
          </g>
          <circle cx={x} cy={228} r={17} fill="#f3d8ab" stroke="#b98a55" strokeWidth={4} />
        </g>); })}
      {/* tanaman */}
      <g transform="translate(96 906)"><path d="M-62 -96H62L46 0H-46Z" fill="#e2815c" /><path d="M-70 -112H70V-88H-70Z" fill="#f09a74" />{seq(7, (i) => <path key={i} d="M0 0C-26 -70 -20 -130 0 -180C20 -130 26 -70 0 0Z" fill={i % 2 ? '#3f9a72' : '#57b288'} transform={`translate(0 -106) rotate(${-66 + i * 22 + 3 * wave(t, 2, i * 0.15)})`} />)}</g>
    </Sv>
  );
};
