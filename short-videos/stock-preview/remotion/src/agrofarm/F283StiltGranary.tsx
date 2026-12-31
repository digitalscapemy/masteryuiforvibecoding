import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Rangkiang padi bertiang dengan bumbung melengkung, gaya sulaman: setiap bidang diisi jahitan benang; pelita berayun, api dan jahitan emas berkilau. */
const rnd = mulberry32(283);
/** isi bentuk dengan jahitan: clip + garisan benang pendek bersilang bata */
const Sew: React.FC<{id: string; d: string; c: string[]; a: number; bb: [number, number, number, number]; g?: number; l?: number; base?: string; sheen?: number}> = ({id, d, c, a, bb, g = 9, l = 34, base, sheen}) => {
  const [x, y, w, h] = bb, R = Math.hypot(w, h) / 2 + l, r = mulberry32(id.length * 91 + Math.round(x + y * 3)), n = Math.ceil((R * 2) / g);
  const buckets = c.map(() => '');
  for (let i = 0; i < n; i++) { let u = -R + (i % 3) * (l / 3) - r() * 6; const v = -R + i * g; while (u < R) { const L = l * (0.82 + r() * 0.3); buckets[Math.floor(r() * c.length)] += `M${u.toFixed(1)} ${(v + r() * 1.6).toFixed(1)}h${(L - 5).toFixed(1)}`; u += L; } }
  return <g><clipPath id={id}><path d={d} /></clipPath><path d={d} fill={base ?? c[0]} /><g clipPath={`url(#${id})`}><g transform={`translate(${x + w / 2} ${y + h / 2}) rotate(${a})`}>{buckets.map((b, i) => <path key={i} d={b} stroke={c[i]} strokeWidth={g * 0.78} strokeLinecap="round" />)}{buckets.map((b, i) => i === 0 && <path key={`s${i}`} d={b} stroke="#fff" strokeWidth={1.6} strokeLinecap="round" opacity={sheen ?? 0.28} transform={`translate(0 ${-g * 0.22})`} />)}</g></g></g>;
};
const Still = React.memo(() => (
  <g>
    <Sew id="gr283" d="M-10 900C400 860 900 880 1300 868C1600 862 1800 880 1930 872V1090H-10Z" c={['#3f6b3a', '#55843f', '#2f5434', '#7a9a48']} a={-4} bb={[0, 860, 1920, 230]} g={12} l={44} />
    <Sew id="hl283" d="M-10 800C200 700 420 690 640 780C860 830 980 800 1180 760C1450 700 1700 740 1930 790V900C1300 850 600 900 -10 900Z" c={['#5b2436', '#74303f', '#4a1d31']} a={8} bb={[0, 690, 1920, 210]} g={12} l={48} />
  </g>
));
const House = React.memo(() => (
  <g>
    {/* tiang */}
    {[1070, 1210, 1350, 1490].map((x, i) => <Sew key={x} id={`po283${i}`} d={`M${x - 15} 640L${x - 22} 950H${x + 22}L${x + 15} 640Z`} c={i % 2 ? ['#a35a2c', '#8a4722', '#c07a3e'] : ['#8a4722', '#6e3719', '#a35a2c']} a={90} bb={[x - 22, 640, 44, 310]} g={7} />)}
    <Sew id="cb283" d="M1040 836H1520V856H1040Z" c={['#c07a3e', '#a35a2c']} a={0} bb={[1040, 836, 480, 20]} g={7} />
    {/* badan mengembang ke atas */}
    <Sew id="wl283" d="M1040 670H1520L1570 430H990Z" c={['#b3202c', '#cf3338', '#951626', '#dc4a40']} a={90} bb={[990, 430, 580, 240]} g={9} l={40} />
    <Sew id="fl283" d="M1010 664H1550V700H1010Z" c={['#e2a63a', '#f4c65c', '#c98622']} a={0} bb={[1010, 664, 540, 36]} g={8} />
    {/* bumbung gonjong */}
    <Sew id="rf283" d="M760 170C880 360 1080 396 1280 396C1480 396 1680 360 1800 170C1770 330 1700 440 1610 486H950C860 440 790 330 760 170Z" c={['#2a1a24', '#40293a', '#1b1019', '#5a3a4a']} a={90} bb={[760, 170, 1040, 316]} g={9} l={46} />
    <Sew id="rg283" d="M1060 200C1110 320 1180 366 1280 366C1380 366 1450 320 1500 200C1490 330 1440 410 1400 420H1160C1120 410 1070 330 1060 200Z" c={['#40293a', '#5a3a4a', '#2a1a24']} a={90} bb={[1060, 200, 440, 220]} g={9} l={40} />
    {/* tebar layar hiasan */}
    <Sew id="gb283" d="M1190 486L1280 404L1370 486Z" c={['#f4c65c', '#e2a63a', '#fff0b8']} a={0} bb={[1190, 404, 180, 82]} g={8} l={26} />
    {/* pintu kecil tinggi */}
    <Sew id="dr283" d="M1232 520H1328V624H1232Z" c={['#3a1a14', '#50261a']} a={90} bb={[1232, 520, 96, 104]} g={7} />
  </g>
));
const CH = Array.from({length: 12}, (_, i) => ({x: 1034 + i * 43}));
const STARS = Array.from({length: 40}, () => ({x: 60 + rnd() * 1800, y: 50 + rnd() * 560, s: 6 + rnd() * 9, p: rnd(), k: 1 + Math.floor(rnd() * 2)})).filter((s) => !(s.x > 740 && s.y > 150));
const RICE = Array.from({length: 26}, (_, i) => ({x: 30 + i * 40 + rnd() * 20, h: 150 + rnd() * 90, p: rnd()})).filter((r) => r.x < 960);

export const F283StiltGranary: React.FC = () => {
  const t = useT();
  const glint = (p: number, k = 2) => 0.45 + 0.55 * Math.max(0, wave(t, k, p));
  return (
    <AbsoluteFill style={{background: '#7a1f2b'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="w283" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#24213f" /><path d="M0 3H6M6 9H12" stroke="#312d54" strokeWidth="4" /><path d="M3 6V12M9 0V6" stroke="#1b1931" strokeWidth="4" /></pattern>
          <radialGradient id="l283"><stop offset="0" stopColor="#ffd98a" stopOpacity=".75" /><stop offset="1" stopColor="#ffb347" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#w283)" />
        {STARS.map((s, i) => <path key={i} transform={`translate(${s.x} ${s.y})`} d={`M${-s.s} 0H${s.s}M0 ${-s.s}V${s.s}M${-s.s * 0.6} ${-s.s * 0.6}L${s.s * 0.6} ${s.s * 0.6}M${s.s * 0.6} ${-s.s * 0.6}L${-s.s * 0.6} ${s.s * 0.6}`} stroke="#f4d98a" strokeWidth={3} strokeLinecap="round" opacity={0.3 + 0.7 * Math.max(0, wave(t, s.k, s.p))} />)}
        <Still />
        <House />
        {/* corak pucuk rebung emas pada dinding, berkilau bergilir */}
        {CH.map((c, i) => <g key={i} opacity={glint(-i / 12, 2)}><path d={`M${c.x + 4} 648L${c.x + 21} 596L${c.x + 38} 648Z`} fill="none" stroke="#f4c65c" strokeWidth={5} strokeLinejoin="round" /><path d={`M${c.x + 14} 644L${c.x + 21} 620L${c.x + 28} 644`} stroke="#fff0b8" strokeWidth={4} fill="none" /></g>)}
        {Array.from({length: 13}, (_, i) => <path key={i} transform={`translate(${1016 + i * 44} 470) rotate(45)`} d="M-9 -9H9V9H-9Z" fill="none" stroke="#f4c65c" strokeWidth={4.5} opacity={glint(i / 13, 3)} />)}
        <path d="M1226 514H1334V628H1226Z" fill="none" stroke="#f4c65c" strokeWidth={6} strokeDasharray="14 5" />
        {/* tepi bumbung jahitan emas mengalir */}
        <path d="M760 170C880 360 1080 396 1280 396C1480 396 1680 360 1800 170" stroke="#e2a63a" strokeWidth={8} fill="none" strokeDasharray="26 8" strokeDashoffset={-t * 34 * 6} strokeLinecap="round" /><path d="M950 486H1610" stroke="#e2a63a" strokeWidth={8} strokeDasharray="26 8" strokeDashoffset={t * 34 * 6} strokeLinecap="round" /><path d="M1060 200C1110 320 1180 366 1280 366C1380 366 1450 320 1500 200" stroke="#f4c65c" strokeWidth={6} fill="none" strokeDasharray="20 7" />
        {/* rumbai hujung gonjong */}
        {[[760, 170], [1800, 170], [1060, 200], [1500, 200]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${wave(t, 2, i * 0.2) * 12})`}><circle r={9} fill="#f4c65c" />{[-7, -2, 3, 8].map((d) => <path key={d} d={`M${d * 0.4} 6L${d} 46`} stroke={d % 2 ? '#dc4a40' : '#f4c65c'} strokeWidth={4} strokeLinecap="round" />)}</g>)}
        {/* tangga */}
        <path d="M1238 700L1160 946M1316 700L1262 952" stroke="#c07a3e" strokeWidth={13} strokeLinecap="round" />{Array.from({length: 7}, (_, i) => { const q = (i + 0.6) / 7.4; return <path key={i} d={`M${1238 - 78 * q} ${700 + 246 * q}L${1316 - 54 * q} ${700 + 252 * q}`} stroke="#e2a63a" strokeWidth={9} strokeDasharray="17 4" strokeLinecap="round" />; })}
        {/* pelita berayun */}
        {[[1006, 0], [1554, 0.4]].map(([x, p]) => { const a = wave(t, 2, p) * 11, f = 0.85 + 0.1 * wave(t, 7, p) + 0.05 * wave(t, 11, p); return <g key={x} transform={`translate(${x} 486) rotate(${a})`}><path d="M0 0V74" stroke="#f4c65c" strokeWidth={5} strokeDasharray="9 4" /><circle cy={112} r={150 * f} fill="url(#l283)" /><path d="M-22 76H22L30 142H-30Z" fill="#ffe7a8" /><path d="M-22 76H22L30 142H-30ZM-10 76L-13 142M10 76L13 142M-26 108H26" fill="none" stroke="#c98622" strokeWidth={6} strokeLinejoin="round" /><path d={`M0 ${132}C-13 122 -8 108 0 ${92 - 6 * f}C8 108 13 122 0 132Z`} fill="#f0672e" /></g>; })}
        {/* padi di hadapan kiri */}
        {RICE.map((r, i) => { const s = wave(t, 2, -r.x / 1300 + r.p * 0.1) * 13, tx = r.x + 46 + s, ty = 1040 - r.h; return <g key={i}><path d={`M${r.x} 1090Q${r.x} ${ty + 30} ${tx} ${ty}`} stroke={i % 2 ? '#7a9a48' : '#a3b55a'} strokeWidth={6} fill="none" strokeDasharray="24 4" strokeLinecap="round" />{Array.from({length: 8}, (_, k) => { const q = k / 7, x = tx + 8 + q * 44, y = ty + 4 + q * q * 56; return <path key={k} d={`M${x} ${y}l${10 - k % 2 * 14} 13`} stroke={k % 2 ? '#f4c65c' : '#e2a63a'} strokeWidth={8} strokeLinecap="round" />; })}</g>; })}
        {/* bingkai songket */}
        <rect x={24} y={24} width={W - 48} height={H - 48} fill="none" stroke="#b3202c" strokeWidth={20} /><rect x={24} y={24} width={W - 48} height={H - 48} fill="none" stroke="#f4c65c" strokeWidth={5} strokeDasharray="22 9" strokeDashoffset={t * 31 * 5} />
      </svg>
    </AbsoluteFill>
  );
};
