import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Line art: wisel gembala; gelombang bunyi merambat dan menjadi anjing berlari. */
const GD = '#e3b75a', BG = '#12352c';
export const G0110DogWhistle: React.FC = () => {
  const t = useT(), k = 8;
  const S = (w0: number, c = GD, o = 1) => ({stroke: c, strokeWidth: w0, fill: 'none', opacity: o, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const});
  const dog = (x: number, y: number, s: number, ph: number, o: number) => { const a = (t * k + ph) * TAU, q = Math.sin(a), c = Math.cos(a), st = q * 26, lg4 = (X: number, d: number, h: number) => { const b = Math.sin(a + d), m = Math.cos(a + d); return `M${X} 6Q${X + b * 40 + h * 12} ${50 - Math.abs(b) * 10} ${X + b * 100} ${104 - Math.max(0, m) * 46}`; }; return <g transform={`translate(${x} ${y - c * 14}) scale(${s})`} opacity={o}><path d={`M${-130 - st * 0.3} -10C${-180 - st * 0.3} -34 ${-210 - st * 0.3} ${-20 - q * 20} ${-250 - st * 0.3} ${-40 - q * 26}`} {...S(9)} /><path d={`M${-130 - st * 0.3} -14C-70 ${-60 + q * 20} 20 ${-44 - q * 16} ${96 + st * 0.4} -40C${116 + st * 0.4} -74 ${140 + st * 0.4} -92 ${172 + st * 0.4} -88L${226 + st * 0.4} -62C${230 + st * 0.4} -48 ${190 + st * 0.4} -42 ${166 + st * 0.4} -40C${140 + st * 0.4} -20 ${120 + st * 0.4} 20 ${84 + st * 0.4} 26C20 ${30 - q * 10} -50 ${4 + q * 12} -100 22C-130 20 -140 6 ${-130 - st * 0.3} -14Z`} {...S(7)} style={{fill: BG}} /><path d={`M${150 + st * 0.4} -88L${136 + st * 0.4} -128L${170 + st * 0.4} -96`} {...S(7)} /><circle cx={178 + st * 0.4} cy={-68} r={5} fill={GD} /><path d={lg4(-96 - st * 0.3, 0, 1) + lg4(-80 - st * 0.3, 0.7, 1)} {...S(9)} /><path d={lg4(80 + st * 0.4, 3.0, -1) + lg4(96 + st * 0.4, 3.7, -1)} {...S(9)} /><path d={`M${96 + st * 0.4} -30Q${116 + st * 0.4} -10 ${120 + st * 0.4} 8`} {...S(5, '#f4efe0')} /></g>; };
  const A = (x: number) => Math.min(1, Math.max(0, (x - 560) / 260)) * Math.min(1, Math.max(0, (1960 - x) / 700));
  return (
    <AbsoluteFill style={{background: BG}}><Svg>
      <defs>{rg('b', [[0, '#235747'], [1, '#0b231d']], 0.5, 0.55, 0.75)}</defs><rect width={W} height={H} fill="url(#b)" />
      {Array.from({length: 23}, (_, n) => { const e = (n - 11) / 11, d = Array.from({length: 100}, (_, i) => { const x = 480 + i * 15, m = A(x), en = Math.exp(-(e * e) * 3.4), y = 640 + e * (70 + (x - 480) * 0.2) + Math.sin((x / 92 - t * 12) * TAU * 0.5 * 2) * 46 * m * en * Math.cos(e * 2) + Math.sin((x / 240 - t * 4) * TAU) * 20 * m; return `${i ? 'L' : 'M'}${x} ${y.toFixed(1)}`; }).join(''); return <path key={n} d={d} {...S(n === 11 ? 5 : 2.6, n % 4 ? GD : '#f4efe0', 0.16 + 0.5 * Math.exp(-(e * e) * 3))} />; })}
      {[0, 1, 2, 3, 4].map((i) => { const u = (t * 3 + i / 5) % 1, r = 60 + u * 620; return <path key={i} d={`M${500 + Math.cos(-0.62) * r} ${640 + Math.sin(-0.62) * r}A${r} ${r} 0 0 1 ${500 + Math.cos(0.62) * r} ${640 + Math.sin(0.62) * r}`} {...S(9 * (1 - u) + 1, '#f4efe0', Math.sin(u * Math.PI) * 0.8)} />; })}
      {[0, 1, 2].map((i) => { const u = (t + i / 3) % 1, x = 760 + u * 1260; return <g key={i}>{dog(x, 620 - Math.sin(u * 5) * 40, 0.86 + u * 0.3, i * 0.33, Math.min(1, u * 5) * Math.min(1, (1 - u) * 7))}</g>; })}
      <g transform={`rotate(${wave(t, 12) * 1.2} 330 640)`}><path d="M140 560H430Q500 560 500 610V634H404Q404 760 290 760Q176 760 150 664Q140 620 140 560Z" {...S(10)} style={{fill: BG}} /><circle cx={290} cy={656} r={70} {...S(7)} /><circle cx={290} cy={656} r={50} {...S(3, GD, 0.6)} /><circle cx={290 + Math.cos(t * TAU * 10) * 30} cy={656 + Math.sin(t * TAU * 10) * 30} r={17} fill="#f4efe0" /><path d="M360 560V598H430V560" {...S(7)} /><path d="M166 590H330M170 606H310" {...S(3, GD, 0.6)} /><circle cx={120} cy={580} r={20} {...S(8)} /><path d={`M104 570C40 500 60 380 ${150 + wave(t, 1) * 14} 320S320 200 ${280 + wave(t, 1, 0.2) * 16} 90`} {...S(8)} /><path d={`M104 570C40 500 60 380 ${150 + wave(t, 1) * 14} 320S320 200 ${280 + wave(t, 1, 0.2) * 16} 90`} {...S(3, BG)} strokeDasharray="6 10" /></g>
      <path d="M0 900C400 860 800 900 1200 880S1700 890 1920 870" {...S(4, GD, 0.5)} /><path d={R(7, 60, (r) => { const x = r() * W, y = 890 + r() * 150, s = wave(t, 2, x / 900) * 5; return `M${x} ${y}q${s} -20 ${-6 + s} -36M${x + 10} ${y}q${s} -18 ${8 + s} -30`; }).join('')} {...S(3, GD, 0.5)} />
    </Svg></AbsoluteFill>
  );
};
