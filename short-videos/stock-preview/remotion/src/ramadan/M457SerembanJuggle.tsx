import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Lima pundi batu seremban melambung bersilang antara dua bantal sulam di beranda. */
const LX = 520, RX = 1400, GY = 812, K = 3, N = 5;
const st = (R: number, q: number, n: number) => 'M' + Array.from({length: n * 2}, (_, i) => { const a = (i / (n * 2)) * TAU - Math.PI / 2, k = i % 2 ? R * q : R; return `${(Math.cos(a) * k).toFixed(1)} ${(Math.sin(a) * k).toFixed(1)}`; }).join('L') + 'Z';
const PAL = [['#d8403a', '#ffe3b0', '#8f1f22'], ['#1f4f8f', '#f6d27a', '#102c57'], ['#f0ac34', '#8f2f24', '#a86a12'], ['#2f8a63', '#fff0cc', '#15523a'], ['#7a4a9a', '#ffc9a8', '#452563']];
const PW = 'M-82 -70C-40 -58 40 -58 82 -70C72 -36 72 36 82 70C40 58 -40 58 -82 70C-72 36 -72 -36 -82 -70Z';
const Pouch: React.FC<{i: number}> = ({i}) => { const [a, b, d] = PAL[i]; return <g><path d={PW} fill={d} transform="translate(5 8)" /><path d={PW} fill={a} /><g clipPath="url(#pw)"><g fill={b}>{i % 3 === 0 ? [[-46, -34], [46, -34], [0, 0], [-46, 34], [46, 34]].map(([x, y], k) => <path key={k} d={st(21, 0.45, 8)} transform={`translate(${x} ${y})`} />) : i % 3 === 1 ? [-60, -30, 0, 30, 60].map((x) => <path key={x} d={`M${x} -80C${x + 14} -40 ${x - 14} 0 ${x} 80L${x + 9} 80C${x - 5} 0 ${x + 23} -40 ${x + 9} -80Z`} />) : Array.from({length: 15}, (_, k) => <circle key={k} cx={-60 + (k % 5) * 30} cy={-36 + Math.floor(k / 5) * 36} r={k % 2 ? 10 : 6} />)}</g><path d="M-90 -80H-20C-50 -20 -40 40 -10 90H-90Z" fill="#fff" opacity={0.13} /><path d="M90 -80H50C70 -20 60 40 30 90H90Z" fill="#000" opacity={0.17} /></g><path d={PW} fill="none" stroke={b} strokeWidth={4} strokeDasharray="10 7" transform="scale(.88)" strokeLinecap="round" />{[[-82, -70], [82, -70], [82, 70], [-82, 70]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r={7} fill={b} />)}</g>; };
const LEAF = (() => { const r = mulberry32(3); return Array.from({length: 40}, () => ({x: r() * W, y: r() * 200 - 40, a: r() * 360, s: 0.8 + r() * 1.3, p: r(), c: ['#2f6b4a', '#3f8a58', '#5fa765'][Math.floor(r() * 3)]})); })();

export const M457SerembanJuggle: React.FC = () => {
  const t = useT();
  const B = Array.from({length: N}, (_, i) => { const u = (t * K + i / N) % 1, h = u < 0.5 ? 0 : 1, q = (u * 2) % 1, e = q, x = h ? RX + (LX - RX) * e : LX + (RX - LX) * e, y = GY - 150 - 4 * q * (1 - q) * 480, tr = Math.floor(t * K + i / N) * 2 + h; return {i, x, y, q, h, r: 180 * (tr + q) * (i % 2 ? 1 : -1)}; });
  const land = (h: number) => B.reduce((s, b) => { const near = b.h === h ? b.q : 1 - b.q; return s + Math.exp(-((near / 0.05) ** 2)); }, 0);
  const cush = (x: number, h: number, c: string[]) => { const s = Math.min(1, land(h)); return <g transform={`translate(${x} ${GY + 90}) scale(${1 + 0.07 * s} ${1 - 0.2 * s})`}><ellipse cy={6} rx={210} ry={22} fill="#3a1a0c" opacity={0.4} /><path d="M-196 0C-222 -60 -214 -130 -188 -150C-100 -176 100 -176 188 -150C214 -130 222 -60 196 0C100 18 -100 18 -196 0Z" fill={c[0]} /><path d="M-188 -150C-100 -176 100 -176 188 -150C100 -122 -100 -122 -188 -150Z" fill={c[1]} /><path d="M-206 -74C-100 -48 100 -48 206 -74" stroke={c[2]} strokeWidth={8} fill="none" strokeDasharray="2 14" strokeLinecap="round" />{[-120, -40, 40, 120].map((q) => <path key={q} d={st(24, 0.45, 8)} transform={`translate(${q} -26)`} fill={c[2]} />)}{[-1, 1].map((d) => <path key={d} d={`M${d * 194} -8q${d * 16} 18 ${d * 8} 40M${d * 194} -8q${d * 26} 12 ${d * 26} 34`} stroke={c[2]} strokeWidth={6} fill="none" strokeLinecap="round" />)}</g>; };
  return (
    <AbsoluteFill style={{background: '#8fc9c4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7cc4cf" /><stop offset=".7" stopColor="#d9efd9" /><stop offset="1" stopColor="#fff0c6" /></linearGradient><linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c98a56" /><stop offset="1" stopColor="#7d4523" /></linearGradient><linearGradient id="po" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6b3a1e" /><stop offset=".4" stopColor="#b9784a" /><stop offset="1" stopColor="#56290f" /></linearGradient><clipPath id="pw"><path d={PW} /></clipPath></defs>
        <rect width={W} height={860} fill="url(#sk)" />
        <path d="M0 640Q300 540 640 620T1300 600T1920 630V860H0Z" fill="#9fd0a4" /><path d="M0 720Q400 650 900 710T1920 690V860H0Z" fill="#74b482" />
        <g transform="translate(980 700)" opacity={0.85}><path d="M-110 0V-64H110V0Z" fill="#b9784a" /><path d="M-150 -60L-80 -150H80L150 -60Z" fill="#7d3f2c" /><path d="M-90 -150L-60 -176M90 -150L60 -176" stroke="#7d3f2c" strokeWidth={9} /><rect x={-70} y={-50} width={36} height={36} fill="#ffe08a" /><rect x={34} y={-50} width={36} height={36} fill="#ffe08a" /><path d="M-90 0V34M-30 0V34M30 0V34M90 0V34" stroke="#6b3a1e" strokeWidth={9} /></g>
        {[[240, 0.1, 1], [1640, 0.5, 1.1]].map(([x, p, s], i) => <g key={i} transform={`translate(${x} 780) scale(${s})`}><path d="M-10 0C0 -140 10 -240 40 -340L54 -336C34 -240 22 -120 14 0Z" fill="#7a5a3a" />{[-190, -160, -125, -90, -55, -25, 5].map((a, k) => <path key={k} transform={`translate(46 -338) rotate(${a + 4 * wave(t, 1, (p as number) + k * 0.1)})`} d="M0 -5C60 -44 130 -30 180 34C120 4 60 0 0 9Z" fill={k % 2 ? '#3f8a58' : '#57a066'} />)}</g>)}
        {LEAF.map((l, i) => <path key={i} transform={`translate(${l.x} ${l.y}) rotate(${l.a + 6 * wave(t, 1, l.p)}) scale(${l.s})`} d="M0 0C24 -26 74 -26 100 0C74 26 24 26 0 0Z" fill={l.c} />)}
        {/* beranda */}
        <rect y={846} width={W} height={234} fill="url(#wd)" />{[886, 936, 1000].map((y) => <path key={y} d={`M0 ${y}H${W}`} stroke="#5b2f14" strokeWidth={4} opacity={0.55} />)}<path d={`M0 848H${W}`} stroke="#f3c692" strokeWidth={6} />
        {[60, 1860].map((x) => <g key={x}><rect x={x - 30} y={-10} width={60} height={870} fill="url(#po)" /><rect x={x - 42} y={800} width={84} height={60} rx={6} fill="#8a5028" /><path d={`M${x - 30} 160H${x + 30}M${x - 30} 180H${x + 30}`} stroke="#e9b57c" strokeWidth={5} /></g>)}<path d="M90 210C200 214 250 120 262 60H90ZM1830 210C1720 214 1670 120 1658 60H1830Z" fill="#8a5028" opacity={0.95} /><path d="M116 176C180 170 218 124 232 84M1804 176C1740 170 1702 124 1688 84" stroke="#e9b57c" strokeWidth={6} fill="none" /><rect y={-10} width={W} height={76} fill="#7a4322" /><path d={Array.from({length: 24}, (_, i) => `M${i * 82} 62q41 58 82 0`).join('')} fill="#8a5028" stroke="#e9b57c" strokeWidth={4} />
        {B.map((b) => <ellipse key={b.i} cx={b.x} cy={936} rx={70 - b.q * (1 - b.q) * 120} ry={11} fill="#2c1206" opacity={0.34 - b.q * (1 - b.q) * 0.8} />)}
        {cush(LX, 0, ['#c23a52', '#e06478', '#ffd98a'])}{cush(RX, 1, ['#23708a', '#4a9cb4', '#ffe3a8'])}
        {B.map((b) => { const nr = Math.min(b.q, 1 - b.q), sq = Math.exp(-((nr / 0.035) ** 2)) * 0.2; return <g key={b.i} transform={`translate(${b.x} ${b.y + sq * 60}) scale(${1 + sq} ${1 - sq}) rotate(${b.r}) scale(.98)`}><Pouch i={b.i} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
