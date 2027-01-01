import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useT, wave} from '../lib';
import {Svg, clamp, mix, mod, poly, sm} from './kit0104';
/** Buku nota dengan senarai semak kosong; pen melukis tanda semak satu demi satu pada meja pagi. */
const CK = poly('M-26 2L-7 24L34 -34', 2), NR = 6;
export const N0190ResolutionNotebook: React.FC = () => {
  const t = mod(useT() + 0.62), at = (i: number) => 0.06 + i * 0.12, er = sm(0.9, 0.975, t), rowY = (i: number) => 272 + i * 112, X = 420; let px = 700, py = 960, lift = 1; const cur = (i: number) => { const u = clamp((t - at(i)) / 0.06); return u; };
  const K: [number, number, number][] = [[0, 1010, 930]]; for (let i = 0; i < NR; i++) K.push([at(i) - 0.005, X - 26, rowY(i) + 2], [at(i) + 0.065, X + 34, rowY(i) - 34]); K.push([0.86, 1010, 930], [1, 1010, 930]); for (let i = 0; i < K.length - 1; i++) if (t >= K[i][0] && t <= K[i + 1][0]) { const u = sm(0, 1, (t - K[i][0]) / (K[i + 1][0] - K[i][0])); px = mix(K[i][1], K[i + 1][1], u); py = mix(K[i][2], K[i + 1][2], u); lift = Math.sin(u * Math.PI); } for (let i = 0; i < NR; i++) { const u = cur(i); if (u > 0 && u < 1) { const q = CK[Math.floor(u * (CK.length - 1))]; px = X + q.x; py = rowY(i) + q.y; lift = 0; } }
  const ho = 24 * lift, ln = (x: number, y: number, w: number, k: number) => `M${x} ${y}q${w / 8} -${9 + k} ${w / 4} 0t${w / 4} 0t${w / 4} 0t${w / 4} 0`;
  return (
    <AbsoluteFill style={{background: 'linear-gradient(120deg,#f7ead6,#eed3b2)'}}>
      <Svg>
        {Array.from({length: 5}, (_, i) => <path key={i} d={`M${i * 470 - 300 + 26 * wave(t, 1)} -20h250l-430 1120h-250Z`} fill="#fffaf0" opacity={0.5} />)}
        <g transform="rotate(-3 700 540)"><rect x={232} y={92} width={900} height={930} rx={26} fill="#7a4a24" opacity={0.28} transform="translate(22 30)" /><rect x={232} y={92} width={900} height={930} rx={26} fill="#2f62b5" /><rect x={262} y={104} width={858} height={906} rx={14} fill="#fffdf6" />
          {Array.from({length: 24}, (_, i) => <path key={i} d={`M320 ${146 + i * 37}H1112`} stroke="#c6dcef" strokeWidth={3} />)}<path d="M350 104V1010" stroke="#f0a5a0" strokeWidth={4} />
          <path d={ln(470, 186, 420, 9)} stroke="#2f62b5" strokeWidth={17} fill="none" strokeLinecap="round" /><path d="M470 214q220 -16 430 2" stroke="#ffc53d" strokeWidth={10} fill="none" strokeLinecap="round" />
          {Array.from({length: NR}, (_, i) => { const u = cur(i), n = Math.max(1, Math.floor(u * CK.length)); return <g key={i}><path d={`M${X - 34} ${rowY(i) - 32}q34 -5 68 1q5 34 -1 66q-35 5 -68 0q-5 -34 1 -67Z`} fill="#fff" stroke="#2c3b52" strokeWidth={7} strokeLinejoin="round" /><path d={ln(510, rowY(i) - 12, [470, 380, 510, 420, 490, 350][i], 3)} stroke="#4c5b73" strokeWidth={8} fill="none" strokeLinecap="round" /><path d={ln(510, rowY(i) + 22, [300, 420, 260, 360, 240, 410][i], 2)} stroke="#a9b6c6" strokeWidth={7} fill="none" strokeLinecap="round" />{u > 0 && <path d={'M' + CK.slice(0, n).map((q) => `${X + q.x} ${rowY(i) + q.y}`).join('L')} stroke="#e4573d" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={1 - er} />}</g>; })}
          {Array.from({length: 19}, (_, i) => <g key={i}><circle cx={290} cy={134 + i * 47.5} r={11} fill="#d6dbe2" /><path d={`M290 ${134 + i * 47.5}C262 ${112 + i * 47.5} 206 ${112 + i * 47.5} 210 ${136 + i * 47.5}C214 ${152 + i * 47.5} 252 ${148 + i * 47.5} 268 ${140 + i * 47.5}`} fill="none" stroke="#6d7784" strokeWidth={9} strokeLinecap="round" /></g>)}
          <g transform={`translate(${px + ho * 0.6} ${py - ho})`}><g opacity={0.24} transform={`translate(${10 + ho} ${14 + ho * 1.5}) rotate(38)`}><rect x={-19} y={-430} width={38} height={380} rx={16} fill="#5a3418" /></g><g transform={`rotate(${34 + 3 * wave(t, 6)})`}><path d="M0 0L-17 -54H17Z" fill="#f2c9a0" /><path d="M0 0L-6 -18H6Z" fill="#e4573d" /><rect x={-19} y={-350} width={38} height={298} fill="#2f62b5" /><rect x={-19} y={-350} width={13} height={298} fill="#6d9be0" /><rect x={-20} y={-376} width={40} height={30} fill="#d6dbe2" /><rect x={-19} y={-424} width={38} height={52} rx={14} fill="#f08a80" /></g></g>
        </g>
        <g transform="translate(1540 300)"><circle r={172} fill="#7a4a24" opacity={0.22} cx={16} cy={22} /><circle r={170} fill="#fff" /><circle r={170} fill="none" stroke="#dfe6ee" strokeWidth={8} /><circle r={112} fill="#dfe6ee" /><circle r={102} fill="#7b4425" /><circle r={82} fill="#b87a4c" /><path d="M0 52C-60 8 -40 -40 0 -14C40 -40 60 8 0 52Z" fill="#f3dcc2" /><path d="M98 -30q74 -14 74 30t-74 30" fill="none" stroke="#fff" strokeWidth={26} transform="rotate(30)" />{[0, 1, 2].map((i) => { const u = mod(t * 2 + i / 3); return <path key={i} d={`M${-44 + i * 44} ${-20 - u * 110}q22 -22 0 -46t0 -46`} stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.6 * Math.sin(u * Math.PI)} />; })}</g>
        <g transform="translate(1600 800)">{Array.from({length: 9}, (_, i) => <path key={i} d="M0 0C-44 -70 -34 -160 0 -206C34 -160 44 -70 0 0Z" fill={i % 2 ? '#4f9d73' : '#78c08f'} stroke="#2d6a4b" strokeWidth={4} transform={`rotate(${i * 40 + 4 * wave(t, 1, i * 0.11)})`} />)}<circle r={34} fill="#8fd0a4" stroke="#2d6a4b" strokeWidth={4} /></g>
      </Svg>
    </AbsoluteFill>
  );
};
