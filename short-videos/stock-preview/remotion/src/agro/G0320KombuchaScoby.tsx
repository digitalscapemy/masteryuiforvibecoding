import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (x: number) => ((x % 1) + 1) % 1;
const sm = (p: number[][], z = false) => {
  const n = p.length, q = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]), f = (v: number) => v.toFixed(1);
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }
  return z ? d + 'Z' : d;
};
const Lg: React.FC<{id: string; c: (string | [string, number])[]; h?: boolean; o?: number[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</linearGradient>;
const Rg: React.FC<{id: string; c: (string | [string, number])[]; x?: number; y?: number; r?: number; o?: number[]}> = ({id, c, x = 0.5, y = 0.5, r = 0.5, o}) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</radialGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0320KombuchaScoby: React.FC = () => {
  const t = useT(), sy = 512 + wave(t, 1) * 9, K = '#0a2e33', J = 'M1040 330C1010 350 1000 380 1000 420V880C1000 930 1030 950 1080 950H1480C1530 950 1560 930 1560 880V420C1560 380 1550 350 1520 330Z';
  const Fo = ({x, y, s, c, ph}: {x: number; y: number; s: number; c: string; ph: number}) => <g transform={`translate(${x} ${y}) rotate(${wave(t, 1, ph) * 9}) scale(${s})`}>{R(8).map((i) => <path key={i} d="M0 -14C-34 -40 -30 -92 0 -104C30 -92 34 -40 0 -14Z" transform={`rotate(${i * 45})`} fill={c} stroke={K} strokeWidth={4} />)}{R(8).map((i) => <path key={i} d="M0 -30V-76M-9 -34L-12 -66M9 -34L12 -66" transform={`rotate(${i * 45})`} stroke="#fff1cf" strokeWidth={4} strokeLinecap="round" />)}<circle r={24} fill="#f4bf45" stroke={K} strokeWidth={4} />{R(7).map((i) => <circle key={i} cx={Math.cos(i * 0.9) * 13} cy={Math.sin(i * 0.9) * 13} r={3.4} fill="#a8432c" />)}</g>;
  const Lv = ({x, y, a, s, c}: {x: number; y: number; a: number; s: number; c: string}) => <g transform={`translate(${x} ${y}) rotate(${a + wave(t, 1, x / 400) * 5}) scale(${s})`}><path d="M0 0C-50 -36 -44 -110 0 -160C44 -110 50 -36 0 0Z" fill={c} stroke={K} strokeWidth={4} /><path d="M0 -8V-140M0 -40L-22 -62M0 -40L22 -62M0 -76L-18 -96M0 -76L18 -96" stroke="#fff1cf" strokeWidth={4} strokeLinecap="round" /></g>;
  return (
    <Svg bg="#12585c">
      <defs><Rg id="b" c={['#1f8482', '#12585c', '#093438']} x={0.66} r={0.85} /><Lg id="tk" c={['#f9c65a', '#e08a24', '#a3521a']} /><Lg id="sc" c={['#fff6de', '#ecd2a0', '#c99a62']} /><clipPath id="c"><path d={J} /></clipPath></defs><rect width={W} height={H} fill="url(#b)" />
      {R(7).map((j) => R(7).map((i) => <circle key={`${i}${j}`} cx={70 + i * 120 + (j % 2) * 60} cy={70 + j * 156} r={5 + 3 * wave(t, 1, (i + j) / 9)} fill="#f4bf45" opacity={0.4} />))}
      <path d="M0 950H1920V1080H0Z" fill="#a8432c" /><path d="M0 950H1920" stroke="#f4bf45" strokeWidth={9} />{R(20).map((i) => <path key={i} d={`M${i * 100 + 10} 1040q40 -56 80 0`} stroke="#f4bf45" strokeWidth={6} fill="none" />)}
      <path d={sm([[880, 960], [800, 800], [850, 620], [930, 500]])} stroke="#4f9a5c" strokeWidth={11} fill="none" /><path d={sm([[1680, 960], [1770, 780], [1700, 600], [1640, 470]])} stroke="#4f9a5c" strokeWidth={11} fill="none" />
      <Lv x={830} y={860} a={-64} s={0.9} c="#4f9a5c" /><Lv x={806} y={760} a={58} s={0.8} c="#7cb85c" /><Lv x={846} y={640} a={-50} s={0.8} c="#4f9a5c" /><Lv x={1744} y={850} a={60} s={0.9} c="#7cb85c" /><Lv x={1752} y={720} a={-56} s={0.8} c="#4f9a5c" /><Lv x={1700} y={600} a={56} s={0.85} c="#7cb85c" />
      <Fo x={930} y={480} s={0.85} c="#e0573e" ph={0} /><Fo x={1650} y={440} s={0.9} c="#e88aa0" ph={0.3} /><Fo x={790} y={900} s={0.8} c="#f2a33c" ph={0.6} /><Fo x={1800} y={900} s={0.95} c="#e0573e" ph={0.8} />
      <ellipse cx={1280} cy={960} rx={320} ry={22} fill={K} opacity={0.5} />
      <g clipPath="url(#c)"><rect x={990} y={320} width={580} height={640} fill="#eafaf4" opacity={0.25} /><path d={`M990 ${486}` + R(15).map((i) => `q20 ${(i % 2 ? 1 : -1) * 5 * wave(t, 2)} 40 0`).join('') + 'V960H990Z'} fill="url(#tk)" />
        {R(34).map((i) => { const q = fr(t * 2 + i * 0.1373), x = 1030 + (i * 173) % 500, y = 940 - q * (940 - sy - 60); return <g key={i} opacity={Math.min(1, q * 8, (1 - q) * 9)}><circle cx={x + Math.sin(q * 9 + i) * 9} cy={y} r={5 + (i % 4) * 4} fill="#fff3cf" fillOpacity={0.35} stroke="#fff3cf" strokeWidth={3} /></g>; })}
        {R(6).map((i) => <path key={i} d={sm(R(7).map((j) => [1060 + i * 88 + Math.sin(j * 0.9 + TAU * t + i) * 15, sy + 60 + j * (16 + (i % 3) * 7)]))} stroke="#c98a4c" strokeWidth={7} strokeLinecap="round" fill="none" opacity={0.75} />)}
        {[0, 1, 2].map((l) => <g key={l} transform={`translate(0 ${sy + 44 - l * 27 + wave(t, 1, l * 0.12) * 4})`}><path d={sm([...R(13).map((i) => [1008 + l * 8 + i * (45 - l * 1.3), -20 + Math.sin(i * 1.4 + l) * 5]), ...R(13).map((i) => [1552 - l * 8 - i * (45 - l * 1.3), 20 + Math.sin(i * 1.7 + l * 2 + TAU * t) * 6])], true)} fill="url(#sc)" stroke="#a3713c" strokeWidth={4} />{R(9).map((i) => <ellipse key={i} cx={1050 + i * 56} cy={-4 + (i % 3) * 5} rx={13} ry={4} fill="#fff" opacity={0.7} />)}</g>)}</g>
      <path d={J} fill="none" stroke="#dff3ec" strokeWidth={9} /><path d="M1034 480V850" stroke="#fff" strokeWidth={17} strokeLinecap="round" opacity={0.75} /><path d="M1524 470V600" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.6} />
      <path d="M1000 340C990 250 1100 214 1280 214S1570 250 1560 340C1590 360 1600 400 1590 430L1540 396L1500 434L1450 398L1400 436L1340 400L1280 438L1220 400L1160 436L1110 398L1060 434L1020 396L970 430C960 400 970 360 1000 340Z" fill="#f6e6c6" stroke={K} strokeWidth={5} />{R(7).map((i) => <g key={i} transform={`translate(${1060 + i * 74} ${290 + (i % 2) * 30})`}><path d="M0 -17C9 -7 9 7 0 17C-9 7 -9 -7 0 -17Z" fill="#e0573e" /><path d="M-17 0C-7 -9 7 -9 17 0C7 9 -7 9 -17 0Z" fill="#12585c" opacity={0.85} /></g>)}<path d="M996 346C1120 372 1440 372 1564 346" stroke="#a8432c" strokeWidth={15} fill="none" /><path d={`M1280 364C1220 ${330} 1190 380 1280 366C1370 380 1340 330 1280 364M1280 366C1250 400 1240 430 ${1226 + wave(t, 1) * 6} 452M1280 366C1310 400 1320 430 ${1334 + wave(t, 1) * 6} 452`} stroke="#a8432c" strokeWidth={9} strokeLinecap="round" fill="none" />
    </Svg>
  );
};
