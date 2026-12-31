import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

/** Corak rata penuh: plaster luka pelbagai bentuk dalam grid; gelombang pepenjuru memutar setiap keping suku pusingan sehingga simetri semula. Ruang teks lembut di tengah. */
const S = 216, C = [['#f7a8a0', '#e78379', '#ffd3cd'], ['#a9dcc6', '#7cc2a6', '#dcf4ea'], ['#c3b4ec', '#9f8cd8', '#e6dffa'], ['#ffd59a', '#f1b562', '#fff0d6']], BG = ['#fff4ec', '#fdeae6', '#eef8f3', '#f3effc'];
const E = (u: number) => { const v = Math.min(1, Math.max(0, u)); return v < 0.5 ? 4 * v ** 3 : 1 - (-2 * v + 2) ** 3 / 2; };
const Dots: React.FC<{x: number; y: number; c: string}> = ({x, y, c}) => <g fill={c}>{[-9, 9].map((a) => [-9, 9].map((b) => <circle key={`${a}${b}`} cx={x + a} cy={y + b} r={3.6} />))}</g>;
const P: React.FC<{k: number; c: string[]}> = ({k, c}) => {
  if (k === 0) return <g><rect x={-88} y={-31} width={176} height={62} rx={31} fill={c[0]} /><rect x={-88} y={6} width={176} height={25} rx={12} fill={c[1]} opacity={0.45} /><rect x={-31} y={-31} width={62} height={62} fill={c[2]} /><Dots x={-56} y={0} c={c[1]} /><Dots x={56} y={0} c={c[1]} /></g>;
  if (k === 1) return <g><circle r={72} fill={c[0]} /><path d="M-72 0A72 72 0 0 0 72 0Z" fill={c[1]} opacity={0.35} /><rect x={-31} y={-31} width={62} height={62} rx={12} fill={c[2]} />{[0, 90, 180, 270].map((a) => <g key={a} transform={`rotate(${a})`}><circle cx={0} cy={-51} r={4} fill={c[1]} /><circle cx={-16} cy={-49} r={4} fill={c[1]} /><circle cx={16} cy={-49} r={4} fill={c[1]} /></g>)}</g>;
  if (k === 2) return <g><path d="M-26 -88H26Q26 -26 26 -26H88V26H26V88H-26V26H-88V-26H-26Z" fill={c[0]} stroke={c[0]} strokeWidth={14} strokeLinejoin="round" /><rect x={-26} y={-26} width={52} height={52} rx={6} fill={c[2]} />{[0, 90, 180, 270].map((a) => <g key={a} transform={`rotate(${a})`}><circle cx={-9} cy={-56} r={3.6} fill={c[1]} /><circle cx={9} cy={-56} r={3.6} fill={c[1]} /><circle cx={0} cy={-72} r={3.6} fill={c[1]} /></g>)}</g>;
  return <g>{[45, -45].map((a) => <g key={a} transform={`rotate(${a})`}><rect x={-88} y={-25} width={176} height={50} rx={25} fill={c[a > 0 ? 1 : 0]} /><rect x={-88} y={-25} width={176} height={50} rx={25} fill="none" stroke={c[2]} strokeWidth={4} opacity={0.6} /><Dots x={-60} y={0} c={c[2]} /><Dots x={60} y={0} c={c[2]} /></g>)}<rect x={-25} y={-25} width={50} height={50} rx={8} fill={c[2]} transform="rotate(45)" /></g>;
};
export const D468PlasterPattern: React.FC = () => {
  const t = useT(), nx = 10, ny = 6;
  return (
    <AbsoluteFill style={{background: '#fff4ec'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      {Array.from({length: nx * ny}, (_, i) => { const a = i % nx, b = Math.floor(i / nx), x = a * S - 12, y = b * S, k = (a + b * 2) % 4, c = C[(a * 3 + b) % 4], u = (((t * 2 - (a + b) / 15) % 1) + 1) % 1, e = E(u / 0.42), rot = k === 0 ? 180 : 90, base = k === 0 ? ((a + b) % 2 ? 45 : -45) : 0, lift = Math.sin(Math.PI * Math.min(1, u / 0.42)); return <g key={i}><rect x={x - S / 2} y={y - S / 2} width={S + 1} height={S + 1} fill={BG[(a + b) % 4]} /><g transform={`translate(${x + 7 + lift * 9} ${y + 9 + lift * 13}) rotate(${base + e * rot}) scale(${1 + lift * 0.1})`} opacity={0.12}><g>{k === 1 ? <circle r={72} /> : k === 0 ? <rect x={-88} y={-31} width={176} height={62} rx={31} /> : k === 2 ? <path d="M-33 -95H33V-33H95V33H33V95H-33V33H-95V-33H-33Z" /> : <g><rect x={-88} y={-25} width={176} height={50} rx={25} transform="rotate(45)" /><rect x={-88} y={-25} width={176} height={50} rx={25} transform="rotate(-45)" /></g>}</g></g></g>; })}
      {Array.from({length: nx * ny}, (_, i) => { const a = i % nx, b = Math.floor(i / nx), x = a * S - 12, y = b * S, k = (a + b * 2) % 4, c = C[(a * 3 + b) % 4], u = (((t * 2 - (a + b) / 15) % 1) + 1) % 1, e = E(u / 0.42), rot = k === 0 ? 180 : 90, base = k === 0 ? ((a + b) % 2 ? 45 : -45) : 0, lift = Math.sin(Math.PI * Math.min(1, u / 0.42)); return <g key={i} transform={`translate(${x} ${y}) rotate(${base + e * rot}) scale(${1 + lift * 0.12})`}><P k={k} c={c} /></g>; })}
    </svg></AbsoluteFill>
  );
};
