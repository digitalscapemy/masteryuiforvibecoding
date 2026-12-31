import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Hujung besi membara melentur jadi gulungan di atas andas, relau bernafas di belakang. */
const sm = (v: number) => { const x = Math.max(0, Math.min(1, v)); return x * x * (3 - 2 * x); };
const bend = (c: number) => { // mula dari kiri jauh, lurus atas andas, kemudian melengkung ke atas-kiri
  const p: number[][] = [[620, 676], [1290, 676]]; let x = 1290, y = 676, a = 0; const n = 70, ds = 900 / n;
  for (let i = 0; i < n; i++) { const q = i / n; a -= ds * c * (0.0036 + 0.0205 * q * q * q); x += Math.cos(a) * ds; y += Math.sin(a) * ds; p.push([x, y]); }
  return p;
};
const path = (p: number[][]) => 'M' + p.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L');
const SPK = (() => { const r = mulberry32(5); return Array.from({length: 70}, () => ({x: 1350 + r() * 560, p: r(), k: 1 + Math.floor(r() * 3), d: (r() - 0.5) * 260, h: 380 + r() * 640, s: 1.5 + r() * 3.6, f: r() * TAU})); })();
const COAL = (() => { const r = mulberry32(15); return Array.from({length: 64}, (_, i) => ({x: 1330 + r() * 560, y: 640 - Math.sin(r() * 3) * 46 + r() * 50, s: 18 + r() * 24, p: r(), a: r() * 90, i})); })();

export const M162IronScroll: React.FC = () => {
  const t = useT(), c = 0.52 + 0.48 * sm(0.5 + 0.5 * Math.cos(TAU * t)), pts = bend(c), heat = 0.86 + 0.14 * wave(t, 3);
  const seg = Array.from({length: 24}, (_, i) => { const a = 1 + Math.floor((i / 24) * 70), b = 1 + Math.floor(((i + 1) / 24) * 70); return {d: path(pts.slice(a, Math.min(pts.length, b + 2))), q: i / 23}; });
  const hot = (q: number) => { const k = Math.min(1, q * 1.7) * heat; return `rgb(${Math.round(70 + 185 * Math.min(1, k * 1.6))} ${Math.round(48 + 175 * Math.max(0, k - 0.25) * 1.2)} ${Math.round(46 + 110 * Math.max(0, k - 0.62) * 1.6)})`; };
  const end = pts[pts.length - 1];
  return (
    <AbsoluteFill style={{background: '#0d0a0b'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="fg" gradientUnits="userSpaceOnUse" cx={1620} cy={600} r={1100}><stop offset="0" stopColor="#ff8a2a" stopOpacity={0.62 + 0.08 * wave(t, 3)} /><stop offset="0.3" stopColor="#c23c0c" stopOpacity="0.36" /><stop offset="1" stopColor="#1a0a08" stopOpacity="0" /></radialGradient>
          <linearGradient id="fl" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#fff0a8" /><stop offset="0.35" stopColor="#ff9c26" /><stop offset="1" stopColor="#d8330a" stopOpacity="0" /></linearGradient>
          <linearGradient id="an" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a5a48" /><stop offset="0.12" stopColor="#4a3a3a" /><stop offset="1" stopColor="#171314" /></linearGradient>
          <linearGradient id="bar" gradientUnits="userSpaceOnUse" x1="0" y1="650" x2="0" y2="702"><stop offset="0" stopColor="#8e7a74" /><stop offset="0.5" stopColor="#4b4143" /><stop offset="1" stopColor="#1f1a1c" /></linearGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#ffc05a" stopOpacity="0.75" /><stop offset="0.4" stopColor="#ff7a1c" stopOpacity="0.3" /><stop offset="1" stopColor="#ff5a0c" stopOpacity="0" /></radialGradient>
          <linearGradient id="wd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#2a1710" /><stop offset="1" stopColor="#6e3b1e" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="#120d0f" />
        {/* dinding bata */}
        {Array.from({length: 14}, (_, y) => Array.from({length: 12}, (_, x) => <rect key={`${x}_${y}`} x={x * 176 - (y % 2) * 88} y={y * 66} width={168} height={58} rx={5} fill={`rgb(${34 + ((x * 7 + y * 5) % 9) + x * 4} ${22 + ((x * 3 + y) % 6)} ${22 + (y % 4)})`} />))}
        {/* gril siap di dinding kiri */}
        <g stroke="#060405" fill="none" strokeWidth={13} strokeLinecap="round" opacity={0.85}>{[0, 1, 2].map((i) => <g key={i} transform={`translate(${130 + i * 150} 0)`}><path d="M0 -20V560" /><path d="M0 120C70 60 130 140 78 180C44 200 30 150 62 146M0 420C70 480 130 400 78 360C44 340 30 390 62 394" /></g>)}<path d="M60 560H500M580 -20V560" /></g>
        <rect width={W} height={H} fill="url(#fg)" />
        {/* relau */}
        <path d="M1250 690V420C1250 250 1420 160 1610 160S1970 250 1970 420V690Z" fill="#241719" /><path d="M1306 690V440C1306 300 1450 220 1610 220S1930 300 1930 440V690Z" fill="#3a0f06" />
        {Array.from({length: 11}, (_, i) => { const x = 1350 + i * 52, h = 210 + 80 * Math.sin(i * 1.3 + 2) + 46 * wave(t, 3 + (i % 3), i * 0.23), b = wave(t, 2 + (i % 2), i * 0.31) * 26; return <path key={i} d={`M${x - 70} 690C${x - 74} ${690 - h * 0.5} ${x + b - 12} ${690 - h * 0.6} ${x + b} ${690 - h * 1.35}C${x + b + 16} ${690 - h * 0.6} ${x + 74} ${690 - h * 0.5} ${x + 70} 690Z`} fill="url(#fl)" opacity={0.72} />; })}
        {COAL.map((k) => <path key={k.i} transform={`translate(${k.x} ${k.y + 14}) rotate(${k.a}) scale(${k.s / 20})`} d="M-20 -6L-6 -19L16 -13L20 6L4 18L-16 12Z" fill={`rgb(${150 + Math.round(90 * (0.5 + 0.5 * wave(t, 2, k.p)))} ${36 + Math.round(70 * (0.5 + 0.5 * wave(t, 2, k.p)))} 14)`} stroke="#1d0a06" strokeWidth={4} />)}
        <path d="M1200 690H1990V760H1200Z" fill="#1a1213" /><path d="M1200 690H1990V700H1200Z" fill="#7a3a1e" />
        {/* andas */}
        <path d="M900 1090L930 900H1280L1310 1090Z" fill="url(#wd)" /><path d="M936 940H1276M926 1000H1288" stroke="#130a07" strokeWidth={12} />
        <path d="M640 700C720 744 800 770 900 776C940 800 960 830 930 880L900 912H1330L1296 880C1270 830 1290 790 1330 776V700Z" fill="url(#an)" /><path d="M640 700H1330V716H680Z" fill="#a8755a" /><path d="M1330 716V776C1290 790 1270 830 1296 880L1330 912" stroke="#ff8a3a" strokeWidth={5} strokeOpacity={0.75} fill="none" />
        {/* besi */}
        <path d={path(pts)} stroke="#000" strokeOpacity={0.5} strokeWidth={44} fill="none" transform="translate(-6 16)" />
        <ellipse cx={(end[0] + pts[40][0]) / 2} cy={(end[1] + pts[40][1]) / 2} rx={330} ry={300} fill="url(#gl)" opacity={heat} />
        <path d="M-20 654H1300V698H-20Z" fill="url(#bar)" /><path d="M-20 659H1300" stroke="#d9a78e" strokeWidth={4} opacity={0.6} />
        {seg.map((s, i) => <path key={i} d={s.d} stroke="#3a0d05" strokeWidth={50} fill="none" strokeLinejoin="round" />)}
        {seg.map((s, i) => <path key={i} d={s.d} stroke={hot(s.q)} strokeWidth={43} fill="none" strokeLinejoin="round" />)}
        {seg.slice(6).map((s, i) => <path key={i} d={s.d} stroke="#fff3c4" strokeOpacity={0.05 + 0.6 * Math.max(0, s.q - 0.3) * heat} strokeWidth={15} fill="none" strokeLinejoin="round" />)}
        <circle cx={end[0]} cy={end[1]} r={21} fill="#ffe9a6" opacity={heat} />
        {SPK.map((s, i) => { const p = (t * s.k + s.p) % 1; return <circle key={i} cx={s.x + s.d * p + Math.sin(p * 9 + s.f) * 18} cy={690 - p * s.h} r={s.s * Math.sin(Math.PI * Math.min(1, p * 1.05))} fill={i % 3 ? '#ffb14a' : '#ffe39a'} opacity={1 - p * 0.7} />; })}
      </svg>
    </AbsoluteFill>
  );
};
