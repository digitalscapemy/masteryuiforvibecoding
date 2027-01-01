import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const pol = (r: number, a: number): [number, number] => [r * Math.cos(a), r * Math.sin(a)];
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const leaf = (l: number, w: number) => `M0 0C${w} ${-l * 0.25} ${w * 0.85} ${-l * 0.72} 0 ${-l}C${-w * 0.85} ${-l * 0.72} ${-w} ${-l * 0.25} 0 0Z`;
const Rg: React.FC<{id: string; c: (string | [string, number])[]; x?: number; y?: number; r?: number; o?: number[]}> = ({id, c, x = 0.5, y = 0.5, r = 0.5, o}) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</radialGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0291LimaCrescent: React.FC = () => {
  const t = useT(), G = '#e0b65c', n = 12, r = mulberry32(3);
  const bean = 'M-64 6C-66 -40 -34 -56 -4 -52C10 -50 22 -46 36 -42C64 -32 70 -4 60 20C46 50 4 56 -24 48C-48 42 -63 30 -64 6Z';
  return (
    <Svg bg="#0c1538">
      <defs><Rg id="b" c={['#1f3070', '#111c4a', '#070c24']} r={0.72} /><Rg id="bn" c={['#fffdf0', '#f3ecd0', '#bcb08a']} x={0.36} y={0.3} r={0.85} /><clipPath id="c"><path d={bean} /></clipPath></defs><rect width={W} height={H} fill="url(#b)" />
      {R(170).map((i) => <circle key={i} cx={r() * W} cy={r() * H} r={0.8 + r() * 2.2} fill={i % 4 ? '#fff' : G} opacity={0.35 + 0.35 * wave(t, 1 + (i % 3), r())} />)}
      <g transform="translate(960 540)">
        {[206, 214, 322, 500, 512].map((q, i) => <circle key={q} r={q} fill="none" stroke={G} strokeWidth={i % 2 ? 1.5 : 3} opacity={0.8} />)}
        <g transform={`rotate(${-t * 30})`}>{R(72).map((i) => <path key={i} d={`M0 ${i % 6 ? -500 : -484}V-512`} stroke={G} strokeWidth={i % 6 ? 1.6 : 4} transform={`rotate(${i * 5})`} />)}{R(12).map((i) => <g key={i} transform={`rotate(${i * 30 + 15}) translate(0 -330)`}><path d="M0 -13L3.5 -3.5L13 0L3.5 3.5L0 13L-3.5 3.5L-13 0L-3.5 -3.5Z" fill={G} /></g>)}</g>
        <g transform={`rotate(${t * 60})`}>{R(6).map((i) => <path key={i} d="M0 -206L40 -40L0 0L-40 -40Z" transform={`rotate(${i * 60})`} fill="none" stroke={G} strokeWidth={2} opacity={0.6} />)}{R(6).map((i) => <path key={i} d="M0 -322V-214" transform={`rotate(${i * 60 + 30})`} stroke={G} strokeWidth={1.6} opacity={0.5} />)}</g>
        {R(n).map((i) => { const u = i / n + t / n * 2, a = u * TAU - Math.PI / 2, [x, y] = pol(410, a), ph = fr(u), dx = ph < 0.5 ? lerp(0, 150, ph * 2) : lerp(-150, 0, ph * 2 - 1), full = 1 - Math.abs(ph * 2 - 1); return <g key={i} transform={`translate(${x} ${y})`}><circle r={74} fill="#0c1538" opacity={0.6} /><circle r={70 + full * 8} fill="#fff3c0" opacity={full * 0.13} /><g transform={`scale(.9)`}><path d={bean} fill="#26346c" /><g clipPath="url(#c)"><path d={bean} fill="url(#bn)" /><path d="M-60 -10C-20 -30 30 -24 56 -6M-62 14C-20 -6 30 4 56 20" stroke="#cfc39a" strokeWidth={2.5} fill="none" opacity={0.7} /><circle cx={dx} cy={-2} r={86} fill="#1a2658" opacity={ph < 0.004 ? 1 : 0.97} /></g><path d={bean} fill="none" stroke={G} strokeWidth={3.5} /></g></g>; })}
        <g transform={`scale(${1.2 + wave(t, 1) * 0.04}) rotate(${wave(t, 1) * 8})`}><path d={bean} fill="url(#bn)" stroke={G} strokeWidth={4} /><path d="M-8 -50q10 7 22 5" stroke="#8a7a4c" strokeWidth={6} strokeLinecap="round" fill="none" /><path d="M-44 -14C-40 -28 -28 -36 -16 -38" stroke="#fff" strokeWidth={8} strokeLinecap="round" fill="none" /></g>{R(16).map((i) => <path key={i} d={`M0 -106V-${i % 2 ? 128 : 146 + 10 * wave(t, 2, i / 16)}`} transform={`rotate(${i * 22.5})`} stroke={G} strokeWidth={4} strokeLinecap="round" />)}
      </g>
      {[[190, 190], [1730, 190], [190, 890], [1730, 890]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><circle r={104} fill="none" stroke={G} strokeWidth={2} strokeDasharray="3 11" /><g transform={`rotate(${(i % 2 ? -1 : 1) * t * 90})`}>{R(8).map((j) => <path key={j} d={leaf(84, 15)} transform={`rotate(${j * 45})`} fill="none" stroke={G} strokeWidth={2.5} />)}</g><circle r={15} fill={G} /></g>)}
    </Svg>
  );
};
