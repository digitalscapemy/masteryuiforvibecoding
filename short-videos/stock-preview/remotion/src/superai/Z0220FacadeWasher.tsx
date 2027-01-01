// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const ez = (u) => { u = Math.min(1, Math.max(0, u)); return u * u * (3 - 2 * u); };
const C = 5, CW = 232, RH = 210, X0 = 90, r = mulberry32(220), DUST = Array.from({length: 130}, () => [r() * C * CW, r() * RH * 8, 8 + r() * 22, r()]);
/** Robot bertapak lekat mencuci dinding kaca pencakar langit, bergerak zigzag ke bawah. */
export const Z0220FacadeWasher: React.FC = () => {
  const t = useT();
  const P8 = RH * 8, sc = t * P8, RY = 470, rx = X0 + C * CW / 2 + (C * CW / 2 - 120) * Math.sin(TAU * t * 8), vx = Math.cos(TAU * t * 8), F = Array.from({length: 7}, (_, i) => i);
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4fb4ea" /><stop offset="1" stopColor="#d2f1f7" /></linearGradient><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#bdeaf7" /><stop offset="0.5" stopColor="#6cc0e6" /><stop offset="1" stopColor="#3d93cf" /></linearGradient><clipPath id="c"><rect x={X0} y={0} width={C * CW} height={H} /></clipPath><clipPath id="b"><rect x={X0} y={RY + 74} width={C * CW} height={H} /></clipPath></defs>
<rect width={W} height={H} fill="url(#sk)" /><circle cx={1690} cy={210} r={88} fill="#fff0a3" /><circle cx={1690} cy={210} r={130} fill="#fff0a3" opacity={0.3} />
{[0, 1, 2].map((i) => { const y = ((i * 430 + 300 - t * 430 * 3) % 1290 + 1290) % 1290 - 90; return <path key={i} transform={`translate(${1480 + i * 120} ${y}) scale(${1 - i * 0.15})`} d="M-120 30Q-120 -8 -76 -10Q-60 -62 0 -50Q50 -80 84 -24Q136 -20 130 30Z" fill="#fff" opacity={0.9} />; })}
{[[1290, 640, 110], [1410, 780, 130], [1560, 700, 120], [1700, 830, 120], [1830, 740, 120]].map(([x, y, w], i) => <g key={i}><rect x={x} y={y} width={w} height={500} fill="#8fcbe6" />{Array.from({length: 12}, (_, j) => <rect key={j} x={x + 16 + (j % 3) * (w / 3.4)} y={y + 24 + Math.floor(j / 3) * 56} width={w / 5} height={30} fill="#d9f2fa" />)}</g>)}
<rect x={X0 - 34} width={C * CW + 68} height={H} fill="#1f5f92" /><rect x={X0 + C * CW} width={34} height={H} fill="#17486f" />
<g clipPath="url(#c)"><rect x={X0} width={C * CW} height={H} fill="url(#g)" /><g fill="#fff">{[0, 1, 2].map((i) => <path key={i} transform={`translate(${X0 + 190 + i * 380} ${((i * 520 - t * P8) % 1680 + 1680) % 1680 - 200}) scale(1.5 1.2)`} d="M-120 30Q-120 -8 -76 -10Q-60 -62 0 -50Q50 -80 84 -24Q136 -20 130 30Z" opacity={0.5} />)}</g><path d="M90 1080L560 0H700L230 1080ZM640 1080L1110 0H1160L690 1080Z" fill="#fff" opacity={0.2} /></g>
<g clipPath="url(#b)"><rect x={X0} width={C * CW} height={H} fill="#b59a6a" opacity={0.34} />{DUST.map(([x, y, q, o], i) => { const yy = ((y - sc) % P8 + P8) % P8 - 60; return yy > RY - 40 && yy < 1120 && <ellipse key={i} cx={X0 + x} cy={yy} rx={q * 1.5} ry={q} fill="#8b6f3f" opacity={0.18 + o * 0.25} />; })}</g>
{Array.from({length: C + 1}, (_, i) => <rect key={i} x={X0 + i * CW - 8} width={16} height={H} fill="#1f5f92" />)}{F.map((i) => <rect key={i} x={X0 - 34} y={((i * RH - sc) % (RH * 7) + RH * 7) % (RH * 7) - 90} width={C * CW + 68} height={22} fill="#1f5f92" />)}
{Array.from({length: 46}, (_, i) => { const u = i / 46, tt = t - u * 0.1, x = X0 + C * CW / 2 + (C * CW / 2 - 120) * Math.sin(TAU * tt * 8), y = RY - u * 0.1 * P8; return <g key={i} opacity={(1 - u) * 0.95}>{[0, 1, 2].map((k) => <circle key={k} cx={x + ((i * 37 + k * 61) % 120) - 60} cy={y + 40 + ((i * 23 + k * 31) % 50) - 25 + u * 60} r={(8 + ((i * 7 + k * 5) % 13)) * (1 - u * 0.5)} fill="#fff" />)}</g>; })}
<g transform={`translate(${rx} ${RY})`}><path d={`M0 -60Q${-rx * 0.04} -300 ${(X0 + C * CW / 2 - rx) * 0.5} -600`} stroke="#17486f" strokeWidth={9} fill="none" /><g fill="#17486f" opacity={0.28} transform="translate(12 16)"><rect x={-86} y={-66} width={172} height={120} rx={40} /><rect x={-112} y={56} width={224} height={34} rx={12} /></g>
{[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b], i) => { const st = wave(t, 16, a * b > 0 ? 0 : 0.5); return <g key={i}><path d={`M${a * 60} ${b * 30}L${a * (106 + st * 8)} ${b * 52 - 6}`} stroke="#17486f" strokeWidth={17} strokeLinecap="round" /><circle cx={a * (110 + st * 8)} cy={b * 54 - 6} r={23 + st * 3} fill="#ffb01f" /><circle cx={a * (110 + st * 8)} cy={b * 54 - 6} r={11} fill="#d98800" /></g>; })}
<rect x={-82} y={-64} width={164} height={116} rx={42} fill="#ffcf3f" /><path d="M-82 -6V10Q-82 52 -40 52H40Q82 52 82 10V-6Q0 24 -82 -6Z" fill="#f0a91c" /><rect x={-46} y={-38} width={92} height={44} rx={20} fill="#17486f" /><circle cx={-16 + vx * 6} cy={-16} r={9} fill="#8ff0ff" /><circle cx={20 + vx * 6} cy={-16} r={9} fill="#8ff0ff" /><rect x={-110} y={56} width={220} height={30} rx={12} fill="#f3f8fb" />{Array.from({length: 16}, (_, i) => <rect key={i} x={-106 + ((i * 13.4 + t * 13.4 * 120) % 214)} y={84} width={8} height={17} fill="#2f9bd6" />)}</g>
    </svg></AbsoluteFill>
  );
};
