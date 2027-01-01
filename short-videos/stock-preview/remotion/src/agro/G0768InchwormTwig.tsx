import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
/** Minimal: kitaran langkah ulat jengkal—badan melengkung omega lalu meregang; dahan berlalu di bawah. */
export const G0768InchwormTwig: React.FC = () => {
  const t = useT();
  // kitaran 4 langkah; ranting bergerak ke kiri bersama; kepala & ekor bergantian melekat
  const n = 4, u = fr(t * n), ST = 240, a = ss(0, 0.45, u), b = ss(0.5, 0.95, u), off = ST * n * t, tail0 = 620 - ST + 0, L0 = 560, tl = tail0 + ST * u * 0 , wx = (w: number) => w - ST * u;
  const tail = wx(tail0 + ST * 0 + ST * a + 120), head = wx(tail0 + L0 + ST * b + 120), sp = head - tail, hgt = Math.sqrt(Math.max(0, (L0 / 2) ** 2 - (sp / 2) ** 2)) * 1.16, TY = (x: number) => 740 + 15 * Math.sin(TAU * (x + off) / 960);
  void tl; const y0 = TY(tail) - 34, y1 = TY(head) - 34;
  const bd = `M${tail} ${y0}C${tail + sp * 0.02} ${y0 - hgt * 1.5} ${head - sp * 0.02} ${y1 - hgt * 1.5} ${head} ${y1}`;
  const lk = 14 * wave(t, 8) * hp(b);
  return (
    <Sv bg="#ffe3cf">
      <rect width={W} height={H} fill="#ffe3cf" /><circle cx={1330} cy={420} r={280} fill="#ffcfb0" /><circle cx={1330} cy={420} r={190 + 6 * wave(t, 1)} fill="#ffbd94" />{[[240, 210, 260], [560, 320, 170], [1620, 190, 200]].map(([x, y, w], i) => <rect key={i} x={x + 30 * wave(t, 1, i * 0.3)} y={y} width={w} height={24} rx={12} fill="#fff" opacity={0.7} />)}
      {/* ranting */}
      <path d={wl(-20, W + 20, 110, (x) => TY(x) - 9) + [...R(111, (i) => i)].reverse().map((i) => { const x = mix(-20, W + 20, i / 110); return `L${x} ${TY(x) + 54}`; }).join('') + 'Z'} fill="#a8684a" /><path d={wl(-20, W + 20, 110, (x) => TY(x) + 2)} stroke="#d99a74" strokeWidth={10} fill="none" />{R(18, (i) => { const x = fr((i * 160 - off) / 2880 + 1) * 2880 - 160, s = i % 2 ? 1 : -1, k = i % 3; return <g key={i}><path d={`M${x} ${TY(x) + 26}q30 -6 60 0`} stroke="#7a4530" strokeWidth={6} fill="none" strokeLinecap="round" />{k !== 1 && <g transform={`translate(${x + 70} ${TY(x + 70) + (s > 0 ? 50 : -6)}) rotate(${s > 0 ? 130 : 24}) scale(${s > 0 ? 1 : 0.62})`}><path d={`M0 0V-40`} stroke="#a8684a" strokeWidth={13} /><g transform={`rotate(${6 * wave(t, 2, i / 6)} 0 -36)`}><path d="M0 -36C-54 -70 -54 -150 0 -200C54 -150 54 -70 0 -36Z" fill={i % 3 === 0 ? '#8fcf4a' : '#a9dc5f'} /><path d="M0 -36V-170" stroke="#6fae34" strokeWidth={6} /></g></g>}</g>; })}
      {/* ulat */}
      <path d={bd} stroke="#4f8f1f" strokeWidth={84} fill="none" strokeLinecap="round" opacity={0.16} transform="translate(0 15)" />
      {[0, 1].map((i) => <path key={`t${i}`} d={`M${tail - 15 + i * 34} ${y0 + 10}v32`} stroke="#6fae1f" strokeWidth={21} strokeLinecap="round" />)}{[0, 1, 2].map((i) => <path key={`h${i}`} d={`M${head - 40 + i * 24} ${y1 + 14}v${26 - 10 * hp(b)}`} stroke="#6fae1f" strokeWidth={14} strokeLinecap="round" />)}
      <path d={bd} stroke="#a9e02f" strokeWidth={74} fill="none" strokeLinecap="round" /><path d={bd} stroke="#d3f57a" strokeWidth={19} fill="none" strokeLinecap="round" transform="translate(-5 -17)" /><path d={bd} stroke="#7fc01f" strokeWidth={74} pathLength={100} strokeDasharray="1.3 10" strokeDashoffset={-5} fill="none" />
      <g transform={`translate(${head + 26} ${y1 - 12}) rotate(${lk})`}><circle r={50} fill="#b9ea45" /><path d="M-26 -34Q-4 -48 20 -38" stroke="#e6ffa0" strokeWidth={11} fill="none" strokeLinecap="round" /><circle cx={19} cy={-9} r={10} fill="#2c3a10" /><circle cx={22} cy={-13} r={3.5} fill="#fff" /><circle cx={9} cy={15} r={10} fill="#ff9a8a" opacity={0.7} /><path d="M26 15q9 7 17 -3" stroke="#2c3a10" strokeWidth={6} fill="none" strokeLinecap="round" />{[-12, 15].map((x) => <g key={x}><path d={`M${x} -44q${4} -22 ${12 + 4 * wave(t, 4)} -32`} stroke="#6fae1f" strokeWidth={6} fill="none" strokeLinecap="round" /><circle cx={x + 13 + 4 * wave(t, 4)} cy={-78} r={8} fill="#ff9a6a" /></g>)}</g>
    </Sv>
  );
};
