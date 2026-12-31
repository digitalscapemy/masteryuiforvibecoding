import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pop-art komik: ketul hujan batu jatuh dan melantun atas barisan kubis, letusan bintang setiap hentaman. */
const r = mulberry32(446);
const INK = '#141233';
const CAB = [{x: 330, y: 850, R: 215}, {x: 960, y: 880, R: 245}, {x: 1600, y: 850, R: 220}];
const topY = (x: number) => { let y = 1010; for (const c of CAB) { const d = (x - c.x) / (c.R * 0.95); if (Math.abs(d) < 1) y = Math.min(y, c.y - c.R * 0.86 * Math.sqrt(1 - d * d)); } return y; };
const HAIL = Array.from({length: 34}, (_, i) => { const x = 60 + ((i * 0.618) % 1) * 1800; return {x, y: topY(x) - 16, p: (i * 0.291) % 1, s: 13 + r() * 17, vx: (x < 330 ? -1 : x < 645 ? 1 : x < 960 ? -1 : x < 1280 ? 1 : x < 1600 ? -1 : 1) * (70 + r() * 130), h: 90 + r() * 120, k: 4 + (i % 3), a: r() * 360}; });
const chunk = 'M-1 -.1L-.55 -.85L.3 -.95L.95 -.35L.85 .5L.15 .98L-.7 .7Z';
const burst = (n: number, a: number, b: number) => Array.from({length: n * 2}, (_, i) => { const q = (i / (n * 2)) * TAU, R = i % 2 ? b : a * (0.8 + 0.35 * Math.abs(Math.sin(i * 2.7))); return `${i ? 'L' : 'M'}${(Math.cos(q) * R).toFixed(2)} ${(Math.sin(q) * R).toFixed(2)}`; }).join('') + 'Z';
const BST = burst(10, 1, 0.5);
const leafRing = (R: number, n: number, seed: number) => { const q = mulberry32(seed); return Array.from({length: n}, (_, i) => ({a: (i / n) * 360 + q() * 14, s: R * (0.95 + q() * 0.14)})); };
const LEAF = 'M0 6C-34 -4 -62 -34 -58 -66C-66 -76 -52 -92 -40 -90C-34 -106 -12 -106 0 -98C12 -108 34 -104 40 -90C54 -92 66 -76 58 -66C62 -34 34 -4 0 6Z';
const CLOUD = 'M-60 150C-120 60 -40 -10 60 20C80 -70 240 -90 300 -10C380 -90 540 -70 570 20C660 -50 820 -40 850 40C930 -40 1090 -50 1130 30C1200 -60 1390 -60 1420 30C1500 -40 1660 -40 1690 40C1770 -20 1900 -10 1990 40V-200H-80Z';

const Cabbage: React.FC<{c: (typeof CAB)[0]; t: number; k: number; sq: number}> = ({c, t, k, sq}) => {
  const R = c.R / 100;
  return (
    <g transform={`translate(${c.x} ${c.y + c.R * 0.35}) scale(${1 + sq * 0.05} ${1 - sq * 0.07}) translate(0 ${-c.R * 0.35})`}>
      {[[-78, 1.32, '#1f9d5a'], [78, 1.32, '#1f9d5a'], [-48, 1.4, '#2fb866'], [48, 1.4, '#2fb866'], [-104, 1.15, '#178a50'], [104, 1.15, '#178a50']].map(([a, s, f], i) => <g key={i} transform={`translate(0 ${c.R * 0.42}) rotate(${(a as number) + 2.5 * wave(t, 2, i * 0.1 + k * 0.2) + (a as number > 0 ? 1 : -1) * sq * 5}) scale(${(s as number) * R})`}><path d={LEAF} fill={f as string} stroke={INK} strokeWidth={5.4} strokeLinejoin="round" /><path d={LEAF} fill="url(#hd)" opacity={0.35} /><path d="M0 0V-86M0 -30L-28 -56M0 -30L28 -56M0 -54L-22 -78M0 -54L22 -78" stroke="#c9ff9e" strokeWidth={4} fill="none" strokeLinecap="round" /></g>)}
      <circle r={c.R * 0.86} fill="#8fe26a" stroke={INK} strokeWidth={12} />
      <clipPath id={`k${k}`}><circle r={c.R * 0.84} /></clipPath>
      <g clipPath={`url(#k${k})`}><path d={`M${-c.R} ${c.R * 0.2}C${-c.R * 0.3} ${c.R * 0.7} ${c.R * 0.6} ${c.R * 0.4} ${c.R} ${-c.R * 0.5}V${c.R}H${-c.R}Z`} fill="#4cc25c" /><circle r={c.R} cx={c.R * 0.2} cy={c.R * 0.25} fill="url(#hd)" opacity={0.4} />
        <path d={`M${-c.R * 0.1} ${c.R * 0.9}C${-c.R * 0.3} ${c.R * 0.2} ${-c.R * 0.2} ${-c.R * 0.4} ${c.R * 0.1} ${-c.R * 0.9}M${-c.R * 0.2} ${c.R * 0.2}C${-c.R * 0.5} ${c.R * 0.1} ${-c.R * 0.7} ${-c.R * 0.1} ${-c.R * 0.8} ${-c.R * 0.3}M${-c.R * 0.2} ${-c.R * 0.1}C${-c.R * 0.4} ${-c.R * 0.3} ${-c.R * 0.5} ${-c.R * 0.5} ${-c.R * 0.52} ${-c.R * 0.72}M${-c.R * 0.18} ${c.R * 0.1}C${c.R * 0.2} 0 ${c.R * 0.5} ${-c.R * 0.2} ${c.R * 0.7} ${-c.R * 0.48}M${-c.R * 0.18} ${c.R * 0.42}C${c.R * 0.2} ${c.R * 0.4} ${c.R * 0.5} ${c.R * 0.2} ${c.R * 0.8} ${c.R * 0.02}`} stroke="#eaffc0" strokeWidth={c.R * 0.05} fill="none" strokeLinecap="round" />
        <path d={`M${c.R * 0.2} ${-c.R * 0.95}C${c.R * 0.72} ${-c.R * 0.5} ${c.R * 0.6} ${c.R * 0.3} ${c.R * 0.1} ${c.R * 0.9}`} stroke={INK} strokeWidth={9} fill="none" /></g>
      <path d={`M${-c.R * 0.62} ${-c.R * 0.3}C${-c.R * 0.54} ${-c.R * 0.52} ${-c.R * 0.4} ${-c.R * 0.64} ${-c.R * 0.24} ${-c.R * 0.7}`} stroke="#fff" strokeWidth={c.R * 0.08} fill="none" strokeLinecap="round" />
    </g>
  );
};

export const F446HailCabbage: React.FC = () => {
  const t = useT();
  const st = HAIL.map((h) => ({...h, q: (t * h.k + h.p) % 1}));
  const squash = CAB.map((c) => Math.min(1, st.filter((h) => Math.abs(h.x - c.x) < c.R * 0.9 && h.q > 0.5 && h.q < 0.66).reduce((s, h) => s + Math.sin(((h.q - 0.5) / 0.16) * Math.PI) * 0.4, 0)));
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="hd" width="17" height="17" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="8.5" cy="8.5" r="4.6" fill="#0c6a4a" /></pattern>
          <pattern id="h1" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="13" cy="13" r="8.4" fill="#1fa2ff" /></pattern>
          <pattern id="h2" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="13" cy="13" r="5" fill="#1fa2ff" /></pattern>
          <pattern id="h3" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(20)"><circle cx="11" cy="11" r="6" fill="#5a2a86" /></pattern>
        </defs>
        <rect width={W} height={H} fill="#8fe3ff" /><rect y={90} width={W} height={330} fill="url(#h1)" /><rect y={420} width={W} height={180} fill="url(#h2)" />
        {Array.from({length: 26}, (_, i) => { const a = ((i + t * 2) / 26) * TAU, b = a + 0.1; return <path key={i} d={`M960 1500L${960 + Math.cos(a) * 2600} ${1500 + Math.sin(a) * 2600}L${960 + Math.cos(b) * 2600} ${1500 + Math.sin(b) * 2600}Z`} fill="#fff" opacity={0.34} />; })}
        <g transform={`translate(${14 * wave(t, 2)} ${36 + 6 * wave(t, 4)})`}><path d={CLOUD} fill="#3a2f86" stroke={INK} strokeWidth={13} transform="translate(0 34)" /><path d={CLOUD} fill="#6f5fd0" stroke={INK} strokeWidth={11} /><path d={CLOUD} fill="url(#h3)" opacity={0.4} transform="translate(0 -10)" /><path d="M110 60C130 10 220 -4 262 36M620 66C640 20 760 4 800 52M1180 60C1200 12 1320 0 1366 48" stroke="#d5ccff" strokeWidth={13} fill="none" strokeLinecap="round" /></g>
        {/* tanah */}
        <path d="M-20 960Q240 930 480 962T980 960T1480 964T1940 956V1100H-20Z" fill="#ff8a3c" stroke={INK} strokeWidth={11} /><path d="M-20 1030Q300 1004 640 1034T1300 1030T1940 1034V1100H-20Z" fill="#c94a24" stroke={INK} strokeWidth={8} />{Array.from({length: 22}, (_, i) => <path key={i} d={`M${40 + i * 88} ${996 + (i % 3) * 14}l${22 + (i % 4) * 6} -5`} stroke={INK} strokeWidth={6} strokeLinecap="round" />)}
        {CAB.map((c, i) => <g key={i}><ellipse cx={c.x + 20} cy={c.y + c.R * 0.72} rx={c.R * 1.3} ry={34} fill={INK} opacity={0.55} /><Cabbage c={c} t={t} k={i} sq={squash[i]} /></g>)}
        {st.map((h, i) => {
          if (h.q < 0.5) { const u = h.q / 0.5, y = -60 + (h.y + 60) * u * (0.72 + 0.28 * u), x = h.x + 60 * (1 - u); return <g key={i}><path d={`M${x + 14} ${y - h.s * 2.2}L${x + 34} ${y - h.s * 7 - 30}M${x - h.s * 0.6 + 12} ${y - h.s * 2}L${x - h.s * 0.6 + 26} ${y - h.s * 5 - 10}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" /><g transform={`translate(${x} ${y}) rotate(${h.a + u * 200}) scale(${h.s})`}><path d={chunk} fill="#f4fdff" stroke={INK} strokeWidth={0.3} strokeLinejoin="round" /><path d="M-.5 -.5L.2 -.6L0 0Z" fill="#a9dcff" /><path d="M.85 .5L.15 .98L-.2 .3Z" fill="#7fc4ff" /></g></g>; }
          const u = (h.q - 0.5) / 0.5, x = h.x + h.vx * u * 1.5, y = h.y - h.h * 4 * u * (1 - u) + u * u * 90, b = u < 0.34 ? Math.sin((u / 0.34) * Math.PI) : 0, s = 1 - Math.max(0, (u - 0.7) / 0.3);
          return <g key={i}>{b > 0.02 && <g transform={`translate(${h.x} ${h.y + 8}) rotate(${h.a})`}><path d={BST} transform={`scale(${h.s * 3.6 * b})`} fill="#ff3d5e" stroke={INK} strokeWidth={6 / (h.s * 3.6 * b)} strokeLinejoin="round" /><path d={BST} transform={`rotate(14) scale(${h.s * 2.3 * b})`} fill="#ffe14a" /></g>}<g transform={`translate(${x} ${y}) rotate(${h.a + 200 + u * 320 * Math.sign(h.vx)}) scale(${h.s * s + 0.001})`}><path d={chunk} fill="#f4fdff" stroke={INK} strokeWidth={0.3} strokeLinejoin="round" /><path d="M-.5 -.5L.2 -.6L0 0Z" fill="#a9dcff" /></g>{[0, 1, 2].map((k) => u < 0.6 ? <circle key={k} cx={h.x + (k - 1) * 90 * u + h.vx * 0.3 * u} cy={h.y - 120 * u * (1 - u * 1.3) - k * 10 * u} r={h.s * 0.24 * (1 - u / 0.6)} fill="#fff" stroke={INK} strokeWidth={3} /> : null)}</g>;
        })}
      </svg>
    </AbsoluteFill>
  );
};
