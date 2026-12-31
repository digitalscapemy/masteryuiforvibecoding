import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kekwa neon: gelang kelopak tiub menyala dari tengah ke luar di dinding bata malam. */
const RING = [{n: 8, r: 26, l: 74, w: 15, c: '#fff36b'}, {n: 13, r: 62, l: 118, w: 19, c: '#ffb13d'}, {n: 16, r: 112, l: 160, w: 23, c: '#ff5f7e'}, {n: 21, r: 172, l: 196, w: 25, c: '#ff3fa8'}, {n: 26, r: 240, l: 216, w: 27, c: '#c44dff'}];
const petal = (r: number, l: number, w: number, cv: number) => `M${-w * 0.35} ${-r}C${-w * 1.1 + cv * 0.3} ${-r - l * 0.4} ${-w * 1.2 + cv} ${-r - l * 0.8} ${cv} ${-r - l}C${w * 1.2 + cv} ${-r - l * 0.8} ${w * 1.1 + cv * 0.3} ${-r - l * 0.4} ${w * 0.35} ${-r}`;
const Tube: React.FC<{d: string; c: string; on: number; w?: number}> = ({d, c, on, w = 6}) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke="#2a2440" strokeWidth={w + 2} /><path d={d} stroke={c} strokeWidth={w * 6} opacity={0.075 * on} /><path d={d} stroke={c} strokeWidth={w * 3.4} opacity={0.17 * on} /><path d={d} stroke={c} strokeWidth={w} opacity={0.16 + 0.84 * on} /><path d={d} stroke="#fff" strokeWidth={w * 0.4} opacity={0.9 * on} /></g>
);
const BR = (() => { const r = mulberry32(7), o: {x: number; y: number; v: number}[] = []; for (let y = 0; y < 18; y++) for (let x = 0; x < 15; x++) o.push({x: x * 140 - (y % 2 ? 70 : 0), y: y * 62, v: r()}); return o; })();

export const F193ChrysanthNeon: React.FC = () => {
  const t = useT(), CX = 1300, CY = 520;
  const on = (ph: number) => { const u = (((t * 2 - ph) % 1) + 1) % 1; return 0.52 + 0.48 * Math.pow(0.5 + 0.5 * Math.cos(TAU * u), 1.4); };
  const LF = 'M0 0C60 -30 80 -90 150 -96C146 -60 170 -50 214 -54C196 -14 210 6 246 18C190 44 176 84 120 76C100 50 60 60 0 0ZM10 4C80 0 140 -6 226 12M84 0L132 -62M120 2L176 -30M90 6L128 50M136 6L184 34';
  return (
    <AbsoluteFill style={{background: '#0a0716'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="g1"><stop offset="0" stopColor="#ff5fb0" stopOpacity="0.55" /><stop offset="0.5" stopColor="#a03bff" stopOpacity="0.2" /><stop offset="1" stopColor="#a03bff" stopOpacity="0" /></radialGradient><radialGradient id="g2"><stop offset="0" stopColor="#2fffd0" stopOpacity="0.4" /><stop offset="1" stopColor="#2fffd0" stopOpacity="0" /></radialGradient><radialGradient id="vg" cx="0.62" cy="0.5" r="0.8"><stop offset="0.35" stopColor="#05030c" stopOpacity="0" /><stop offset="1" stopColor="#05030c" stopOpacity="0.85" /></radialGradient></defs>
        {BR.map((b, i) => <g key={i}><rect x={b.x + 3} y={b.y + 3} width={134} height={56} rx={4} fill={`rgb(${26 + b.v * 14},${19 + b.v * 10},${44 + b.v * 18})`} /><path d={`M${b.x + 5} ${b.y + 5}h130`} stroke="#6a5a9a" strokeWidth={2} opacity={0.25} /></g>)}
        <circle cx={CX} cy={CY} r={900} fill="url(#g1)" opacity={0.65 + 0.25 * wave(t, 2)} /><ellipse cx={CX} cy={1010} rx={760} ry={330} fill="url(#g2)" opacity={0.7 + 0.2 * wave(t, 2, 0.4)} />
        <Tube d={`M${CX} ${CY + 60}C${CX + 16} ${CY + 260} ${CX - 30} ${CY + 420} ${CX - 14} 1100`} c="#35f0a8" on={on(0.8)} w={9} />
        <g transform={`translate(${CX} 900) rotate(-14)`}><Tube d={LF} c="#35f0a8" on={on(0.9)} /></g><g transform={`translate(${CX - 8} 960) scale(-1 1) rotate(-20)`}><Tube d={LF} c="#2fe0ff" on={on(1)} /></g>
        <g transform={`translate(${CX} ${CY}) rotate(${wave(t, 1) * 3})`}>
          <circle r={440} fill="#0b0719" opacity={0.42} />
          {[...RING].reverse().map((q, ri) => { const k = 4 - ri; return <g key={k} transform={`rotate(${(k % 2 ? 1 : -1) * t * (360 / q.n)})`}>{Array.from({length: q.n}, (_, i) => <g key={i} transform={`rotate(${(i * 360) / q.n})`}><path d={petal(q.r, q.l, q.w, (k % 2 ? 1 : -1) * 16)} fill="#0b0719" opacity={0.75} /><Tube d={petal(q.r, q.l * (0.95 + 0.05 * wave(t, 2, -k * 0.13)), q.w, (k % 2 ? 1 : -1) * 16)} c={q.c} on={on(k * 0.15)} w={k < 2 ? 5.2 : 7} /></g>)}</g>; })}
          <Tube d="M0 -17C22 -17 22 17 0 17C-22 17 -22 -17 0 -17Z" c="#fff36b" on={on(0)} />
        </g>
        {[[250, 180, 0.5, '#2fe0ff', 0.1], [160, 860, 0.62, '#ff3fa8', 0.5]].map(([x, y, s, c, p], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${wave(t, 1, p as number) * 5})`}>{Array.from({length: 12}, (_, k) => <g key={k} transform={`rotate(${k * 30 + t * 30 * (i ? 1 : -1)})`}><Tube d={petal(34, 110, 17, 0)} c={c as string} on={on(p as number)} w={6} /></g>)}<Tube d="M0 -14C18 -14 18 14 0 14C-18 14 -18 -14 0 -14Z" c="#fff36b" on={on((p as number) - 0.15)} w={6} /></g>)}
        <path d={`M${CX} 100V-10M${CX - 420} ${CY - 60}C${CX - 560} 200 ${CX - 380} 60 ${CX - 400} -10`} stroke="#05030c" strokeWidth={6} fill="none" opacity={0.8} />
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
