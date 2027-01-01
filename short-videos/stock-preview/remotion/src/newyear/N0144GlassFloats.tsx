import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Svg, mod} from './kit0104';
/** Pelampung kaca nelayan dalam jaring tali terapung di laut fajar yang tenang. */
const FL = [{x: 560, y: 700, r: 205, c: ['#c9ffe9', '#3fae8c', '#0d5a50'], p: 0}, {x: 1180, y: 660, r: 128, c: ['#cfefff', '#3f8fc0', '#123f6e'], p: 0.3}, {x: 1560, y: 760, r: 168, c: ['#ffe6c0', '#d9904a', '#7a3a18'], p: 0.6}, {x: 905, y: 610, r: 62, c: ['#e6dcff', '#8f78c9', '#3d2f78'], p: 0.15}, {x: 1385, y: 600, r: 50, c: ['#c9ffe9', '#3fae8c', '#0d5a50'], p: 0.75}].sort((a, b) => a.y - b.y);
export const N0144GlassFloats: React.FC = () => {
  const t = useT(), wl = (y: number, k: number, a: number) => Array.from({length: 65}, (_, i) => `${i ? 'L' : 'M'}${i * 30} ${(y + a * Math.sin(i * 0.33 + k + TAU * t) + a * 0.5 * Math.sin(i * 0.71 - k - TAU * t)).toFixed(1)}`).join('');
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#8fb5d6,#f5cdbb 34%,#ffe2b8 50%)'}}>
      <Svg>
        <defs>{FL.map((f, i) => <radialGradient key={i} id={`fg${i}`} cx="0.36" cy="0.3" r="0.8"><stop offset="0" stopColor={f.c[0]} stopOpacity="0.95" /><stop offset="0.55" stopColor={f.c[1]} stopOpacity="0.88" /><stop offset="1" stopColor={f.c[2]} /></radialGradient>)}<radialGradient id="fs"><stop offset="0" stopColor="#fffdf0" /><stop offset="0.2" stopColor="#fff0c0" /><stop offset="1" stopColor="#ffd9a0" stopOpacity="0" /></radialGradient></defs>
        <circle cx={960} cy={528} r={460} fill="url(#fs)" />{[[260, 150, 1.3], [1500, 210, 1.5], [940, 110, 1]].map(([x, y, s], i) => <path key={i} d="M-230 10Q-110 -24 0 -8Q120 -32 230 8Q0 24 -230 10Z" fill="#fff" opacity={0.5} transform={`translate(${x + 50 * wave(t, 1, i * 0.3)} ${y}) scale(${s})`} />)}<path d="M0 536L190 486L420 522L640 498L760 536ZM1240 536L1430 490L1660 520L1920 476V536Z" fill="#8f9dc0" opacity={0.75} />
        <rect y={534} width={W} height={550} fill="#6fa0b5" /><path d={`${wl(560, 0, 3)}V1090H0Z`} fill="#5b93ad" /><path d={`${wl(640, 1.5, 6)}V1090H0Z`} fill="#437f9e" />{Array.from({length: 24}, (_, i) => <path key={i} d={`M${960 - 26 - i * 9 + 24 * wave(t, 1, i * 0.19)} ${546 + i * 15}h${52 + i * 18}`} stroke="#fff0c0" strokeWidth={5 + i * 0.3} strokeLinecap="round" opacity={0.7 * (1 - i / 28) * (0.65 + 0.35 * wave(t, 2, i * 0.27))} />)}
        {FL.map((f, i) => { const b = wave(t, 1, f.p) * f.r * 0.11, y = f.y + b, ro = 9 * wave(t, 1, f.p + 0.25), wy = f.y + f.r * 0.42; return <g key={i}>
          <ellipse cx={f.x} cy={wy + f.r * 0.5} rx={f.r * 0.9} ry={f.r * 0.5} fill={f.c[1]} opacity={0.3} />
          <g transform={`translate(${f.x} ${y}) rotate(${ro})`}><circle r={f.r} fill={`url(#fg${i})`} />{[0.15, -0.3].map((k, j) => <circle key={j} cx={f.r * k} cy={f.r * (0.2 + j * 0.3)} r={f.r * 0.045} fill="#fff" opacity={0.5} />)}<ellipse cx={f.r * 0.22} cy={f.r * 0.42} rx={f.r * 0.5} ry={f.r * 0.3} fill={f.c[0]} opacity={0.45} />
            {f.r > 70 && <g fill="none" strokeLinecap="round">{[['#4a3018', 11], ['#c9a06a', 7]].map(([c, w]) => <g key={c} stroke={c} strokeWidth={+w * f.r / 190}>{[-0.72, -0.3, 0.3, 0.72].map((k) => <path key={k} d={`M0 ${-f.r}C${f.r * k * 1.5} ${-f.r * 0.5} ${f.r * k * 1.5} ${f.r * 0.5} 0 ${f.r}`} />)}{[-0.5, 0, 0.5].map((k) => { const w2 = Math.sqrt(1 - k * k) * f.r; return <path key={k} d={`M${-w2} ${f.r * k}Q0 ${f.r * (k + 0.2)} ${w2} ${f.r * k}`} />; })}</g>)}{[-0.5, 0, 0.5].map((k) => [-0.72, -0.3, 0.3, 0.72].map((m) => { const q = (1 - k * k) * 1.12 * m; return <circle key={`${k}${m}`} cx={f.r * q} cy={f.r * (k + 0.17 * (1 - q * q))} r={f.r * 0.042} fill="#a87c48" stroke="#4a3018" strokeWidth={2.5} />; }))}</g>}
            <path d={`M${-f.r * 0.74} ${-f.r * 0.26}A${f.r * 0.8} ${f.r * 0.8} 0 0 1 ${-f.r * 0.2} ${-f.r * 0.76}`} stroke="#fff" strokeWidth={f.r * 0.085} strokeLinecap="round" fill="none" opacity={0.9} /><circle cx={f.r * 0.44} cy={-f.r * 0.56} r={f.r * 0.05} fill="#fff" opacity={0.8} /><path d={`M${-f.r * 0.16} ${-f.r * 0.96}Q0 ${-f.r * 1.2} ${f.r * 0.16} ${-f.r * 0.96}`} stroke="#8a6234" strokeWidth={f.r * 0.07} fill="none" /></g>
          <clipPath id={`fw${i}`}><path d={`M${f.x - f.r * 1.5} ${wy}${Array.from({length: 21}, (_, k) => `L${f.x - f.r * 1.5 + (k * f.r * 3) / 20} ${(wy + f.r * 0.05 * Math.sin(k * 0.9 + TAU * t * 2 + i)).toFixed(1)}`).join('')}V${wy + f.r * 1.5}H${f.x - f.r * 1.5}Z`} /></clipPath><g clipPath={`url(#fw${i})`}><circle cx={f.x} cy={y} r={f.r * 1.01} fill="#2f6f90" opacity={0.7} /></g>
          {[0, 1].map((k) => { const u = mod(t * 2 + k * 0.5 + f.p); return <ellipse key={k} cx={f.x} cy={wy} rx={f.r * (0.92 + u * 0.75)} ry={f.r * (0.13 + u * 0.16)} fill="none" stroke="#dff3f5" strokeWidth={5} opacity={0.65 * (1 - u) * Math.min(1, u * 6)} />; })}</g>; })}
        <path d={`${wl(900, 3, 11)}V1090H0Z`} fill="#2f6f90" opacity={0.82} /><path d={wl(900, 3, 11)} stroke="#cfe8ee" strokeWidth={5} fill="none" opacity={0.6} /><path d={`${wl(990, 5, 15)}V1090H0Z`} fill="#1f567a" />
      </Svg>
    </AbsoluteFill>
  );
};
