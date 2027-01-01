import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Makro: kerbau Murrah, tanduk bergulung rapat seperti siput; alur tanduk mengalir sepanjang pilin. */
const N = 420, TURN = 2.35;
const sp = (u: number, s: number) => { const a = 2.5 + u * TURN * TAU, r = 268 * Math.pow(1 - u, 1.15) + 16; return [Math.cos(a) * r * s, Math.sin(a) * r, r]; };
const wd = (u: number) => 74 * Math.pow(1 - u, 0.9) + 5;
const FUR = R(5, 420, (r) => [r() * 1500 - 100, 300 + r() * 900, r(), r()]);
export const G0029MurrahHorn: React.FC = () => {
  const t = useT(), nd = wave(t, 1) * 1.3, bl = Math.max(0, 1 - Math.abs(((t * 2) % 1) - 0.5) / 0.025), ear = wave(t, 2) * 8;
  const horn = (s: number) => <g>{Array.from({length: N}, (_, i) => { const u = i / N, [x, y] = sp(u, s), [x2, y2] = sp(Math.min(1, u + 1 / N), s), dx = x2 - x, dy = y2 - y, m = Math.hypot(dx, dy) || 1, q = wd(u), nx = -dy / m, ny = dx / m, rid = 0.5 + 0.5 * Math.sin((u * 46 * (1 + u) - t * 8) * TAU), lit = 0.5 + 0.5 * (nx * s * -0.5 + ny * -0.8) * 1; const c = mix(mix('#14110f', '#5a4636', rid * 0.55 + 0.1), '#c98f5c', Math.max(0, lit - 0.5) * 0.9 * (0.4 + rid * 0.6)); return <path key={i} d={`M${(x + nx * q).toFixed(1)} ${(y + ny * q).toFixed(1)}L${(x - nx * q).toFixed(1)} ${(y - ny * q).toFixed(1)}`} stroke={c} strokeWidth={m + 5} />; })}
    <path d={'M' + Array.from({length: 90}, (_, i) => { const u = i / 90, [x, y] = sp(u, s), [x2, y2] = sp(u + 0.01, s), dx = x2 - x, dy = y2 - y, m = Math.hypot(dx, dy), q = wd(u) * 0.52; return `${x + (dy / m) * q * (1)} ${y - (dx / m) * q}`; }).join('L')} stroke="#ffd9ad" strokeWidth={6} opacity={0.34} fill="none" strokeLinecap="round" /></g>;
  return (
    <AbsoluteFill style={{background: '#7c8a4c'}}><Svg>
      <defs>{rg('b', [[0, '#d9c27a'], [0.5, '#8f9a54'], [1, '#3f4a2a']], 0.78, 0.35, 0.8)}{rg('f', [[0, '#3d342e'], [0.6, '#211b18'], [1, '#100d0c']], 0.55, 0.3, 0.75)}{rg('s', [[0, '#000', 0.55], [1, '#000', 0]])}{rg('bk', [[0, '#fff3c0', 0.5], [1, '#fff3c0', 0]])}</defs>
      <rect width={W} height={H} fill="url(#b)" />{R(3, 24, (r, i) => <circle key={i} cx={1000 + r() * 920 + wave(t, 1, r()) * 30} cy={r() * H} r={40 + r() * 90} fill="url(#bk)" opacity={0.3 + 0.3 * wave(t, 1, r())} />)}
      <g transform={`rotate(${nd} 620 1100)`}>
        <path d={sm([-80, 620, 80, 500, 330, 430, 620, 400, 900, 440, 1120, 560, 1260, 760, 1330, 1120, -80, 1120])} fill="url(#f)" /><path d={FUR.filter(([x, y]) => y > 560 + Math.abs(x - 620) * 0.25 && x < 1260).map(([x, y, q, p]) => `M${x} ${y}q${(x - 620) * 0.02} ${16 + p * 20} ${(x - 620) * 0.05 + q * 8 - 4} ${36 + p * 30}`).join('')} stroke="#6b5a4c" strokeWidth={3} opacity={0.45} fill="none" strokeLinecap="round" />
        {[-1, 1].map((s) => <path key={s} d={sm([620 + s * 190, 560, 620 + s * 330, 560 + ear, 620 + s * 500, 640 + ear * 1.6, 620 + s * 480, 720 + ear * 1.6, 620 + s * 330, 700 + ear, 620 + s * 190, 650])} fill="#1a1513" stroke="#4a3c33" strokeWidth={4} />)}
        {[-1, 1].map((s) => <g key={s} transform={`translate(${620 + s * 330} 330)`}><circle cx={14} cy={26} r={330} fill="url(#s)" />{horn(s)}</g>)}
        <path d={sym([0, 330, 120, 350, 196, 470, 200, 640, 160, 800, 140, 960, 150, 1120, 0, 1120], 620)} fill="url(#f)" stroke="#3a302a" strokeWidth={4} /><path d={sm([560, 380, 600, 360, 604, 560, 590, 760, 560, 900, 540, 700, 536, 500])} fill="#8f7a66" opacity={0.18} />
        <path d={hairs([520, 380, 580, 340, 620, 334, 660, 340, 720, 380], 80, 70, 5, 0, false)} stroke="#2e2622" strokeWidth={7} fill="none" strokeLinecap="round" /><path d={hairs([540, 372, 620, 336, 700, 372], 30, 64, 9, 0.3, false)} stroke="#7d6654" strokeWidth={3} fill="none" strokeLinecap="round" />
        {[-1, 1].map((s) => <g key={s} transform={`translate(${620 + s * 128} 640)`}><ellipse rx={56} ry={44} fill="#0b0908" /><ellipse rx={36} ry={31} fill="#4a2a18" /><circle r={19} fill="#050404" /><circle cx={-10} cy={-10} r={9} fill="#fff" /><ellipse cx={8} cy={12} rx={10} ry={5} fill="#d99a5a" opacity={0.6} /><path d={`M-60 ${-12 + bl * 40}Q0 ${-66 + bl * 74} 60 ${-12 + bl * 40}`} stroke="#2a221e" strokeWidth={20 + bl * 26} fill="none" strokeLinecap="round" /><path d={`M-50 ${-26}Q0 -62 52 -26`} stroke="#6b5a4c" strokeWidth={4} fill="none" /></g>)}
      </g>
    </Svg></AbsoluteFill>
  );
};
