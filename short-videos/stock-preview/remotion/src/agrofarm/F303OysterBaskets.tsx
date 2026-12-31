import React from 'react';
import {H, useT, W, wave} from '../lib';

/** Papercut: bakul tiram bergantung pada tali apung, belahan atas dan bawah air. */
const SEA = 420;
const surf = (x: number, t: number, k: number, ph: number, a: number) => Math.sin((x / W) * Math.PI * 2 * k - Math.PI * 2 * (t * 2) + ph) * a;
const layer = (t: number, y: number, k: number, ph: number, a: number) => 'M-20 1120' + Array.from({length: 50}, (_, i) => { const x = -20 + i * 40; return `L${x} ${(y + surf(x, t, k, ph, a)).toFixed(1)}`; }).join('') + 'L1960 1120Z';
const Paper: React.FC<{d: string; f: string; s?: number; dy?: number}> = ({d, f, s = 0.22, dy = 12}) => <g><path d={d} fill="#06212f" opacity={s} transform={`translate(0 ${-dy})`} /><path d={d} fill="#06212f" opacity={s * 0.7} transform={`translate(0 ${-dy * 0.45})`} /><path d={d} fill={f} /></g>;

const Oyster: React.FC<{x: number; y: number; s: number; r: number; c: number}> = ({x, y, s, r, c}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-30 6C-34 -16 -12 -30 10 -26C30 -24 40 -6 32 10C22 26 -22 28 -30 6Z" fill={['#8d9aa0', '#a9b1ad', '#75868f', '#c3c0b0'][c]} />
    <path d="M-22 6C-24 -10 -8 -20 8 -18C22 -16 28 -4 23 7" fill="none" stroke="#eef0e6" strokeWidth={4} opacity={0.7} /><path d="M-12 8C-12 -4 -2 -10 8 -8" fill="none" stroke="#55646c" strokeWidth={3} />
  </g>
);
const Basket: React.FC<{len: number; ang: number; s: number; dark?: boolean; seed: number}> = ({len, ang, s, dark, seed}) => {
  const c = dark ? '#1f5a6b' : '#f3e6c8', b = dark ? '#174a5b' : '#e0a24f', id = `b${seed}`;
  return (
    <g transform={`rotate(${ang}) scale(${s})`}>
      <path d={`M0 0V${len}`} stroke={dark ? '#1b5162' : '#f7ecd2'} strokeWidth={6} />
      <g transform={`translate(0 ${len}) rotate(${-ang * 0.35})`}>
        <path d="M0 -6L-84 46M0 -6L84 46" stroke={dark ? '#1b5162' : '#f7ecd2'} strokeWidth={5} fill="none" />
        {!dark && <rect x={-104} y={52} width={220} height={250} rx={34} fill="#06212f" opacity={0.28} transform="translate(-16 16)" />}
        <rect x={-110} y={44} width={220} height={250} rx={34} fill={dark ? '#1b5162' : '#2c6474'} />
        {[0, 1, 2].map((f) => <g key={f}>
          {!dark && Array.from({length: 5}, (_, i) => <Oyster key={i} x={-78 + i * 39} y={100 + f * 78} s={0.86} r={(i * 47 + f * 31 + seed * 13) % 50 - 25} c={(i + f + seed) % 4} />)}
          <rect x={-114} y={119 + f * 78} width={228} height={9} rx={4} fill={b} />
        </g>)}
        <clipPath id={id}><rect x={-110} y={44} width={220} height={250} rx={34} /></clipPath>
        <g clipPath={`url(#${id})`} stroke={c} strokeWidth={dark ? 3 : 4} opacity={dark ? 0.5 : 0.6}>{Array.from({length: 8}, (_, i) => <path key={i} d={`M${-310 + i * 62} 44l250 250M${-310 + i * 62} 294l250 -250`} />)}</g>
        <rect x={-110} y={44} width={220} height={250} rx={34} fill="none" stroke={b} strokeWidth={11} />
      </g>
    </g>
  );
};
export const F303OysterBaskets: React.FC = () => {
  const t = useT();
  const buoy = [250, 690, 1130, 1570];
  const yAt = (x: number) => SEA + surf(x, t, 2, 0.6, 15);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#f3dfc0'}}>
      <defs>
        <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7ead2" /><stop offset="1" stopColor="#f2c79a" /></linearGradient>
        <linearGradient id="dp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2c8294" /><stop offset="1" stopColor="#0d3a4e" /></linearGradient>
        <linearGradient id="by" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f0713f" /><stop offset="1" stopColor="#bb4526" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#sk)" />
      <circle cx={1500} cy={210} r={104} fill="#c98a5a" opacity={0.25} transform="translate(-8 12)" /><circle cx={1500} cy={210} r={104} fill="#fff6e2" />
      <Paper d="M-20 420V318L120 250L240 300L380 214L560 330L720 290L860 352L1010 330V440Z" f="#c9b9a0" s={0.13} />
      <Paper d="M900 440V360L1080 300L1210 344L1380 268L1560 340L1720 288L1940 352V440Z" f="#a9ac9b" s={0.13} />
      <Paper d="M-20 440V372L200 340L420 380L640 356L900 392L1200 372L1500 396L1940 366V450Z" f="#7d9791" s={0.15} />
      <Paper d={layer(t, SEA - 34, 3, 2, 9)} f="#8fc0bb" />
      <Paper d={layer(t, SEA - 12, 2, 4, 12)} f="#5ea6ab" />
      <path d={layer(t, SEA + 6, 2, 0.6, 15)} fill="url(#dp)" />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${200 + i * 360} ${SEA + 20}L${60 + i * 380 + wave(t, 1, i * 0.2) * 30} 1080H${230 + i * 380 + wave(t, 1, i * 0.2) * 30}L${290 + i * 360} ${SEA + 20}Z`} fill="#bff0e4" opacity={0.07 + 0.03 * wave(t, 1, i * 0.3)} />)}
      <Paper d="M-20 1120V930C200 860 380 940 620 910C860 880 1020 960 1300 920C1560 884 1760 930 1940 890V1120Z" f="#175064" />
      {[70, 470, 910, 1350, 1790].map((x, i) => <g key={i} transform={`translate(${x} ${SEA + 40})`}><Basket len={70} ang={wave(t, 2, -x / W * 2 + 0.55) * 5} s={0.62} dark seed={20 + i} /></g>)}
      <Paper d="M-20 1120V1010C160 960 420 1030 700 1000C1010 968 1240 1040 1500 1004C1700 980 1840 1010 1940 990V1120Z" f="#0f3a4c" />
      {[[120, 1010], [1010, 1005], [1830, 1000]].map(([x, y], i) => <g key={i} fill="#d9763f">{[-26, 0, 26].map((d, j) => <path key={j} d={`M${x + d - 9} ${y + 24}C${x + d - 22} ${y - 40} ${x + d + wave(t, 2, i * 0.3 + j * 0.1) * 16 - 6} ${y - 70} ${x + d * 1.4 + wave(t, 2, i * 0.3 + j * 0.1) * 22} ${y - 118}C${x + d + 24 + wave(t, 2, i * 0.3 + j * 0.1) * 12} ${y - 60} ${x + d + 12} ${y - 20} ${x + d + 9} ${y + 24}Z`} fill={j === 1 ? '#e79a55' : '#c9663a'} />)}</g>)}
      {/* tali utama + pelampung */}
      <path d={'M-20 ' + yAt(-20) + buoy.map((b, i) => { const p = i ? buoy[i - 1] : -190; return `Q${(p + b) / 2} ${yAt((p + b) / 2) + 34} ${b} ${yAt(b) + 12}`; }).join('') + `Q1790 ${yAt(1790) + 34} 1990 ${yAt(1990)}`} fill="none" stroke="#fdf3dc" strokeWidth={9} />
      {[470, 910, 1350].map((x, i) => { const y = yAt(x) + 26; return <g key={i} transform={`translate(${x} ${y})`}><Basket len={96} ang={wave(t, 2, -x / W * 2 + 0.2) * 7} s={1.02} seed={i + 1} /></g>; })}
      {buoy.map((x, i) => <g key={i} transform={`translate(${x} ${yAt(x)}) rotate(${wave(t, 2, -x / W * 2 + 0.35) * 7})`}><path d="M-92 -26C-92 -48 92 -48 92 -26V30C92 50 -92 50 -92 30Z" fill="#06212f" opacity={0.25} transform="translate(-10 12)" /><path d="M-92 -26C-92 -48 92 -48 92 -26V30C92 50 -92 50 -92 30Z" fill="url(#by)" /><path d="M-40 -42V46M40 -42V46" stroke="#fdf0d5" strokeWidth={14} /><path d="M-80 -26C-60 -36 60 -36 80 -26" stroke="#ffc29b" strokeWidth={6} fill="none" /></g>)}
      <path d={layer(t, SEA + 30, 3, 1.4, 11)} fill="#8fdcd4" opacity={0.16} />
    </svg>
  );
};
