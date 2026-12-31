import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Mesin pemusnah dokumen gaya plastisin: helaian turun berterusan, jalur mengerinting ke dalam bakul. */
const R = mulberry32(8);
const DENT = Array.from({length: 46}, () => ({x: R(), y: R(), r: 5 + R() * 14, a: R() * 180}));
const PILE = Array.from({length: 56}, () => ({x: 1010 + R() * 520, y: 850 + R() * 110, a: R() * 360, s: 0.7 + R() * 0.6, c: Math.floor(R() * 4)}));
const CC = ['#fff6e9', '#ffd9c7', '#c9efe0', '#e3d6f7'];
const Clay: React.FC<{d: string; c: string; l: string; s: string; k?: number}> = ({d, c, l, s, k = 14}) => (
  <g><path d={d} fill={s} transform={`translate(${k * 0.5} ${k * 0.9})`} /><path d={d} fill={c} /><path d={d} fill="none" stroke={l} strokeWidth={k * 0.7} opacity={0.55} transform={`translate(${-k * 0.25} ${-k * 0.3})`} strokeLinejoin="round" /><path d={d} fill={c} transform={`translate(${k * 0.12} ${k * 0.22})`} /></g>
);
const curl = (len: number, ph: number, t: number) => {
  let d = 'M0 0';
  for (let i = 1; i <= 14; i++) { const u = i / 14; d += `L${(Math.sin(u * 9 + 6.283 * (t * 2 + ph)) * 20 * u).toFixed(1)} ${(u * len).toFixed(1)}`; }
  return d;
};

export const Y204ClayShredder: React.FC = () => {
  const t = useT();
  const hum = wave(t, 30) * 1.6, pages = 4;
  return (
    <AbsoluteFill style={{background: '#f8b89c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.35" cy="0.3" r="0.95"><stop offset="0" stopColor="#ffd8c2" /><stop offset="0.6" stopColor="#f9b697" /><stop offset="1" stopColor="#e08d74" /></radialGradient>
          <linearGradient id="tb" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#a98be0" /><stop offset="1" stopColor="#7c5dbb" /></linearGradient>
          <linearGradient id="bn" x1="0" x2="1"><stop offset="0" stopColor="#ffffff" stopOpacity="0.5" /><stop offset="0.25" stopColor="#ffffff" stopOpacity="0.12" /><stop offset="0.8" stopColor="#4d2f86" stopOpacity="0.1" /><stop offset="1" stopColor="#4d2f86" stopOpacity="0.36" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#3d2270" stopOpacity="0.6" /><stop offset="1" stopColor="#3d2270" stopOpacity="0" /></radialGradient>
          <clipPath id="above"><rect x={900} y={-600} width={740} height={1036} /></clipPath>
          <clipPath id="below"><path d="M985 560H1555L1530 990H1010Z" /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {DENT.map((d, i) => <ellipse key={i} cx={d.x * W} cy={d.y * 820} rx={d.r * 2.6} ry={d.r * 1.1} transform={`rotate(${d.a} ${d.x * W} ${d.y * 820})`} fill={i % 2 ? '#fff' : '#b85f4a'} opacity={0.1} />)}
        <path d="M0 830C400 808 1300 812 1920 832V1080H0Z" fill="url(#tb)" /><path d="M0 832C400 810 1300 814 1920 834" stroke="#cdb7f3" strokeWidth={12} fill="none" />
        <ellipse cx={1290} cy={1008} rx={430} ry={60} fill="url(#sh)" />
        {/* helaian bergerak ke bawah tanpa henti */}
        <g clipPath="url(#above)">
          {Array.from({length: pages}, (_, i) => {
            const u = (t * 2 + i / pages) % 1, y = -700 + u * pages * 330, sw = wave(t, 2, i * 0.25) * 5;
            return (
              <g key={i} transform={`translate(1270 ${y}) rotate(${sw * 0.25})`}>
                <Clay d="M-170 6C-172 -4 -160 -8 -150 -8H150C164 -8 172 0 170 14L172 292C172 304 164 308 152 308H-154C-166 308 -172 300 -170 288Z" c={i % 2 ? '#fff6e9' : '#fdf0f6'} l="#ffffff" s="#d9a994" k={9} />
                <path d="M-120 60H20" stroke="#f27d72" strokeWidth={24} strokeLinecap="round" /><path d="M-120 116H120M-120 162H120M-120 208H60" stroke="#8fd3bd" strokeWidth={17} strokeLinecap="round" />
                <circle cx={96} cy={250} r={26} fill="#a98be0" /><circle cx={90} cy={243} r={9} fill="#d9c9f7" />
              </g>
            );
          })}
        </g>
        {/* bakul lutsinar dengan jalur */}
        <path d="M985 560H1555L1530 990H1010Z" fill="#c8b2ee" opacity={0.75} />
        <g clipPath="url(#below)">
          {PILE.map((p, i) => <path key={i} d="M-60 0C-40 -34 -20 34 0 0S40 -34 60 0" transform={`translate(${p.x} ${p.y + wave(t, 2, i * 0.13) * 4}) rotate(${p.a + wave(t, 1, i * 0.2) * 7}) scale(${p.s})`} stroke={CC[p.c]} strokeWidth={17} fill="none" strokeLinecap="round" />)}
          {Array.from({length: 15}, (_, i) => {
            const len = 190 + 70 * wave(t, 2, i * 0.21);
            return <g key={i} transform={`translate(${1112 + i * 23} 556)`}><path d={curl(len, i * 0.17, t)} stroke="#c69a8c" strokeWidth={17} fill="none" strokeLinecap="round" transform="translate(5 4)" /><path d={curl(len, i * 0.17, t)} stroke={CC[i % 4]} strokeWidth={16} fill="none" strokeLinecap="round" /></g>;
          })}
          {Array.from({length: 18}, (_, i) => { const u = (t * 3 + i * 0.29) % 1; return <path key={i} d="M-34 0C-22 -20 -10 20 0 0S22 -20 34 0" transform={`translate(${1110 + ((i * 71) % 330)} ${690 + u * u * 230}) rotate(${i * 50 + 360 * u}) scale(${Math.min(1, u * 5) * Math.min(1, (1 - u) * 6)})`} stroke={CC[i % 4]} strokeWidth={16} fill="none" strokeLinecap="round" />; })}
        </g>
        <path d="M985 560H1555L1530 990H1010Z" fill="url(#bn)" /><path d="M1012 985H1528" stroke="#8c6bcd" strokeWidth={26} strokeLinecap="round" /><path d="M1020 590L1038 960" stroke="#fff" strokeWidth={16} opacity={0.55} strokeLinecap="round" />
        {/* kepala mesin */}
        <g transform={`translate(${hum} ${Math.abs(hum) * 0.6})`}>
          <Clay d="M960 455C958 425 985 412 1010 414H1540C1572 412 1590 430 1588 460L1580 548C1578 574 1560 584 1538 582H1006C982 584 966 570 964 548Z" c="#6fcdb0" l="#c5f5e4" s="#3a8d77" k={20} />
          <path d="M1080 436H1460" stroke="#2c6f5e" strokeWidth={26} strokeLinecap="round" /><path d="M1086 432H1454" stroke="#173f36" strokeWidth={13} strokeLinecap="round" />
          <circle cx={1030} cy={512} r={25} fill="#3a8d77" /><circle cx={1027} cy={507} r={23} fill={`rgb(${240 + 14 * wave(t, 4)},${110 + 30 * wave(t, 4)},110)`} /><ellipse cx={1020} cy={499} rx={8} ry={5} fill="#fff" opacity={0.8} />
          <rect x={1400} y={490} width={130} height={40} rx={20} fill="#3a8d77" /><circle cx={1424 + 80 * (0.5 + 0.5 * wave(t, 1))} cy={510} r={17} fill="#ffe08a" />
          {[1110, 1180, 1250, 1320].map((x) => <path key={x} d={`M${x} 494v34`} stroke="#3a8d77" strokeWidth={13} strokeLinecap="round" />)}
          {DENT.slice(0, 16).map((d, i) => <ellipse key={i} cx={990 + d.x * 570} cy={450 + d.y * 120} rx={d.r} ry={d.r * 0.4} transform={`rotate(${d.a} ${990 + d.x * 570} ${450 + d.y * 120})`} fill="#fff" opacity={0.15} />)}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
