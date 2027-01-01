import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (x: number) => ((x % 1) + 1) % 1;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0334MolinilloFroth: React.FC = () => {
  const t = useT(), K = '#2b1610', Rd = '#c23f2a', Tq = '#2f9c94', Oc = '#e0a63a', Cr = '#f2e2bd', a = TAU * t * 6, sx = Math.sin(a);
  const fret = (c: string) => <><path d="M0 0H100V100H0Z" fill={c} /><path d="M12 88V12H88V72H36V38H62V50" stroke={Cr} strokeWidth={11} fill="none" /></>;
  const Scr = ({x, y, s, m, ph}: {x: number; y: number; s: number; m: number; ph: number}) => <g transform={`translate(${x} ${y}) scale(${s * m} ${s}) rotate(${wave(t, 1, ph) * 8})`}><path d="M0 0C-10 -60 40 -110 90 -90C130 -70 120 -10 80 -14C50 -18 54 -52 78 -50" stroke={K} strokeWidth={34} strokeLinecap="round" fill="none" /><path d="M0 0C-10 -60 40 -110 90 -90C130 -70 120 -10 80 -14C50 -18 54 -52 78 -50" stroke={Cr} strokeWidth={21} strokeLinecap="round" fill="none" /></g>;
  return (
    <Svg bg="#e6cf9c">
      {R(200).map((i) => <circle key={i} cx={(i * 397) % 1920} cy={(i * 241) % 1080} r={2 + (i % 4)} fill="#b98f52" opacity={0.25} />)}
      {[0, 972].map((y, k) => <g key={y} transform={`translate(${(k ? -1 : 1) * t * 216 - 216} ${y})`}>{R(23).map((i) => <g key={i} transform={`translate(${i * 108} 0) ${k ? 'scale(1 -1) translate(0 -108)' : ''}`}>{fret(i % 2 ? Rd : Tq)}<path d="M0 0H100V100H0Z" fill="none" stroke={K} strokeWidth={8} /></g>)}</g>)}<path d="M0 108H1920M0 972H1920" stroke={K} strokeWidth={10} />
      {[-1, 1].map((m) => <g key={m} transform={`translate(${960 + m * 620} 850) scale(${m} 1)`}><path d="M-20 90C-14 -120 -10 -330 0 -560H44C40 -330 50 -120 60 90Z" fill="#8a5a34" stroke={K} strokeWidth={8} />{[[-40, -130, 30, Rd], [90, -240, -34, Oc], [-46, -350, 26, Tq], [94, -450, -30, Rd]].map(([x, y, r, c], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${+r + wave(t, 1, i * 0.2 + m * 0.1) * 5})`}><path d="M0 -70C44 -50 50 40 0 84C-50 40 -44 -50 0 -70Z" fill={c as string} stroke={K} strokeWidth={7} /><path d="M0 -62V76M-20 -50C-32 0 -28 40 -8 70M20 -50C32 0 28 40 8 70" stroke={K} strokeWidth={4} fill="none" /></g>)}{R(7).map((i) => <g key={i} transform={`translate(20 -550) rotate(${-96 + i * 32 + wave(t, 1, i * 0.1) * 4})`}><path d="M0 0C-44 -60 -36 -150 0 -200C36 -150 44 -60 0 0Z" fill={i % 2 ? Tq : '#4f9a5c'} stroke={K} strokeWidth={7} /><path d="M0 -14V-176" stroke={Cr} strokeWidth={5} /></g>)}</g>)}
      <ellipse cx={960} cy={936} rx={300} ry={24} fill={K} opacity={0.35} />
      <g transform={`translate(${960 + sx * 5} 0) rotate(${sx * 1.6} 0 500)`}><path d="M-15 140H15V520H-15Z" fill="#c98a4c" stroke={K} strokeWidth={7} /><circle cy={148} r={33} fill="#c98a4c" stroke={K} strokeWidth={7} />{[212, 270].map((y, j) => <g key={y}><path d={`M-38 ${y}H38V${y + 36}H-38Z`} fill={j ? Rd : Tq} stroke={K} strokeWidth={6} />{R(5).map((i) => { const u = fr(i / 5 + t * 6), c = Math.cos(u * Math.PI); return <ellipse key={i} cx={c * 34} cy={y + 18} rx={7 * Math.sin(u * Math.PI)} ry={9} fill={Cr} />; })}</g>)}{R(6).map((i) => { const u = fr(i / 6 + t * 6), c = Math.cos(u * Math.PI); return <path key={i} d={`M${c * 14} 340V500`} stroke={K} strokeWidth={4} opacity={0.6 * Math.sin(u * Math.PI)} />; })}</g>
      <path d="M1140 560C1260 540 1270 740 1150 770" stroke={K} strokeWidth={54} fill="none" strokeLinecap="round" /><path d="M1140 560C1260 540 1270 740 1150 770" stroke="#b5552c" strokeWidth={36} fill="none" strokeLinecap="round" />
      <path d="M790 470H1130C1120 540 1200 600 1190 720C1180 850 1080 930 960 930S740 850 730 720C720 600 800 540 790 470Z" fill="#b5552c" stroke={K} strokeWidth={11} /><path d="M736 660H1186L1190 720L1184 770H736L730 720Z" fill={Cr} stroke={K} strokeWidth={7} /><g>{R(6).map((i) => <g key={i} transform={`translate(${764 + i * 74} 680) scale(.7)`}>{<path d="M0 88V6H78V66H28V36H50" stroke={i % 2 ? Rd : Tq} strokeWidth={13} fill="none" />}</g>)}</g><path d="M782 850C880 890 1040 890 1138 850" stroke={Oc} strokeWidth={13} fill="none" strokeDasharray="22 16" />
      <ellipse cx={960} cy={470} rx={172} ry={32} fill="#4a2010" stroke={K} strokeWidth={9} />{R(3).map((i) => <ellipse key={i} cx={960} cy={472} rx={46 + i * 42} ry={8 + i * 8} fill="none" stroke={Cr} strokeWidth={7} strokeDasharray="36 28" strokeDashoffset={-t * 64 * (14 - i * 3)} />)}<path d="M-15 440H15V484H-15Z" transform={`translate(${960 + sx * 5} 0)`} fill="#c98a4c" />
      {R(20).map((i) => { const q = i / 19, x = 812 + q * 296, b = Math.abs(wave(t, 3, i * 0.17)) * 10; return <circle key={i} cx={x} cy={488 - Math.sin(q * Math.PI) * -18 - b} r={17 + (i % 3) * 6} fill={i % 2 ? Cr : '#e6c48a'} stroke={K} strokeWidth={5} />; })}
      <Scr x={820} y={450} s={1} m={-1} ph={0} /><Scr x={1100} y={450} s={1} m={1} ph={0.5} /><Scr x={740} y={330} s={0.7} m={-1} ph={0.3} /><Scr x={1180} y={330} s={0.7} m={1} ph={0.8} />
    </Svg>
  );
};
