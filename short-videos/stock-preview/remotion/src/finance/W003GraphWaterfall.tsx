import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Cat air: sungai berbentuk garis graf sampai ke tebing lalu menjadi air terjun. */
const r = mulberry32(7);
const G: number[][] = [[-40, 420], [90, 350], [170, 400], [290, 250], [370, 320], [480, 170], [560, 240], [650, 200], [760, 260]];
const LINE = 'M' + G.map((p) => p.join(' ')).join('L');
const RIV = LINE + 'Q880 222 992 318';
const ST = Array.from({length: 58}, (_, i) => ({x: 742 + (i + r()) * 4.4, w: 2 + r() * 7, n: 1 + Math.floor(r() * 3), len: 60 + r() * 170, ph: r(), o: 0.25 + r() * 0.6, c: ['#ffffff', '#d7ebf2', '#8fbcd2', '#5b93b5'][Math.floor(r() * 4)]}));
const MIST = Array.from({length: 26}, () => ({x: 860 + (r() - 0.5) * 420, s: 60 + r() * 120, ph: r(), dx: (r() - 0.5) * 260}));
const BLOT = Array.from({length: 34}, () => ({x: r() * W, y: r() * 760, s: 80 + r() * 260, c: ['#a9c6d6', '#cfdfe6', '#e9dccb', '#b9cbd8'][Math.floor(r() * 4)], o: 0.12 + r() * 0.2}));
const ROCK = Array.from({length: 46}, () => { const y = 330 + r() * 620; return {x: r() * 730, y, w: 60 + r() * 160, h: 30 + r() * 90, o: 0.1 + r() * 0.22, c: r() > 0.5 ? '#2f4656' : '#8a9aa0'}; });
export const W003GraphWaterfall: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#eef3f3, #dfe9ec 60%, #c4d8df)'}}>
      <svg width={W} height={H}>
        <defs>
          {['#a9c6d6', '#cfdfe6', '#e9dccb', '#b9cbd8', '#ffffff'].map((c, i) => <radialGradient key={c} id={'w3b' + i}><stop offset="0" stopColor={c} /><stop offset=".72" stopColor={c} stopOpacity=".7" /><stop offset=".86" stopColor={c} stopOpacity=".95" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient>)}
          <radialGradient id="w3m"><stop offset="0" stopColor="#fff" stopOpacity=".85" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
          <linearGradient id="w3r" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8ea3ab" /><stop offset=".5" stopColor="#5b7482" /><stop offset="1" stopColor="#2c4454" /></linearGradient>
          <linearGradient id="w3f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4f8db2" /><stop offset=".55" stopColor="#9cc6d8" /><stop offset="1" stopColor="#f3fafb" /></linearGradient>
          <linearGradient id="w3p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#cfe4ea" /><stop offset="1" stopColor="#3f7896" /></linearGradient>
          <clipPath id="w3c"><path d={`${LINE}L770 1080H-40Z`} /></clipPath>
        </defs>
        {BLOT.map((b, i) => <ellipse key={i} cx={b.x} cy={b.y} rx={b.s} ry={b.s * 0.6} fill={`url(#w3b${['#a9c6d6', '#cfdfe6', '#e9dccb', '#b9cbd8'].indexOf(b.c)})`} opacity={b.o} />)}
        <path d="M1000 760Q1180 560 1330 640T1620 540T1960 600V980H1000Z" fill="#9db8c4" opacity={0.45} /><path d="M1040 830Q1300 700 1500 740T1960 690V980H1040Z" fill="#7d9fb0" opacity={0.45} />
        <path d={`${LINE}L775 420L752 610L790 760L765 1080H-40Z`} fill="url(#w3r)" />
        <g clipPath="url(#w3c)">{ROCK.map((k, i) => <path key={i} d={`M${k.x} ${k.y}l${k.w * 0.5} ${-k.h * 0.5}l${k.w * 0.6} ${k.h * 0.4}l${-k.w * 0.4} ${k.h}l${-k.w * 0.6} ${-k.h * 0.2}Z`} fill={k.c} opacity={k.o} />)}</g>
        <path d="M735 268Q850 215 985 300Q1000 600 1030 950H700Q770 620 735 268Z" fill="url(#w3f)" opacity={0.9} />
        {ST.map((s, i) => {
          const f = (s.x - 742) / 255, k = 20 + s.len, per = 700, len = 620 + f * 20;
          const x2 = s.x + (f - 0.4) * 90, top = 262 + 40 * f * f - 26 * Math.sin(f * 3.1);
          return <path key={i} d={`M${s.x} ${top}Q${s.x + 4} ${top + 240} ${x2} ${top + len}`} stroke={s.c} strokeWidth={s.w} fill="none" strokeLinecap="round" opacity={s.o} strokeDasharray={`${k} ${per / 2 - k}`} strokeDashoffset={-(t * (s.n + 2) + s.ph) * (per / 2) * 2} />;
        })}
        <path d={RIV} fill="none" stroke="#2d6d94" strokeWidth={34} strokeLinejoin="round" strokeLinecap="round" /><path d={RIV} fill="none" stroke="#67a9ca" strokeWidth={22} strokeLinejoin="round" />
        {[0, 1, 2].map((i) => <path key={i} d={RIV} transform={`translate(0 ${(i - 1) * 7})`} fill="none" stroke="#eaf6fa" strokeWidth={3.5} strokeLinejoin="round" strokeDasharray={`${50 + i * 14} ${70 - i * 14}`} strokeDashoffset={-t * 120 * (6 + i) - i * 40} opacity={0.85} />)}
        {G.slice(1, -1).map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={13 + 2 * wave(t, 2, i * 0.15)} fill="#eef6f8" stroke="#2d6d94" strokeWidth={6} />)}
        <path d="M-10 925Q500 890 960 905T1930 900V1090H-10Z" fill="url(#w3p)" />
        {Array.from({length: 9}, (_, i) => { const u = (t * 2 + i / 9) % 1; return <ellipse key={i} cx={870} cy={945 + u * 40} rx={150 + u * 900} ry={12 + u * 70} fill="none" stroke="#fff" strokeWidth={5 * (1 - u) + 1} opacity={Math.sin(u * Math.PI) * 0.7} />; })}
        {MIST.map((m, i) => { const u = (t * 2 + m.ph) % 1; return <circle key={i} cx={m.x + m.dx * u} cy={940 - u * 210} r={m.s * (0.5 + u)} fill="url(#w3m)" opacity={Math.sin(u * Math.PI) * 0.75} />; })}
      </svg>
    </AbsoluteFill>
  );
};
