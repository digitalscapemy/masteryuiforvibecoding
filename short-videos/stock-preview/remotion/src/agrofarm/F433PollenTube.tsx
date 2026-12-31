import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Plat botani lama: keratan rentas pistil lili; tiub debunga tumbuh dari stigma turun ke ovul, ovul menyala selepas persenyawaan. */
const INK = '#4a2f33';
const r = mulberry32(433);
const stip = (n: number, f: () => [number, number, number]) => Array.from({length: n}, f).map(([x, y, s]) => `M${(x - s).toFixed(1)} ${y.toFixed(1)}a${s} ${s} 0 1 0 ${2 * s} 0a${s} ${s} 0 1 0 ${-2 * s} 0`).join('');
const PETAL = 'M0 0C-120 -110 -190 -330 -120 -560C-100 -640 -40 -700 6 -730C60 -690 118 -630 132 -550C180 -330 120 -110 0 0Z';
const petals = [{a: -62, s: 1.0, p: 0}, {a: 62, s: 1.0, p: 0.3}, {a: -36, s: 1.06, p: 0.5}, {a: 37, s: 1.06, p: 0.7}];
const petDots = stip(60, () => [(r() - 0.5) * 120, -90 - r() * 260, 3 + r() * 5]);
const shade = stip(520, () => { const y = -20 - r() * 640, w = 120 * Math.sin(Math.PI * Math.min(1, -y / 700)) ** 0.7, x = (r() > 0.5 ? 1 : -1) * w * (0.62 + 0.36 * r()); return [x, y, 0.9 + r() * 1.3]; });
const OV: [number, number][] = []; for (let i = 0; i < 6; i++) for (const d of [-1, 1]) OV.push([d * (44 + 8 * Math.sin(i * 1.4)), 640 + i * 46]);
// tiub: dari butir atas stigma, turun saluran stil, ke ovul
const TUBES = Array.from({length: 7}, (_, i) => { const o = OV[[3, 0, 6, 9, 4, 11, 1][i]], gx = -66 + i * 22, gy = -4 - 26 * Math.sin((i / 6) * Math.PI) , cx = -15 + i * 5; return {gx, gy, o, d: `M${gx} ${gy + 14}C${gx * 0.7} 60 ${cx} 70 ${cx} 130C${cx + 5} 260 ${cx - 5} 420 ${cx} 560C${cx} 620 ${o[0] * 0.15} ${o[1] - 30} ${o[0] * 0.62} ${o[1]}`, L: 600 + (o[1] - 600) + 90, p: [0, 0.07, 0.14, 0.05, 0.18, 0.1, 0.22][i]}; });
const foxing = Array.from({length: 40}, () => [r() * W, r() * H, 6 + r() * 30]);

export const F433PollenTube: React.FC = () => {
  const t = useT(), sm = (x: number) => { const q = Math.max(0, Math.min(1, x)); return q * q * (3 - 2 * q); };
  const st = (p: number) => { const g = sm((t - 0.04 - p) / 0.5), end = 1 - sm((t - 0.88) / 0.1); return {g, o: end, f: sm((t - 0.54 - p) / 0.06) * end}; };
  return (
    <AbsoluteFill style={{background: '#f4ead4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="pp" cx="0.6" cy="0.45" r="0.85"><stop offset="0" stopColor="#fbf4e3" /><stop offset="0.7" stopColor="#f3e7ce" /><stop offset="1" stopColor="#dcc7a0" /></radialGradient>
          <linearGradient id="pt" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="-720"><stop offset="0" stopColor="#c9d38f" /><stop offset="0.25" stopColor="#f6c9cf" /><stop offset="0.65" stopColor="#f3a9ba" /><stop offset="1" stopColor="#fbe1de" /></linearGradient>
          <linearGradient id="sy" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#a9bf72" /><stop offset="0.3" stopColor="#e6ecb8" /><stop offset="0.7" stopColor="#dbe4a6" /><stop offset="1" stopColor="#8aa457" /></linearGradient>
          <radialGradient id="pg" cx="0.35" cy="0.3"><stop offset="0" stopColor="#ffe9a0" /><stop offset="0.6" stopColor="#eba93a" /><stop offset="1" stopColor="#b56a1e" /></radialGradient>
          <radialGradient id="ov" cx="0.4" cy="0.35"><stop offset="0" stopColor="#fffdf2" /><stop offset="1" stopColor="#e2dfae" /></radialGradient>
          <radialGradient id="gw"><stop offset="0" stopColor="#ff8f5a" stopOpacity="0.85" /><stop offset="1" stopColor="#ff8f5a" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#pp)" />{foxing.map((f, i) => <circle key={i} cx={f[0]} cy={f[1]} r={f[2]} fill="#b98a4e" opacity={0.05} />)}
        <rect x={44} y={44} width={W - 88} height={H - 88} fill="none" stroke={INK} strokeOpacity={0.55} strokeWidth={3} /><rect x={56} y={56} width={W - 112} height={H - 112} fill="none" stroke={INK} strokeOpacity={0.35} strokeWidth={1.5} />
        <clipPath id="fr"><rect x={57} y={57} width={W - 114} height={H - 114} /></clipPath>
        <g clipPath="url(#fr)"><g transform="translate(1235 142) scale(0.86)">
          {/* petal belakang */}
          {petals.map((p, i) => <g key={i} transform={`translate(0 640) rotate(${p.a + 1.6 * wave(t, 1, p.p)}) scale(${p.s})`}><path d={PETAL} fill="url(#pt)" stroke={INK} strokeWidth={3.4} /><path d="M0 -10C-10 -240 -6 -500 4 -706" stroke="#d1738c" strokeWidth={9} fill="none" opacity={0.6} />{[-3, -2, -1, 1, 2, 3].map((k) => <path key={k} d={`M0 -30C${k * 26} -220 ${k * 30} -430 ${k * 11} -660`} stroke="#c9637f" strokeOpacity={0.5} strokeWidth={2.2} fill="none" />)}<path d={petDots} fill="#b8405f" opacity={0.65} /><path d={shade} fill={INK} opacity={0.4} /></g>)}
          {/* stamen */}
          {[-250, -150, 152, 252].map((x, i) => <g key={x} transform={`rotate(${1.4 * wave(t, 2, i * 0.23)} 0 640)`}><path d={`M${x * 0.12} 610C${x * 0.4} 420 ${x * 0.85} 260 ${x} ${80 + Math.abs(x) * 0.25}`} stroke={INK} strokeWidth={14} fill="none" strokeLinecap="round" /><path d={`M${x * 0.12} 610C${x * 0.4} 420 ${x * 0.85} 260 ${x} ${80 + Math.abs(x) * 0.25}`} stroke="#dfe6ae" strokeWidth={8} fill="none" strokeLinecap="round" /><g transform={`translate(${x} ${76 + Math.abs(x) * 0.25}) rotate(${x > 0 ? 62 : -62})`}><path d="M-17 -58C-24 -20 -24 24 -15 58C-4 66 6 66 16 58C25 24 25 -20 17 -58C6 -66 -6 -66 -17 -58Z" fill="#c8692c" stroke={INK} strokeWidth={3} /><path d="M0 -58V58" stroke={INK} strokeWidth={2.6} /><path d={stip(40, () => [0, 0, 1]) && Array.from({length: 34}, (_, k) => `M${-13 + ((k * 7) % 26)} ${-52 + k * 3.1}h3`).join('')} stroke="#f4b45c" strokeWidth={3.4} strokeLinecap="round" /></g></g>)}
          {/* pistil dibelah */}
          <path d="M-46 74C-40 260 -40 430 -46 560C-120 590 -138 700 -120 800C-104 880 -60 930 0 940C60 930 104 880 120 800C138 700 120 590 46 560C40 430 40 260 46 74Z" fill="url(#sy)" stroke={INK} strokeWidth={4} />
          <path d="M-26 90C-22 260 -22 440 -24 580C-88 620 -104 700 -92 790C-80 860 -46 902 0 910C46 902 80 860 92 790C104 700 88 620 24 580C22 440 22 260 26 90Z" fill="#fbf7dd" stroke={INK} strokeWidth={2.4} /><path d={Array.from({length: 60}, (_, i) => `M${-44 + (i % 2) * 74} ${96 + i * 8}h${12}`).join('')} stroke={INK} strokeOpacity={0.35} strokeWidth={1.6} />
          <path d="M0 600V900" stroke="#c9cf8c" strokeWidth={18} strokeLinecap="round" />
          <path d="M-104 44C-120 4 -70 -30 -34 -14C-20 -34 20 -34 34 -14C70 -30 120 4 104 44C80 86 40 92 0 92C-40 92 -80 86 -104 44Z" fill="#dfe6ae" stroke={INK} strokeWidth={4} />{Array.from({length: 30}, (_, i) => { const a = Math.PI * (1.04 + (0.92 * i) / 29), x = Math.cos(a) * 104, y = 34 + Math.sin(a) * 52; return <path key={i} d={`M${x} ${y}l${Math.cos(a) * 15} ${Math.sin(a) * 17}`} stroke={INK} strokeWidth={6} strokeLinecap="round" />; })}{Array.from({length: 30}, (_, i) => { const a = Math.PI * (1.04 + (0.92 * i) / 29), x = Math.cos(a) * 104, y = 34 + Math.sin(a) * 52; return <path key={i} d={`M${x} ${y}l${Math.cos(a) * 13} ${Math.sin(a) * 15}`} stroke="#e6ecb8" strokeWidth={3} strokeLinecap="round" />; })}
          {OV.map((o, i) => { const k = TUBES.findIndex((b) => b.o === o), f = k < 0 ? 0 : st(TUBES[k].p).f, s = 1 + 0.13 * f + 0.03 * wave(t, 3, i * 0.1) * f; return <g key={i}><path d={`M0 ${o[1] - 12}Q${o[0] * 0.4} ${o[1] - 14} ${o[0] * 0.7} ${o[1]}`} stroke="#c9cf8c" strokeWidth={7} fill="none" /><circle cx={o[0]} cy={o[1]} r={44} fill="url(#gw)" opacity={f} /><g transform={`translate(${o[0]} ${o[1]}) scale(${s})`}><ellipse rx={24} ry={18} fill="url(#ov)" stroke={INK} strokeWidth={2.6} /><ellipse cx={o[0] > 0 ? -3 : 3} rx={13} ry={9} fill={`rgb(${242 - 6 * f},${214 - 90 * f},${176 - 90 * f})`} stroke={INK} strokeOpacity={0.6} strokeWidth={1.6} /><circle cx={o[0] > 0 ? -5 : 5} r={3.6} fill="#8f3c3c" /></g></g>; })}
          {TUBES.map((b, i) => { const s = st(b.p); return <g key={i} opacity={s.o}><path d={b.d} pathLength={1} stroke={INK} strokeWidth={10} fill="none" strokeLinecap="round" strokeDasharray={`${s.g} 2`} opacity={s.g > 0.002 ? 0.75 : 0} /><path d={b.d} pathLength={1} stroke="#f3a53a" strokeWidth={6} fill="none" strokeLinecap="round" strokeDasharray={`${s.g} 2`} opacity={s.g > 0.002 ? 1 : 0} />{[0.1, 0.18].map((k) => s.g > k + 0.05 ? <path key={k} d={b.d} pathLength={1} stroke="#a3322f" strokeWidth={7} strokeLinecap="round" fill="none" strokeDasharray={`0.001 2`} strokeDashoffset={-(s.g - k * 0.45)} /> : null)}</g>; })}
          {TUBES.map((b, i) => <g key={i} transform={`translate(${b.gx} ${b.gy + 1.5 * wave(t, 2, i * 0.2)})`}><circle r={17} fill="url(#pg)" stroke={INK} strokeWidth={2.6} />{[[-6, -5], [5, -7], [7, 4], [-3, 6], [-9, 3]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r={2.3} fill={INK} opacity={0.6} />)}</g>)}
          <path d="M-30 938C-26 990 -30 1040 -40 1100H40C30 1040 26 990 30 938Z" fill="#9db765" stroke={INK} strokeWidth={3.6} /><path d="M-14 950V1080M4 950V1080M18 950V1080" stroke={INK} strokeOpacity={0.4} strokeWidth={2} />
        </g>
        {/* debunga jatuh dari atas */}
        {Array.from({length: 12}, (_, i) => { const p = (t * 2 + i / 12) % 1, x = 1010 + ((i * 97) % 500) + 26 * Math.sin(p * 6 + i), y = 40 + p * 260 + ((i * 31) % 90); return <g key={i} transform={`translate(${x} ${y}) rotate(${p * 200}) scale(${Math.sin(Math.PI * p) * (0.4 + (i % 3) * 0.14)})`}><circle r={17} fill="url(#pg)" stroke={INK} strokeWidth={3} /><circle cx={-4} cy={-3} r={2.6} fill={INK} /><circle cx={6} cy={5} r={2.6} fill={INK} /></g>; })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
