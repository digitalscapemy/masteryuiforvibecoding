// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
/** Bayang sentuh lembut. */
const Sh: any = ({x, y, rx, ry, o = 0.35, c = '#000'}: any) => { const id = `s${Math.round(x)}_${Math.round(y)}_${Math.round(rx)}`; return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.55" stopColor={c} stopOpacity={o * 0.55} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></>; };

/** set kepala VR dengan panel melengkung mengelilingi | panel mengorbit perlahan | ruang kosong | tiga suku | gradien 3D | ungu, pic | kiri */
export const U0402HeadsetPanels: React.FC = () => {
  const t = useT();
  const X = 1290, Y = 560, bob = wave(t, 1) * 14;
  const P = A(7, (i) => { const a = TAU * (t + i / 7), z = Math.cos(a); return {i, a, z, x: X + Math.sin(a) * 560, y: Y - 20 + z * 130 + bob * 0.5, s: 0.72 + 0.3 * (z + 1) / 2, sk: Math.abs(Math.cos(a)) * 0.62 + 0.38}; }).sort((a, b) => a.z - b.z);
  const panel = ({i, z, x, y, s, sk, a}) => <g key={i} transform={`translate(${x} ${y}) scale(${s * sk} ${s}) skewY(${-Math.sin(a) * z * 14})`} opacity={0.55 + 0.45 * (z + 1) / 2}>
    <path d="M-130 -96Q0 -76 130 -96V96Q0 116 -130 96Z" fill="url(#gl)" stroke="#fff" strokeOpacity={0.55} strokeWidth={2.5} />
    {i % 4 === 0 && A(5, (k) => <rect key={k} x={-96 + k * 40} y={60 - 40 - 50 * (0.5 + 0.5 * wave(t, 2, k * 0.2))} width={24} height={40 + 50 * (0.5 + 0.5 * wave(t, 2, k * 0.2))} rx={8} fill={k % 2 ? '#ffb9a0' : '#fff'} />)}
    {i % 4 === 1 && <><circle cx={-62} cy={2} r={42} fill="none" stroke="#fff" strokeOpacity={0.3} strokeWidth={14} /><circle cx={-62} cy={2} r={42} fill="none" stroke="#ffd37a" strokeWidth={14} strokeDasharray={`${130 + 60 * wave(t, 1)} 300`} strokeLinecap="round" />{A(3, (k) => <rect key={k} x={10} y={-34 + k * 30} width={90 - k * 22} height={13} rx={6} fill="#fff" opacity={0.8} />)}</>}
    {i % 4 === 2 && A(6, (k) => <rect key={k} x={-102 + (k % 3) * 72} y={-58 + Math.floor(k / 3) * 66} width={58} height={52} rx={14} fill={['#ffb9a0', '#9be8ff', '#fff', '#ffd37a', '#d6b3ff', '#8ff0c4'][k]} opacity={0.9} />)}
    {i % 4 === 3 && <><path d="M-110 70L-60 -10L-20 34L30 -46L110 70Z" fill="#9be8ff" opacity={0.85} /><circle cx={74} cy={-48} r={18} fill="#ffd37a" /></>}
  </g>;
  return (
    <AbsoluteFill style={{background: '#2a1a5e'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="bg" d c="#1d1147,#5a35b8,#ef8f9a,#ffd0a8" /><LG id="gl" d c="#ffffff70,#ffffff22,#ffffff40" /><LG id="vs" c="#3a3552,#0d0b18,#1c1830" /><LG id="bd" c="#ffffff,#d9d0ee,#8f83b5" /><LG id="rf" h c="#7f6bff00,#c5a8ff90,#ff9fb055,#7f6bff00" /><LG id="stp" h c="#b6abd6,#6c6194" /></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <ellipse cx={X} cy={Y + 20} rx={560} ry={130} fill="none" stroke="#fff" strokeOpacity={0.25} strokeWidth={2} strokeDasharray="6 14" />
        <Sh x={X} y={930} rx={420} ry={60} o={0.4} c="#1d0b3a" />
        {P.filter((p) => p.z < 0).map(panel)}
        <g transform={`translate(${X} ${Y + bob}) rotate(${wave(t, 1, 0.25) * 2})`}>
          <path d="M-215 -60C-330 -150 330 -150 215 -60L236 -20C330 -205 -330 -205 -236 -20Z" fill="url(#stp)" />
          <path d="M-250 -70Q-250 -128 -180 -134Q0 -150 180 -134Q250 -128 250 -70V50Q250 120 180 126Q110 130 66 92Q0 40 -66 92Q-110 130 -180 126Q-250 120 -250 50Z" fill="url(#bd)" />
          <path d="M-226 -62Q-226 -106 -170 -112Q0 -126 170 -112Q226 -106 226 -62V42Q226 98 172 102Q116 106 74 68Q0 12 -74 68Q-116 106 -172 102Q-226 98 -226 42Z" fill="url(#vs)" />
          <clipPath id="vc"><path d="M-226 -62Q-226 -106 -170 -112Q0 -126 170 -112Q226 -106 226 -62V42Q226 98 172 102Q116 106 74 68Q0 12 -74 68Q-116 106 -172 102Q-226 98 -226 42Z" /></clipPath>
          <g clipPath="url(#vc)"><rect x={-420 + 840 * fr(t * 2)} y={-140} width={170} height={280} fill="url(#rf)" transform="skewX(-18)" /><path d="M-200 -84Q0 -108 200 -84" stroke="#fff" strokeOpacity={0.5} strokeWidth={7} fill="none" strokeLinecap="round" /></g>
          <circle cx={-178} cy={-4} r={9} fill="#9be8ff" opacity={0.6 + 0.4 * wave(t, 3)} /><circle cx={178} cy={-4} r={9} fill="#9be8ff" opacity={0.6 + 0.4 * wave(t, 3)} />
        </g>
        {P.filter((p) => p.z >= 0).map(panel)}
      </svg>
    </AbsoluteFill>
  );
};
