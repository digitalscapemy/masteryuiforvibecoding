import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Jurang laut gelap: ikan angler dengan umpan berbentuk gelembung mesej yang menyala. */
const r0 = mulberry32(103);
const SNOW = Array.from({length: 120}, () => ({x: r0() * W, y: r0() * H, s: 0.8 + r0() * 2.6, k: 1 + Math.floor(r0() * 2), p: r0()}));
const MINI = Array.from({length: 9}, () => ({a: r0(), d: 0.7 + r0() * 0.6, s: 0.5 + r0() * 0.4, dir: r0() > 0.5 ? 1 : -1}));

export const Y103AnglerLure: React.FC = () => {
  const t = useT();
  const lx = 760 + wave(t, 1) * 26, ly = 430 + wave(t, 2, 0.1) * 18;
  const glow = 1 + 0.09 * wave(t, 3) + 0.05 * wave(t, 7, 0.3);
  const jaw = 5 + wave(t, 2, 0.3) * 5, by = wave(t, 1, 0.2) * 12;
  const teeth = (n: number, up: boolean) => Array.from({length: n}, (_, i) => {
    const u = i / (n - 1), x = 1010 + u * 330, y = up ? 612 - Math.sin(u * 2.4) * 34 + u * 56 : 742 + Math.sin(u * 2.6) * 40 - u * 74, h = (up ? 1 : -1) * (44 + ((i * 37) % 5) * 13) * (1 - u * 0.45);
    return <path key={i} d={`M${x - 13} ${y}Q${x - 4} ${y + h * 0.6} ${x - 5} ${y + h}Q${x + 9} ${y + h * 0.5} ${x + 14} ${y}Z`} fill="url(#tt)" />;
  });
  return (
    <AbsoluteFill style={{background: '#010a14'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="ab" gradientUnits="userSpaceOnUse" cx={lx} cy={ly} r={1250 * glow}><stop offset="0" stopColor="#1f7d74" /><stop offset=".25" stopColor="#0d4652" /><stop offset=".6" stopColor="#051c2c" /><stop offset="1" stopColor="#010812" /></radialGradient>
          <radialGradient id="hl"><stop offset="0" stopColor="#efffd6" stopOpacity=".95" /><stop offset=".2" stopColor="#b9ffb4" stopOpacity=".55" /><stop offset=".55" stopColor="#5fe6b3" stopOpacity=".16" /><stop offset="1" stopColor="#5fe6b3" stopOpacity="0" /></radialGradient>
          <radialGradient id="bd" gradientUnits="userSpaceOnUse" cx={900} cy={470} r={900}><stop offset="0" stopColor="#7fae8d" /><stop offset=".25" stopColor="#3d6c68" /><stop offset=".6" stopColor="#173640" /><stop offset="1" stopColor="#081a25" /></radialGradient>
          <linearGradient id="tt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#f5ffe2" /><stop offset="1" stopColor="#7fa595" /></linearGradient>
          <radialGradient id="ey" cx=".35" cy=".35"><stop offset="0" stopColor="#f7ffd8" /><stop offset=".5" stopColor="#c9e06b" /><stop offset="1" stopColor="#5b7a2a" /></radialGradient>
          <linearGradient id="mt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#4c1a2b" /><stop offset="1" stopColor="#12060f" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#ab)" />
        <path d="M0 1080V820C90 800 120 700 190 760C250 810 260 900 360 930C520 975 660 1010 900 1020C1200 1034 1500 990 1640 930C1740 890 1790 760 1920 740V1080Z" fill="#020d18" />
        {SNOW.map((s, i) => { const u = (s.p + t * s.k) % 1; return <circle key={i} cx={s.x + Math.sin(TAU * (t + s.p)) * 14} cy={u * (H + 20) - 10} r={s.s} fill="#c9ffe6" opacity={0.42 * Math.min(1, u * 6, (1 - u) * 6)} />; })}
        <g transform={`translate(0 ${by})`}>
          {/* ekor + sirip */}
          <path d={`M1640 640C1720 ${600 + wave(t, 2) * 20} 1790 ${470 + wave(t, 2, 0.1) * 40} 1880 ${450 + wave(t, 2, 0.15) * 50}C1850 560 1846 640 1860 ${700 + wave(t, 2, 0.1) * 30}C1866 760 1880 820 1890 ${880 + wave(t, 2, 0.2) * 40}C1790 850 1720 ${760 + wave(t, 2) * 20} 1640 720Z`} fill="#1b3f47" stroke="#5c8f85" strokeWidth={3} />
          {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M1690 ${650 + i * 14}Q1780 ${600 + i * 40 + wave(t, 2) * 20} 1866 ${510 + i * 84 + wave(t, 2, 0.12) * 40}`} stroke="#5c8f85" strokeWidth={3} fill="none" opacity={0.6} />)}
          <path d="M1330 330C1390 250 1500 240 1580 300C1600 350 1610 400 1600 450Z" fill="#1b3f47" stroke="#5c8f85" strokeWidth={3} />
          {/* badan */}
          <path d="M985 596C990 440 1130 330 1310 326C1500 322 1640 440 1700 630C1720 700 1690 740 1650 760C1580 900 1400 960 1240 930C1190 920 1150 900 1120 870C1060 860 1010 830 990 770C1080 790 1240 760 1330 690C1250 640 1090 640 985 596Z" fill="url(#bd)" />
          <path d="M985 596C1090 640 1250 640 1345 690C1240 762 1080 790 990 770C1010 720 1010 650 985 596Z" fill="url(#mt)" />
          <g>{teeth(11, true)}</g>
          <g transform={`rotate(${-jaw} 1345 690)`}>
            <path d="M968 742C1060 800 1240 770 1345 690L1400 720C1370 860 1220 920 1110 890C1020 866 970 810 968 742Z" fill="#285058" stroke="#6fa595" strokeWidth={3} />{teeth(10, false)}
          </g>
          {Array.from({length: 34}, (_, i) => { const a = (i * 137.5 * Math.PI) / 180, d = 30 + 40 * Math.sqrt(i); return <circle key={i} cx={1420 + Math.cos(a) * d * 0.95} cy={580 + Math.sin(a) * d * 0.72} r={3 + (i % 4) * 2} fill={i % 3 ? '#0e2a34' : '#6fae9a'} opacity={0.5} />; })}
          {[0, 1, 2].map((i) => <path key={i} d={`M${1470 + i * 36} 560C${1510 + i * 36 + wave(t, 2, i * 0.08) * 8} 620 ${1510 + i * 36 + wave(t, 2, i * 0.08) * 8} 700 ${1464 + i * 36} 760`} stroke="#0a2029" strokeWidth={11} fill="none" strokeLinecap="round" />)}
          <g transform={`rotate(${wave(t, 2, 0.4) * 12} 1400 800)`}><path d="M1390 790C1440 830 1500 920 1470 990C1420 970 1370 900 1350 830Z" fill="#214a50" stroke="#6fa595" strokeWidth={3} /><path d="M1388 822L1450 965M1374 838L1418 938" stroke="#6fa595" strokeWidth={3} opacity={0.6} /></g>
          <circle cx={1130} cy={500} r={49} fill="#0a2029" /><circle cx={1130} cy={500} r={39} fill="url(#ey)" /><circle cx={1118 + wave(t, 1) * 4} cy={500 + wave(t, 2) * 3} r={15} fill="#03100f" /><circle cx={1108} cy={486} r={7} fill="#fff" />
          <path d="M1070 462Q1130 420 1192 470" stroke="#0a2029" strokeWidth={14} fill="none" strokeLinecap="round" />
        </g>
        {/* joran umpan */}
        <path d={`M1200 ${352 + by}C1160 150 ${lx + 160} 120 ${lx} ${ly - 90}`} stroke="#0d2b33" strokeWidth={18} fill="none" strokeLinecap="round" /><path d={`M1196 ${352 + by}C1156 146 ${lx + 160} 116 ${lx} ${ly - 90}`} stroke="#86bfa3" strokeWidth={6} fill="none" strokeLinecap="round" />
        {MINI.map((m, i) => { const a = TAU * (m.a + t * m.dir), x = lx + Math.cos(a) * 300 * m.d, y = ly + 30 + Math.sin(a) * 170 * m.d, f = -Math.sin(a) * m.dir > 0 ? 1 : -1; return <g key={i} transform={`translate(${x} ${y}) scale(${f * m.s} ${m.s})`}><path d={`M34 0C18 -18 -14 -16 -30 0C-14 16 18 18 34 0ZM-26 0L-48 ${-14 + wave(t, 10, m.a) * 6}V${14 + wave(t, 10, m.a) * 6}Z`} fill="#0a2c33" /><circle cx={20} cy={-3} r={3} fill="#dfffc8" /></g>; })}
        <circle cx={lx} cy={ly} r={430 * glow} fill="url(#hl)" />
        <g transform={`translate(${lx} ${ly}) rotate(${wave(t, 1, 0.1) * 6})`}>
          <path d="M-112 -84H112A34 34 0 0 1 146 -50V42A34 34 0 0 1 112 76H-22L-80 128L-72 76H-112A34 34 0 0 1 -146 42V-50A34 34 0 0 1 -112 -84Z" fill="#f3ffdc" stroke="#9dffc0" strokeWidth={7} />
          {[-62, 0, 62].map((x, i) => <circle key={i} cx={x} cy={-4 - Math.max(0, wave(t, 5, -i * 0.12)) * 16} r={17} fill="#2f8f73" />)}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
