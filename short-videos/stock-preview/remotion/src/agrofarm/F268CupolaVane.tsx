import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Penunjuk angin ayam jantan tembaga di atas kubah pengudaraan bangsal; langit senja sapuan berus mengalir di belakang. */
const rnd = mulberry32(268);
const PX = 1360;
const STR = Array.from({length: 330}, () => { const y = rnd(); return {x: rnd(), y, l: 90 + rnd() * 300, w: 8 + rnd() * 30, k: 1, c: rnd(), b: rnd() - 0.5, o: 0.25 + rnd() * 0.5}; });
const PAL = [['#3c2a63', '#53357a', '#2f2354'], ['#7a3f86', '#9b4a8d', '#5c3678'], ['#c9608f', '#e37a93', '#a94f8d'], ['#f59a8b', '#ffb793', '#e87d8c'], ['#ffd0a0', '#ffe1b3', '#ffb98e']];
const SH = Array.from({length: 9 * 26}, (_, i) => ({r: Math.floor(i / 26), c: i % 26, v: rnd()}));

export const F268CupolaVane: React.FC = () => {
  const t = useT();
  // arah angin: berayun kemudian satu pusingan penuh
  const th = TAU * t + 0.55 * wave(t, 2, 0.1) + 0.2 * wave(t, 5), c = Math.cos(th), s = Math.sin(th);
  const sx = Math.abs(c) < 0.07 ? 0.07 * (c < 0 ? -1 : 1) : c;
  const cop = c > 0 ? '#3f2440' : '#4d2b46';
  return (
    <AbsoluteFill style={{background: '#7a3f86'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="k268" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#33265c" /><stop offset=".35" stopColor="#8a4589" /><stop offset=".65" stopColor="#e77b91" /><stop offset="1" stopColor="#ffd3a1" /></linearGradient>
          <linearGradient id="c268" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffb28e" /><stop offset=".22" stopColor="#8a4560" /><stop offset="1" stopColor="#36203f" /></linearGradient>
          <linearGradient id="r268" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ff9f86" /><stop offset=".3" stopColor="#6b3b63" /><stop offset="1" stopColor="#2b1b3a" /></linearGradient>
          <linearGradient id="b268" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffd6a0" /><stop offset=".4" stopColor="#c96a3e" /><stop offset="1" stopColor="#5a2b35" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#k268)" />
        {STR.map((q, i) => { const X = ((q.x + t) % 1) * (W + 700) - 350, Y = q.y * 1060, p = PAL[Math.min(4, Math.floor(q.y * 5))], col = p[Math.floor(q.c * 3)], e = Math.sin(((q.x + t) % 1) * Math.PI) ** 0.4; return <path key={i} d={`M${X} ${Y}Q${X + q.l / 2} ${Y + q.b * 60 + Math.sin(X / 260) * 18} ${X + q.l} ${Y + q.b * 20}`} stroke={col} strokeWidth={q.w} strokeLinecap="round" fill="none" opacity={q.o * e} />; })}
        {/* awan tebal sapuan */}
        {[[0.1, 330, 1], [0.55, 640, 1.25], [0.82, 210, 0.75]].map(([x0, y, z], k) => { const X = ((x0 + t) % 1) * (W + 900) - 450; return <g key={k} transform={`translate(${X} ${y}) scale(${z})`} opacity={0.85}>{Array.from({length: 13}, (_, i) => { const a = (i / 12) * Math.PI, x = -Math.cos(a) * 190, yy = -Math.sin(a) * (46 + ((i * 7) % 5) * 9); return <path key={i} d={`M${x - 66} ${yy + 22}Q${x} ${yy - 34} ${x + 70} ${yy + 20}`} stroke={['#ffc7a8', '#ff9f98', '#ffe2be', '#d9708f'][i % 4]} strokeWidth={34} strokeLinecap="round" fill="none" />; })}<path d="M-220 34Q0 8 230 34" stroke="#b9558a" strokeWidth={30} strokeLinecap="round" fill="none" /></g>; })}
        {/* bumbung bangsal serong */}
        <path d="M560 1090L1210 850H1510L1960 1010V1090Z" fill="#2b1b3a" /><path d="M560 1090L1210 850H1510L1520 1090Z" fill="#7a3d5c" />
        {SH.map((q, i) => { const y = 862 + q.r * 27, x0 = 1210 - (y - 850) * 2.7, x = x0 + q.c * 46 + (q.r % 2) * 23; return x < 1512 && <path key={i} d={`M${x} ${y}h40l-3 24h-42Z`} fill={['#8f4a66', '#a5576d', '#6f3857', '#c06c74'][Math.floor(q.v * 4)]} />; })}
        <path d="M1200 852H1522" stroke="#ffb892" strokeWidth={9} strokeLinecap="round" />
        {/* kubah */}
        <g transform={`translate(${PX} 0)`}>
          <path d="M-150 884V640H150V884Z" fill="url(#c268)" /><path d="M-128 860V668H-12V860ZM12 860V668H128V860Z" fill="#241632" />{Array.from({length: 8}, (_, i) => <path key={i} d={`M-126 ${676 + i * 24}H-14L-20 ${690 + i * 24}H-126ZM14 ${676 + i * 24}H126V${690 + i * 24}H20Z`} fill={i % 2 ? '#a7586a' : '#c8716f'} />)}
          <path d="M-176 640H176V616H-176Z" fill="url(#c268)" /><path d="M-190 618C-120 600 -70 520 -26 430H26C70 520 120 600 190 618Z" fill="url(#r268)" /><path d="M-184 612C-116 594 -68 520 -26 436" stroke="#ffd2ae" strokeWidth={8} fill="none" strokeLinecap="round" /><path d="M-60 612C-30 560 -14 500 -8 436M60 612C40 560 20 500 10 436" stroke="#2b1b3a" strokeWidth={4} fill="none" opacity={0.6} /><path d="M-162 886H162V866H-162Z" fill="#f0a58a" />
          {/* tiang + penunjuk arah (cincin tanpa huruf) */}
          <circle cy={414} r={24} fill="url(#b268)" /><path d="M0 410V130" stroke="#36203f" strokeWidth={13} /><path d="M-3 400V140" stroke="#ffc79c" strokeWidth={4} />
          <g transform="translate(0 344)">{[0, 1, 2, 3].map((k) => { const a = 0.4 + (k * Math.PI) / 2, x = Math.cos(a) * 110, y = Math.sin(a) * 20; return <g key={k}><path d={`M0 0L${x} ${y}`} stroke="#36203f" strokeWidth={8} /><circle cx={x} cy={y} r={13} fill="url(#b268)" stroke="#36203f" strokeWidth={4} /></g>; })}</g>
          <circle cy={344} r={15} fill="url(#b268)" />
          {/* ayam + anak panah, berputar pada paksi menegak */}
          <g transform={`translate(0 ${234 + s * 5}) skewY(${s * 5}) scale(${sx} 1)`}>
            <path d="M-262 14H250" stroke={cop} strokeWidth={13} /><path d="M250 -18L330 14L250 46Z" fill={cop} /><path d="M-262 14L-330 -26L-300 14L-330 54Z" fill={cop} />
            <path d="M-20 14L-26 -30M30 14L20 -30" stroke={cop} strokeWidth={11} />
            <path d="M118 -178C132 -190 150 -178 150 -164L178 -154L150 -146C146 -120 128 -104 116 -84C104 -44 60 -20 10 -20C-44 -20 -76 -50 -92 -86C-116 -60 -150 -52 -178 -62C-152 -70 -140 -90 -140 -106C-160 -92 -184 -92 -204 -104C-172 -112 -160 -134 -154 -154C-172 -150 -192 -156 -204 -170C-160 -178 -140 -206 -104 -204C-64 -200 -58 -148 -30 -120C10 -96 60 -108 84 -140C96 -156 102 -168 118 -178Z" fill={cop} />
            <path d="M-96 -84C-90 -130 -110 -180 -150 -176M-84 -80C-70 -130 -80 -176 -110 -190" stroke="#ff9f86" strokeWidth={5} fill="none" opacity={0.75} /><path d="M-40 -84C-6 -50 50 -56 78 -96C50 -88 30 -96 10 -92Z" fill="#ff9f86" opacity={0.7} />
            <path d="M104 -178C100 -206 116 -204 118 -190C122 -212 138 -208 136 -190C146 -204 158 -194 148 -174Z" fill="#e2603f" /><path d="M150 -146C160 -132 148 -118 140 -130Z" fill="#e2603f" /><circle cx={132} cy={-164} r={5.5} fill="#ffe2b0" />
          </g>
          <circle cy={248} r={14} fill="url(#b268)" /><path d="M0 130L-9 146H9Z" fill="#ffc79c" />
        </g>
        {/* helaian daun ditiup */}
        {Array.from({length: 12}, (_, i) => { const q = (t * (1 + (i % 2)) + i / 12) % 1, X = q * (W + 200) - 100, Y = 180 + ((i * 173) % 640) + Math.sin(q * TAU * 2 + i) * 46; return <path key={i} transform={`translate(${X} ${Y}) rotate(${q * 720 + i * 40}) scale(${1 + (i % 3) * 0.3})`} d="M-14 0Q0 -11 16 0Q0 9 -14 0Z" fill={['#ffd39e', '#c2486a', '#5a2f5e'][i % 3]} />; })}
      </svg>
    </AbsoluteFill>
  );
};
