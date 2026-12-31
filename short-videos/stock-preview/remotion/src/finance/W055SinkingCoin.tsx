import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Syiling emas gergasi tenggelam di laut dalam: berpusing sambil jatuh, sinar permukaan menari, buih dan zarah naik. */
const r = mulberry32(155), CX = 660;
const BU = Array.from({length: 60}, () => ({a: r(), p: r(), s: 4 + r() ** 2 * 26, k: 2 + Math.floor(r() * 3), w: r()}));
const DU = Array.from({length: 150}, () => ({x: r() * W, p: r(), s: 1 + r() * 3.4, k: 1 + Math.floor(r() * 2), o: 0.15 + r() * 0.5}));
const SH = Array.from({length: 26}, () => ({x: r() * 420, y: r() * 200, s: 0.6 + r() * 0.6, p: r()}));
export const W055SinkingCoin: React.FC = () => {
  const t = useT(), th = TAU * t + 0.5, c = Math.cos(th), rx = 250 * Math.max(0.05, Math.abs(c)), y = 560 + 34 * wave(t, 2), tilt = -16 + 13 * wave(t, 1, 0.15), x = CX + 70 * wave(t, 1, 0.05), ed = 46 * Math.sin(th), sg = c > 0 ? 1 : -1, li = 0.62 + 0.38 * Math.sin(th * 2 + 0.6);
  const e = (k: number, o: number) => <ellipse cx={o} rx={rx * k} ry={250 * k} />;
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#1a86a8 0%, #0b5478 26%, #052c4b 60%, #020d1c 100%)'}}>
      <svg width={W} height={H}>
        <defs>
          <linearGradient id="w55r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bff3ff" stopOpacity=".5" /><stop offset="1" stopColor="#bff3ff" stopOpacity="0" /></linearGradient>
          <linearGradient id="w55f" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff3b5" /><stop offset=".35" stopColor="#f2bd45" /><stop offset=".7" stopColor="#b9771b" /><stop offset="1" stopColor="#6d4210" /></linearGradient>
          <linearGradient id="w55e" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe9a0" /><stop offset=".5" stopColor="#a86a17" /><stop offset="1" stopColor="#4b2c08" /></linearGradient>
          <radialGradient id="w55s"><stop offset="0" stopColor="#d6fbff" stopOpacity=".75" /><stop offset="1" stopColor="#d6fbff" stopOpacity="0" /></radialGradient><radialGradient id="w55g"><stop offset="0" stopColor="#ffd77a" stopOpacity=".3" /><stop offset="1" stopColor="#ffd77a" stopOpacity="0" /></radialGradient>
          <radialGradient id="w55b" cx=".35" cy=".3" r=".75"><stop offset="0" stopColor="#fff" stopOpacity=".85" /><stop offset=".25" stopColor="#c9f3ff" stopOpacity=".18" /><stop offset="1" stopColor="#c9f3ff" stopOpacity=".55" /></radialGradient>
        </defs>
        <ellipse cx={760} cy={-60} rx={1000} ry={330} fill="url(#w55s)" />
        {Array.from({length: 9}, (_, i) => { const a = -0.62 + i * 0.155 + 0.03 * wave(t, 1, i * 0.23), w = 0.026 + 0.018 * (1 + wave(t, 2, i * 0.37)); return <path key={i} d={`M${760 - 30} -40L${760 + 1500 * Math.sin(a - w)} ${1500 * Math.cos(a - w)}L${760 + 1500 * Math.sin(a + w)} ${1500 * Math.cos(a + w)}L${760 + 30} -40Z`} fill="url(#w55r)" opacity={0.35 + 0.25 * wave(t, 1, i * 0.31)} />; })}
        <g transform={`translate(${1240 + 50 * wave(t, 1, 0.4)} ${250 + 20 * wave(t, 1)})`} fill="#0b3f5e">{SH.map((f, i) => <path key={i} transform={`translate(${f.x + 26 * wave(t, 1, f.p)} ${f.y + 8 * wave(t, 2, f.p)}) scale(${f.s})`} d={`M-22 0Q0 -13 22 0Q0 13 -22 0ZM-18 0l-14 ${-9 + 4 * wave(t, 10, f.p)}v18Z`} />)}</g>
        {DU.map((d, i) => { const u = (t * d.k + d.p) % 1; return <circle key={i} cx={d.x + 16 * wave(t, 1, d.p)} cy={1100 - u * 1120} r={d.s} fill="#bfeaf5" opacity={d.o} />; })}
        {BU.slice(0, 26).map((b, i) => { const u = (t * b.k + b.p) % 1; return <circle key={i} cx={x + (b.a - 0.5) * 420 + 34 * wave(t, 3, b.w)} cy={y - 60 - u * 700} r={b.s * Math.min(1, u * 5)} fill="url(#w55b)" opacity={Math.min(1, (1 - u) * 4)} />; })}
        <circle cx={x} cy={y} r={470} fill="url(#w55g)" />
        <g transform={`translate(${x} ${y}) rotate(${tilt})`}>
          {Array.from({length: 12}, (_, i) => <g key={i} fill={i === 11 ? '#8a5614' : 'url(#w55e)'}>{e(1, -sg * ed * (1 - i / 11))}</g>)}
          <g>
            <ellipse rx={rx} ry={250} fill="url(#w55f)" /><ellipse rx={rx} ry={250} fill="#042238" opacity={0.45 * (1 - li)} /><ellipse rx={rx * 0.97} ry={243} fill="none" stroke="#ffeeb0" strokeWidth={6} opacity={0.8} />
            {Array.from({length: 40}, (_, i) => { const a = (i / 40) * TAU; return <circle key={i} cx={rx * 0.88 * Math.cos(a)} cy={220 * Math.sin(a)} r={6 * Math.max(0.35, Math.abs(c))} fill="#8a5614" />; })}
            <ellipse rx={rx * 0.76} ry={190} fill="none" stroke="#8a5614" strokeWidth={8} /><ellipse cx={-2} cy={-3} rx={rx * 0.76} ry={190} fill="none" stroke="#fff0b8" strokeWidth={3} />
            <path transform={`scale(${c} -1)`} d="M0 -128L112 10H54V118H-54V10H-112Z" fill="#c98a24" stroke="#8a5614" strokeWidth={9} strokeLinejoin="round" /><path transform={`scale(${c} -1) translate(-5 5)`} d="M0 -128L112 10H54V118H-54V10H-112Z" fill="none" stroke="#fff0b8" strokeWidth={3} strokeLinejoin="round" />
            <path d={`M${-rx * 0.9} -80A${rx * 0.94} 236 0 0 1 ${-rx * 0.2} -230`} stroke="#fffbe6" strokeWidth={15} strokeLinecap="round" fill="none" opacity={0.75 * li} />
          </g>
        </g>
        {BU.slice(26).map((b, i) => { const u = (t * b.k + b.p) % 1; return <circle key={i} cx={x + (b.a - 0.5) * 620 + 34 * wave(t, 2, b.w)} cy={y + 260 - u * 1100} r={b.s * 0.8 * Math.min(1, u * 5)} fill="url(#w55b)" opacity={Math.min(1, (1 - u) * 4)} />; })}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${1300 + i * 96} 1090C${1290 + i * 96 + 24 * wave(t, 1, i * 0.12)} 1000 ${1320 + i * 96 + 40 * wave(t, 1, i * 0.12 - 0.1)} ${930 - (i % 3) * 50} ${1300 + i * 96 + 60 * wave(t, 1, i * 0.12 - 0.2)} ${850 - (i % 3) * 70}C${1330 + i * 96} 960 ${1340 + i * 96} 1010 ${1336 + i * 96} 1090Z`} fill="#031a2c" />)}
      </svg>
    </AbsoluteFill>
  );
};
