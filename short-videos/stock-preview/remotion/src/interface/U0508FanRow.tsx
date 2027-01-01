// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, mulberry32, useT, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

/** barisan kipas pelayan | bilah berputar, garis angin | dalam casis | depan | makro logam | hitam, biru | bawah */
export const U0508FanRow: React.FC = () => {
  const t = useT();
  const F = [-20, 440, 900, 1360, 1820], Y = 360, R = 205;
  return (
    <AbsoluteFill style={{background: '#0b0e13'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="bg" c="#1c222b,#0b0e13" /><LG id="fr" d c="#5a6573,#2b323c,#191d24,#454e5b" /><LG id="bl" d c="#8fa3ba,#3d4a5a,#1b222b" /><RG id="hb" cx="0.4" cy="0.35" r="0.8" c="#c3cfdb,#5b6877,#1d232b" /><RG id="gw" c="#4fb0ff66,#4fb0ff00" /><RG id="in" c="#0b1a2a,#05070a" /></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {F.map((x, i) => { const d = i % 2 ? -1 : 1; return <g key={i} transform={`translate(${x + 60} ${Y})`}><rect x={-226} y={-226} width={452} height={452} rx={30} fill="url(#fr)" /><rect x={-222} y={-222} width={444} height={444} rx={27} fill="none" stroke="#8b98a8" strokeWidth={3} opacity={0.5} /><circle r={R + 8} fill="#07090c" /><circle r={R} fill="url(#in)" /><circle r={R} fill="url(#gw)" opacity={0.7 + 0.3 * wave(t, 2, i * 0.2)} />
          {[[16, 0.16], [8, 0.3], [0, 1]].map(([o, a]) => <g key={o} transform={`rotate(${d * (360 * t * 7 - o) + i * 17})`} opacity={a}>{A(9, (j) => <path key={j} d={`M${d * 20} -52C${d * 90} -84 ${d * 104} -150 ${d * 66} -192Q${d * 18} -206 ${-d * 22} -196C${d * 30} -150 ${d * 14} -96 ${-d * 22} -50Z`} fill="url(#bl)" stroke="#0b0e13" strokeWidth={2} transform={`rotate(${j * 40})`} />)}</g>)}
          <circle r={62} fill="url(#hb)" /><circle r={40} fill="none" stroke="#1d232b" strokeWidth={4} opacity={0.6} /><path d="M0 -24L6 -6L24 0L6 6L0 24L-6 6L-24 0L-6 -6Z" fill="#4fb0ff" transform={`rotate(${d * 360 * t * 7})`} opacity={0.8} />
          {[45, 135, 225, 315].map((a) => <g key={a} transform={`rotate(${a}) translate(0 -272)`}><circle r={15} fill="#9aa7b5" /><path d="M-9 0H9M0 -9V9" stroke="#2b323c" strokeWidth={4} /></g>)}</g>; })}
        <path d="M0 604H1920V650H0Z" fill="#2b323c" /><path d="M0 604H1920" stroke="#8b98a8" strokeWidth={3} opacity={0.6} />
        {A(18, (i) => { const r = mulberry32(i + 4), y = 690 + i * 19, u = fr(r() + t * (2 + (i % 3))), x = -400 + u * 2700, l = 180 + r() * 300; return <path key={i} d={`M${x} ${y}Q${x + l / 2} ${y - 16} ${x + l} ${y}`} stroke="#7cc6ff" strokeWidth={3 + r() * 3} fill="none" opacity={0.4 * Math.sin(Math.PI * u)} strokeLinecap="round" />; })}
      </svg>
    </AbsoluteFill>
  );
};
