import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Gaya cat minyak: periuk tanah merebus herba atas bara, penutup bergetar, wap keemasan berpusar naik. Sapuan berus tebal. */
const r = mulberry32(272);
const ST = (n: number, f: () => {x: number; y: number; a: number; l: number; w: number; c: string; o: number}) => Array.from({length: n}, f);
const BG = ST(330, () => {const x = r() * W, y = r() * 900, d = Math.hypot(x - 1240, y - 720) / 1000, k = Math.max(0, 1 - d), q = r(); return {x, y, a: (Math.atan2(y - 720, x - 1240) * 180) / Math.PI + 90 + (r() - 0.5) * 50, l: 70 + r() * 150, w: 16 + r() * 26, c: `rgb(${Math.round(38 + k * 120 + q * 20)},${Math.round(22 + k * 58 + q * 14)},${Math.round(24 + k * 22 + q * 12)})`, o: 0.75};});
const TB = ST(120, () => {const x = r() * W, y = 880 + r() * 200, k = Math.max(0, 1 - Math.abs(x - 1240) / 800), q = r(); return {x, y, a: (r() - 0.5) * 8, l: 120 + r() * 240, w: 12 + r() * 18, c: `rgb(${Math.round(60 + k * 110 + q * 24)},${Math.round(34 + k * 52 + q * 12)},${Math.round(22 + k * 14 + q * 8)})`, o: 0.85};});
const PT = ST(260, () => {const u = r() * 2 - 1, v = r(), y = 470 + v * 330, w = 300 * Math.sqrt(1 - ((v - 0.42) / 0.72) ** 2), x = 1240 + u * w, li = Math.max(0, 0.75 - Math.abs(u + 0.35) * 0.8) + (v > 0.75 ? 0.35 * (1 - Math.abs(u)) : 0), q = r(); return {x, y, a: u * 34 * (v - 0.42), l: 40 + r() * 60, w: 14 + r() * 14, c: `rgb(${Math.round(92 + li * 150 + q * 18)},${Math.round(44 + li * 96 + q * 12)},${Math.round(30 + li * 58 + q * 8)})`, o: 0.85};});
const COAL = Array.from({length: 34}, (_, i) => ({x: 960 + (i % 17) * 35 + (r() - 0.5) * 18, y: 872 + Math.floor(i / 17) * 26 + (r() - 0.5) * 10, s: 24 + r() * 14, a: r() * 180, p: r()}));
const Str: React.FC<{s: (typeof BG)[0]}> = ({s}) => <path d={`M${-s.l / 2} 0C${-s.l * 0.3} ${-s.w * 0.7} ${s.l * 0.3} ${-s.w * 0.6} ${s.l / 2} ${-s.w * 0.1}C${s.l * 0.3} ${s.w * 0.6} ${-s.l * 0.3} ${s.w * 0.5} ${-s.l / 2} 0Z`} transform={`translate(${s.x} ${s.y}) rotate(${s.a})`} fill={s.c} opacity={s.o} />;
const Bk = React.memo(() => <g>{BG.map((s, i) => <Str key={i} s={s} />)}{TB.map((s, i) => <Str key={`t${i}`} s={s} />)}</g>);
const Pt = React.memo(() => <g>{PT.map((s, i) => <Str key={i} s={s} />)}</g>);
export const D272DecoctionPot: React.FC = () => {
  const t = useT(), rat = wave(t, 17) * wave(t, 3) * 2.2, hop = Math.max(0, wave(t, 11)) * 7 * (0.6 + 0.4 * wave(t, 2));
  return (
    <AbsoluteFill style={{background: '#24141a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="gw"><stop offset="0" stopColor="#ff9a3c" stopOpacity="0.75" /><stop offset="0.5" stopColor="#ff6a1c" stopOpacity="0.28" /><stop offset="1" stopColor="#ff6a1c" stopOpacity="0" /></radialGradient>
          <radialGradient id="sm"><stop offset="0" stopColor="#ffe6bf" stopOpacity="0.42" /><stop offset="0.6" stopColor="#f7cf9c" stopOpacity="0.18" /><stop offset="1" stopColor="#f7cf9c" stopOpacity="0" /></radialGradient>
          <linearGradient id="dk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#150a10" stopOpacity="0.72" /><stop offset="0.5" stopColor="#150a10" stopOpacity="0" /></linearGradient>
          <clipPath id="pc"><path d="M970 470C930 540 920 640 960 720C1000 790 1080 822 1240 822S1480 790 1520 720C1560 640 1550 540 1510 470Z" /></clipPath>
        </defs>
        <rect width={W} height={H} fill="#2a171c" /><Bk />
        <circle cx={1240} cy={850} r={620} fill="url(#gw)" opacity={0.75 + 0.2 * wave(t, 5) * wave(t, 3)} />
        {/* dapur tanah */}
        <path d="M930 820H1550L1500 990H980Z" fill="#4b2a20" /><path d="M930 820H1550L1540 852H940Z" fill="#8a5238" /><path d="M1010 900Q1240 870 1470 900L1450 976H1030Z" fill="#160a08" />
        {COAL.map((c, i) => {const g = 0.5 + 0.5 * wave(t, 2 + (i % 3), c.p); return <g key={i} transform={`translate(${c.x} ${c.y + 26}) rotate(${c.a})`}><path d="M-1 -0.4L-0.2 -0.9L0.9 -0.5L0.8 0.5L-0.4 0.8Z" transform={`scale(${c.s})`} fill={`rgb(${Math.round(120 + g * 135)},${Math.round(24 + g * 110)},${Math.round(14 + g * 30)})`} /><path d="M-0.6 -0.2L0 -0.6L0.5 -0.2L0.1 0.3Z" transform={`scale(${c.s})`} fill="#ffd27a" opacity={g * 0.85} /></g>;})}
        {Array.from({length: 13}, (_, i) => {const h = 60 + 34 * wave(t, 4 + (i % 3), i * 0.17), x = 1010 + i * 38; return <path key={i} d={`M${x - 20} 880C${x - 26} ${860 - h * 0.4} ${x - 4 + wave(t, 3, i * 0.2) * 9} ${850 - h * 0.6} ${x + wave(t, 3, i * 0.2) * 14} ${846 - h}C${x + 10} ${852 - h * 0.5} ${x + 26} ${862 - h * 0.3} ${x + 20} 880Z`} fill={i % 2 ? '#ffb33c' : '#ff7a1c'} opacity={0.85} />;})}
        {/* periuk */}
        <path d="M970 470C930 540 920 640 960 720C1000 790 1080 822 1240 822S1480 790 1520 720C1560 640 1550 540 1510 470Z" fill="#7a4028" /><g clipPath="url(#pc)"><Pt /><ellipse cx={1240} cy={830} rx={260} ry={70} fill="#ff8a2c" opacity={0.35 + 0.15 * wave(t, 5)} /></g>
        <path d="M950 560C880 540 850 600 890 640C910 660 940 656 952 640" stroke="#8a4a2e" strokeWidth={34} fill="none" strokeLinecap="round" /><path d="M944 556C894 544 868 590 892 622" stroke="#d99463" strokeWidth={9} fill="none" strokeLinecap="round" />
        <path d="M1520 540C1580 520 1620 470 1668 452L1690 480C1660 520 1610 610 1536 630Z" fill="#7a4028" /><path d="M1530 548C1584 530 1626 482 1666 464" stroke="#c98552" strokeWidth={10} fill="none" strokeLinecap="round" /><ellipse cx={1680} cy={466} rx={20} ry={12} fill="#1d0d0a" transform="rotate(48 1680 466)" />
        <path d="M956 470C956 450 1100 436 1240 436S1524 450 1524 470S1380 500 1240 500S956 490 956 470Z" fill="#a8623c" /><ellipse cx={1240} cy={466} rx={262} ry={22} fill="#2b120c" />
        {/* herba menyembul + buih */}
        {Array.from({length: 11}, (_, i) => {const u = (t * 4 + i / 11) % 1; return <circle key={i} cx={1020 + ((i * 83) % 440)} cy={466 - Math.sin(u * Math.PI) * 9} r={(7 + (i % 3) * 5) * Math.sin(u * Math.PI)} fill="#e0a05a" stroke="#ffdca0" strokeWidth={2} opacity={0.85} />;})}
        {/* penutup */}
        <g transform={`translate(1240 ${450 - hop}) rotate(${rat})`}><path d="M-250 4C-240 -60 -130 -104 0 -106S240 -60 250 4C180 26 -180 26 -250 4Z" fill="#8f4f30" /><path d="M-222 -10C-200 -58 -110 -88 -10 -92C-70 -70 -130 -40 -150 2Z" fill="#d6905c" opacity={0.8} /><path d="M40 -90C130 -78 200 -46 222 -6C170 -30 100 -56 40 -90Z" fill="#5f2f1e" opacity={0.7} /><path d="M-30 -104C-40 -140 -26 -158 0 -160S40 -140 30 -104Z" fill="#a8623c" /><path d="M-18 -112C-22 -134 -14 -148 0 -150" stroke="#eab27a" strokeWidth={9} fill="none" strokeLinecap="round" /></g>
        {/* wap berpusar */}
        {Array.from({length: 26}, (_, i) => {const u = (t * 2 + i / 26) % 1, src = i % 3, x0 = [1690, 1000, 1480][src], y0 = [440, 430, 430][src], x = x0 + Math.sin(u * 7 + i * 1.3 + TAU * t) * (24 + u * 90) - u * 90, y = y0 - u * 470; return <ellipse key={i} cx={x} cy={y} rx={40 + u * 120} ry={34 + u * 90} fill="url(#sm)" opacity={Math.sin(u * Math.PI) * 1.2} />;})}
        {[0, 1, 2].map((k) => {const x0 = [1688, 1010, 1470][k]; return <path key={k} d={'M' + Array.from({length: 26}, (_, i) => {const u = i / 25; return `${(x0 + Math.sin(u * 8 - TAU * 2 * t + k) * (8 + u * 58) - u * 70).toFixed(1)} ${(436 - u * 380).toFixed(1)}`;}).join('L')} stroke="#ffe9c9" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.2} />;})}
        {/* herba di meja */}
        {[[420, 960, -12, '#8a7a3c'], [540, 1000, 14, '#6d7a34'], [330, 1010, -30, '#a8863c'], [690, 985, 6, '#7a4a2a']].map(([x, y, a, c], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}><path d="M-90 6C-50 -30 40 -34 96 -4C40 30 -50 30 -90 6Z" fill={c as string} /><path d="M-70 0C-30 -20 30 -22 80 -4" stroke="#e6cf86" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.55} /></g>)}
        <rect width={W} height={H} fill="url(#dk)" />
      </svg>
    </AbsoluteFill>
  );
};
