import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Dakwat percik: lembu jantan Camargue berlari menerusi air paya, titisan dan calitan tinta. */
const K = '#15171c';
const DR = R(5, 170, (r) => [Math.floor(r() * 4) / 4 + r() * 0.03, r(), r(), r()]);
const BLOT = R(6, 40, (r) => [r() * W, 700 + r() * 320, r() * 3 + 1, r()]);
const ST = R(7, 46, (r) => [r() * 2400, 800 + r() * 240, 90 + r() * 300, 2 + r() * 9]);
export const G0021CamargueSplash: React.FC = () => {
  const t = useT(), k = 8, p = t * k, b = Math.sin(p * TAU) * 26, pit = Math.cos(p * TAU) * 5, D = 2400;
  const lg4 = (x: number, y: number, o: number, h: boolean, c: string) => { const a = Math.sin((p + o) * TAU), q = Math.cos((p + o) * TAU), kx = x + a * 80 + (h ? -10 : 14), ky = y + 90 - Math.abs(a) * 14, fx = x + a * 170 - (q > 0 ? 30 * q : 0), fy = y + 200 - Math.max(0, q) * 90 - Math.abs(a) * 26; return <g key={o + '' + h}><path d={tube([x, y, kx, ky, (kx + fx) / 2 + (h ? -16 : 6), (ky + fy) / 2, fx, fy], h ? [58, 32, 18, 15] : [44, 26, 16, 14])} fill={c} /><path d={`M${fx - 16} ${fy - 6}l34 0l6 22h-44z`} fill={c} /></g>; };
  return (
    <AbsoluteFill style={{background: '#efece4'}}><Svg>
      <defs>{lg('s', [[0, '#f4f1e9'], [0.55, '#f3d9b8'], [0.7, '#e98a45', 0.85], [0.72, '#b9c3c8'], [1, '#8c9aa3']])}{rg('w', [[0, '#4c555e', 0.5], [1, '#4c555e', 0]])}</defs>
      <rect width={W} height={H} fill="url(#s)" /><circle cx={420} cy={560} r={130} fill="#e2662a" opacity={0.85} /><path d="M0 742C300 722 500 748 900 734S1500 720 1920 742V770H0Z" fill="#59646c" opacity={0.55} />
      {[0, 1].map((i) => { const u = (t + i / 2) % 1; return <g key={i} transform={`translate(${W + 300 - u * (W + 700)} ${250 + i * 90})`}>{[0, 1, 2, 3].map((j) => <path key={j} transform={`translate(${j * 90} ${(j % 2) * 30 + j * 8})`} d={`M0 0q-26 ${-20 - wave(t, 8, j * 0.2) * 24} -58 -8M0 0q26 ${-20 - wave(t, 8, j * 0.2) * 24} 58 -8`} stroke="#c9546a" strokeWidth={7} fill="none" strokeLinecap="round" />)}</g>; })}
      {ST.map(([x, y, l, w1], i) => { const X = ((x - t * D * (1 + Math.floor((y - 800) / 120))) % D + D) % D - 300; return <path key={i} d={`M${X} ${y}q${l / 2} ${-6} ${l} 0q${-l / 2} 9 ${-l} 0`} fill={i % 3 ? '#fff' : '#3a434b'} opacity={0.5} strokeWidth={w1} />; })}
      <ellipse cx={1200} cy={930} rx={600} ry={80} fill="url(#w)" />
      <g transform={`translate(1190 ${590 + b}) rotate(${pit})`}>
        {lg4(190, 80, 0.14, false, '#2e3138')}{lg4(-230, 70, 0.6, true, '#2e3138')}
        <path d={tube([-320, -50, -430, -110 - b, -520, -60 + b, -590, -120], [17, 12, 11, 24])} fill={K} />
        <path d={sm([-320, -70, -200, -104, -40, -86, 90, -140, 210, -150, 300, -60, 290, 60, 220, 140, 80, 120, -80, 84, -220, 116, -320, 70])} fill={K} />
        <path d={hairs([-320, -70, -200, -104, -40, -86, 90, -140, 210, -150], 70, 30, 4, -0.9, false)} stroke={K} strokeWidth={6} strokeLinecap="round" fill="none" />
        <path d="M-280 -40C-180 -70 -60 -60 60 -100M-230 20C-170 60 -140 60 -110 70M120 -90C170 -40 170 40 130 90" stroke="#fff" strokeWidth={7} opacity={0.3} fill="none" strokeLinecap="round" strokeDasharray="60 12 20 8" />
        <g transform={`rotate(${14 - pit * 1.6} 250 -60)`}><path d={sm([180, -120, 270, -170, 350, -150, 400, -90, 450, -10, 440, 30, 390, 40, 330, 10, 260, 50])} fill={K} /><path d={tube([340, -150, 380, -210, 440, -240, 470, -310], [19, 16, 11, 2])} fill={K} /><path d={tube([300, -160, 320, -220, 370, -256, 380, -326], [17, 14, 10, 2])} fill="#2e3138" /><path d={sm([300, -136, 240, -170, 206, -150, 250, -112])} fill={K} stroke="#efece4" strokeWidth={4} /><circle cx={376} cy={-86} r={7} fill="#e98a45" /><path d="M424 6q14 -4 18 -14" stroke="#efece4" strokeWidth={5} fill="none" /></g>
        {lg4(230, 90, 0, false, K)}{lg4(-250, 80, 0.48, true, K)}
      </g>
      {DR.map(([o, a, s, z], i) => { const u = ((p + o) % 1), f = Math.floor(i % 2), x0 = f ? 1420 : 960, an = -Math.PI * (0.12 + a * 0.76), v = 260 + s * 520, x = x0 + Math.cos(an) * v * u - 330 * u, y = 830 + Math.sin(an) * v * u + 620 * u * u, r = (4 + z * z * 24) * (1 - u); return u > 0.96 || y > 900 ? null : <path key={i} transform={`translate(${x} ${y}) rotate(${(Math.atan2(Math.sin(an) * v + 1240 * u, Math.cos(an) * v - 330) * 180) / Math.PI})`} d={`M${-r * 2.4} 0Q0 ${-r} ${r} 0Q0 ${r} ${-r * 2.4} 0Z`} fill={i % 3 ? '#fff' : K} stroke={i % 3 ? '#59646c' : 'none'} strokeWidth={2} opacity={0.95} />; })}
      {[0, 1, 2, 3].map((i) => { const u = (p * 1 + i / 4) % 1; return <ellipse key={i} cx={(i % 2 ? 1400 : 950) - u * 260} cy={850 + (i > 1 ? 16 : 0)} rx={50 + u * 170} ry={9 + u * 26} fill="none" stroke="#fff" strokeWidth={8 * (1 - u)} />; })}
      {BLOT.map(([x, y, r, q], i) => <circle key={i} cx={x} cy={y} r={r * 2} fill={K} opacity={0.1 + q * 0.2} />)}
      {R(22, 26, (r, i) => { const x = r() * W, h = 80 + r() * 190, l = (r() - 0.5) * 60 - 20; return <path key={i} d={`M${x} 1090Q${x + l * 0.2} ${1090 - h * 0.6} ${x + l + wave(t, 2, x / 1900) * 14} ${1090 - h}`} stroke={K} strokeWidth={4 + r() * 5} fill="none" strokeLinecap="round" />; })}
    </Svg></AbsoluteFill>
  );
};
