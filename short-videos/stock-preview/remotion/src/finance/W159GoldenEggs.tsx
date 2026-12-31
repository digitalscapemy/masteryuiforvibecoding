import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Flatlay atas: dulang 12 telur; satu demi satu bertukar emas dengan kilau, kemudian kembali biasa. */
const r = mulberry32(64), CX = 700, CY = 540, DX = 178, DY = 200;
const EGG = Array.from({length: 12}, (_, i) => ({x: CX + ((i % 4) - 1.5) * DX * 1.12, y: CY + (Math.floor(i / 4) - 1) * DY * 1.12, c: ['#f4d6b8', '#e8b98f', '#fbeee0', '#efc7a0'][Math.floor(r() * 4)], a: (r() - 0.5) * 34, o: 0, sp: Array.from({length: 9}, () => [(r() - 0.5) * 90, (r() - 0.5) * 110, 1 + r() * 2.4])}));
[5, 0, 10, 3, 8, 6, 1, 11, 4, 2, 9, 7].forEach((e, i) => { EGG[e].o = i; });
const STRAW = Array.from({length: 60}, () => ({x: 1500 + r() * 420, y: r() * 1080, a: r() * 360, l: 90 + r() * 170, b: (r() - 0.5) * 60, c: ['#e3c070', '#cda54e', '#f2d998'][Math.floor(r() * 3)]}));
const LIN = Array.from({length: 60}, (_, i) => ({v: i * 34, o: r()}));

export const W159GoldenEggs: React.FC = () => {
  const t = (useT() + 0.35) % 1;
  return (
    <AbsoluteFill style={{background: '#b5c4a8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx=".35" cy=".3" r=".95"><stop offset="0" stopColor="#ced9c2" /><stop offset=".6" stopColor="#b0c0a3" /><stop offset="1" stopColor="#879a7b" /></radialGradient><radialGradient id="sh" cx=".35" cy=".3" r=".75"><stop offset="0" stopColor="#fff" stopOpacity=".75" /><stop offset=".35" stopColor="#fff" stopOpacity=".12" /><stop offset=".75" stopColor="#5a2f10" stopOpacity=".16" /><stop offset="1" stopColor="#3f1f08" stopOpacity=".55" /></radialGradient>
          <radialGradient id="gd" cx=".36" cy=".3" r=".8"><stop offset="0" stopColor="#fffbe0" /><stop offset=".22" stopColor="#ffdf7a" /><stop offset=".5" stopColor="#e9a92a" /><stop offset=".78" stopColor="#a5660c" /><stop offset="1" stopColor="#f0bf55" /></radialGradient><radialGradient id="pt"><stop offset="0" stopColor="#4f4a40" /><stop offset=".7" stopColor="#6d675a" /><stop offset="1" stopColor="#8f897a" /></radialGradient><radialGradient id="gw"><stop offset="0" stopColor="#ffd867" stopOpacity=".85" /><stop offset="1" stopColor="#ffd867" stopOpacity="0" /></radialGradient>
          <linearGradient id="tr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#aaa595" /><stop offset="1" stopColor="#7f7a6b" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />{LIN.map((l, i) => <g key={i}><path d={`M${l.v} 0V1080`} stroke="#fff" strokeWidth={2} opacity={0.05 + l.o * 0.06} />{l.v < 1080 && <path d={`M0 ${l.v}H1920`} stroke="#4a5a3f" strokeWidth={2} opacity={0.05 + l.o * 0.05} />}</g>)}
        {STRAW.map((s, i) => <path key={i} transform={`translate(${s.x} ${s.y}) rotate(${s.a + wave(t, 1, i * 0.1) * 1.5})`} d={`M${-s.l} 0Q0 ${s.b} ${s.l} 0`} stroke={s.c} strokeWidth={7} fill="none" strokeLinecap="round" opacity={i % 3 ? 0.95 : 0.7} />)}
        {/* dulang pulpa */}
        <rect x={CX - 450} y={CY - 385} width={900} height={770} rx={60} fill="#33402a" opacity={0.34} transform="translate(26 34)" /><rect x={CX - 450} y={CY - 385} width={900} height={770} rx={60} fill="url(#tr)" /><rect x={CX - 434} y={CY - 369} width={868} height={738} rx={50} fill="none" stroke="#c9c4b4" strokeWidth={6} opacity={0.8} />
        {Array.from({length: 5}, (_, i) => Array.from({length: 4}, (_, j) => { const x = CX + (i - 2) * DX * 1.12, y = CY + (j - 1.5) * DY * 1.12; return <g key={`${i}${j}`}><path d={`M${x} ${y - 40}Q${x + 6} ${y - 6} ${x + 40} ${y}Q${x + 6} ${y + 6} ${x} ${y + 40}Q${x - 6} ${y + 6} ${x - 40} ${y}Q${x - 6} ${y - 6} ${x} ${y - 40}Z`} fill="#b9b4a4" /><path d={`M${x - 26} ${y - 3}Q${x - 4} ${y - 6} ${x - 2} ${y - 30}`} stroke="#e3decf" strokeWidth={5} fill="none" strokeLinecap="round" /></g>; }))}
        {EGG.map((e, i) => {
          const a = 0.04 + e.o * 0.052, b = 0.74 + e.o * 0.017, g = Math.min(1, Math.max(0, (t - a) / 0.04)) * (1 - Math.min(1, Math.max(0, (t - b) / 0.04))), fl = Math.exp(-(((t - a - 0.03) / 0.018) ** 2)), hop = fl * 0.09, sweep = ((t * 3 - e.x / 1600 - e.y / 2400) % 1 + 1) % 1, p = 'M0 -92C44 -92 74 -26 74 18C74 62 42 90 0 90S-74 62 -74 18C-74 -26 -44 -92 0 -92Z';
          return (
            <g key={i} transform={`translate(${e.x} ${e.y})`}>
              <ellipse rx={90} ry={104} fill="url(#pt)" /><circle r={190} fill="url(#gw)" opacity={fl * 0.95 + g * 0.16} /><path d={p} fill="#2a2620" opacity={0.45} transform="translate(9 13)" />
              <g transform={`rotate(${e.a}) scale(${1 + hop})`}><path d={p} fill={e.c} />{e.sp.map((s, k) => <circle key={k} cx={s[0]} cy={s[1]} r={s[2]} fill="#8a5630" opacity={0.4} />)}<path d={p} fill="url(#sh)" />
                {g > 0 && <g opacity={g}><path d={p} fill="url(#gd)" /><clipPath id={`e${i}`}><path d={p} /></clipPath><g clipPath={`url(#e${i})`}><path d={`M${-220 + sweep * 440} -120h34l-70 240h-34Z`} fill="#fff" opacity={0.6} /></g><path d="M-46 -20C-42 -54 -26 -72 -10 -78" stroke="#fffdf0" strokeWidth={11} fill="none" strokeLinecap="round" opacity={0.9} /></g>}</g>
              {fl > 0.03 && [0, 1, 2, 3].map((k) => <path key={k} d="M0 -26C3 -5 5 -3 26 0C5 3 3 5 0 26C-3 5 -5 3 -26 0C-5 -3 -3 -5 0 -26Z" transform={`translate(${[-62, 70, 44, -80][k]} ${[-80, -52, 84, 48][k]}) scale(${fl * (1 + (k % 2) * 0.5)})`} fill="#fffbe2" />)}
            </g>
          );
        })}
        {/* bulu kecil */}
        <g transform={`translate(${1440 + wave(t, 1) * 26} ${850 + wave(t, 2) * 9}) rotate(${-34 + wave(t, 1, 0.25) * 9})`}><path d="M-120 20C-70 -40 40 -56 130 -30C70 16 -40 48 -120 20Z" fill="#3a4530" opacity={0.25} transform="translate(10 16)" /><path d="M-120 20C-70 -40 40 -56 130 -30C70 16 -40 48 -120 20Z" fill="#fffaf0" /><path d="M-160 34Q0 -4 130 -30M-60 10l20 -36M-20 0l22 -38M24 -9l24 -32M-50 8l34 20M-8 -2l38 18M36 -12l38 10" stroke="#d3c7ac" strokeWidth={4} fill="none" strokeLinecap="round" /></g>
      </svg>
    </AbsoluteFill>
  );
};
