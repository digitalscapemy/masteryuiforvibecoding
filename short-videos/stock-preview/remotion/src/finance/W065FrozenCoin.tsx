import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Syiling terperangkap dalam bongkah ais kristal; kilauan facet, titisan cair, wap sejuk dan retakan yang menyala. */
const r = mulberry32(165), CX = 1240, CY = 520;
// bongkah: titik hadapan dan sisi
const F = {a: [890, 300], b: [1080, 170], c: [1420, 150], d: [1590, 290], e: [1610, 700], f: [1440, 850], g: [1060, 865], h: [880, 730], m: [1130, 330], n: [1400, 320], o: [1420, 690], p: [1110, 700]};
const Q = 'abm bcn bnm cdn den eon efo fgo gpo ghp hap amp'.split(' '), LUM = [88, 95, 80, 90, 66, 58, 48, 56, 62, 60, 74, 82];
const pts = (s: string) => 'M' + [...s].map((k) => (F as any)[k].join(' ')).join('L') + 'Z';
const CRK = ['M1130 330L1190 400L1170 470L1240 520', 'M1420 690L1350 640L1370 580L1300 540', 'M1400 320L1350 390L1380 440'];
const BUB = Array.from({length: 40}, () => ({x: 940 + r() * 600, y: 250 + r() * 540, s: 2 + r() * 8, p: r()}));
const DR = Array.from({length: 9}, (_, i) => ({x: 930 + i * 78 + r() * 20, p: r(), k: 1 + Math.floor(r() * 2), y0: 700 + (i > 1 && i < 7 ? 150 : 40)}));
const SNO = Array.from({length: 60}, () => ({x: r() * W, p: r(), s: 2 + r() * 5, k: 1 + Math.floor(r() * 2), w: r()}));
export const W065FrozenCoin: React.FC = () => {
  const t = useT(), g = 0.5 - 0.5 * Math.cos(TAU * t), sw = ((t * 2) % 1) * 1500 + 560;
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#0d3b5e 0%, #2f7fa8 45%, #a9d9e8 74%, #e2f3f7 76%, #b9dbe6 100%)'}}>
      <svg width={W} height={H}>
        <defs>
          <radialGradient id="w65c" cx=".36" cy=".3" r=".8"><stop offset="0" stopColor="#fff3b8" /><stop offset=".45" stopColor="#efb93e" /><stop offset="1" stopColor="#8a5a14" /></radialGradient>
          <radialGradient id="w65g"><stop offset="0" stopColor="#fff" stopOpacity=".8" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
          <linearGradient id="w65f" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e8fbff" stopOpacity=".62" /><stop offset=".5" stopColor="#8fd3ea" stopOpacity=".3" /><stop offset="1" stopColor="#3f9cc4" stopOpacity=".5" /></linearGradient>
          <clipPath id="w65k"><path d={pts('abcdefgh')} /></clipPath>
        </defs>
        <path d="M-20 810L140 560L250 660L420 430L560 610L680 520L860 810Z" fill="#6fb3cf" opacity={0.75} /><path d="M420 430L560 610L500 640L440 560L380 650L330 552ZM140 560L250 660L190 670L150 640L90 700L72 666Z" fill="#e2f5fa" opacity={0.85} /><path d="M1300 810L1500 600L1640 700L1760 560L1960 780V830H1300Z" fill="#6fb3cf" opacity={0.55} />
        <path d="M0 806H1920V1080H0Z" fill="#d3ebf2" /><path d={`M0 830L300 812L620 846L900 818L1920 840M120 1080L340 900L620 960L760 880M1500 1080L1420 940L1700 900`} fill="none" stroke="#8fc3d6" strokeWidth={5} opacity={0.8} />
        <ellipse cx={CX} cy={872} rx={470} ry={52} fill="#2f7fa8" opacity={0.4} /><path d={`M860 880C820 850 1000 840 1240 850S1680 850 1660 890S1500 ${940 + 10 * g} 1240 ${936 + 8 * g}S880 930 860 880Z`} fill="#8fd3ea" opacity={0.85} /><path d="M930 890Q1080 866 1240 872" stroke="#fff" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.9} />
        <path d={pts('abcdefgh')} fill="#5fb4d4" />
        <g clipPath="url(#w65k)">
          <circle cx={CX} cy={CY} r={330} fill="url(#w65g)" opacity={0.5} />
          <g transform={`translate(${CX} ${CY + 5 * wave(t, 1)}) rotate(-14)`}><ellipse cx={22} cy={10} rx={208} ry={216} fill="#6d4510" /><ellipse rx={208} ry={216} fill="url(#w65c)" /><ellipse rx={166} ry={172} fill="none" stroke="#8a5a14" strokeWidth={10} />{Array.from({length: 32}, (_, i) => { const a = (i / 32) * TAU; return <circle key={i} cx={187 * Math.cos(a)} cy={194 * Math.sin(a)} r={6} fill="#8a5a14" />; })}<path d="M0 -104L28 -36L102 -32L45 14L64 86L0 46L-64 86L-45 14L-102 -32L-28 -36Z" fill="#d9a02e" stroke="#8a5a14" strokeWidth={9} strokeLinejoin="round" /><path d="M-170 -80A192 200 0 0 1 -50 -188" stroke="#fffbe2" strokeWidth={15} strokeLinecap="round" fill="none" /></g>
          <path d={pts('abcdefgh')} fill="#7fcbe6" opacity={0.3} />
          {Q.map((q, i) => <path key={i} d={pts(q)} fill={`hsl(196 70% ${LUM[i] + 7 * wave(t, 1, i * 0.13)}%)`} opacity={0.42 + 0.14 * wave(t, 2, i * 0.17)} />)}
          <path d={pts('mnop')} fill="url(#w65f)" />
          {BUB.map((b, i) => <circle key={i} cx={b.x} cy={b.y} r={b.s} fill="#fff" opacity={0.28 + 0.2 * wave(t, 2, b.p)} />)}
          {CRK.map((d, i) => <g key={i} fill="none" strokeLinejoin="round" strokeLinecap="round"><path d={d} stroke="#fff" strokeWidth={16} opacity={0.3 * g} /><path d={d} pathLength={100} stroke="#fff" strokeWidth={7} strokeDasharray={`${35 + 65 * g} 200`} /></g>)}
          <path d={`M${sw} 100h120l-260 800h-120Z`} fill="#fff" opacity={0.3} />
        </g>
        {Q.map((q, i) => <path key={i} d={pts(q)} fill="none" stroke="#f3fdff" strokeWidth={4.5} strokeLinejoin="round" opacity={0.6} />)}<path d={pts('abcdefgh')} fill="none" stroke="#fff" strokeWidth={9} strokeLinejoin="round" /><path d="M900 330L1070 206" stroke="#fff" strokeWidth={18} strokeLinecap="round" />
        {DR.map((d, i) => { const u = (t * d.k * 2 + d.p) % 1, y = u < 0.5 ? d.y0 : d.y0 + (890 - d.y0) * ((u - 0.5) / 0.5) ** 2, s = u < 0.5 ? u * 2 : 1; return <g key={i}><path d={`M${d.x} ${y - 20 * s}q${15 * s} ${22 * s} 0 ${36 * s}q${-15 * s} ${-14 * s} 0 ${-36 * s}Z`} fill="#c9f0fa" stroke="#fff" strokeWidth={3} />{u < 0.25 && <ellipse cx={d.x} cy={894} rx={60 * u * 4} ry={11 * u * 4} fill="none" stroke="#fff" strokeWidth={5 * (1 - u * 4)} />}</g>; })}
        {Array.from({length: 9}, (_, i) => { const u = (t * 2 + i / 9) % 1; return <ellipse key={i} cx={880 + i * 92 - u * 110} cy={880 - u * 90} rx={110 + u * 90} ry={34 + u * 30} fill="url(#w65g)" opacity={0.55 * Math.sin(u * Math.PI)} />; })}
        {SNO.map((s, i) => { const u = (t * s.k + s.p) % 1; return <circle key={i} cx={s.x + 40 * Math.sin(TAU * (u + s.w))} cy={-20 + u * 1120} r={s.s} fill="#fff" opacity={0.85} />; })}
      </svg>
    </AbsoluteFill>
  );
};
