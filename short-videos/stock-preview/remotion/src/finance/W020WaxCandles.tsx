import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Still life gelap: lilin merah dan gading disusun menurun seperti carta lilin, api menari dan lilin meleleh. */
const r = mulberry32(5), FL = 872;
const C = [[150, 150, 330, 0], [275, 210, 300, 1], [400, 130, 270, 1], [525, 190, 300, 0], [650, 60, 330, 1], [775, 90, 230, 1], [900, 20, 270, 0], [1025, 0, 210, 1], [1150, 0, 120, 1]].map(([x, b, h, k], i) => ({x: x + 60, b, h, k, i, ph: r(), dr: Array.from({length: 5}, () => ({x: -30 + r() * 60, l: 30 + r() * 110, p: r(), w: 7 + r() * 8}))}));
export const W020WaxCandles: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 34% 34%, #4a1f17 0%, #1d0c0c 48%, #080406 100%)'}}>
      <svg width={W} height={H}>
        <defs>
          {[['r', '#7c0d13', '#e23b35', '#ff8a72', '#5c070c'], ['v', '#b89a72', '#f6e6c6', '#fffaf0', '#8d6f4c']].map(([n, a, b, c, d]) => <linearGradient key={n} id={'w20' + n} x1="0" x2="1"><stop offset="0" stopColor={a} /><stop offset=".28" stopColor={b} /><stop offset=".42" stopColor={c} /><stop offset=".62" stopColor={b} /><stop offset="1" stopColor={d} /></linearGradient>)}
          <radialGradient id="w20t" cx=".5" cy="0" r="1"><stop offset="0" stopColor="#ffd27a" stopOpacity=".95" /><stop offset=".55" stopColor="#ff9a4a" stopOpacity=".3" /><stop offset="1" stopColor="#ff9a4a" stopOpacity="0" /></radialGradient>
          <radialGradient id="w20g"><stop offset="0" stopColor="#ffb45e" stopOpacity=".55" /><stop offset=".4" stopColor="#ff8a3a" stopOpacity=".16" /><stop offset="1" stopColor="#ff8a3a" stopOpacity="0" /></radialGradient>
          <linearGradient id="w20f" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#3a6fd8" stopOpacity=".75" /><stop offset=".22" stopColor="#ff9a2e" /><stop offset=".6" stopColor="#ffd766" /><stop offset="1" stopColor="#fff6c9" stopOpacity=".7" /></linearGradient>
          <linearGradient id="w20b" x1="0" x2="1"><stop offset="0" stopColor="#4a2f12" /><stop offset=".35" stopColor="#d9a653" /><stop offset=".6" stopColor="#8a5f25" /><stop offset="1" stopColor="#35200b" /></linearGradient>
          <linearGradient id="w20d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a1a12" /><stop offset="1" stopColor="#0b0506" /></linearGradient>
          <linearGradient id="w20m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".28" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
          <mask id="w20k"><rect y={FL} width={W} height={208} fill="url(#w20m)" /></mask>
        </defs>
        <rect y={FL - 26} width={W} height={260} fill="url(#w20d)" /><path d={`M0 ${FL - 26}H${W}`} stroke="#8a4a2c" strokeWidth={3} opacity={0.6} />
        {C.map((c) => <ellipse key={c.i} cx={c.x} cy={FL + 10} rx={170} ry={36} fill="url(#w20g)" opacity={0.7 + 0.2 * wave(t, 5, c.ph)} />)}
        {[1, 0].map((m) => <g key={m} mask={m ? 'url(#w20k)' : undefined} transform={m ? `translate(0 ${FL * 2 + 14}) scale(1 -1)` : undefined}>
          {(m ? [] : C).map((c) => <g key={c.i}><circle cx={c.x} cy={FL - c.b - c.h - 80} r={250} fill="url(#w20g)" opacity={0.75 + 0.2 * wave(t, 5, c.ph) * wave(t, 2, c.ph * 3)} /></g>)}
          {C.map((c) => {
            const bot = FL - c.b, top = bot - c.h, f = 1 + 0.09 * wave(t, 7, c.ph) + 0.05 * wave(t, 13, c.ph * 2), lx = 9 * wave(t, 3, c.ph) + 5 * wave(t, 8, c.ph * 4), F = `url(#w20${c.k ? 'r' : 'v'})`;
            return (
              <g key={c.i}>
                {c.b > 0 && <><rect x={c.x - 7} y={bot} width={14} height={c.b} fill="url(#w20b)" /><path d={`M${c.x - 46} ${FL}q6 -22 34 -26h24q28 4 34 26Z`} fill="url(#w20b)" /></>}
                <path d={`M${c.x - 54} ${bot - 4}h108l-14 22h-80Z`} fill="url(#w20b)" />
                <rect x={c.x - 38} y={top} width={76} height={c.h} rx={5} fill={F} /><rect x={c.x - 38} y={top} width={76} height={c.h} fill="url(#w20t)" opacity={0.75} />
                {!m && c.dr.map((d, k) => { const u = (t * (1 + (k % 2)) + d.p) % 1, l = d.l; return <g key={k}><path d={`M${c.x + d.x - d.w / 2} ${top}v${l}a${d.w / 2} ${d.w / 2} 0 0 0 ${d.w} 0v${-l}Z`} fill={F} stroke={c.k ? '#6b0a0e' : '#a5855c'} strokeOpacity={0.4} strokeWidth={1.5} /><circle cx={c.x + d.x} cy={top + 6 + u * (l - 4)} r={d.w * 0.72 * Math.sin(u * Math.PI)} fill={c.k ? '#ff9a80' : '#fffdf2'} opacity={0.9} /></g>; })}
                <ellipse cx={c.x} cy={top + 1} rx={38} ry={9} fill={c.k ? '#ff9b82' : '#fffbe9'} /><ellipse cx={c.x} cy={top + 2} rx={24} ry={5} fill="#ffe7a8" />
                <path d={`M${c.x} ${top + 2}q-3 -14 2 -28`} stroke="#1b0d0a" strokeWidth={6} strokeLinecap="round" fill="none" />
                <path d={`M${c.x} ${top - 6}C${c.x - 30} ${top - 30} ${c.x - 22 + lx * 0.4} ${top - 66 * f} ${c.x + lx} ${top - 122 * f}C${c.x + 24 + lx * 0.5} ${top - 64 * f} ${c.x + 31} ${top - 30} ${c.x} ${top - 6}Z`} fill="url(#w20f)" />
                <path d={`M${c.x} ${top - 16}C${c.x - 13} ${top - 32} ${c.x - 8} ${top - 52 * f} ${c.x + lx * 0.5} ${top - 78 * f}C${c.x + 12} ${top - 50 * f} ${c.x + 14} ${top - 32} ${c.x} ${top - 16}Z`} fill="#fffbe0" opacity={0.85} />
              </g>
            );
          })}
        </g>)}
        {Array.from({length: 18}, (_, i) => { const u = (t * 2 + i * 0.317) % 1; return <circle key={i} cx={150 + (i * 211) % 1150 + 24 * wave(t, 2, i * 0.2)} cy={700 - u * 640} r={3.4 * Math.sin(u * Math.PI)} fill="#ffcf80" opacity={0.7} />; })}
      </svg>
    </AbsoluteFill>
  );
};
