import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';
import {f1, fr, Grain, leaf, LG, RG, ring, rnd, spline, Svg, TAU} from './k13';
import {MH} from './k14';
const Sh: React.FC<{d: string; f: string; k?: number}> = ({d, f, k = 1}) => <><path d={d} fill="#1a0505" opacity={0.3} transform={`translate(${8 * k} ${12 * k})`} /><path d={d} fill={f} /></>;
const r = rnd(47), BM = ring(3).map((k) => ring(7).map((i) => ({x: i * 300 + r(200) - 60, w: 26 + k * 20, o: r(150), p: r()}))), LF = ring(54).map(() => ({x: r(W), y: r(-20, 250), a: r(120, 240), l: r(100, 190), p: r(), k: Math.floor(r(3))})), FALL = ring(14).map(() => ({x: r(W), p: r(), s: r(26, 46), w: r(50, 110)}));
const G = [['#c9473a', '#d85c44', '#e67a55'], ['#a8301f', '#b73a28', '#c84a34'], ['#7c1d18', '#8c2520', '#9c2f28']];
export const X0651MonkeySwing: React.FC = () => { const t = useT(), th = 27 * wave(t, 2), th2 = 27 * wave(t, 2, -0.06), leg = 20 * wave(t, 2, -0.1);
  const limb = (d: string, w: number, c: string) => <><path d={d} stroke="#1a0505" opacity={0.3} strokeWidth={w} fill="none" strokeLinecap="round" transform="translate(7 11)" /><path d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" /></>;
  return (<AbsoluteFill style={{background: '#f3b35a'}}><Svg><defs><RG id="b" x={0.68} y={0.45} s={['#ffe9a8', '#f8b95a', '#e8813f']} r={0.75} /><LG id="g" s={['#ffdf8a', '#e0952c']} /></defs><rect width={W} height={H} fill="url(#b)" /><Sh d={`M1690 430a290 290 0 1 1 -580 0a290 290 0 1 1 580 0Z`} f="#fff0bf" k={0.8} />
    {[0, 1, 2].map((k) => <g key={k}>{k > 0 && <Sh d={`${spline(ring(12).map((i) => [i * 190 - 80, 860 + k * 70 - 80 * Math.abs(Math.sin(i * 1.1 + k))] as [number, number]))}V1100H-80Z`} f={['#d8603f', '#b53a28', '#8c2520'][k]} />}{BM[k].map((b, i) => { if (k === 2 && b.x > 900 && b.x < 1650) return null; const sw = (5 + k * 4) * wave(t, 1, b.p); return <g key={i}><Sh d={`M${f1(b.x + sw)} -20Q${b.x + sw * 0.4} 500 ${b.x} 1100H${b.x + b.w}Q${b.x + b.w + sw * 0.4} 500 ${f1(b.x + b.w + sw)} -20Z`} f={G[k][i % 3]} k={0.5 + k * 0.4} />{ring(7).map((j) => <rect key={j} x={f1(b.x - 4 + sw * (1 - (b.o + j * 170) / 1100))} y={b.o + j * 170} width={b.w + 8} height={7} rx={3} fill="#f6c978" opacity={0.75} />)}</g>; })}</g>)}
    <Sh d="M1950 90C1700 130 1500 190 1240 176C1080 168 960 150 820 196L826 216C960 178 1080 196 1240 206C1500 222 1710 180 1950 170Z" f="#5a1612" />
    {LF.map((l, i) => l.x > 640 && <g key={i} transform={`translate(${f1(l.x)} ${f1(l.y - 60)}) rotate(${f1(l.a + 7 * wave(t, 2, l.p))})`}><Sh d={leaf(l.l, l.l * 0.24, 8)} f={['#2f7a4a', '#4f9a54', '#1f5a3c'][l.k]} k={0.6} /></g>)}
    <g transform={`translate(1330 200) rotate(${f1(th)})`}>
      {limb(`M0 -4C-34 -34 -50 10 -14 18C40 26 20 120 8 190C0 250 ${f1(10 + leg)} 300 0 352`, 26, '#a8481c')}
      <g transform={`translate(0 372) rotate(${f1(th2 * 0.5)})`}>{limb(`M-36 46C-100 20 ${f1(-130 - leg)} -30 ${f1(-120 - leg)} -86`, 34, '#a8481c')}{limb(`M36 46C100 20 ${f1(130 - leg)} -30 ${f1(126 - leg)} -80`, 34, '#a8481c')}
        <Sh d="M-66 0C-76 70 -60 150 0 156C60 150 76 70 66 0C50 -36 -50 -36 -66 0Z" f="#c4602a" /><Sh d="M-42 20C-48 74 -36 124 0 128C36 124 48 74 42 20C28 0 -28 0 -42 20Z" f="#f4cf98" k={0.4} />
        {limb(`M-52 118C-110 160 ${f1(-130 - leg * 1.3)} 210 ${f1(-90 - leg * 1.6)} 262`, 32, '#c4602a')}{limb(`M52 118C118 150 ${f1(140 - leg * 1.3)} 220 ${f1(96 - leg * 1.6)} 272`, 32, '#c4602a')}
        <g transform={`translate(${f1(96 - leg * 1.6)} 300) rotate(${f1(-th)})`}><Sh d="M0 44C-44 30 -50 -20 -24 -34Q-8 -42 0 -28Q8 -42 24 -34C50 -20 44 30 0 44Z" f="#f0607a" k={0.6} /><path d="M0 -28C-10 0 -8 20 0 40" stroke="#c4304e" strokeWidth={4} fill="none" /><path d={leaf(46, 26)} transform="translate(0 -28) rotate(50)" fill="#4f9a54" /></g>
        <g transform={`translate(0 196) rotate(${f1(-th * 0.55)}) scale(1.5)`}><path d="M-62 4C-66 -44 -36 -66 0 -66C36 -66 66 -42 62 4C60 42 34 62 0 62C-34 62 -60 42 -62 4Z" fill="#1a0505" opacity={0.3} transform="translate(5 8)" /><MH fur="#c4602a" face="#fbdcae" eye={fr(t * 3) < 0.05 ? 0 : 1} mouth={0.6 + 0.3 * wave(t, 2)} blush="#f2907a" look={wave(t, 2)} /></g></g></g>
    {FALL.map((l, i) => { const q = fr(t + l.p); return <g key={i} transform={`translate(${f1(l.x + l.w * Math.sin(q * TAU * 2))} ${f1(-60 + q * 1200)}) rotate(${f1(90 + 60 * Math.sin(q * TAU * 2 + 1))})`}><Sh d={leaf(l.s * 2, l.s * 0.5)} f={i % 2 ? '#4f9a54' : '#f2b23c'} k={0.5} /></g>; })}
  </Svg><Grain o={0.09} /></AbsoluteFill>); };
