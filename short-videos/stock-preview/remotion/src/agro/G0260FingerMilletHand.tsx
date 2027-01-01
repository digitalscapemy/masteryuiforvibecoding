import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const sm = (p: number[][], z = false) => {
  const n = p.length, q = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]), f = (v: number) => v.toFixed(1);
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }
  return z ? d + 'Z' : d;
};
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0260FingerMilletHand: React.FC = () => {
  const t = useT(), r = mulberry32(41), jt = (v: number) => v + (r() - 0.5) * 5;
  const M = ({ph}: {ph: number}) => { const o = 0.5 + 0.5 * wave(t, 1, ph); return <g><path d="M-3 130C-8 90 4 50 0 20" stroke="#f3e6c8" strokeWidth={11} strokeLinecap="round" fill="none" /><path d="M0 96C-40 84 -56 50 -60 20C-34 34 -10 54 0 96ZM0 74C40 60 54 30 60 0C34 12 10 34 0 74Z" fill="#b5552c" />
    {R(6).map((i) => { const a = -Math.PI / 2 + (i - 2.5) * (0.24 + o * 0.16), cu = (i - 2.5) * (0.06 + (1 - o) * 0.13) , p: number[][] = [[0, 20]]; let A = a, x = 0, y = 20; for (let q = 0; q < 10; q++) { A += -cu * (q > 3 ? 1 : 0.2) * -1 * (q / 5); x += Math.cos(A) * 15; y += Math.sin(A) * 15; p.push([x, y]); } return <g key={i}><path d={sm(p)} stroke="#f3e6c8" strokeWidth={17} strokeLinecap="round" fill="none" /><path d={sm(p)} stroke="#16110e" strokeWidth={6} strokeDasharray="1 11" strokeLinecap="round" fill="none" /></g>; })}</g>; };
  return (
    <Svg bg="#16110e">
      {R(700).map((i) => <circle key={i} cx={r() * W} cy={r() * H} r={r() * 2.4} fill="#4a3a2c" opacity={0.5} />)}
      {R(4).map((j) => <g key={j} transform={`translate(${((j % 2 ? -1 : 1) * t + 1) * 240 - 480} ${j * 270})`}>
        <rect x={-60} y={2} width={2700} height={262} fill={j % 2 ? '#221813' : '#16110e'} />
        {R(11).map((i) => <g key={i} transform={`translate(${i * 240 + 60} 118)`}>{j % 2 === i % 2 * 0 || true ? <g transform={`scale(.94)`}><M ph={(i % 1) + j * 0.25} /></g> : null}<g transform="translate(120 20)"><path d={`M0 -80L${34} 0L0 80L-34 0Z`} fill="none" stroke="#f3e6c8" strokeWidth={8} /><path d={`M0 -${34 + 8 * wave(t, 2, j * 0.3)}L14 0L0 ${34 + 8 * wave(t, 2, j * 0.3)}L-14 0Z`} fill="#b5552c" />{[-106, 106].map((y) => <path key={y} d={`M-22 ${y}L22 ${y}M0 ${y - 15}V${y + 15}`} stroke="#f3e6c8" strokeWidth={7} strokeLinecap="round" />)}</g></g>)}</g>)}
      {R(5).map((j) => <g key={j}><path d={`M0 ${jt(j * 270)}H1920`} stroke="#f3e6c8" strokeWidth={9} /><path d={'M0 ' + (j * 270 + 1) + R(49).map((i) => `L${i * 40} ${j * 270 + (i % 2 ? 15 : -13)}`).join('')} stroke="#b5552c" strokeWidth={6} fill="none" /></g>)}
    </Svg>
  );
};
