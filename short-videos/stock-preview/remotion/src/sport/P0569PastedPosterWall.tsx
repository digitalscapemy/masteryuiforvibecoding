import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';
import {mod, mix, rnd, arr, Shuttle, Racket, Grain, Svg} from './bm';

export const P0569PastedPosterWall: React.FC = () => {
  const t = useT(), K = '#1f1d24';
  const PS = [{x: 90, y: 110, w: 330, h: 440, r: -2, c: '#f2c93c'}, {x: 470, y: 70, w: 290, h: 390, r: 1.6, c: '#3f78c9'}, {x: 1190, y: 80, w: 310, h: 410, r: -1.5, c: '#e8584a'}, {x: 1540, y: 120, w: 320, h: 430, r: 2, c: '#f4ead4'}, {x: 120, y: 590, w: 300, h: 400, r: 1.8, c: '#2f9f8a'}, {x: 470, y: 510, w: 290, h: 420, r: -1.4, c: '#f4ead4'}, {x: 1190, y: 540, w: 310, h: 420, r: 1.5, c: '#7a5bd0'}, {x: 1540, y: 600, w: 310, h: 400, r: -2, c: '#f29a3c'}];
  const art = (i: number, w: number, h: number) => [
    <g key={0}><circle cx={w / 2} cy={h * 0.42} r={110} fill="#e8584a" /><Shuttle x={w / 2} y={h * 0.46} s={2} rot={60} tilt={0.3} spin={0.2} line={3} pal={{ln: K, th: K, band: K}} /><path d={`M30 ${h - 60}H${w - 30}M30 ${h - 34}H${w - 120}`} stroke={K} strokeWidth={14} /></g>,
    <g key={1}><Racket x={w / 2} y={130} s={0.62} rot={24} n={11} sw={2.4} fw={15} pal={{fr: '#f2c93c', gr: '#f4ead4', gr2: '#3f78c9', sh: '#f4ead4'}} /><circle cx={60} cy={h - 70} r={30} fill="#e8584a" /></g>,
    <g key={2}>{arr(7, (k) => <path key={k} d={`M0 ${40 + k * 60}L${w} ${k * 60 - 40}`} stroke="#f4ead4" strokeWidth={18} />)}<Shuttle x={w / 2} y={h / 2 + 20} s={2.1} rot={-45} tilt={0.3} spin={0.3} line={3} pal={{ln: K, th: K, band: '#f2c93c'}} /></g>,
    <g key={3}><rect x={34} y={40} width={w - 68} height={250} fill="#2f9f8a" /><path d={`M54 60H${w - 54}V270H54ZM54 165H${w - 54}M${w / 2} 60V270M54 100H${w - 54}M54 230H${w - 54}`} stroke="#f4ead4" strokeWidth={6} fill="none" /><path d={`M34 ${h - 90}H${w - 34}M34 ${h - 60}H${w - 110}`} stroke={K} strokeWidth={13} /></g>,
    <g key={4}>{arr(4, (k) => <circle key={k} cx={w / 2} cy={h / 2} r={150 - k * 36} fill={k % 2 ? '#2f9f8a' : '#f4ead4'} />)}<Racket x={w / 2} y={h / 2 - 60} s={0.46} rot={-38} n={9} sw={3} fw={17} pal={{fr: K, gr: '#e8584a', gr2: K, sh: K, st: K}} /></g>,
    <g key={5}><path d={`M0 ${h}L${w} 90V${h}Z`} fill="#e8584a" /><path d={`M0 0H${w}V60L0 ${h - 60}Z`} fill="#3f78c9" opacity={0.9} /><Shuttle x={w / 2} y={h / 2} s={1.9} rot={120} tilt={0.3} spin={0.1} line={3} pal={{ln: K, th: K, band: '#f2c93c'}} /></g>,
    <g key={6}>{arr(5, (j) => arr(4, (k) => <circle key={`${j}${k}`} cx={46 + k * 72} cy={50 + j * 62} r={8 + j * 4.4} fill="#f2c93c" />))}<path d={`M34 ${h - 50}H${w - 34}`} stroke="#f4ead4" strokeWidth={16} /></g>,
    <g key={7}><path d={`M${w / 2} 50C${w / 2 + 110} 170 ${w / 2 + 70} 250 ${w / 2} 300C${w / 2 - 70} 250 ${w / 2 - 110} 170 ${w / 2} 50Z`} fill={K} /><path d={`M${w / 2} 70V290M${w / 2} 150l46 -28M${w / 2} 150l-46 -28M${w / 2} 210l52 -30M${w / 2} 210l-52 -30`} stroke="#f29a3c" strokeWidth={7} /><path d={`M34 ${h - 56}H${w - 34}`} stroke={K} strokeWidth={14} /></g>][i];
  const Post: React.FC<{x: number; y: number; w: number; h: number; r: number; c: string; i: number; k?: number; children?: React.ReactNode}> = ({x, y, w, h, r, c, i, k = 1, children}) => { const f = (24 + 34 * (0.5 + 0.5 * wave(t, 2, i * 0.23)) + 8 * wave(t, 5, i * 0.4)) * k, br = i % 2 === 0; return <g transform={`translate(${x} ${y}) rotate(${r} ${w / 2} ${h / 2})`}><path d={`M6 12H${w + 6}V${h + 12}H6Z`} fill="#3a1a10" opacity={0.3} /><clipPath id={`p${i}`}><path d={br ? `M0 0H${w}V${h - f * 1.5}L${w - f * 1.5} ${h}H0Z` : `M0 0H${w - f * 1.3}L${w} ${f * 1.3}V${h}H0Z`} /></clipPath><g clipPath={`url(#p${i})`}><rect width={w} height={h} fill={c} />{children}<path d={`M${w * 0.33} 0V${h}M0 ${h * 0.5}H${w}`} stroke="#000" strokeWidth={3} opacity={0.07} /><path d={`M${w * 0.33 + 3} 0V${h}M0 ${h * 0.5 + 3}H${w}`} stroke="#fff" strokeWidth={3} opacity={0.18} /></g>{br ? <g><path d={`M${w} ${h - f * 1.5}L${w - f * 1.5} ${h}L${w - f * 1.5} ${h - f * 1.35}Z`} fill="#000" opacity={0.2} transform="translate(-5 -3)" /><path d={`M${w} ${h - f * 1.5}Q${w - f * 1.2} ${h - f * 1.5} ${w - f * 1.36} ${h - f * 1.4}Q${w - f * 1.5} ${h - f * 1.2} ${w - f * 1.5} ${h}Z`} fill="#e9e2d2" /></g> : <path d={`M${w - f * 1.3} 0Q${w - f * 1.3} ${f} ${w - f * 1.15} ${f * 1.15}Q${w - f} ${f * 1.3} ${w} ${f * 1.3}Z`} fill="#e9e2d2" />}</g>; };
  return (
    <AbsoluteFill><Svg bg="#a5502f">
      {arr(20, (j) => arr(15, (i) => { const q = rnd(i * 17 + j * 53); return <rect key={`${i}-${j}`} x={i * 140 - (j % 2) * 70} y={j * 56} width={133} height={49} rx={3} fill={mix('#b55a36', '#8a3f24', q())} />; }))}<rect width={W} height={H} fill="#2a1008" opacity={0.1} />
      {PS.map((p, i) => <Post key={i} {...p} i={i}>{art(i, p.w, p.h)}</Post>)}<Post x={800} y={130} w={350} h={800} r={0} c="#fbf6ea" i={9} k={0.9} />
      {arr(3, (i) => { const x = mod(i / 3 + t) * 3000 - 700; return <g key={i} fill="#1a0a14" opacity={0.17}><ellipse cx={x} cy={300 + i * 220} rx={330} ry={130} /><ellipse cx={x + 220} cy={250 + i * 220} rx={240} ry={150} /><ellipse cx={x + 430} cy={320 + i * 220} rx={220} ry={100} /></g>; })}
    </Svg><Grain a={0.12} k={0.5} fib={300} /></AbsoluteFill>
  );
};
