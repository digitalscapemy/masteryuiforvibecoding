import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const r = mulberry32(184);
const HO = Array.from({length: 74}, () => { const x = 140 + r() * 1240, m = 1 - ((x - 760) / 660) ** 2, y = 1010 - r() ** 1.3 * 250 * Math.max(0.1, m); return {x, y, a: (r() - 0.5) * 70, k: r() > 0.42 ? 0 : 1, s: 0.75 + r() * 0.5, p: r(), c: Math.floor(r() * 3)}; }).sort((a, b) => a.y - b.y);
const CA = Array.from({length: 40}, () => { const x = r() * W, y = r() * 860, q = 120 + r() * 190, a = r() * 6; return {d: `M${x + Math.cos(a) * q} ${y + Math.sin(a) * q}L${x + Math.cos(a + 2.2) * q} ${y + Math.sin(a + 2.2) * q}L${x + Math.cos(a + 4.1) * q} ${y + Math.sin(a + 4.1) * q}Z`, o: 0.05 + r() * 0.11, c: r() > 0.5}; });
const Tri: React.FC<{p: string; c: string}> = ({p, c}) => <path d={p} fill={c} stroke={c} strokeWidth={1.6} strokeLinejoin="round" />;
/** Naga low-poly tidur di atas timbunan folder emas: dada bernafas, asap dan bara keluar dari hidung, sebelah mata terbuka, fail berkilau. */
export const Y084DragonHoard: React.FC = () => {
  const t = useT(), b = wave(t, 2), e = Math.max(0, Math.min(1, (wave(t, 1, 0.1) - 0.1) * 5)), br = 1 + 0.018 * b, tw = wave(t, 2, 0.2) * 16;
  return (
    <AbsoluteFill style={{background: '#1e1233'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg" cx="0.4" cy="0.85" r="0.95"><stop offset="0" stopColor="#8a4a8f" /><stop offset="0.4" stopColor="#4a2a6b" /><stop offset="1" stopColor="#140b26" /></radialGradient><radialGradient id="gl"><stop offset="0" stopColor="#ffc24a" stopOpacity="0.65" /><stop offset="1" stopColor="#ff9a2e" stopOpacity="0" /></radialGradient><radialGradient id="sm"><stop offset="0" stopColor="#d8c4e8" stopOpacity="0.55" /><stop offset="1" stopColor="#d8c4e8" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />{CA.map((c, i) => <path key={i} d={c.d} fill={c.c ? '#c79ae0' : '#0c0618'} opacity={c.o} />)}
        <path d="M0 0H1920V120L1790 190L1700 110L1600 230L1500 100L1380 170L1290 70L1180 190L1080 90L960 140L860 60L740 200L640 90L520 150L430 70L300 220L210 110L110 180L0 100Z" fill="#120a22" /><path d="M300 220L210 110L330 60ZM740 200L640 90L770 50ZM1600 230L1500 100L1640 50ZM1180 190L1080 90L1210 50Z" fill="#2a1840" />
        <circle cx={760} cy={880} r={780} fill="url(#gl)" opacity={0.7 + 0.06 * wave(t, 3)} />
        {/* sayap belakang + badan */}
        <g transform={`translate(760 960) scale(${br} ${1 + 0.03 * b}) translate(-760 -960)`}>
          {[['M640 640L430 330L590 420Z', '#8f1f3a'], ['M640 640L590 420L700 300Z', '#b02a48'], ['M640 640L700 300L770 440Z', '#8f1f3a'], ['M640 640L770 440L880 380Z', '#c73552'], ['M640 640L880 380L850 600Z', '#9a2440'], ['M430 330L400 260L450 320Z', '#f0d9a0'], ['M700 300L690 230L716 296Z', '#f0d9a0'], ['M880 380L900 310L892 382Z', '#f0d9a0']].map(([p, c]) => <Tri key={p} p={p} c={c} />)}
          {[['M360 900L420 700L560 620Z', '#c42b45'], ['M360 900L560 620L600 900Z', '#a51f3a'], ['M560 620L760 580L720 780Z', '#ef4f5c'], ['M560 620L720 780L600 900Z', '#d63a4e'], ['M760 580L950 640L720 780Z', '#e2445a'], ['M950 640L1060 800L720 780Z', '#c02c48'], ['M720 780L1060 800L960 960Z', '#a01e3c'], ['M720 780L960 960L600 960Z', '#b82844'], ['M600 900L720 780L600 960Z', '#8f1a34'], ['M360 900L600 900L600 960L340 960Z', '#7a1530'], ['M720 780L800 960L880 850Z', '#ffb35c'], ['M720 780L640 930L800 960Z', '#f59a48']].map(([p, c]) => <Tri key={p} p={p} c={c} />)}
          {[[470, 660, 420, 606], [560, 620, 540, 548], [660, 598, 654, 520], [760, 580, 770, 502], [860, 610, 890, 540], [950, 640, 1000, 584]].map(([x, y, a, c2], i) => <g key={i}><Tri p={`M${x - 26} ${y + 12}L${a} ${c2}L${x + 6} ${y - 2}Z`} c="#ffcf6b" /><Tri p={`M${x + 6} ${y - 2}L${a} ${c2}L${x + 34} ${y + 8}Z`} c="#d9962e" /></g>)}
        </g>
        {/* ekor melingkar */}
        {[['M360 900L250 800L190 870Z', '#c42b45'], ['M360 900L190 870L220 960Z', '#a01e3c'], [`M250 800L190 870L${120 + tw * 0.4} 760Z`, '#ef4f5c'], [`M250 800L${120 + tw * 0.4} 760L${190 + tw * 0.6} 700Z`, '#d63a4e'], [`M${120 + tw * 0.4} 760L${190 + tw * 0.6} 700L${150 + tw} 610Z`, '#e2445a'], [`M${150 + tw} 610L${90 + tw * 1.3} 560L${170 + tw * 1.4} 500Z`, '#ffcf6b'], [`M${150 + tw} 610L${170 + tw * 1.4} 500L${230 + tw * 1.2} 580Z`, '#d9962e']].map(([p, c]) => <Tri key={c + p.slice(0, 14)} p={p} c={c} />)}
        {/* timbunan */}
        <path d="M60 1080L180 960L420 880L700 830L980 860L1240 930L1440 1080Z" fill="#b8741f" />
        {HO.map((h, i) => { const g = Math.max(0, wave(t, 1, h.p)) ** 18; return <g key={i} transform={`translate(${h.x} ${h.y}) rotate(${h.a}) scale(${h.s})`} strokeLinejoin="round">{h.k === 0 ? <><path d="M-58 -46H-16L0 -28H58V42H-58Z" fill={['#e0982a', '#c97f1e', '#eaa93a'][h.c]} /><path d="M-58 -14H58L50 42H-58Z" fill={['#ffcf5a', '#f5b942', '#ffdf86'][h.c]} /><path d="M58 -14L50 42H-10Z" fill="#d9962e" opacity={0.6} /></> : <><path d="M-38 -50H18L40 -28V50H-38Z" fill={['#fff3d2', '#dfeaff', '#ffe0ea'][h.c]} /><path d="M40 -28V50H-38Z" fill="#8a6fb0" opacity={0.24} /><path d="M18 -50L40 -28H18Z" fill="#c9a86b" /><path d="M-24 -22H10M-24 -4H26M-24 14H18" stroke="#a88a5c" strokeWidth={6} /></>}{g > 0.04 && <path d="M0 -44L7 -7L44 0L7 7L0 44L-7 7L-44 0L-7 -7Z" fill="#fff" transform={`translate(16 -16) scale(${g * 1.25}) rotate(${t * 180})`} />}</g>; })}
        {/* kepala berehat atas timbunan */}
        <g transform={`translate(1150 ${820 + b * 5})`}>
          {[['M-190 -20L-110 -150L-60 40Z', '#c42b45'], ['M-190 -20L-60 40L-150 90Z', '#a01e3c'], ['M-110 -150L20 -170L-60 40Z', '#e2445a'], ['M20 -170L140 -90L-60 40Z', '#ef4f5c'], ['M140 -90L290 -30L120 30Z', '#f7666c'], ['M140 -90L120 30L-60 40Z', '#d63a4e'], ['M290 -30L312 30L120 30Z', '#d63a4e'], ['M-60 40L120 30L60 92Z', '#a51f3a'], ['M120 30L312 30L280 74L60 92Z', '#8f1a34'], ['M-60 40L60 92L-150 90Z', '#7a1530'], ['M290 -30L262 -64L230 -52Z', '#c42b45']].map(([p, c]) => <Tri key={p} p={p} c={c} />)}
          {[['M-70 -150L-190 -290L-20 -164Z', '#ffcf6b'], ['M-70 -150L-190 -290L-120 -146Z', '#d9962e'], ['M10 -166L-40 -280L56 -148Z', '#ffe09a'], ['M10 -166L-40 -280L-26 -166Z', '#d9962e'], ['M-150 10L-250 -30L-170 50Z', '#8f1a34']].map(([p, c]) => <Tri key={p} p={p} c={c} />)}
          <path d="M150 32l12 26l14 -27ZM210 32l12 26l14 -27ZM262 32l10 24l14 -26Z" fill="#fff6e0" /><path d="M120 31H312" stroke="#5e0f26" strokeWidth={6} />
          <g transform="translate(78 -72)"><path d="M-40 4L-6 -24L40 -4L10 18Z" fill="#3a0a1a" />{e > 0.02 && <g transform={`scale(1 ${e})`}><path d="M-36 2L-6 -20L36 -4L8 14Z" fill="#ffe14a" /><path d="M-2 -18L6 -17L4 13L-4 10Z" fill="#1a0510" transform={`translate(${6 * wave(t, 1)} 0)`} /></g>}<path d="M-46 -4L-8 -36L48 -14" stroke="#7a1530" strokeWidth={10} fill="none" strokeLinejoin="round" /></g>
          <ellipse cx={272} cy={-26} rx={11} ry={8} fill="#3a0a1a" /><circle cx={276} cy={-26} r={46} fill="url(#gl)" opacity={0.5 + 0.5 * Math.max(0, wave(t, 2, -0.15))} />
        </g>
        {/* cakar */}
        {[['M900 940L1010 880L1040 950Z', '#d63a4e'], ['M900 940L1040 950L960 1000Z', '#a51f3a'], ['M1010 926L1064 960L1016 958Z', '#fff0c9'], ['M984 950L1034 990L984 980Z', '#fff0c9'], ['M950 966L986 1012L944 994Z', '#fff0c9']].map(([p, c]) => <Tri key={p} p={p} c={c} />)}
        {/* asap + bara */}
        {Array.from({length: 12}, (_, i) => { const u = (i / 12 + t * 2) % 1, x = 1440 + u * 330 + 30 * Math.sin(TAU * (u + i * 0.13)), y = 790 - u * 400; return <circle key={i} cx={x} cy={y} r={22 + 90 * u} fill="url(#sm)" opacity={Math.sin(Math.PI * u) ** 0.7} />; })}
        {Array.from({length: 24}, (_, i) => { const u = (i * 0.0617 + t * 2) % 1; return <path key={i} d="M0 -7L6 0L0 7L-6 0Z" fill={i % 2 ? '#ffd27a' : '#ff7a3c'} transform={`translate(${1440 + u * (220 + (i % 5) * 60) + wave(u, 2, i * 0.3) * 24} ${792 - u * (320 + (i % 4) * 90)}) rotate(${u * 360}) scale(${1.3 * (1 - u)})`} />; })}
        <path d="M0 1080V960L90 1010L190 1080ZM1920 1080V900L1800 990L1700 960L1560 1040L1400 1080Z" fill="#120a22" />
      </svg>
    </AbsoluteFill>
  );
};
