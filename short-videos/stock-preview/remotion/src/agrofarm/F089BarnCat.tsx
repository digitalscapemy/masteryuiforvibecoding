import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Kucing kandang duduk atas bal jerami memandang bulan melalui pintu loteng: ekor berayun, telinga berpusing, habuk dalam pancaran. */
const r = mulberry32(89);
const sp = (p: number[][], close = true) => {
  const n = p.length, g = (i: number) => (close ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${p[0]}`;
  for (let i = 0; i < (close ? n : n - 1); i++) { const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; d += `C${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6} ${c[1] - (e[1] - b[1]) / 6} ${c[0]} ${c[1]}`; }
  return d + (close ? 'Z' : '');
};
const STAR = Array.from({length: 60}, () => ({x: 300 + r() * 640, y: 90 + r() * 560, s: 1 + r() * 2.6, ph: r(), k: 1 + Math.floor(r() * 3)}));
const DUST = Array.from({length: 120}, () => ({u: r(), v: r(), ph: r(), k: 1 + Math.floor(r() * 2), s: 1.2 + r() * 3.4}));
const bale = (n: number, w: number, h: number) => Array.from({length: n}, () => ({x: r() * w, y: r() * h, l: 16 + r() * 60, a: r() * 24 - 12, k: r()}));
const BALES = [[250, 790, 560, 240], [820, 800, 520, 240], [1350, 760, 610, 330], [-160, 830, 400, 250], [430, 990, 620, 160], [1060, 1000, 600, 160]].map(([x, y, w, h]) => ({x, y, w, h, s: bale(Math.round((w * h) / 620), w, h)}));
const LOOSE = Array.from({length: 40}, () => ({x: r() * W, y: 770 + r() * 60, l: 20 + r() * 50, a: r() * 60 - 30}));

export const F089BarnCat: React.FC = () => {
  const t = useT(), br = 1 + wave(t, 3) * 0.008, hd = wave(t, 1, 0.1) * 5, earL = Math.max(0, wave(t, 4, 0.2)) * Math.max(0, wave(t, 1)) * 22, earR = Math.max(0, wave(t, 3)) * Math.max(0, wave(t, 1, 0.5)) * 22;
  const T = (u: number) => { const a = wave(t, 2, -u * 0.32) * 74 * u * u + 20; return [886 + u * 330 - u * u * 60, 808 - Math.sin(u * 2.2) * 66 + a * (0.4 + u)]; };
  const tail = Array.from({length: 9}, (_, i) => T(i / 8));
  const lit = 'M300 60H940V700H300Z';
  return (
    <AbsoluteFill style={{background: '#0a0f22'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="wa" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2b2a3f" /><stop offset="0.5" stopColor="#1a1b30" /><stop offset="1" stopColor="#0a0c1c" /></linearGradient>
          <linearGradient id="nt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0f2558" /><stop offset="0.7" stopColor="#2f62a8" /><stop offset="1" stopColor="#6fa3cf" /></linearGradient>
          <radialGradient id="mo" cx="0.4" cy="0.38" r="0.7"><stop offset="0" stopColor="#fffdf0" /><stop offset="0.8" stopColor="#f3ecd0" /><stop offset="1" stopColor="#d5d3bd" /></radialGradient>
          <radialGradient id="hl"><stop offset="0" stopColor="#dcebff" stopOpacity="0.8" /><stop offset="0.35" stopColor="#a9cdf5" stopOpacity="0.3" /><stop offset="1" stopColor="#a9cdf5" stopOpacity="0" /></radialGradient>
          <linearGradient id="bm" gradientUnits="userSpaceOnUse" x1="620" y1="200" x2="1500" y2="1000"><stop offset="0" stopColor="#cfe4ff" stopOpacity="0.55" /><stop offset="1" stopColor="#cfe4ff" stopOpacity="0" /></linearGradient>
          <linearGradient id="hy" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c9b06a" /><stop offset="0.22" stopColor="#8f7440" /><stop offset="1" stopColor="#33291f" /></linearGradient>
          <linearGradient id="ct" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#1b1a26" /><stop offset="1" stopColor="#0c0c15" /></linearGradient>
          <clipPath id="dr"><path d={lit} /></clipPath>
          <radialGradient id="vg" cx="0.42" cy="0.5" r="0.8"><stop offset="0.5" stopColor="#04060f" stopOpacity="0" /><stop offset="1" stopColor="#04060f" stopOpacity="0.8" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#wa)" />
        {Array.from({length: 17}, (_, i) => <g key={i}><rect x={i * 118 - 10} width={4} height={H} fill="#04060f" /><rect x={i * 118 - 5} width={3} height={H} fill="#5b6590" opacity={0.25} /><path d={`M${i * 118 + 40} 40q10 200 -4 420M${i * 118 + 82} 300q-9 200 4 480`} stroke="#04060f" strokeWidth={3} opacity={0.5} fill="none" /></g>)}
        {/* pintu loteng terbuka ke langit */}
        <g clipPath="url(#dr)"><path d={lit} fill="url(#nt)" />{STAR.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill="#fff" opacity={0.5 + 0.45 * wave(t, s.k, s.ph)} />)}
          <circle cx={690} cy={270} r={330} fill="url(#hl)" /><circle cx={690} cy={270} r={122} fill="url(#mo)" />{[[650, 230, 26], [724, 300, 34], [700, 214, 13], [640, 310, 18], [752, 236, 15]].map(([x, y, s], i) => <circle key={i} cx={x} cy={y} r={s} fill="#c9c8b2" opacity={0.5} />)}
          {[0, 1].map((k) => { const x = 180 + ((t + k * 0.5) % 1) * 900; return <g key={k} transform={`translate(${x} ${k ? 410 : 190})`} opacity={0.8}><path d={sp([[-150, 14], [-90, -12], [-20, -20], [60, -14], [140, 10], [40, 20], [-70, 22]])} fill="#8fb6de" opacity={0.7} /></g>; })}
          <path d={sp([[280, 720], [280, 630], [420, 600], [560, 640], [720, 606], [960, 650], [960, 720]])} fill="#12284d" /><path d="M770 640V588L806 562L842 588V640Z" fill="#0d1d3b" /><rect x={798} y={600} width={14} height={16} fill="#ffcf70" /></g>
        <path d={lit} fill="none" stroke="#4a3a34" strokeWidth={34} /><path d="M284 44H956" stroke="#8d7a70" strokeWidth={5} /><path d="M317 77H923V683" stroke="#b9cbe6" strokeWidth={5} fill="none" opacity={0.6} />
        {/* daun pintu */}
        <path d="M940 60L1100 14V760L940 700Z" fill="#2b2230" /><path d="M980 50V716M1022 38V732M1064 26V746" stroke="#0a0c1c" strokeWidth={5} /><path d="M940 130L1100 92M940 620L1100 660" stroke="#4a3a34" strokeWidth={24} /><path d="M940 60V700" stroke="#b9cbe6" strokeWidth={5} opacity={0.5} />
        {/* rasuk + tangga */}
        <path d="M-20 0H1940V-20H-20ZM1240 0L1960 330V240L1420 0Z" fill="#241c28" /><path d="M1240 0L1960 330" stroke="#5b6590" strokeWidth={5} opacity={0.5} />
        <g stroke="#3a2c30" strokeWidth={19} strokeLinecap="round"><path d="M1640 1000L1720 330M1800 1000L1860 330" />{[420, 520, 620, 720].map((y) => <path key={y} d={`M${1708 - (y - 420) * 0.12} ${y}H${1852 - (y - 420) * 0.09}`} strokeWidth={14} />)}</g>
        {/* pancaran */}
        <path d="M300 60H940L1800 1080H700Z" fill="url(#bm)" opacity={0.62 + 0.06 * wave(t, 1)} style={{mixBlendMode: 'screen'}} />
        {/* bal jerami */}
        {BALES.map((b, i) => <g key={i} transform={`translate(${b.x} ${b.y})`}><rect width={b.w} height={b.h} rx={26} fill="url(#hy)" />{b.s.map((s, k) => <path key={k} transform={`translate(${s.x} ${s.y}) rotate(${s.a})`} d={`M${-s.l / 2} 0Q0 -4 ${s.l / 2} 0`} stroke={s.y < 46 ? (s.k > 0.4 ? '#f2dc9a' : '#c7a85e') : s.k > 0.6 ? '#a08347' : '#4c3b28'} strokeWidth={3.6} opacity={s.y < 46 ? 0.95 : 0.6} fill="none" strokeLinecap="round" />)}{[0.24, 0.74].map((u) => <path key={u} d={`M${b.w * u} 0V${b.h}`} stroke="#1c1716" strokeWidth={6} opacity={0.7} />)}</g>)}
        {LOOSE.map((s, i) => <path key={i} transform={`translate(${s.x} ${s.y}) rotate(${s.a + wave(t, 2, i * 0.13) * 3})`} d={`M0 0q${s.l / 2} -13 ${s.l} -5`} stroke="#d9bf78" strokeWidth={3.4} fill="none" strokeLinecap="round" opacity={0.85} />)}
        <ellipse cx={800} cy={812} rx={190} ry={20} fill="#05060d" opacity={0.6} />
        {/* ekor */}
        <path d={sp(tail, false)} stroke="#0c0c15" strokeWidth={42} fill="none" strokeLinecap="round" /><path d={sp(tail, false)} stroke="#a9cdf5" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.6} transform="translate(-2 -19)" />
        {/* kucing: belakang badan */}
        <g transform={`translate(0 812) scale(1 ${br}) translate(0 -812)`}>
          <path d={sp([[770, 470], [824, 474], [872, 540], [908, 640], [926, 740], [908, 808], [800, 820], [690, 808], [672, 740], [692, 640], [722, 540]])} fill="url(#ct)" />
          <path d={sp([[728, 540], [696, 640], [676, 740], [688, 796]], false)} stroke="#b9d6f8" strokeWidth={7} fill="none" opacity={0.85} strokeLinecap="round" /><path d="M800 520C806 600 806 700 800 790" stroke="#2c2c40" strokeWidth={9} fill="none" opacity={0.7} />
          {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${742 - i * 8} ${570 + i * 44}q26 10 44 6M${862 + i * 7} ${570 + i * 44}q-26 10 -44 6`} stroke="#34354d" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.7} />)}
          <g transform={`translate(${hd * 1.6} 0) rotate(${hd * 0.8} 796 470)`}>
            <g transform={`rotate(${-earL} 748 390)`}><path d="M716 420C708 370 712 330 724 304C750 322 772 348 786 380Z" fill="#11111b" /><path d="M718 408C712 368 716 334 725 308" stroke="#b9d6f8" strokeWidth={6} fill="none" opacity={0.9} strokeLinecap="round" /></g>
            <g transform={`rotate(${earR} 846 390)`}><path d="M878 420C886 370 882 330 870 304C844 322 822 348 808 380Z" fill="#11111b" /><path d="M806 372C824 344 846 322 868 308" stroke="#b9d6f8" strokeWidth={4} fill="none" opacity={0.5} /></g>
            <path d={sp([[797, 368], [856, 384], [888, 432], [878, 486], [836, 512], [797, 516], [758, 512], [716, 486], [706, 432], [738, 384]])} fill="url(#ct)" /><path d={sp([[790, 369], [738, 385], [708, 432], [718, 484]], false)} stroke="#b9d6f8" strokeWidth={6} fill="none" opacity={0.85} strokeLinecap="round" />
            {[-1, 0, 1].map((k) => <path key={k} d={`M${797 + k * 22} 388v${30 - Math.abs(k) * 6}`} stroke="#34354d" strokeWidth={8} strokeLinecap="round" />)}
            {[[-1, 706], [1, 888]].map(([s, x]) => [0, 1, 2].map((k) => <path key={`${s}${k}`} d={`M${x} ${462 + k * 9}q${s * 30} ${-7 + k * 7} ${s * 56} ${-5 + k * 13 + wave(t, 5, k * 0.2) * 3}`} stroke="#cfe0f5" strokeWidth={2.4} fill="none" opacity={0.7} />))}
          </g>
        </g>
        {DUST.map((d, i) => { const p = (t * d.k + d.ph) % 1, y = 60 + d.v * 960, x0 = 300 + ((y - 60) / 1020) * 400, w = 640 + ((y - 60) / 1020) * 460; return <circle key={i} cx={x0 + d.u * w + wave(t, d.k, d.ph) * 40} cy={y + (p - 0.5) * 70} r={d.s} fill="#e3efff" opacity={Math.sin(p * Math.PI) * 0.6} />; })}
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
