import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
/** Palang tumpul: pusat x,y, separuh lebar r, separuh tebal w. */
const plus = (x: number, y: number, r: number, w = r * 0.36) => `M${x - w} ${y - r}h${2 * w}v${r - w}h${r - w}v${2 * w}h${w - r}v${r - w}h${-2 * w}v${w - r}h${w - r}v${-2 * w}h${r - w}z`;

/** Empat tag triage berwarna berayun pada tali di khemah kecemasan; ikon sahaja, tiada tulisan. */
export const D075TriageTags: React.FC = () => {
  const t = useT(), TG = [['#2fa865', '#1f7d4a'], ['#f4b92e', '#c98d12'], ['#e0483a', '#ab2c22'], ['#3b4048', '#22262c']], ry = (x: number) => 210 + 46 * Math.sin((x / W) * Math.PI) + 3 * wave(t, 2, x / 1900);
  const ic = (i: number) => i === 0 ? <><circle cx={-6} cy={-22} r={0} /><path d="M-42 8L-12 40L46 -30" stroke="#fff" strokeWidth={17} fill="none" strokeLinecap="round" strokeLinejoin="round" /></> : i === 1 ? <><path d="M-36 -46H36L6 0L36 46H-36L-6 0Z" fill="#fff" /></> : i === 2 ? <path d="M0 46C-68 -2 -66 -56 -30 -56C-12 -56 -3 -46 0 -34C3 -46 12 -56 30 -56C66 -56 68 -2 0 46Z" fill="#fff" /> : <path d="M-46 0H46" stroke="#fff" strokeWidth={19} strokeLinecap="round" />;
  return (
    <Sv bg="#d9cdb4">
      <defs><G id="tn" v s="0 #b9a67f, .4 #e6d9ba, 1 #cbb891" /><R id="sn" cx={0.7} cy={0.1} r={0.9} s="0 #fff6dc .85, .6 #fff6dc .15, 1 #fff6dc 0" /><G id="pp" d="0 0 1 1" s="0 #ffffff, .6 #f7f1e4, 1 #ddd2bd" /><G id="fd" s="0 #7a6844 .5, .5 #7a6844 0, 1 #7a6844 .35" /><R id="v" r={0.8} s=".5 #4a3a1c 0, 1 #4a3a1c .5" /></defs>
      <rect width={W} height={H} fill="url(#tn)" />{N(7).map((i) => <path key={i} d={`M960 -300L${i * 420 - 300} 1080H${i * 420 - 20}Z`} fill="url(#fd)" opacity={0.4 + 0.12 * wave(t, 1, i / 7)} />)}<path d={N(54).map((i) => `M0 ${i * 20}H1920`).join('')} stroke="#8a774e" strokeWidth={1.500} opacity={0.18} />
      <path d="M740 1080V560Q760 460 960 420Q1160 460 1180 560V1080Z" fill="#fff3d0" opacity={0.65} /><path d={`M740 1080V560Q760 460 960 420Q${860 + 10 * wave(t, 1)} 700 ${800 + 14 * wave(t, 1)} 1080Z`} fill="#c2ad80" /><path d={`M1180 1080V560Q1160 460 960 420Q${1060 - 10 * wave(t, 1)} 700 ${1120 - 14 * wave(t, 1)} 1080Z`} fill="#b39d6e" />
      <rect width={W} height={H} fill="url(#sn)" /><path d={'M-10 ' + ry(0) + N(49).map((i) => `L${i * 40} ${ry(i * 40)}`).join('')} stroke="#5b4a2a" strokeWidth={11} fill="none" transform="translate(6 16)" opacity={0.25} /><path d={'M-10 ' + ry(0) + N(49).map((i) => `L${i * 40} ${ry(i * 40)}`).join('')} stroke="#8a6f42" strokeWidth={10} fill="none" /><path d={'M-10 ' + ry(0) + N(49).map((i) => `L${i * 40} ${ry(i * 40)}`).join('')} stroke="#d9bf8a" strokeWidth={4} fill="none" strokeDasharray="10 8" />
      {TG.map(([c, d], i) => { const x = 360 + i * 400, a = 6.500 * wave(t, 2, i * 0.17) + 2 * wave(t, 5, i * 0.3), sq = 1 - 0.05 * (0.5 + 0.5 * wave(t, 2, i * 0.17 + 0.25)); return (
        <g key={i} transform={`translate(${x} ${ry(x)}) rotate(${a})`}>
          <g transform="translate(16 26) rotate(1)" opacity={0.24}><path d="M-104 120L-58 74H58L104 120V560Q104 580 84 580H-84Q-104 580 -104 560Z" fill="#3a2c10" /></g>
          <path d="M0 0C-26 30 -16 70 0 104M0 0C26 30 16 70 0 104" stroke="#f4ead2" strokeWidth={6} fill="none" /><circle cx={0} cy={0} r={11} fill="#8a6f42" />
          <g transform={`scale(${sq} 1)`}><path d="M-104 120L-58 74H58L104 120V560Q104 580 84 580H-84Q-104 580 -104 560Z" fill="url(#pp)" /><path d="M-104 390H104V560Q104 580 84 580H-84Q-104 580 -104 560Z" fill={c} /><path d="M60 390H104V560Q104 580 84 580H60Z" fill={d} opacity={0.35} /><path d="M-104 390H104" stroke="#fff" strokeWidth={5} strokeDasharray="5 11" /><circle cy={106} r={21} fill={c} /><circle cy={106} r={10} fill="#c9b78f" />
            <path d={plus(-56, 182, 25)} fill="#3b8f76" />{[0, 1, 2].map((q) => <rect key={q} x={-12} y={162 + q * 19} width={[88, 66, 78][q]} height={9} rx={4} fill="#c9bfa8" />)}{N(4).map((q) => <g key={q}><rect x={-80} y={236 + q * 34} width={21} height={21} rx={5} fill="none" stroke="#a99d84" strokeWidth={4} />{(q + i) % 3 === 0 && <path d={`M${-76} ${246 + q * 34}l6 7l11 -14`} stroke={c} strokeWidth={5} fill="none" />}<rect x={-44} y={242 + q * 34} width={[116, 92, 104, 76][(q + i) % 4]} height={9} rx={4} fill="#d5ccb8" /></g>)}<g transform="translate(0 484)">{ic(i)}</g></g>
        </g>); })}
      <rect width={W} height={H} fill="url(#v)" />
    </Sv>
  );
};
