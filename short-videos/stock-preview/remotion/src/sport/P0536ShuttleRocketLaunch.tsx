import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {mod, clamp, ss, rnd, arr, F, Shuttle, Grain, Svg, LG} from './bm';

export const P0536ShuttleRocketLaunch: React.FC = () => {
  const t = useT(), u = mod(t + 0.3), lift = u < 0.3 ? 0 : ((u - 0.3) / 0.5) ** 2 * 1500, back = u > 0.84 ? 1 - ss(0.84, 0.97, u) : 0, y = u > 0.84 ? back * 60 : -lift, on = u < 0.82 ? ss(0.12, 0.24, u) : 0, sh = on * 5 * Math.sin(TAU * t * 60 / 2), op = u > 0.8 && u < 0.84 ? 0 : u >= 0.84 ? ss(0.84, 0.93, u) : 1, fl = 1 + 0.12 * wave(t, 40);
  return (
    <AbsoluteFill><Svg bg="#0f5a66">
      <defs><LG id="s" s={[[0, '#0a2f45'], [0.6, '#1a7f86'], [1, '#f2a05a']]} /><LG id="b" x2={1} y2={0} s={[[0, '#fff'], [0.5, '#f2ede0'], [1, '#b9b0a0']]} /></defs><rect width={W} height={H} fill="url(#s)" />{arr(70, (i) => { const q = rnd(i + 2), k = 1 + (i % 3); return <rect key={i} x={q() * W} y={mod(q() + t * 1 * k) * 760 - 20} width={2 + (i % 3)} height={2 + (i % 3) + on * 26 * (u > 0.3 ? 1 : 0)} rx={2} fill="#fff6dc" opacity={0.7} />; })}
      <circle cx={1540} cy={260} r={130} fill="#f2d98a" /><path d="M1372 290C1440 240 1660 210 1716 226C1700 262 1440 320 1372 290Z" fill="none" stroke="#e0603c" strokeWidth={15} />
      <path d="M0 850L240 770L470 840L700 790L1200 850L1500 760L1920 850V1080H0Z" fill="#0c3a48" /><path d="M0 900H1920V1080H0Z" fill="#c9482f" /><path d="M560 900H1360L1640 1080H280ZM620 900L380 1080M1300 900L1540 1080M960 900V1080M500 940H1420" stroke="#fff0d0" strokeWidth={9} fill="none" />
      <path d="M1210 900V250H1290V900Z" fill="none" stroke="#f2c14a" strokeWidth={13} /><path d={arr(8, (i) => `M1210 ${260 + i * 80}L1290 ${340 + i * 80}M1290 ${260 + i * 80}L1210 ${340 + i * 80}`).join('')} stroke="#f2c14a" strokeWidth={7} /><path d={`M1210 430H${1060 + 110 * ss(0.14, 0.26, u) - 110 * ss(0.9, 0.99, u)}M1210 620H${1070 + 100 * ss(0.14, 0.26, u) - 100 * ss(0.9, 0.99, u)}`} stroke="#f2c14a" strokeWidth={17} /><circle cx={1250} cy={236} r={13} fill="#ff5a3c" opacity={0.6 + 0.4 * wave(t, 6)} />
      <g transform={`translate(${960 + sh} ${F(600 + y)})`} opacity={op}>
        {on > 0 && <g opacity={on}><path d={`M-92 236C-130 ${380 * fl} -60 ${520 * fl} 0 ${640 * fl}C60 ${520 * fl} 130 ${380 * fl} 92 236Z`} fill="#ff7a2c" /><path d={`M-60 236C-80 ${340 * fl} -34 ${430 * fl} 0 ${520 * fl}C34 ${430 * fl} 80 ${340 * fl} 60 236Z`} fill="#ffc53c" /><path d={`M-30 236C-38 ${300 * fl} -14 ${350 * fl} 0 ${400 * fl}C14 ${350 * fl} 38 ${300 * fl} 30 236Z`} fill="#fff6d0" /></g>}
        <path d="M-110 120L-230 260L-214 290L-96 236ZM110 120L230 260L214 290L96 236Z" fill="#e0442c" /><path d="M110 120L230 260L214 290L96 236Z" fill="#a82c1a" /><Shuttle x={0} y={-130} s={5.7} rot={-90} tilt={0.14} spin={0.2} pal={{v: '#fff6e4', v2: '#c9bda4', ln: '#8f8168', cork: '#e0442c', cork2: '#8f2413', band: '#f2c14a', th: '#1a7f86'}} /><circle cy={-178} r={28} fill="#f2c14a" /><circle cy={-178} r={19} fill="#1a7f86" /><path d="M-10 -186Q-4 -194 4 -194" stroke="#fff" strokeWidth={5} strokeLinecap="round" fill="none" /><path d="M0 -290V-330" stroke="#f2c14a" strokeWidth={9} strokeLinecap="round" /></g>
      {arr(26, (i) => { const q = rnd(i + 40), d = i % 2 ? 1 : -1, k = clamp((u - 0.14 - q() * 0.16) / 0.5), r = 30 + k * (90 + q() * 90), a = Math.sin(Math.PI * k) ** 0.6 * (u < 0.86 ? 1 : 0); return k > 0 && k < 1 ? <circle key={i} cx={960 + d * k * (160 + q() * 760)} cy={930 - k * q() * 190 + 20 * q()} r={r} fill={i % 3 ? '#fff0dc' : '#f2c9a0'} opacity={0.85 * a} /> : null; })}
    </Svg><Grain a={0.1} /></AbsoluteFill>
  );
};
