import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Belon lembu jantan ala plastisin: angin keluar dari injap ekor, badan layu, kemudian pam kaki mengembungkannya semula. */
const mix = (a: number, b: number, u: number) => a + (b - a) * u;
export const W007BullDeflate: React.FC = () => {
  const t = useT(), jit = Math.floor(t * 120) % 4; // gerak 12fps gaya stop-motion
  const raw = t < 0.42 ? 0.5 - 0.5 * Math.cos((t / 0.42) * Math.PI) : 0.5 + 0.5 * Math.cos(((t - 0.42) / 0.58) * Math.PI), up = t >= 0.42;
  const pumpPh = up ? ((t - 0.42) / 0.58) * 6 : 0, d = up ? Math.max(0, Math.min(1, raw - Math.sin(pumpPh * TAU) / (6 * TAU) * 1.1 * Math.sin(((t - 0.42) / 0.58) * Math.PI))) : raw;
  const press = up ? 0.5 - 0.5 * Math.cos(pumpPh * TAU) : 0, wob = wave(t, 5) * (1 - d) * 5;
  const G = 880, leg = mix(190, 34, d), rx = mix(330, 385, d), ry = mix(215, 82, d), by = G - leg - ry * 0.82, hx = mix(-370, -440, d), hy = mix(-150, 52, d), ha = mix(0, -38, d), horn = mix(0, 70, d);
  const lw = mix(96, 124, d);
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#7fd6cf, #bdeee2 62%, #58bdb2 62.2%, #3fa79f)'}}>
      <svg width={W} height={H}>
        <defs>
          <radialGradient id="w7b" cx=".36" cy=".25" r=".85"><stop offset="0" stopColor="#ffe89a" /><stop offset=".4" stopColor="#ffc93c" /><stop offset=".8" stopColor="#ef9a1c" /><stop offset="1" stopColor="#c96f12" /></radialGradient>
          <radialGradient id="w7h" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#fff" /><stop offset=".6" stopColor="#fbeedb" /><stop offset="1" stopColor="#d9bd96" /></radialGradient>
          <radialGradient id="w7m" cx=".4" cy=".3" r=".8"><stop offset="0" stopColor="#ffb7a6" /><stop offset="1" stopColor="#e0725f" /></radialGradient>
          <radialGradient id="w7s"><stop offset="0" stopColor="#0e5a56" stopOpacity=".5" /><stop offset="1" stopColor="#0e5a56" stopOpacity="0" /></radialGradient>
          <linearGradient id="w7p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff7d67" /><stop offset="1" stopColor="#c43d3a" /></linearGradient>
        </defs>
        {[[210, 190, 1], [1530, 130, 0.8], [1080, 90, 0.55]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + 26 * wave(t, 1, i * 0.3)} ${y}) scale(${s})`}><circle cx={-70} cy={10} r={48} fill="#eafcf6" /><circle r={74} fill="#f4fffb" /><circle cx={80} cy={14} r={54} fill="#eafcf6" /><rect x={-118} y={14} width={250} height={46} rx={23} fill="#f4fffb" /></g>)}
        {Array.from({length: 9}, (_, i) => <path key={i} d={`M${i * 240 - 40} 1080L${860 + (i - 4) * 90} 672`} stroke="#8fe0d3" strokeWidth={5} opacity={0.35} />)}
        <ellipse cx={770} cy={G + 14} rx={rx * 1.25} ry={46} fill="url(#w7s)" /><ellipse cx={1520} cy={G + 34} rx={190} ry={32} fill="url(#w7s)" />
        <path d={`M1405 ${G + 5}C1290 ${G + 80} 1230 ${G - 30} 1180 ${G - 10}S${770 + rx + 60} ${by + ry * 0.4} ${770 + rx * 0.94} ${by - ry * 0.05}`} fill="none" stroke="#2e6f73" strokeWidth={22} strokeLinecap="round" /><path d={`M1405 ${G}C1290 ${G + 75} 1230 ${G - 35} 1180 ${G - 15}S${770 + rx + 60} ${by + ry * 0.4 - 5} ${770 + rx * 0.94} ${by - ry * 0.05 - 5}`} fill="none" stroke="#54a3a4" strokeWidth={6} strokeLinecap="round" />
        <g transform={`translate(770 ${by + wob}) rotate(${wob * 0.25 + (jit - 1.5) * 0.12})`}>
          {[[-215, 1], [225, 1]].map(([x], i) => <g key={i} transform={`translate(${x + 46} ${ry * 0.55})`}><rect x={-lw / 2} y={-40} width={lw} height={leg + 62 + ry * 0.12} rx={mix(46, 26, d)} fill="#cf7d15" /></g>)}
          <path d={`M${rx * 0.92} ${-ry * 0.2}q${mix(70, 40, d)} ${mix(-70, 20, d)} ${mix(96, 88, d)} ${mix(30, 62, d) + 12 * wave(t, 6)}`} stroke="#ef9a1c" strokeWidth={26} strokeLinecap="round" fill="none" />
          <ellipse rx={rx} ry={ry} fill="url(#w7b)" /><ellipse cx={-190} cy={-ry * mix(0.42, 0.3, d)} rx={mix(185, 210, d)} ry={ry * mix(0.86, 0.75, d)} fill="url(#w7b)" />
          <ellipse cx={-60} cy={-ry * 0.62} rx={rx * 0.42} ry={ry * 0.13} fill="#fff" opacity={mix(0.5, 0.15, d)} transform="rotate(4)" />
          {[-180, -80, 30, 130, 220].map((x, i) => <path key={i} d={`M${x} ${-ry * 0.55}q${20 + i * 4} ${ry * 0.6} ${-14 + i * 9} ${ry * 1.05}`} stroke="#b5620f" strokeWidth={9} strokeLinecap="round" fill="none" opacity={d * 0.6} />)}
          <path d={`M-20 ${-ry}Q0 0 -20 ${ry}`} stroke="#c96f12" strokeWidth={5} strokeDasharray="4 14" strokeLinecap="round" fill="none" opacity={0.6} />
          {[-255, 175].map((x, i) => <g key={i} transform={`translate(${x} ${ry * 0.55})`}><rect x={-lw / 2} y={-40} width={lw} height={leg + 62 + ry * 0.26} rx={mix(46, 26, d)} fill="url(#w7b)" /><rect x={-lw / 2} y={leg + ry * 0.26 - 14} width={lw} height={36} rx={16} fill="#8a4a1c" /></g>)}
          <g transform={`translate(${hx} ${hy - 20 * (1 - d) + 6 * wave(t, 3)}) rotate(${ha})`}>
            <g transform={`translate(-70 -92) rotate(${-horn})`}><path d="M-14 10C-74 6 -108 -50 -88 -112C-66 -72 -36 -52 16 -40Z" fill="url(#w7h)" /></g>
            <g transform={`translate(58 -96) rotate(${horn})`}><path d="M14 10C74 6 108 -50 88 -112C66 -72 36 -52 -16 -40Z" fill="url(#w7h)" /></g>
            <ellipse cx={120} cy={-50} rx={52} ry={25} transform={`rotate(${mix(-18, 46, d)} 90 -50)`} fill="#ef9a1c" /><ellipse cx={-128} cy={-46} rx={46} ry={23} transform={`rotate(${mix(18, -46, d)} -100 -50)`} fill="#ef9a1c" />
            <ellipse rx={134} ry={mix(142, 108, d)} fill="url(#w7b)" /><ellipse cx={-30} cy={mix(76, 56, d)} rx={104} ry={mix(68, 50, d)} fill="url(#w7m)" />
            <ellipse cx={-68} cy={68} rx={12} ry={16} fill="#8f3a33" /><ellipse cx={6} cy={68} rx={12} ry={16} fill="#8f3a33" />
            <path d={`M-74 ${100 + 4 * d}q42 ${mix(24, -22, d)} 84 0`} stroke="#8f3a33" strokeWidth={8} strokeLinecap="round" fill="none" />
            {[-62, 34].map((x) => <g key={x}><ellipse cx={x} cy={-26} rx={19} ry={mix(24, 7, d)} fill="#3a2414" /><circle cx={x - 6} cy={-34} r={mix(7, 0, d)} fill="#fff" /><path d={`M${x - 28} ${mix(-66, -46, d)}q28 ${mix(-14, 8, d)} 56 ${x < 0 ? 6 : -4}`} stroke="#8a4a1c" strokeWidth={10} strokeLinecap="round" fill="none" /></g>)}
          </g>
        </g>
        {!up && Array.from({length: 9}, (_, i) => { const u = (t * 12 + i / 9) % 1, k = Math.sin((t / 0.42) * Math.PI); return <circle key={i} cx={770 + rx * 0.96 + 40 + u * 300} cy={by - 6 + Math.sin(i * 2.2) * 80 * u} r={(8 + 34 * u) * k} fill="#f4fffb" opacity={(1 - u) * 0.85} />; })}
        <g transform={`translate(1520 ${G + 24})`}>
          <rect x={-150} y={-14} width={300} height={26} rx={13} fill="#235a5e" />
          {[0, 1, 2, 3].map((i) => <ellipse key={i} cy={-22 - i * mix(34, 13, press)} rx={92 - i * 4} ry={24} fill={i % 2 ? '#c43d3a' : '#e85a4c'} stroke="#9c2b2c" strokeWidth={4} />)}
          <path d={`M-150 -10L60 ${mix(-160, -72, press)}a22 22 0 0 1 20 40L-140 14Z`} fill="url(#w7p)" /><rect x={10} y={mix(-172, -84, press)} width={96} height={26} rx={12} transform={`rotate(${mix(-26, -10, press)} 60 ${mix(-160, -72, press)})`} fill="#ffd257" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
