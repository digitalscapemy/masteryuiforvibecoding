import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
/** Corak pop: grid daun berselang; kumbang berjalan dalam lorong mendatar bertentangan. */
export const G0764PotatoBeetles: React.FC = () => {
  const t = useT();
  const K = '#17150f', lg = (k: number) => 10 * Math.sin(TAU * (8 * t + k));
  const Be = <g strokeLinecap="round">{[-1, 1].map((s) => [-34, 4, 42].map((y, i) => <path key={`${s}${i}`} d={`M${s * 40} ${y}L${s * 74} ${y - 9 + i * 9 + lg(i * 0.5 + (s > 0 ? 0.5 : 0))}L${s * 90} ${y + 9 + i * 9 + lg(i * 0.5 + (s > 0 ? 0.5 : 0))}`} stroke={K} strokeWidth={9} fill="none" />))}<path d="M-50 -30C-66 30 -44 84 0 90C44 84 66 30 50 -30Q0 -56 -50 -30Z" fill="#ffd21f" stroke={K} strokeWidth={8} />{[-40, -26, -12, 12, 26, 40].map((x) => <path key={x} d={`M${x * 0.9} ${-34 + Math.abs(x) * 0.1}Q${x * 1.16} 24 ${x * 0.62} ${80 - Math.abs(x) * 0.34}`} stroke={K} strokeWidth={6.5} fill="none" />)}<path d="M0 -44V88" stroke={K} strokeWidth={4} /><path d="M-48 -34C-46 -72 -24 -82 0 -82C24 -82 46 -72 48 -34Q0 -56 -48 -34Z" fill="#ff8a2a" stroke={K} strokeWidth={8} /><path d="M-10 -66V-52M10 -66V-52M-28 -56l5 7M28 -56l-5 7" stroke={K} strokeWidth={7} /><path d="M-26 -78C-24 -102 24 -102 26 -78Q0 -86 -26 -78Z" fill="#ff8a2a" stroke={K} strokeWidth={7} /><circle cx={-20} cy={-88} r={6} fill={K} /><circle cx={20} cy={-88} r={6} fill={K} /><path d={`M-12 -98L${-32 + lg(0) * 0.4} -128M12 -98L${32 + lg(0) * 0.4} -128`} stroke={K} strokeWidth={6} /><path d="M-36 -14Q-44 16 -36 44" stroke="#fff6b8" strokeWidth={6} fill="none" /></g>;
  const Lf = (x: number, y: number, a: number, k: number) => <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${a + 4 * wave(t, 2, k)})`}><path d="M0 0C-70 -40 -76 -130 0 -190C76 -130 70 -40 0 0Z" fill={k > 0.5 ? '#2fa85a' : '#1f8a4a'} stroke={K} strokeWidth={7} /><path d="M0 0V-160M0 -40l-36 -30M0 -40l36 -30M0 -84l-34 -30M0 -84l34 -30" stroke="#a9f07a" strokeWidth={6} strokeLinecap="round" /></g>;
  return (
    <Sv bg="#8fe06a">
      <rect width={W} height={H} fill="#9fe86a" />{R(8, (i) => R(5, (j) => <rect key={`${i}-${j}`} x={i * 240} y={j * 240 - 60} width={240} height={240} fill={(i + j) % 2 ? '#c4f57a' : '#8fe06a'} />))}
      {R(9, (i) => R(6, (j) => <g key={`${i}-${j}`}>{[45, 135, 225, 315].map((a, k) => Lf(i * 240, j * 240 - 60, a, ((i * 3 + j * 5 + k) % 7) / 7))}<circle cx={i * 240} cy={j * 240 - 60} r={21} fill="#fff" stroke={K} strokeWidth={6} /><circle cx={i * 240} cy={j * 240 - 60} r={9} fill="#ffb01f" /></g>))}
      {R(5, (j) => { const d = j % 2 ? 1 : -1; return R(6, (i) => { const x = fr((i + (j % 3) * 0.33) / 6 + d * t / 6 * 2) * 2160 - 120; return <g key={`h${i}-${j}`} transform={`translate(${x} ${j * 240 + 60}) rotate(${d * 90}) scale(0.84)`}>{Be}</g>; }); })}
    </Sv>
  );
};
