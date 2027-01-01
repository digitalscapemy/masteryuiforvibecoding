import React from 'react';
import {H, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const leaf = (l: number, w: number) => `M0 0C${w} ${-l * 0.25} ${w * 0.85} ${-l * 0.72} 0 ${-l}C${-w * 0.85} ${-l * 0.72} ${-w} ${-l * 0.25} 0 0Z`;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0369CornflowerGrid: React.FC = () => {
  const t = useT(), B = ['#2f55c4', '#5f86ec', '#1c3790'];
  const Top = () => <g>{R(10).map((i) => <g key={i} transform={`rotate(${i * 36})`}><path d="M0 -18L-8 -58L-25 -96L-10 -86L0 -106L10 -86L25 -96L8 -58Z" fill={i % 2 ? B[0] : B[1]} /></g>)}{R(10).map((i) => <path key={i} d="M0 -12L-7 -38L-13 -54L0 -48L13 -54L7 -38Z" transform={`rotate(${i * 36 + 18})`} fill={B[2]} />)}<circle r={20} fill="#3a1f5c" />{R(8).map((i) => <circle key={i} cx={Math.cos(i * 0.785) * 13} cy={Math.sin(i * 0.785) * 13} r={4} fill="#ff9ac0" />)}</g>;
  const Side = ({o}: {o: number}) => <g><path d="M0 110C-4 70 4 50 0 24" stroke="#3f7a62" strokeWidth={9} fill="none" /><path d="M0 92C-30 86 -50 62 -54 36C-30 44 -8 62 0 92ZM0 78C30 70 48 50 52 24C28 32 8 48 0 78Z" fill="#3f7a62" />{R(7).map((i) => <path key={i} d="M0 0L-7 -40L-22 -72L-8 -64L0 -82L8 -64L22 -72L7 -40Z" transform={`translate(0 -10) rotate(${(i - 3) * (17 + o * 8)})`} fill={B[i % 2]} />)}<path d="M-22 -12C-30 20 -14 34 0 34C14 34 30 20 22 -12C10 -20 -10 -20 -22 -12Z" fill="#c9623a" />{[-10, 2, 14].map((y, j) => <path key={y} d={`M${-20 + j * 2} ${y}l8 8l8 -8l8 8l8 -8`} transform={`translate(${-j * 0} 0)`} stroke="#fff6e4" strokeWidth={3} fill="none" />)}</g>;
  return (
    <Svg bg="#fbf3e0">
      {R(6).map((j) => R(9).map((i) => { const k = (i + j) % 2, ph = (i * 2 + j * 3) * 0.05, f = fr(t * 2 + k * 0.5), st = Math.floor(t * 2 + k * 0.5), a = k ? 0 : (st + ss(0, 0.45, f)) * 72, x = i * 240, y = j * 240 - 60, o = 0.5 + 0.5 * wave(t, 2, ph); return <g key={`${i}${j}`} transform={`translate(${x} ${y})`}><rect x={-120} y={-120} width={240} height={240} fill={k ? '#fbf3e0' : '#f3e4c4'} />{[[-120, -120], [120, -120], [-120, 120], [120, 120]].map(([p, q], n) => <circle key={n} cx={p} cy={q} r={13 + 3 * wave(t, 2, ph)} fill="#c9623a" />)}<path d="M-120 -84V84M120 -84V84M-84 -120H84M-84 120H84" stroke="#c9623a" strokeWidth={4} strokeDasharray="4 13" strokeLinecap="round" />{k ? <g transform={`rotate(${wave(t, 2, ph) * 7} 0 110)`}><Side o={o} /></g> : <g>{R(4).map((n) => <path key={n} d={leaf(36, 14)} transform={`rotate(${n * 90 + 45}) translate(0 -96)`} fill="#3f7a62" />)}<g transform={`rotate(${a}) scale(${0.96 + 0.05 * Math.sin(Math.min(1, f / 0.45) * Math.PI)})`}><Top /></g></g>}</g>; }))}
    </Svg>
  );
};
