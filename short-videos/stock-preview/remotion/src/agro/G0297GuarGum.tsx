import React from 'react';
import {H, pulse, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, kembali 0 antara c..d (fasa 0..1). */
const hold = (t: number, a: number, b: number, c: number, d: number) => { const x = ((t % 1) + 1) % 1; return ss(a, b, x) * (1 - ss(c, d, x)); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const sm = (p: number[][], z = false) => {
  const n = p.length, q = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]), f = (v: number) => v.toFixed(1);
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }
  return z ? d + 'Z' : d;
};
const mix = (a: string, b: string, k: number) => { const h = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), p = h(a), q = h(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0297GuarGum: React.FC = () => {
  const t = useT(), k = hold(t, 0.1, 0.3, 0.66, 0.9), K = '#1b1030';
  const top = R(15).map((i) => { const u = i / 14, x = 1010 + u * 620, sp = (1 - k) * (wave(t, 6, u * 1.3) * 26 + wave(t, 4, u * 2.1) * 14); return [x, 620 + sp + k * (-Math.exp(-(((u - 0.5) / 0.16) ** 2)) * 210 + wave(t, 2, u) * 5)]; });
  const sy = 410 - k * 180, str = k > 0.05;
  return (
    <Svg bg="#ff4f9a">
      <defs><pattern id="d" width={34} height={34} patternUnits="userSpaceOnUse" patternTransform="rotate(20)"><circle cx={17} cy={17} r={7} fill="#e0307e" /></pattern><clipPath id="c"><path d="M1010 330V820C1010 900 1060 940 1130 940H1510C1580 940 1630 900 1630 820V330Z" /></clipPath></defs>
      <rect width={W} height={H} fill="url(#d)" opacity={0.6} /><path d="M0 0H900L640 1080H0Z" fill="#ff79b3" /><path d="M0 0H820L560 1080H0Z" fill="#ffa5cb" />
      <g transform={`translate(1320 560) rotate(${t * 30})`}>{R(24).map((i) => <path key={i} d="M0 0L-60 -1200H60Z" transform={`rotate(${i * 15})`} fill={i % 2 ? '#ffe14a' : 'none'} opacity={0.28} />)}</g>
      <path d="M0 940H1920V1080H0Z" fill="#3a1f6b" /><path d="M0 940H1920" stroke={K} strokeWidth={12} />
      <ellipse cx={1330} cy={968} rx={380} ry={26} fill={K} opacity={0.5} />
      <g clipPath="url(#c)"><path d="M1010 330H1630V940H1010Z" fill="#fff" opacity={0.35} /><path d={sm(top) + 'L1660 960L990 960Z'} fill={mix('#9fe8ff', '#8fe03a', k)} /><path d={sm(top.map(([x, y]) => [x, y + 70 + k * 20])) + 'L1660 960L990 960Z'} fill={mix('#5cc8f0', '#5cb81f', k)} /><path d={sm(top.map(([x, y]) => [x, y + 190])) + 'L1660 960L990 960Z'} fill={mix('#3a9fd6', '#3f9418', k)} /><path d={sm(top)} stroke="#fff" strokeWidth={13} fill="none" transform="translate(0 16)" opacity={0.8} />
        {R(11).map((i) => { const q = fr(t * 2 + i / 11); return <circle key={i} cx={1060 + (i * 113) % 520} cy={940 - q * 300} r={10 + (i % 3) * 8} fill="#fff" opacity={0.45 * Math.sin(q * Math.PI)} stroke={K} strokeWidth={4} />; })}</g>
      {str ? <g><path d={`M1300 ${sy + 130}C${1290} ${lerp(sy, 560, 0.5)} ${1276} 520 1250 600H1390C1364 520 1350 ${lerp(sy, 560, 0.5)} 1340 ${sy + 130}Z`} fill="#8fe03a" stroke={K} strokeWidth={10} strokeLinejoin="round" opacity={ss(0.05, 0.2, k)} /><path d={`M1312 ${sy + 140}C1306 ${lerp(sy, 560, 0.55)} 1298 530 1284 590`} stroke="#fff" strokeWidth={10} strokeLinecap="round" fill="none" opacity={0.85 * ss(0.05, 0.2, k)} /></g> : null}
      <g transform={`translate(1320 ${sy}) rotate(${(1 - k) * wave(t, 6) * 5})`}><path d="M-14 -420H14V70H-14Z" fill="#d9c9ff" stroke={K} strokeWidth={10} /><path d="M-14 -420H2V70H-14Z" fill="#fff" /><path d="M-64 60C-64 170 64 170 64 60C40 40 -40 40 -64 60Z" fill="#d9c9ff" stroke={K} strokeWidth={10} /><path d="M-46 70C-46 124 -10 138 0 138C-20 110 -24 80 -20 60Z" fill="#fff" /><path d="M-50 84C-40 150 40 150 50 84Z" fill={mix('#5cc8f0', '#8fe03a', k)} opacity={0.9} /></g>
      <path d="M1010 330V820C1010 900 1060 940 1130 940H1510C1580 940 1630 900 1630 820V330" fill="none" stroke={K} strokeWidth={16} /><path d="M980 322H1660" stroke={K} strokeWidth={22} strokeLinecap="round" /><path d="M1040 380V800C1040 850 1060 880 1090 896" stroke="#fff" strokeWidth={20} strokeLinecap="round" fill="none" opacity={0.9} />{R(5).map((i) => <path key={i} d={`M1630 ${460 + i * 90}h-${i % 2 ? 70 : 44}`} stroke={K} strokeWidth={9} />)}
      {R(7).map((i) => { const q = fr(t * 3 + i / 7), s = (1 - k); return s > 0.05 ? <path key={i} d="M0 -22C10 -6 16 2 16 10A16 16 0 0 1 -16 10C-16 2 -10 -6 0 -22Z" transform={`translate(${1320 + (i - 3) * 90 * (0.5 + q)} ${600 - Math.sin(q * Math.PI) * (160 + (i % 3) * 50)}) scale(${s})`} fill="#9fe8ff" stroke={K} strokeWidth={7} /> : null; })}
      <g transform={`translate(1790 250) rotate(${wave(t, 2) * 6})`}>{R(6).map((i) => <g key={i} transform={`rotate(${(i - 2.5) * 21})`}><path d="M0 0C-26 90 -24 200 0 280C24 200 26 90 0 0Z" fill={i % 2 ? '#5cb81f' : '#8fe03a'} stroke={K} strokeWidth={9} />{R(5).map((j) => <ellipse key={j} cy={70 + j * 38} rx={9} ry={12} fill="#c9f58a" />)}</g>)}<circle r={24} fill="#3f9418" stroke={K} strokeWidth={9} /></g>
      {R(16).map((i) => { const q = fr(t * 2 + i / 16), o = pulse(t, 0.14, 0.12); return <circle key={i} cx={1480 + (i * 37) % 120 - q * 60} cy={100 + q * 480} r={6 + (i % 3) * 4} fill="#fff6d0" stroke={K} strokeWidth={4} opacity={o > 0.3 ? Math.min(1, (o - 0.3) * 3) * Math.min(1, (1 - q) * 6, q * 8) : 0} />; })}
    </Svg>
  );
};
