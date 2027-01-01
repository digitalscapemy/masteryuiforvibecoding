import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const sm = (p: number[][], z = false) => {
  const n = p.length, q = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]), f = (v: number) => v.toFixed(1);
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }
  return z ? d + 'Z' : d;
};
const blob = (rx: number, ry: number, seed: number, amp = 0.08, n = 12) => { const r = mulberry32(seed); return sm(R(n).map((i) => { const k = 1 + (r() - 0.5) * 2 * amp, a = (i / n) * TAU; return [rx * k * Math.cos(a), ry * k * Math.sin(a)]; }), true); };
const Lg: React.FC<{id: string; c: (string | [string, number])[]; h?: boolean; o?: number[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</linearGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0205MashuaVine: React.FC = () => {
  const t = useT();
  const Lf = ({x, y, s, a, c}: {x: number; y: number; s: number; a: number; c: string}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><path d="M0 8C-26 8 -50 -6 -62 -34C-54 -44 -40 -44 -34 -50C-34 -72 -16 -86 0 -90C16 -86 34 -72 34 -50C40 -44 54 -44 62 -34C50 -6 26 8 0 8Z" fill="#12323a" opacity={0.3} transform="translate(8 10)" /><path d="M0 8C-26 8 -50 -6 -62 -34C-54 -44 -40 -44 -34 -50C-34 -72 -16 -86 0 -90C16 -86 34 -72 34 -50C40 -44 54 -44 62 -34C50 -6 26 8 0 8Z" fill={c} /><path d="M0 0V-76M0 0L-44 -30M0 0L44 -30" stroke="#fff" strokeOpacity={0.3} strokeWidth={3} /></g>;
  const Tr = ({x, y, s, ph}: {x: number; y: number; s: number; ph: number}) => { const o = 0.5 + 0.5 * wave(t, 1, ph); return <g transform={`translate(${x} ${y}) rotate(${-20 + wave(t, 2, ph) * 13}) scale(${s})`}>
    <path d="M0 0C10 -50 60 -60 90 -30" stroke="#8c2f4a" strokeWidth={7} fill="none" />
    <g transform="translate(90 -26) rotate(28)"><path d="M-10 -10C-60 -26 -90 -34 -104 -30" stroke="#d8432f" strokeWidth={12} strokeLinecap="round" fill="none" />{[-1, 0, 1].map((i) => <path key={i} d="M0 0C34 -22 78 -22 92 0C78 22 34 22 0 0Z" transform={`rotate(${i * (12 + 24 * o)})`} fill={i ? '#f59a2c' : '#ffc14d'} />)}<path d="M-14 -16C20 -26 40 -20 50 -8L50 8C40 20 20 26 -14 16Z" fill="#e5532f" />{[-6, 0, 6].map((i) => <path key={i} d={`M44 ${i}l${24 + 14 * o} ${i * 1.4}`} stroke="#7b1f3a" strokeWidth={3.5} />)}</g></g>; };
  const layers = ['#6b3a4a', '#59304a', '#472746', '#341d3c'];
  return (
    <Svg>
      <defs><Lg id="s" c={['#8fd3cf', '#d9efdd', '#fbe9c6']} /></defs><rect width={W} height={H} fill="url(#s)" />
      <circle cx={430} cy={210} r={110} fill="#fff6d9" />
      {[['#79b7bd', 380, 90], ['#4f959f', 450, 70], ['#32747f', 520, 46]].map(([c, y, h], i) => <g key={i}><path d={`M0 ${y}` + R(9).map((j) => `L${j * 240 + i * 60} ${+y + (j % 2 ? -1 : 1) * +h}`).join('') + 'V1080H0Z'} transform="translate(8 -8)" fill="#0d2a33" opacity={0.15} /><path d={`M0 ${y}` + R(9).map((j) => `L${j * 240 + i * 60} ${+y + (j % 2 ? -1 : 1) * +h}`).join('') + 'V1080H0Z'} fill={c as string} /></g>)}
      {layers.map((c, i) => <g key={i}><path d={`M0 ${640 + i * 110}C400 ${600 + i * 115} 800 ${660 + i * 105} 1200 ${620 + i * 112}S1700 ${600 + i * 110} 1920 ${636 + i * 108}V1080H0Z`} transform="translate(0 -9)" fill="#1a0e1e" opacity={0.3} /><path d={`M0 ${640 + i * 110}C400 ${600 + i * 115} 800 ${660 + i * 105} 1200 ${620 + i * 112}S1700 ${600 + i * 110} 1920 ${636 + i * 108}V1080H0Z`} fill={c} /></g>)}
      <path d="M1240 640V120M1540 640V90" stroke="#a9744a" strokeWidth={18} strokeLinecap="round" /><path d="M1200 250H1590M1200 430H1590" stroke="#8f5f3c" strokeWidth={12} strokeLinecap="round" />
      <path d={sm([[1390, 690], [1380, 560], [1260, 480], [1230, 340], [1370, 270], [1520, 210], [1570, 110]])} stroke="#8c2f4a" strokeWidth={11} fill="none" /><path d={sm([[1390, 640], [1480, 540], [1560, 430], [1500, 330], [1420, 380]])} stroke="#8c2f4a" strokeWidth={9} fill="none" />
      {[[1330, 560, 1], [1230, 450, 1.1], [1260, 300, 1.15], [1390, 262, 1], [1500, 200, 1.1], [1580, 120, 0.9], [1470, 560, 1.1], [1580, 440, 1], [1500, 330, 0.9], [1410, 400, 1.1], [1340, 400, 0.9], [1440, 640, 1.2], [1310, 660, 1.1]].map(([x, y, s], i) => <Lf key={i} x={x} y={y} s={s} a={i * 47 % 120 - 60 + wave(t, 1, i * 0.17) * 7} c={['#2f9c8a', '#1f7f78', '#57b894'][i % 3]} />)}
      {[[1290, 470, 1.1, 0], [1390, 320, 1, 0.3], [1540, 270, 1.15, 0.55], [1520, 500, 1.05, 0.8]].map(([x, y, s, ph], i) => <Tr key={i} x={x} y={y} s={s} ph={ph} />)}
      {[[1390, 800, 0, 1.2], [1250, 840, 62, 1], [1540, 850, -58, 1.05], [1310, 940, 28, 0.9], [1480, 950, -30, 0.95]].map(([x, y, a, s], i) => { const k = s * (0.86 + 0.3 * wave(t, 1, i * 0.2) ** 2 + 0.06 * wave(t, 1, i * 0.2)); return <g key={i}><path d={sm([[1390, 680], [(1390 + x) / 2 + 10, (680 + y) / 2 - 20], [x, y - 60]])} stroke="#d8b9a0" strokeWidth={7} fill="none" /><g transform={`translate(${x} ${y}) rotate(${a}) scale(${k})`}><path d="M0 -84C30 -84 50 -40 44 10C38 60 16 92 0 96C-16 92 -38 60 -44 10C-50 -40 -30 -84 0 -84Z" transform="translate(9 11)" fill="#150a18" opacity={0.4} /><path d="M0 -84C30 -84 50 -40 44 10C38 60 16 92 0 96C-16 92 -38 60 -44 10C-50 -40 -30 -84 0 -84Z" fill="#ffd27a" />{[-50, -18, 16, 48].map((y2, j) => <path key={j} d={`M${-30 + j * 2} ${y2}q16 14 ${26 + j} 2M${6} ${y2 + 14}q14 8 ${24 - j * 2} -6`} stroke="#b5294c" strokeWidth={7} strokeLinecap="round" fill="none" />)}</g></g>; })}
      {[[200, 760], [520, 830], [860, 780], [330, 960], [700, 1000], [1000, 920], [1720, 980], [1780, 780]].map(([x, y], i) => <path key={i} d={blob(26 + (i % 3) * 10, 18 + (i % 2) * 8, i + 3, 0.15, 8)} transform={`translate(${x} ${y})`} fill={['#a76f78', '#7f4a62', '#c08a7e'][i % 3]} />)}
    </Svg>
  );
};
