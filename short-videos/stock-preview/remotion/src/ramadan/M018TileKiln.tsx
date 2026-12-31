import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Keratan rentas relau bata: jubin bintang di rak membara, api di kebuk bawah, haba naik ke cerobong. */
const CX = 1270;
const BR = (() => { const r = mulberry32(4), o: {a: number; b: number; l: number; c: number}[] = []; for (let l = 0; l < 3; l++) for (let i = 0; i < 26; i++) o.push({a: Math.PI + ((i + (l % 2) * 0.5) / 26) * Math.PI, b: Math.PI + ((i + 0.93 + (l % 2) * 0.5) / 26) * Math.PI, l, c: r()}); return o; })();
const SP = (() => { const r = mulberry32(9); return Array.from({length: 60}, () => ({x: (r() - 0.5) * 620, p: r(), k: 2 + Math.floor(r() * 2), s: 1.5 + r() * 3.5, w: r()})); })();
const SMK = (() => { const r = mulberry32(19); return Array.from({length: 16}, (_, i) => ({p: i / 16, w: r(), s: 0.7 + r() * 0.6})); })();
const star8 = (R: number, q = 0.765) => Array.from({length: 16}, (_, i) => { const a = (i / 16) * TAU - Math.PI / 2, r = i % 2 ? R * q : R; return `${i ? 'L' : 'M'}${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; }).join('') + 'Z';
const GL = ['#1f6f9a', '#2a9d8f', '#f3e3c2', '#27418c', '#c4532d'];

const Tile: React.FC<{x: number; y: number; c: number; heat: number; r: number}> = ({x, y, c, heat, r}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-46} y={-94} width={92} height={94} rx={4} fill="#7a3b1c" /><rect x={-46} y={-94} width={84} height={90} rx={4} fill={GL[c]} />
    <g transform="translate(-4 -49)"><path d={star8(37)} fill={GL[(c + 2) % 5]} stroke="#fff0cf" strokeWidth={2.4} /><path d={star8(20)} fill={GL[(c + 1) % 5]} transform={`rotate(${r})`} /><circle r={6} fill="#fff0cf" /></g>
    <rect x={-46} y={-94} width={92} height={94} rx={4} fill="url(#ht)" opacity={heat} />
    <path d="M-46 0V-94H46" stroke="#ffe2a0" strokeWidth={3} fill="none" opacity={0.3 + heat * 0.7} />
  </g>
);
const flame = (x: number, hh: number, w: number, s: number) => `M${x - w} 0C${x - w * 1.25} ${-hh * 0.34} ${x - w * 0.3 + s} ${-hh * 0.5} ${x + s * 1.6} ${-hh}C${x + w * 0.24 + s} ${-hh * 0.6} ${x + w * 1.3} ${-hh * 0.36} ${x + w} 0Z`;

export const M018TileKiln: React.FC = () => {
  const t = useT();
  const dome = (r: number) => `M${CX - r} 940V560A${r} ${r * 0.94} 0 0 1 ${CX + r} 560V940Z`;
  return (
    <AbsoluteFill style={{background: '#14100f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" gradientUnits="userSpaceOnUse" cx={CX} cy="640" r="1200"><stop offset="0" stopColor="#5b2412" /><stop offset="0.45" stopColor="#2b1511" /><stop offset="1" stopColor="#0f0c0e" /></radialGradient>
          <radialGradient id="in" gradientUnits="userSpaceOnUse" cx={CX} cy="900" r="700"><stop offset="0" stopColor="#ffdf7a" /><stop offset="0.32" stopColor="#ff9430" /><stop offset="0.7" stopColor="#c93d12" /><stop offset="1" stopColor="#5e1408" /></radialGradient>
          <linearGradient id="ht" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#ffd15a" stopOpacity="0.95" /><stop offset="1" stopColor="#ff5a1c" stopOpacity="0.45" /></linearGradient>
          <linearGradient id="f1" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#fff6c4" /><stop offset="0.4" stopColor="#ffc23c" /><stop offset="1" stopColor="#ff6a1a" stopOpacity="0.7" /></linearGradient>
          <linearGradient id="f2" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#ff9a2a" /><stop offset="1" stopColor="#d9380e" stopOpacity="0.5" /></linearGradient>
          <radialGradient id="sk"><stop offset="0" stopColor="#b8877a" stopOpacity="0.5" /><stop offset="1" stopColor="#b8877a" stopOpacity="0" /></radialGradient>
          <radialGradient id="fl" gradientUnits="userSpaceOnUse" cx={CX} cy="980" r="900" gradientTransform="translate(0 860) scale(1 0.12)"><stop offset="0" stopColor="#ff9a42" stopOpacity="0.75" /><stop offset="1" stopColor="#ff9a42" stopOpacity="0" /></radialGradient>
          <clipPath id="ci"><path d={dome(350)} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* dinding bengkel + rak jubin samar */}
        <g opacity={0.5}>{[330, 560].map((y) => <g key={y}><rect x={90} y={y} width={560} height={12} fill="#6b3820" />{Array.from({length: 7}, (_, i) => <rect key={i} x={112 + i * 76} y={y - 58 - (i % 3) * 8} width={50} height={58 + (i % 3) * 8} rx={i % 2 ? 22 : 4} fill={['#3a2320', '#4a2a20', '#33222a'][i % 3]} stroke="#8a4a2a" strokeWidth={2} />)}</g>)}</g>
        <rect y={940} width={W} height={140} fill="#211513" /><rect y={930} width={W} height={150} fill="url(#fl)" opacity={0.8 + 0.2 * wave(t, 5)} />
        {/* asap cerobong */}
        {SMK.map((s, i) => { const u = (t * 2 + s.p) % 1; return <circle key={i} cx={CX + 40 * u * Math.sin(TAU * (u + s.w)) - 120 * u * u} cy={70 - u * 220 + 60} r={(26 + 90 * u) * s.s} fill="url(#sk)" opacity={Math.sin(Math.PI * u) * 0.8} />; })}
        <path d={`M${CX - 78} 150L${CX - 58} 60H${CX + 58}L${CX + 78} 150V260H${CX - 78}Z`} fill="#6e3521" stroke="#2a120b" strokeWidth={5} /><path d={`M${CX - 36} 60H${CX + 36}V250H${CX - 36}Z`} fill="#e0561c" opacity={0.75 + 0.2 * wave(t, 4)} /><path d={`M${CX - 74} 50H${CX + 74}V74H${CX - 74}Z`} fill="#93492b" stroke="#2a120b" strokeWidth={5} />
        {/* badan bata */}
        <path d={dome(476)} fill="#3a1b12" />
        {BR.map((b, i) => { const r0 = 358 + b.l * 39, r1 = r0 + 34, p = (r: number, a: number) => `${(CX + Math.cos(a) * r).toFixed(1)} ${(560 + Math.sin(a) * r * 0.94).toFixed(1)}`; return <path key={i} d={`M${p(r0, b.a)}L${p(r1, b.a)}L${p(r1, b.b)}L${p(r0, b.b)}Z`} fill={['#a4512f', '#8f4327', '#b86239', '#7d3a23'][Math.floor(b.c * 4)]} opacity={1 - b.l * 0.12} />; })}
        {[-1, 1].map((s) => Array.from({length: 27}, (_, i) => { const row = Math.floor(i / 3), l = i % 3; return <rect key={s + '-' + i} x={s < 0 ? CX - 358 - (l + 1) * 39 + 4 : CX + 358 + l * 39} y={562 + row * 42} width={34} height={37} fill={['#a4512f', '#8f4327', '#b86239', '#7d3a23'][(i * 7 + row) % 4]} opacity={1 - l * 0.12} />; }))}
        <path d={dome(350)} fill="url(#in)" stroke="#ffcf7a" strokeWidth={5} />
        <g clipPath="url(#ci)">
          {/* gelombang haba */}
          {Array.from({length: 9}, (_, i) => { const u = (t * 2 + i / 9) % 1, y = 860 - u * 620; let d = ''; for (let x = -360; x <= 360; x += 24) d += `${x > -360 ? 'L' : 'M'}${CX + x} ${(y + 15 * Math.sin(x / 48 + TAU * (t * 3 + i * 0.3))).toFixed(1)}`; return <path key={i} d={d} stroke="#ffe7a0" strokeWidth={11} fill="none" opacity={0.26 * Math.sin(Math.PI * u)} />; })}
          {/* api */}
          <g transform={`translate(${CX} 936)`}>{Array.from({length: 11}, (_, i) => { const x = -310 + i * 62; return <path key={i} d={flame(x, 190 + 50 * wave(t, 6 + (i % 3), i * 0.31), 50, 22 * wave(t, 4 + (i % 2), i * 0.17))} fill="url(#f2)" />; })}{Array.from({length: 10}, (_, i) => { const x = -284 + i * 63; return <path key={i} d={flame(x, 122 + 38 * wave(t, 7 + (i % 3), i * 0.43), 34, 16 * wave(t, 5, i * 0.23))} fill="url(#f1)" />; })}</g>
        </g>
        {/* rak + jubin */}
        {[[470, 3], [614, 4], [758, 4]].map(([y, n], r) => <g key={r}><rect x={CX - (n * 134) / 2 - 24} y={y} width={n * 134 + 48} height={17} rx={3} fill="#2f1710" /><rect x={CX - (n * 134) / 2 - 24} y={y + 11} width={n * 134 + 48} height={6} fill="#ffb24a" opacity={0.85} />
          {[-1, 1].map((s) => <rect key={s} x={CX + s * ((n * 134) / 2 + 4) - 9} y={y + 17} width={18} height={r === 2 ? 170 : 128} fill="#3d1d12" />)}
          {Array.from({length: n}, (_, i) => <Tile key={i} x={CX + (i - (n - 1) / 2) * 134} y={y} c={(i * 2 + r) % 5} r={t * 45} heat={0.36 + 0.34 * wave(t, 2, -r * -0.16 + i * 0.09)} />)}</g>)}
        {/* bara kayu */}
        <g transform={`translate(${CX} 936)`}>{[-240, -130, -10, 110, 226].map((x, i) => <g key={x} transform={`translate(${x} ${i % 2 ? -12 : -4}) rotate(${i % 2 ? 9 : -7})`}><rect x={-72} y={-16} width={144} height={32} rx={15} fill="#3b140a" /><path d="M-60 -5Q-20 -12 10 -3T60 -6" stroke="#ff8c2a" strokeWidth={6} fill="none" opacity={0.6 + 0.4 * wave(t, 3, i * 0.2)} /><ellipse cx={72} rx={9} ry={15} fill="#ffb347" /></g>)}</g>
        <path d={`M${CX - 520} 940H${CX + 520}V976H${CX - 520}Z`} fill="#5b2c1b" /><path d={`M${CX - 520} 940H${CX + 520}`} stroke="#ff9d52" strokeWidth={4} opacity={0.8} />
        {SP.map((s, i) => { const u = (t * s.k + s.p) % 1; return <circle key={i} cx={CX + s.x * (1 - u * 0.55) + 24 * Math.sin(TAU * (u * 2 + s.w))} cy={900 - u * 660} r={s.s * Math.sin(Math.PI * u)} fill="#fff0ae" />; })}
        {/* penyepit di lantai */}
        <g transform="translate(300 1000) rotate(-5)" stroke="#8a5038" strokeWidth={12} fill="none" strokeLinecap="round"><path d="M0 0L320 -26L380 -10" /><path d="M0 -26L320 -4L380 -20" /><circle cx={160} cy={-15} r={8} fill="#d98a5c" stroke="none" /></g>
      </svg>
    </AbsoluteFill>
  );
};
