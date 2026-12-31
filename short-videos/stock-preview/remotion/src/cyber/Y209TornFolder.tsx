import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Kolaj atas meja: folder manila dikoyak dua, konfeti piksel dan serpihan kertas bertaburan. */
const R = mulberry32(44);
const EDGE = Array.from({length: 23}, (_, i) => ({y: 170 + i * 34, x: (R() - 0.5) * 74}));
const FR = EDGE.map((e) => 8 + R() * 16 + (e.x > 0 ? 4 : 0));
const CON = Array.from({length: 130}, () => { const a = R() * 6.283; return {a, d: 160 + R() * 760, s: 10 + R() * 26, p: R(), c: Math.floor(R() * 5), r: R() * 360, k: 1 + Math.floor(R() * 2), y0: (R() - 0.5) * 640}; });
const C5 = ['#d7263d', '#1b1b1e', '#f7f3e8', '#d7263d', '#4a6b8a'];
const SP = Array.from({length: 240}, () => ({x: R() * W, y: R() * H, l: 6 + R() * 26, a: R() * 180, o: R()}));
const jag = (s: number, off: number) => EDGE.map((e, i) => `${e.x + s * off * FR[i] * 0.9} ${e.y}`);

const Half: React.FC<{side: -1 | 1}> = ({side}) => {
  const far = side * 430, top = side < 0 ? `L${far} 170L${far} 918` : `L${far} 918L${far} 210L${far - 20} 170`;
  const shape = (off: number) => side < 0 ? `M${jag(side, off).join('L')}L-410 918L-430 898V190L-410 150H-250L-205 170Z` : `M${jag(side, off).join('L')}L410 918L430 898V190L410 170Z`;
  return (
    <g data-e={top.length}>
      <path d={shape(0)} fill="#2a1a0c" opacity={0.42} transform="translate(16 22)" />
      <path d={shape(-1)} fill="#fdf6e4" />
      <path d={shape(1)} fill="url(#man)" />
      <path d={side < 0 ? 'M-410 215H-130M-410 890H-120' : 'M150 215H410M140 890H410'} stroke="#b98b45" strokeWidth={4} opacity={0.7} />
      <path d={side < 0 ? 'M-430 200V880' : 'M430 200V880'} stroke="#fff3cf" strokeWidth={5} opacity={0.8} />
    </g>
  );
};

export const Y209TornFolder: React.FC = () => {
  const t = useT();
  const o = 44 + 26 * wave(t, 1) + 6 * wave(t, 3), an = 3.2 + 1.6 * wave(t, 1);
  return (
    <AbsoluteFill style={{background: '#9db3ad'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="man" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#f2d08b" /><stop offset="0.5" stopColor="#e2b566" /><stop offset="1" stopColor="#cc9a4a" /></linearGradient>
          <radialGradient id="bg" cx="0.3" cy="0.2" r="1"><stop offset="0" stopColor="#c3d1c9" /><stop offset="0.7" stopColor="#8ea8a3" /><stop offset="1" stopColor="#5f7d7c" /></radialGradient>
          <pattern id="ht" width="15" height="15" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="7" cy="7" r="4" fill="#1b1b1e" /></pattern>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {SP.map((s, i) => <path key={i} d={`M${s.x} ${s.y}l${s.l * Math.cos(s.a)} ${s.l * Math.sin(s.a)}`} stroke={s.o > 0.5 ? '#fff' : '#38514f'} strokeWidth={1.6} opacity={0.24} />)}
        {/* potongan kolaj di bawah */}
        <g transform="translate(1330 540)">
          <circle r={440 + 10 * wave(t, 1)} fill="#d7263d" /><circle r={440} cx={34} cy={26} fill="url(#ht)" opacity={0.28} />
          <path d="M-640 330L-560 -120L-180 -60L-250 400Z" fill="#1b1b1e" /><path d="M250 -470L620 -400L560 -90L220 -160Z" fill="#f7f3e8" /><path d="M290 -400L560 -350M280 -345L550 -295M272 -290L470 -253" stroke="#8a94a0" strokeWidth={13} />
          <path d="M200 260L560 180L610 420L260 470Z" fill="#4a6b8a" />
        </g>
        {/* kertas dalam yang terdedah */}
        <g transform="translate(1310 540) rotate(-5)">
          <g transform={`rotate(${wave(t, 1, 0.1) * 1.6})`}><path d="M-300 -330L280 -345L300 330L-285 345Z" fill="#fffdf6" stroke="#cfc7b4" strokeWidth={3} />
            {Array.from({length: 13}, (_, i) => <path key={i} d={`M-240 ${-270 + i * 45}H${i % 4 === 3 ? 60 : 230}`} stroke={i % 5 === 1 ? '#d7263d' : '#a9b3bb'} strokeWidth={15} />)}</g>
          {/* belahan folder */}
          <g transform={`translate(${-o} -540) rotate(${-an} -430 900)`}><Half side={-1} /></g>
          <g transform={`translate(${o} -540) rotate(${an} 430 900)`}><Half side={1} />
            <g transform="translate(275 560) rotate(8)"><circle r={78} fill="none" stroke="#d7263d" strokeWidth={13} opacity={0.85} /><path d="M-26 -8V-26A26 26 0 0 1 26 -26V-8M-38 -8H38V40H-38Z" fill="none" stroke="#d7263d" strokeWidth={13} strokeLinejoin="round" opacity={0.85} /></g></g>
          <g transform={`translate(${-o - 330} -350) rotate(${-an - 14})`}><rect x={-88} y={-26} width={176} height={52} fill="#f7f3e8" opacity={0.75} /><path d="M-88 -26l8 9l-8 9l8 9l-8 9l8 9l-8 7M88 -26l-8 9l8 9l-8 9l8 9l-8 9l8 7" fill="none" stroke="#d8cfb8" strokeWidth={3} /></g>
        </g>
        {CON.map((c, i) => {
          const u = (c.p + t * c.k) % 1, e = 1 - (1 - u) ** 2.2, x = 1310 + Math.cos(c.a) * c.d * e, y = 540 + c.y0 * 0.7 + Math.sin(c.a) * c.d * 0.45 * e, s = c.s * Math.min(1, u * 6) * Math.min(1, (1 - u) * 4);
          return <g key={i} transform={`translate(${x} ${y}) rotate(${c.r + 180 * e})`}><rect x={-s / 2 + 5} y={-s / 2 + 8} width={s} height={s} fill="#22302f" opacity={0.3} /><rect x={-s / 2} y={-s / 2} width={s} height={s} fill={C5[c.c]} /></g>;
        })}
      </svg>
    </AbsoluteFill>
  );
};
