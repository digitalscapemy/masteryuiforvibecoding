import React from 'react';
import {H, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0253TriticaleAwns: React.FC = () => {
  const t = useT();
  const Ear = ({x, a, c, d}: {x: number; a: number; c: string[]; d: number}) => <g transform={`translate(${x} 1120) rotate(${a})`}><path d="M0 0V-420" stroke={c[1]} strokeWidth={9} />
    {R(13).map((i) => [-1, 1].map((m) => { const y = -400 - i * 34, sp = 9 + 7 * (0.5 + 0.5 * wave(t, 1, d + i * 0.02)); return <g key={`${i}${m}`}><path d={`M${m * 14} ${y - 30}L${m * (70 + sp * 11 - i * 3)} ${y - 720}M${m * 18} ${y - 20}L${m * (100 + sp * 16 - i * 3)} ${y - 690}M${m * 8} ${y - 34}L${m * (40 + sp * 6 - i * 2)} ${y - 740}`} stroke={c[0]} strokeWidth={3.2} /></g>; }))}
    {R(13).map((i) => [-1, 1].map((m) => <path key={`${i}${m}`} d="M0 0C-24 -14 -24 -44 0 -66C24 -44 24 -14 0 0Z" transform={`translate(${m * 13} ${-392 - i * 34}) rotate(${m * (24 + 4 * wave(t, 1, d))}) scale(${1 - i * 0.02})`} fill={i % 2 ? c[1] : c[2]} stroke="#fffaf0" strokeWidth={3} />))}<path d="M0 0C-20 -14 -20 -50 0 -70C20 -50 20 -14 0 0Z" transform="translate(0 -836)" fill={c[1]} stroke="#fffaf0" strokeWidth={3} /></g>;
  return (
    <Svg bg="#fffaf0">
      <g>{R(97).map((i) => <path key={i} d={`M${i * 20} -10V1090`} stroke="#efcf86" strokeWidth={5} />)}</g><g transform={`translate(${t * 42.4} 0)`}>{R(95).map((i) => <path key={i} d={`M${i * 21.2 - 60} -10C${i * 21.2 - 30} 360 ${i * 21.2 - 90} 720 ${i * 21.2 - 60} 1090`} stroke="#fffaf0" strokeWidth={9} />)}</g>
      <circle cx={960} cy={500} r={330 + wave(t, 1) * 20} fill="#fffaf0" opacity={0.55} />
      {[[80, -4, 0.1], [520, -2, 0.3], [1400, 2, 0.5], [1840, 4, 0.7]].map(([x, a, d]) => <Ear key={x} x={x} a={a + wave(t, 1, d) * 2.5} d={d} c={['#d9a42e', '#b57a14', '#e6b84a']} />)}
      {[[300, -3, 0.2], [960, 0, 0], [1620, 3, 0.6]].map(([x, a, d]) => <Ear key={x} x={x} a={a + wave(t, 1, d + 0.5) * 3.5} d={d} c={['#8f5a0c', '#6e420a', '#c48a1e']} />)}
    </Svg>
  );
};
