import React from 'react';
import {H, pulse, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Komik rata: tikus memanjat tiang, capai cakera, tergelincir turun; seekor lagi menunggu; pokok kelapa bergoyang. */
const GY2 = 900;
export const G0775RatGuardStilts: React.FC = () => {
  const t = useT();
  const K = '#3a2412';
  const Rat = ({r1, w, sc = 1}: {r1: number; w: number; sc?: number}) => <g transform={`scale(${sc})`} strokeLinecap="round" strokeLinejoin="round"><path d={`M-70 6C-120 ${10 + 24 * wave(t, 3, w)} -150 ${-30 + 24 * wave(t, 3, w + 0.2)} -196 ${-10 + 20 * wave(t, 3, w + 0.3)}`} stroke="#e89a9a" strokeWidth={10} fill="none" />{[-46, 30].map((x, i) => <path key={x} d={`M${x} 20l${12 * Math.sin(TAU * (8 * t + i * 0.5)) * r1} 24h13`} stroke="#e89a9a" strokeWidth={11} fill="none" />)}<path d="M-80 10C-84 -40 -30 -62 20 -50C60 -44 98 -26 112 2C100 24 50 30 -10 30C-50 30 -78 26 -80 10Z" fill="#8a7a70" stroke={K} strokeWidth={6} /><path d="M-60 22Q0 12 90 14Q50 28 -10 28Z" fill="#c9bab0" />{[-30, 44].map((x, i) => <path key={x} d={`M${x} 22l${-12 * Math.sin(TAU * (8 * t + i * 0.5)) * r1} 24h13`} stroke="#f2b0b0" strokeWidth={11} fill="none" />)}<circle cx={36} cy={-50} r={22} fill="#f2b0b0" stroke={K} strokeWidth={6} /><circle cx={112} cy={2} r={8} fill={K} /><path d="M92 8l40 -12M92 12l42 4" stroke={K} strokeWidth={3} /></g>;
  const pol = [560, 830, 1090, 1360], u = fr(t * 2), up = ss(0, 0.5, u), st = ss(0.5, 0.56, u) * (1 - ss(0.62, 0.66, u)), dn = ss(0.66, 0.86, u) ** 1.7, RY = mix(GY2 - 20, 716, up) + (GY2 - 20 - 716) * dn, sq = pulse(u, 0.88, 0.035);
  const Palm = (x: number, h: number, s: number, k: number) => <g key={k} transform={`translate(${x} ${GY2})`}><path d={`M-15 0C-20 ${-h * 0.5} 10 ${-h * 0.8} ${30 * s} ${-h}L${30 * s + 19} ${-h}C34 ${-h * 0.8} 10 ${-h * 0.4} 19 0Z`} fill="#8a5230" />{[-160, -120, -60, -20, 20, 160, 200].map((a, i) => <g key={i} transform={`translate(${30 * s + 9} ${-h}) rotate(${a + 4 * wave(t, 1, k * 0.3 + i * 0.07)})`}><path d="M0 0C70 -50 170 -40 230 30C160 0 80 6 0 10Z" fill={i % 2 ? '#5f8f34' : '#4a7a2c'} /></g>)}</g>;
  return (
    <Sv bg="#ffc44a">
      <defs><G id="b" c={['#ff9a3c', '#ffc44a 1 .5', '#ffe9a0']} /></defs>
      <rect width={W} height={H} fill="url(#b)" /><circle cx={1500} cy={560} r={170} fill="#fff0b0" /><circle cx={1500} cy={560} r={240 + 12 * wave(t, 1)} fill="#fff0b0" opacity={0.3} />{[[250, 170, 300], [700, 100, 220], [1320, 180, 340], [1720, 110, 200]].map(([x, y, w], i) => <rect key={i} x={x - w / 2 + 28 * wave(t, 1, i * 0.23)} y={y} width={w} height={28} rx={14} fill="#ffe3a0" opacity={0.75} />)}
      <path d={wl(-10, W + 10, 80, (x) => 790 - 70 * Math.abs(Math.sin(x / 330)) - 20 * Math.sin(x / 90)) + 'V1090H-10Z'} fill="#d98a2c" />{Palm(150, 520, 1, 0)}{Palm(1770, 600, -1, 1)}{Palm(1620, 420, 1, 2)}
      <rect y={GY2 - 10} width={W} height={200} fill="#a8b84a" /><path d={wl(-10, W + 10, 120, (x) => GY2 - 10 - 13 * Math.abs(Math.sin(x / 21))) + `V${GY2 + 30}H-10Z`} fill="#a8b84a" /><path d={`M-10 1000Q960 950 1930 1010V1090H-10Z`} fill="#8a9a34" />
      {/* tiang belakang & depan */}
      {[690, 960, 1230].map((x) => <g key={x}><rect x={x - 11} y={600} width={22} height={290} fill="#6f4020" /><path d={`M${x - 48} 720L${x - 14} 690H${x + 14}L${x + 48} 720Z`} fill="#8fa0a8" /></g>)}
      {pol.map((x, i) => <g key={x}><rect x={x - 17} y={600} width={34} height={312} fill="#9a5f30" stroke={K} strokeWidth={6} /><path d={`M${x - 6} 610V890`} stroke="#c98a4f" strokeWidth={6} /><path d={`M${x - 78} 690L${x - 22} 650H${x + 22}L${x + 78} 690Q${x} 712 ${x - 78} 690Z`} fill="#c9d6dc" stroke={K} strokeWidth={6} strokeLinejoin="round" transform={`rotate(${i === 1 ? 5 * st * wave(t, 20) : 0} ${x} 660)`} /><path d={`M${x - 52} 684L${x - 18} 660`} stroke="#fff" strokeWidth={7} strokeLinecap="round" /></g>)}
      {/* jelapang */}
      <rect x={480} y={570} width={960} height={40} fill="#7a4520" stroke={K} strokeWidth={7} /><path d="M520 570L470 330H1450L1400 570Z" fill="#d9964a" stroke={K} strokeWidth={8} strokeLinejoin="round" />{R(16, (i) => <path key={i} d={`M${536 + i * 56} 566L${500 + i * 61} 334`} stroke="#a8682c" strokeWidth={5} />)}<path d="M890 566V400H1030V566Z" fill="#7a4520" stroke={K} strokeWidth={7} />{R(5, (i) => <path key={i} d={`M896 ${424 + i * 30}h128`} stroke="#a8682c" strokeWidth={6} />)}{[640, 1210].map((x) => <g key={x}><path d={`M${x} 410h80v80h-80z`} fill="#ffe08a" stroke={K} strokeWidth={6} />{[20, 40, 60].map((q) => <path key={q} d={`M${x + q} 410v80`} stroke={K} strokeWidth={5} />)}</g>)}
      <path d="M390 350L640 130H1280L1530 350Q960 300 390 350Z" fill="#c9a03c" stroke={K} strokeWidth={9} strokeLinejoin="round" />{R(3, (j) => R(20 - j, (i) => <path key={`${j}${i}`} d={`M${mix(460 + j * 74, 1460 - j * 74, i / (19 - j))} ${318 - j * 58}q6 20 0 36`} stroke="#8a6a1c" strokeWidth={6} strokeLinecap="round" />))}<path d="M600 140L660 84M1320 140L1260 84M640 130H1280" stroke={K} strokeWidth={17} strokeLinecap="round" />
      {/* tangga berasingan */}
      <g transform={`rotate(74 300 ${GY2 + 60})`}><path d={`M290 ${GY2 - 250}V${GY2 + 60}M350 ${GY2 - 250}V${GY2 + 60}`} stroke="#8a5230" strokeWidth={14} strokeLinecap="round" />{R(6, (i) => <path key={i} d={`M290 ${GY2 - 220 + i * 48}h60`} stroke="#8a5230" strokeWidth={11} />)}</g>
      {/* tikus utama */}
      <g transform={`translate(${pol[1] + 46 + (u > 0.86 ? 0 : 0)} ${RY}) ${u < 0.88 ? `rotate(-90) scale(1 1)` : 'rotate(-90)'} rotate(${-16 * st * wave(t, 12)}) scale(${0.9 * (1 - 0.18 * sq)} ${0.9 * (1 + 0.2 * sq)}) translate(-20 0)`}><Rat r1={up < 1 ? 1 : st} w={0} /></g>
      {st > 0.1 && R(3, (i) => <path key={i} d={`M${pol[1] + 100 + i * 26} ${660 - i * 17}l${24} -19`} stroke="#fff" strokeWidth={9} strokeLinecap="round" />)}{dn > 0.1 && dn < 0.95 && [0, 1, 2].map((i) => <path key={i} d={`M${pol[1] + 20 + i * 24} ${RY - 130 - i * 9}v-60`} stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.8} />)}{sq > 0.1 && [0, 1, 2, 3, 4].map((i) => <circle key={i} cx={pol[1] + 46 + (i - 2) * 44} cy={GY2 - 6 - 15 * sq} r={15 * sq} fill="#e6e0a0" />)}
      <g transform={`translate(${1180 + 26 * wave(t, 1)} ${GY2 + 46}) scale(${Math.cos(TAU * t) > 0 ? 1 : -1} 1)`}><Rat r1={1} w={0.4} sc={0.86} /></g><g transform={`translate(560 ${GY2 + 70}) rotate(${-9 - 5 * up * (1 - dn)})`}><Rat r1={0} w={0.7} sc={0.8} /></g>
      {R(6, (i) => <circle key={i} cx={690 + i * 31} cy={GY2 + 84 + (i % 2) * 9} r={6} fill="#ffe08a" stroke="#a8782c" strokeWidth={3} />)}
    </Sv>
  );
};
