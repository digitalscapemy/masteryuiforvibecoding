import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const pol = (r: number, a: number): [number, number] => [r * Math.cos(a), r * Math.sin(a)];
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const sm = (p: number[][], z = false) => {
  const n = p.length, q = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]), f = (v: number) => v.toFixed(1);
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }
  return z ? d + 'Z' : d;
};
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0341CurryLeafSizzle: React.FC = () => {
  const t = useT(), K = '#1a1a1c', cx = 1290, cy = 540;
  const pts = R(13).map((i) => { const a = i * 2.39996 + 0.4, q = 70 + 230 * Math.sqrt((i + 0.4) / 13); return [cx + Math.cos(a) * q, cy + Math.sin(a) * q, i]; });
  return (
    <Svg bg="#f4a91f">
      {R(36).map((i) => <path key={i} d={`M${cx} ${cy}L${cx + Math.cos(i * 0.1745 + t * 0.349) * 1900} ${cy + Math.sin(i * 0.1745 + t * 0.349) * 1900}L${cx + Math.cos(i * 0.1745 + 0.0873 + t * 0.349) * 1900} ${cy + Math.sin(i * 0.1745 + 0.0873 + t * 0.349) * 1900}Z`} fill={i % 2 ? '#ffc94a' : '#f08a1c'} />)}
      <g transform={`translate(${cx} ${cy})`}>{R(32).map((i) => <g key={i} transform={`rotate(${i * 11.25 - t * 22.5}) translate(0 -486)`}><path d="M0 -44C22 -20 22 14 0 30C-22 14 -22 -20 0 -44Z" fill={i % 2 ? '#c9281f' : '#fff0c9'} stroke={K} strokeWidth={6} /></g>)}</g>
      <path d="M940 890L560 1230L480 1150L870 800Z" fill={K} /><path d="M900 880L560 1180" stroke="#5f5f66" strokeWidth={15} strokeLinecap="round" /><circle cx={cx} cy={cy} r={450} fill={K} /><circle cx={cx} cy={cy} r={424} fill="#3c3c42" /><circle cx={cx} cy={cy} r={392} fill={K} />
      <circle cx={cx} cy={cy} r={372} fill="#d98a12" /><circle cx={cx} cy={cy} r={346} fill="#f2b02a" /><path d={sm(R(16).map((i) => pol(270 + 26 * wave(t, 2, i * 0.37), (i / 16) * TAU)).map(([x, y]) => [x + cx, y + cy]), true)} fill="#ffc94a" /><path d={sm(R(12).map((i) => pol(150 + 24 * wave(t, 3, i * 0.29), (i / 12) * TAU)).map(([x, y]) => [x + cx - 40, y + cy - 30]), true)} fill="#ffdd7a" />
      {R(60).map((i) => { const q = fr(t * (5 + (i % 3)) + i * 0.317), a = i * 2.4, d = 30 + 310 * Math.sqrt((i % 30 + 1) / 31), x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d, r = (8 + (i % 4) * 6) * ss(0, 0.7, q); return q < 0.8 ? <g key={i}><circle cx={x} cy={y} r={r} fill="#fff0c9" fillOpacity={0.5} stroke="#fff6dc" strokeWidth={5} /></g> : <g key={i}>{R(5).map((j) => { const [px0, py] = pol(r + (q - 0.8) * 90, j * 1.2566); return <circle key={j} cx={x + px0} cy={y + py} r={5 * (1 - q) * 5} fill="#fff6dc" />; })}</g>; })}
      {[[1130, 400, 30], [1440, 700, -50], [1390, 330, 100]].map(([x, y, a], i) => <g key={i} transform={`translate(${x + wave(t, 2, i * 0.3) * 10} ${y + wave(t, 2, i * 0.3 + 0.25) * 10}) rotate(${a + wave(t, 3, i * 0.2) * 9})`}><path d="M-120 10C-60 -34 60 -34 124 -6C132 2 124 12 112 10C50 10 -50 26 -106 26C-122 26 -130 18 -120 10Z" fill="#c9281f" stroke={K} strokeWidth={7} /><path d="M-96 6C-50 -18 40 -20 90 -6" stroke="#ff8a6b" strokeWidth={7} strokeLinecap="round" fill="none" /><path d="M-120 14L-156 30" stroke="#4f7a2c" strokeWidth={13} strokeLinecap="round" /></g>)}
      {pts.map(([x, y, i]) => { const j = Math.abs(wave(t, 3 + (i % 2), i * 0.23)), s = 0.95 + j * 0.3, a = i * 67 + wave(t, 2, i * 0.17) * 26; return <g key={i}><ellipse cx={x + 12 + j * 18} cy={y + 18 + j * 26} rx={60} ry={26} transform={`rotate(${a - 90} ${x + 12 + j * 18} ${y + 18 + j * 26})`} fill="#a8600a" opacity={0.5} /><g transform={`translate(${x} ${y - j * 16}) rotate(${a}) scale(${s})`}><path d="M0 74C-44 40 -40 -34 0 -84C40 -34 44 40 0 74Z" fill={i % 2 ? '#1f7a34' : '#2f9a40'} stroke={K} strokeWidth={7} /><path d="M0 66V-66M0 36L22 14M0 36L-22 14M0 4L22 -18M0 4L-22 -18" stroke="#b5e06a" strokeWidth={5} strokeLinecap="round" /></g></g>; })}
      {R(34).map((i) => { const sp = 4 + (i % 3), q = fr(t * sp + i * 0.271), h = Math.sin(q * Math.PI), a = i * 2.4 + 1, d = 40 + 290 * Math.sqrt((i + 1) / 35), x = cx + Math.cos(a) * d + Math.cos(i * 3) * 90 * q, y = cy + Math.sin(a) * d - h * (60 + (i % 4) * 40); return <circle key={i} cx={x} cy={y} r={11 + h * 6} fill={K} stroke="#6b4a2c" strokeWidth={4} />; })}
      {[[170, 170, 0.8], [700, 130, 0.55], [150, 900, 0.7]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${i * 50 + wave(t, 1, i * 0.3) * 7})`}><path d="M-170 0H170" stroke={K} strokeWidth={9} />{R(7).map((j) => [-1, 1].map((m) => <path key={`${j}${m}`} d="M0 0C-30 -24 -28 -80 0 -112C28 -80 30 -24 0 0Z" transform={`translate(${-140 + j * 46} 0) rotate(${m > 0 ? 24 : 156})`} fill={j % 2 ? '#1f7a34' : '#2f9a40'} stroke={K} strokeWidth={7} />))}</g>)}
    </Svg>
  );
};
