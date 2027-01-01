import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
/** Papercut laut: lapisan gelombang, tali ke pelampung, perangkap kayu lengkung, dua udang karang. */
export const G0708LobsterPot: React.FC = () => {
  const t = useT();
  const Cut = ({d, c, o = 9}: {d: string; c: string; o?: number}) => <g><path d={d} fill="#04122c" opacity={0.35} transform={`translate(0 ${-o})`} /><path d={d} fill={c} /></g>;
  const wv = (y: number, a: number, L: number, k: number, p: number) => wl(-20, W + 20, 90, (x) => y + a * Math.sin(TAU * (x / L - k * t + p))) + 'V1100H-20Z';
  const bob = 11 * wave(t, 2), BX = 1140;
  const Lob = (x: number, y: number, s: number, f: number, k: number) => { const cl = 13 + 11 * wave(t, 2, k); return <g key={k} transform={`translate(${x} ${y}) scale(${s * f} ${s})`}>
    <path d={`M96 -26Q210 ${-120 + 20 * wave(t, 2, k)} 300 ${-90 + 34 * wave(t, 2, k + 0.1)}M92 -14Q200 ${-50 - 20 * wave(t, 2, k)} 310 ${-20 - 30 * wave(t, 2, k + 0.1)}`} stroke="#ff8f6a" strokeWidth={7} fill="none" strokeLinecap="round" />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M${40 - i * 28} 24l${14 - i * 9} ${34}l${-10 - i * 8 + 7 * wave(t, 4, i * 0.25 + k)} ${32}`} stroke="#a8281c" strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}
    {[...R(5, (i) => i)].reverse().map((i) => <path key={i} d={`M${-46 - i * 30} ${-34 + i * 5}Q${-84 - i * 30} ${-40 + i * 6} ${-86 - i * 30} ${6 + i * 4}Q${-80 - i * 30} ${36} ${-46 - i * 30} ${30 - i * 2}Z`} fill={i % 2 ? '#e8503a' : '#d03a28'} stroke="#7a1a12" strokeWidth={4} />)}
    <g transform={`translate(-206 16) rotate(${9 * wave(t, 2, k)})`}>{[-44, -18, 10, 38].map((a, i) => <path key={i} d="M0 0Q-60 -18 -84 0Q-60 18 0 0Z" fill="#e8503a" stroke="#7a1a12" strokeWidth={4} transform={`rotate(${a})`} />)}</g>
    <path d="M-56 -36C-20 -58 60 -56 100 -26L128 -12L100 6C70 34 -10 42 -56 30Z" fill="#e8503a" stroke="#7a1a12" strokeWidth={5} /><path d="M-40 -28Q20 -46 84 -22" stroke="#ffb59a" strokeWidth={8} fill="none" strokeLinecap="round" /><circle cx={98} cy={-30} r={9} fill="#1a0c0a" />
    {[[1, -46], [0, 34]].map(([b, yy], i) => <g key={i} transform={`translate(70 ${yy * 0.5}) rotate(${(i ? 24 : -32) + 5 * wave(t, 1, k + i * 0.3)})`}><path d="M0 0L70 0" stroke="#a8281c" strokeWidth={21} strokeLinecap="round" /><g transform={`translate(80 0) rotate(${-cl})`}><path d="M-8 4C10 -50 90 -62 140 -18C100 -20 50 -14 20 6Z" fill={b ? '#e8503a' : '#d03a28'} stroke="#7a1a12" strokeWidth={5} /></g><g transform={`translate(80 0) rotate(${cl})`}><path d="M-8 -4C10 44 80 50 132 14C96 12 50 8 20 -4Z" fill="#c23424" stroke="#7a1a12" strokeWidth={5} /></g></g>)}</g>; };
  return (
    <Sv bg="#f6e3c0">
      <rect width={W} height={500} fill="#f9e8c8" /><circle cx={360} cy={230} r={86} fill="#f2a65a" />{[[700, 130, 1], [1580, 170, 1.2]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + 24 * wave(t, 1, i * 0.4)} ${y}) scale(${s})`}><Cut d="M-130 40Q-150 0 -96 -8Q-70 -64 -10 -44Q40 -74 74 -24Q130 -22 126 40Z" c="#fffaf0" o={-6} /></g>)}
      <Cut d={wv(372, 12, 480, 1, 0.2)} c="#8fc6cf" />
      {/* bot */}
      <g transform={`translate(${640 + 10 * wave(t, 1)} ${368 + 10 * wave(t, 2, 0.1)}) rotate(${2.6 * wave(t, 2, 0.3)})`}><Cut d="M-150 0H170L130 74H-116Z" c="#d9483b" o={4} /><path d="M-144 12H162" stroke="#fffaf0" strokeWidth={10} /><Cut d="M-60 0V-86H54V0Z" c="#fffaf0" o={4} /><rect x={-44} y={-68} width={34} height={32} fill="#4f9ab0" /><rect x={4} y={-68} width={34} height={32} fill="#4f9ab0" /><Cut d="M-74 -84H68V-102H-74Z" c="#1f5f86" o={3} /><path d="M100 0V-150L40 -90" stroke="#7a4a2c" strokeWidth={8} fill="none" /></g>
      <Cut d={wv(420, 15, 640, 1, 0.5)} c="#4f9ab0" />
      <g transform={`translate(${BX} ${438 + bob}) rotate(${7 * wave(t, 2, 0.2)})`}><path d="M0 -112V-58" stroke="#7a4a2c" strokeWidth={10} /><path d="M0 -112L46 -96L0 -80Z" fill="#f2a65a" /><Cut d="M-38 -60H38L30 34Q0 58 -30 34Z" c="#f2663c" o={4} /><path d="M-36 -34H36L34 -8H-34Z" fill="#fffaf0" /></g>
      <Cut d={wv(470, 17, 480, 1, 0.8)} c="#2f7a9c" /><Cut d={wv(560, 12, 960, 1, 0.1)} c="#1f5f86" /><Cut d={wv(680, 10, 640, 1, 0.4)} c="#17496e" />
      <path d={`M${BX} ${480 + bob}C${BX + 40} 600 ${BX - 50} 700 ${BX - 10} 800`} stroke="#f2dca8" strokeWidth={8} fill="none" strokeDasharray="14 5" />
      {R(9, (i) => { const u = fr(t + i * 0.381), d = i % 2 ? 1 : -1, x = d > 0 ? -80 + 2080 * u : 2000 - 2080 * u; return <path key={i} d="M-40 0Q-6 -24 34 0Q-6 24 -40 0L-66 -16L-58 0L-66 16Z" fill={i % 3 ? '#8fc6cf' : '#f2a65a'} opacity={0.8} transform={`translate(${x} ${600 + ((i * 67) % 190)}) scale(${d * 0.8} 0.8)`} />; })}
      <Cut d={wl(-20, W + 20, 60, (x) => 900 - 60 * Math.exp(-(((x - 200) / 210) ** 2)) - 90 * Math.exp(-(((x - 1700) / 220) ** 2)) + 10 * Math.sin(x / 60)) + 'V1100H-20Z'} c="#0f3454" />
      {R(9, (i) => <path key={i} d={`M${60 + i * 44 + (i > 4 ? 1370 : 0)} 940Q${40 + i * 44 + (i > 4 ? 1370 : 0) + 24 * wave(t, 1, i * 0.12)} 800 ${70 + i * 44 + (i > 4 ? 1370 : 0) + 40 * wave(t, 1, i * 0.12 + 0.1)} ${690 - (i % 3) * 40}Q${84 + i * 44 + (i > 4 ? 1370 : 0) + 20 * wave(t, 1, i * 0.12)} 810 ${92 + i * 44 + (i > 4 ? 1370 : 0)} 940Z`} fill={i % 2 ? '#3f8f7a' : '#2f6f68'} />)}
      {/* perangkap */}
      <g transform={`translate(${BX - 20} 960)`}><path d="M-250 0V-90Q-250 -190 -130 -190H130Q250 -190 250 -90V0Z" fill="#071c34" opacity={0.75} />{Lob(-20, -60, 0.62, 1, 0.2)}{R(9, (i) => <path key={i} d={`M-250 ${-10 - i * 20}H250`} stroke="#d9a868" strokeWidth={i < 6 ? 8 : 0} />)}{[-250, -84, 84, 250].map((x) => <path key={x} d={`M${x} 0V-90Q${x} -190 ${x * 0.52} -190`} stroke="#b8804a" strokeWidth={17} fill="none" />)}<path d="M-130 -190H130" stroke="#b8804a" strokeWidth={17} /><path d="M-262 4H262" stroke="#8a5a30" strokeWidth={22} strokeLinecap="round" /><circle cx={166} cy={-76} r={46} fill="#071c34" stroke="#f2dca8" strokeWidth={9} />{R(6, (i) => <path key={i} d={`M${166 + Math.cos(i * 1.047) * 46} ${-76 + Math.sin(i * 1.047) * 46}L${166 + Math.cos(i * 1.047 + 0.5) * 84} ${-76 + Math.sin(i * 1.047 + 0.5) * 84}`} stroke="#f2dca8" strokeWidth={4} />)}<path d="M-20 -190V-210" stroke="#f2dca8" strokeWidth={9} /></g>
      {Lob(560, 936, 1.05, 1, 0)}
      <Cut d={wl(-20, W + 20, 60, (x) => 1006 + 10 * Math.sin(x / 90) + 6 * Math.sin(x / 31)) + 'V1100H-20Z'} c="#e6c58c" />{R(20, (i) => <circle key={i} cx={(i * 211) % W} cy={1040 + (i % 3) * 14} r={6 + (i % 3) * 4} fill={i % 2 ? '#b8804a' : '#fff3d6'} />)}
    </Sv>
  );
};
