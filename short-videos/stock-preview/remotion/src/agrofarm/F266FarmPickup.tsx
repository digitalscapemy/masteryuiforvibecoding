import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Poster retro: trak pikap ladang membawa bakul hasil melalui jalan desa; tiga lapisan latar beralih ke kiri (satu period penuh setiap loop). */
const TEAL = '#1f6f78', CR = '#fbe8c6', OR = '#ef7d3a', DK = '#173f4a', RD = '#c8452f', YL = '#f6b84b';
const rnd = mulberry32(266);
const Strip: React.FC<{n: number; L: number; t: number; children: (r: () => number) => React.ReactNode; seed: number}> = ({n, L, t, children, seed}) => {
  const x = -((t * n) % 1) * L;
  return <>{[0, 1, 2, 3, 4].map((k) => (k * L + x < W + 400 && k * L + x + L > -400) && <g key={k} transform={`translate(${k * L + x} 0)`}>{children(mulberry32(seed))}</g>)}</>;
};
const GRAIN = Array.from({length: 260}, () => ({x: rnd() * W, y: rnd() * H, r: 0.8 + rnd() * 2}));

export const F266FarmPickup: React.FC = () => {
  const t = useT();
  const b1 = wave(t, 14) * 2.2 + wave(t, 5) * 2.4, pit = wave(t, 5, 0.2) * 0.45, rot = t * 360 * 12;
  const Wh: React.FC<{x: number}> = ({x}) => <g transform={`translate(${x} 838)`}><circle r={76} fill={DK} /><circle r={57} fill="#0e2c35" /><g transform={`rotate(${rot})`}><circle r={46} fill={CR} />{[0, 72, 144, 216, 288].map((a) => <path key={a} d="M-9 -14L-6 -36H6L9 -14Z" fill={RD} transform={`rotate(${a})`} />)}<circle r={13} fill={RD} /></g></g>;
  const crate = (x: number, y: number, k: number) => (
    <g transform={`translate(${x} ${y})`}>
      {k === 0 && Array.from({length: 7}, (_, i) => <circle key={i} cx={16 + i * 17} cy={-6 - (i % 2) * 8} r={13} fill={i % 2 ? RD : '#e25a3e'} />)}
      {k === 1 && Array.from({length: 6}, (_, i) => <g key={i}><path d={`M${14 + i * 19} 4q-12 -34 0 -44q12 10 0 44`} fill={i % 2 ? '#7fae4e' : '#5f9445'} /></g>)}
      {k === 2 && Array.from({length: 5}, (_, i) => <path key={i} d={`M${6 + i * 23} 6C${-2 + i * 23} -20 ${26 + i * 23} -30 ${26 + i * 23} 4Z`} fill={i % 2 ? YL : OR} />)}
      <rect width={132} height={64} fill="#b9793f" /><path d="M0 20H132M0 43H132" stroke="#7a4a26" strokeWidth={5} /><path d="M6 0V64M126 0V64" stroke="#dca466" strokeWidth={9} />
    </g>
  );
  return (
    <AbsoluteFill style={{background: CR}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="s266" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8cc7bf" /><stop offset=".55" stopColor="#d9e3c3" /><stop offset=".8" stopColor="#fbdba6" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#s266)" />
        <circle cx={1430} cy={420} r={150} fill="#fff1cf" /><circle cx={1430} cy={420} r={215} fill="#fff1cf" opacity={0.35} />
        <Strip n={1} L={W} t={t} seed={3}>{() => <g fill="#fff6e2">{[[180, 230, 1], [900, 160, 0.8], [1500, 270, 1.1]].map(([x, y, s], i) => <path key={i} transform={`translate(${x} ${y}) scale(${s})`} d="M-130 20H140C170 20 170 -14 138 -16C130 -52 76 -60 58 -34C40 -72 -30 -70 -40 -26C-84 -40 -108 -16 -104 0C-140 -2 -150 20 -130 20Z" />)}</g>}</Strip>
        <Strip n={1} L={1600} t={t} seed={5}>{() => <><path d="M0 640C130 540 270 470 400 520C520 570 560 600 700 540C860 460 980 440 1120 520C1290 620 1420 690 1600 640V900H0Z" fill="#74aaa0" /><path d="M400 520C450 560 470 620 380 700H0V640C130 540 270 470 400 520Z" fill="#8fc0b1" opacity={0.7} /></>}</Strip>
        <Strip n={1} L={2400} t={t} seed={8}>{(r) => <><path d="M0 690C300 610 600 640 900 680C1300 720 1700 600 2400 690V900H0Z" fill="#3f8a7d" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${100 + i * 90} 860L${430 + i * 34} 652`} stroke="#5aa08b" strokeWidth={11} />)}
          {Array.from({length: 13}, (_, i) => { const x = 1000 + i * 106 + r() * 40, s = 0.7 + r() * 0.7; return <g key={i} transform={`translate(${x} ${690 - Math.sin((x - 900) / 480) * 24}) scale(${s})`}><rect x={-5} y={-40} width={10} height={46} fill={DK} /><ellipse cy={-78} rx={36} ry={52} fill={i % 3 ? TEAL : '#2b7f7a'} /></g>; })}
          <g transform="translate(700 660)"><path d="M-90 10V-70L-60 -124H60L90 -70V10Z" fill={RD} /><path d="M-104 -66L-66 -134H66L104 -66" stroke={CR} strokeWidth={11} fill="none" /><rect x={-28} y={-48} width={56} height={58} fill={CR} /><path d="M-24 -44L24 8M24 -44L-24 8" stroke={RD} strokeWidth={6} /><rect x={112} y={-150} width={52} height={160} fill={CR} /><path d="M110 -150A28 28 0 0 1 166 -150Z" fill={YL} /></g></>}</Strip>
        <Strip n={3} L={1280} t={t} seed={13}>{(r) => <><path d="M0 800C200 770 420 788 640 796C860 780 1080 780 1280 800V940H0Z" fill="#e9a545" />{Array.from({length: 64}, (_, i) => { const x = i * 20 + r() * 6, h = 46 + r() * 40; return <path key={i} d={`M${x} 850Q${x - 4} ${850 - h * 0.5} ${x - 10} ${800 - h}l12 -20l6 22Q${x + 6} ${850 - h * 0.4} ${x + 8} 850Z`} fill={i % 3 ? '#f6c566' : '#d58a32'} />; })}</>}</Strip>
        <rect y={846} width={W} height={234} fill={TEAL} /><rect y={846} width={W} height={12} fill={CR} opacity={0.65} /><rect y={920} width={W} height={160} fill={DK} />
        <Strip n={8} L={320} t={t} seed={1}>{() => null}</Strip>
        {Array.from({length: 9}, (_, i) => <rect key={i} x={i * 280 - ((t * 10) % 1) * 280} y={970} width={150} height={13} rx={6} fill={CR} opacity={0.8} />)}
        <ellipse cx={850} cy={914} rx={440} ry={17} fill="#0b242c" opacity={0.75} />
        {/* debu */}
        {Array.from({length: 12}, (_, i) => { const q = (t * 6 + i / 12) % 1; return <circle key={i} cx={470 - q * 380} cy={890 - q * 46 - (i % 3) * 8} r={10 + q * 44} fill={CR} opacity={0.5 * (1 - q) * Math.min(1, q * 8)} />; })}
        <g transform={`translate(850 ${b1}) rotate(${pit} 0 800)`}>
          {/* muatan */}
          {crate(-392, 586, 1)}{crate(-250, 586, 0)}{crate(-322, 516, 2)}<g transform={`rotate(${wave(t, 7) * 0.8} -130 640)`}><path d="M-112 650V556L-92 536H-42L-26 556V650Z" fill="#dfe6da" /><path d="M-92 536V516H-44V536" fill="none" stroke={DK} strokeWidth={8} /><path d="M-112 580H-26" stroke="#8fb0a8" strokeWidth={6} /></g>
          <path d="M-430 640H20V800H-430C-446 800 -446 640 -430 640Z" fill={OR} /><path d="M-430 640H20V662H-430Z" fill="#ffb071" /><path d="M-400 700H0M-400 740H0" stroke="#c75c24" strokeWidth={6} />
          <path d="M0 800V600C2 560 30 470 60 456C100 442 190 440 216 456C240 474 270 560 290 610L430 640C462 648 470 690 470 730V800Z" fill={OR} /><path d="M292 612L430 642C458 650 466 684 468 712C420 680 350 660 286 656Z" fill="#ffb071" />
          <path d="M36 600C40 560 58 490 76 482H126V600ZM142 482H196C214 496 236 560 250 600H142Z" fill="#bfe3dc" /><path d="M60 596L92 486H116L82 596Z" fill="#fff" opacity={0.6} />
          <path d="M134 610V790M20 640V790" stroke="#c75c24" strokeWidth={5} /><rect x={150} y={646} width={40} height={10} rx={5} fill={CR} />
          <circle cx={446} cy={704} r={25} fill={CR} stroke="#c75c24" strokeWidth={6} /><rect x={424} y={770} width={72} height={24} rx={11} fill={CR} /><rect x={-470} y={776} width={56} height={22} rx={10} fill={CR} /><rect x={-440} y={682} width={16} height={38} rx={6} fill={RD} />
          <path d="M-370 806A92 92 0 0 1 -186 806ZM196 806A92 92 0 0 1 380 806Z" fill={DK} />
        </g>
        <Wh x={572} /><Wh x={1138} />
        <Strip n={5} L={960} t={t} seed={21}>{(r) => <>{Array.from({length: 9}, (_, i) => { const x = r() * 940, s = 0.7 + r() * 0.8; return <g key={i} transform={`translate(${x} 1096) scale(${s})`}><path d="M-6 0C-20 -50 -48 -70 -70 -76C-40 -90 -12 -64 0 -24C6 -80 24 -110 50 -124C48 -80 26 -40 14 0Z" fill={i % 2 ? '#2b8077' : '#0f313b'} /></g>; })}</>}</Strip>
        {GRAIN.map((g, i) => <circle key={i} cx={g.x} cy={g.y} r={g.r} fill={i % 2 ? '#fff' : '#5a3a1c'} opacity={0.12} />)}
        <rect x={0} y={0} width={W} height={H} fill="none" stroke={CR} strokeWidth={44} />
      </svg>
    </AbsoluteFill>
  );
};
