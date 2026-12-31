import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Claymation: router kecil bertahan di belakang tembok beg pasir ketika banjir paket naik. */
const r0 = mulberry32(155);
const BAG = (() => { const o: {x: number; y: number; r: number; s: number}[] = []; for (let l = 0; l < 5; l++) for (let i = 0; i < 8 - (l % 2); i++) o.push({x: 960 + (i - (7 - (l % 2)) / 2) * 152, y: 930 - l * 62, r: (r0() - 0.5) * 9, s: 0.95 + r0() * 0.12}); return o; })();
const PK = Array.from({length: 26}, (_, i) => ({x: (i / 26) * 2200, p: r0(), s: 34 + r0() * 34, c: ['#ff6b57', '#ffc94d', '#ff8f6b', '#e8475f'][i % 4], row: i % 2, d: r0() * 50}));
const Bag: React.FC<{x: number; y: number; r: number; s: number}> = ({x, y, r, s}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><ellipse cx={4} cy={30} rx={84} ry={16} fill="#5a3416" opacity={0.35} /><path d="M-82 -6C-88 -34 -50 -38 0 -36C52 -38 88 -34 82 -4C90 24 52 36 0 34C-52 36 -90 22 -82 -6Z" fill="url(#bg)" /><path d="M-60 -22C-30 -30 10 -28 40 -26" stroke="#ffe9c0" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.7} /><path d="M-86 -14L-104 -24L-100 4Z" fill="#b98645" /><path d="M-50 12Q0 22 50 10" stroke="#96682f" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.6} /></g>;

export const Y155SandbagRouter: React.FC = () => {
  const t = useT();
  const L = 700 + wave(t, 1) * 26;
  const surf = (x: number, k: number, dy: number, ph: number) => L + dy + Math.sin(TAU * (x / 480 - t * k + ph)) * 20 + Math.sin(TAU * (x / 240 + t * k + ph)) * 7;
  const water = (k: number, dy: number, ph: number, f: string, o = 1) => <path d={`M0 1080V${surf(0, k, dy, ph)}` + Array.from({length: 49}, (_, i) => `L${i * 40} ${surf(i * 40, k, dy, ph).toFixed(1)}`).join('') + 'V1080Z'} fill={f} opacity={o} />;
  const cube = (p: (typeof PK)[number], i: number) => { const x = ((p.x + t * 2200 * (p.row ? 1 : -1)) % 2200 + 2200) % 2200 - 140, y = surf(x, 2, p.row ? 40 : -6, 0.2) + p.d * 0.3, s = p.s; return <g key={i} transform={`translate(${x} ${y}) rotate(${wave(t, 3, p.p) * 16 + i * 31})`}><path d={`M${-s} ${-s * 0.8}Q${-s} ${-s} ${-s * 0.8} ${-s}H${s * 0.8}Q${s} ${-s} ${s} ${-s * 0.8}V${s * 0.8}Q${s} ${s} ${s * 0.8} ${s}H${-s * 0.8}Q${-s} ${s} ${-s} ${s * 0.8}Z`} fill={p.c} /><path d={`M${-s * 0.7} ${-s * 0.7}H${s * 0.5}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.6} /><path d={`M${s * 0.72} ${-s * 0.5}V${s * 0.74}H${-s * 0.5}`} stroke="#8c1f28" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={0.3} /><circle cx={-s * 0.25} r={s * 0.14} fill="#5a1220" /><circle cx={s * 0.25} r={s * 0.14} fill="#5a1220" /></g>; };
  return (
    <AbsoluteFill style={{background: '#cfe6ee'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9fc6d9" /><stop offset="1" stopColor="#f4ead6" /></linearGradient><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#efcb8c" /><stop offset=".6" stopColor="#d3a25c" /><stop offset="1" stopColor="#9c6d34" /></linearGradient>
          <linearGradient id="w1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6fb9e6" /><stop offset="1" stopColor="#2b6cb0" /></linearGradient><linearGradient id="w2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a9ad6" /><stop offset="1" stopColor="#1c4f8f" /></linearGradient>
          <linearGradient id="rt" x1="0" y1="0" x2=".4" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset=".7" stopColor="#e6e2da" /><stop offset="1" stopColor="#b9b2a6" /></linearGradient><linearGradient id="cl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#c3d6e0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#sk)" />
        {[[220, 200, 1.1], [1640, 170, 1.25], [1260, 90, 0.7], [640, 110, 0.75]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + wave(t, 1, i * 0.27) * 24} ${y}) scale(${s})`}><path d="M-150 40C-196 30 -186 -34 -128 -30C-116 -92 -30 -98 -8 -54C30 -90 110 -66 106 -14C160 -18 170 40 122 44Z" fill="url(#cl)" /><path d="M-116 -8C-104 -50 -60 -66 -30 -48" stroke="#fff" strokeWidth={13} strokeLinecap="round" fill="none" /></g>)}
        <path d="M0 640C300 560 620 610 960 620C1300 630 1620 560 1920 630V1080H0Z" fill="#9cc48a" />
        {water(1, -56, 0.5, '#93cdec')}{PK.filter((p) => !p.row).map(cube)}{water(2, -10, 0.2, 'url(#w1)')}
        {/* pulau kering + router */}
        <path d="M430 1080C440 860 620 700 960 700C1300 700 1480 860 1490 1080Z" fill="#b98a5a" /><path d="M470 1080C500 880 660 730 960 730C1260 730 1420 880 1450 1080Z" fill="#d1a574" />
        <g transform={`translate(960 ${590 + Math.abs(wave(t, 4)) * -7}) rotate(${wave(t, 2) * 1.6}) scale(1.25)`}>
          {[-130, 0, 130].map((x, i) => <g key={x} transform={`translate(${x} -50) rotate(${(i - 1) * 9 + wave(t, 4, i * 0.2) * 4})`}><path d="M0 0V-170" stroke="#3b4654" strokeWidth={24} strokeLinecap="round" /><path d="M-5 -10V-160" stroke="#8595a6" strokeWidth={6} strokeLinecap="round" /><circle cy={-178} r={17} fill={['#45c48a', '#ffc94d', '#45c48a'][i]} /></g>)}
          <path d="M-196 -40Q-200 -66 -172 -66H172Q200 -66 196 -40L190 50Q188 76 160 76H-160Q-188 76 -190 50Z" fill="url(#rt)" /><path d="M-168 -48H120" stroke="#fff" strokeWidth={13} strokeLinecap="round" />
          <rect x={-160} y={-28} width={320} height={50} rx={25} fill="#27313c" />{[0, 1, 2, 3, 4, 5, 6].map((i) => <circle key={i} cx={-126 + i * 42} cy={-3} r={11} fill={i > 4 ? '#ff6b57' : '#45c48a'} opacity={0.3 + 0.7 * Math.max(0, wave(t, 4 + (i % 4), i * 0.23))} />)}
          {[0, 1, 2, 3].map((i) => <circle key={i} cx={108 + i * 21} cy={46} r={7.5} fill={i === 3 ? '#ff6b57' : '#45c48a'} opacity={0.35 + 0.65 * Math.max(0, wave(t, 4 + i, i * 0.3))} />)}
          {[0, 1].map((i) => { const u = (t * 3 + i / 2) % 1; return <path key={i} d={`M${-60 - u * 80} ${-240 - u * 50}Q0 ${-320 - u * 70} ${60 + u * 80} ${-240 - u * 50}`} fill="none" stroke="#45c48a" strokeWidth={17} strokeLinecap="round" opacity={Math.sin(Math.PI * u)} />; })}
        </g>
        {BAG.map((b, i) => <Bag key={i} {...b} y={b.y + wave(t, 2, i * 0.07) * 1.6} />)}
        {/* air depan mengelilingi, rendah di tengah supaya beg nampak */}
        {PK.filter((p) => p.row).map((p, i) => <g key={i} transform="translate(0 170)">{cube(p, i)}</g>)}
        <g transform="translate(0 200)">{water(3, 0, 0.7, 'url(#w2)', 0.96)}<path d={'M' + Array.from({length: 49}, (_, i) => `${i * 40} ${(surf(i * 40, 3, 6, 0.7)).toFixed(1)}`).join('L')} fill="none" stroke="#cdeafa" strokeWidth={13} strokeLinecap="round" opacity={0.8} /></g>
      </svg>
    </AbsoluteFill>
  );
};
