import React, {useMemo} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const leaf = (l: number, w: number) => `M0 0C${w} ${-l * 0.25} ${w * 0.85} ${-l * 0.72} 0 ${-l}C${-w * 0.85} ${-l * 0.72} ${-w} ${-l * 0.25} 0 0Z`;
const sm = (p: number[][], z = false) => {
  const n = p.length, q = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]), f = (v: number) => v.toFixed(1);
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }
  return z ? d + 'Z' : d;
};
const blob = (rx: number, ry: number, seed: number, amp = 0.08, n = 12) => { const r = mulberry32(seed); return sm(R(n).map((i) => { const k = 1 + (r() - 0.5) * 2 * amp, a = (i / n) * TAU; return [rx * k * Math.cos(a), ry * k * Math.sin(a)]; }), true); };
const Lg: React.FC<{id: string; c: (string | [string, number])[]; h?: boolean; o?: number[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</linearGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0377BougainvilleaWall: React.FC = () => {
  const t = useT();
  const B = useMemo(() => { const r = mulberry32(58), o: number[][] = []; const pt = [[1080, 110, 150], [1240, 130, 170], [1400, 120, 180], [1560, 150, 190], [1710, 180, 200], [1860, 220, 210], [1800, 380, 180], [1870, 540, 150], [1700, 330, 140], [980, 190, 100], [1330, 240, 110], [1860, 700, 110], [1120, 230, 90]]; pt.forEach(([x, y, q], k) => { for (let i = 0; i < 34; i++) { const a = r() * TAU, d = Math.sqrt(r()) * q; o.push([x + Math.cos(a) * d, y + Math.sin(a) * d * 0.8, r(), r() * 360, r(), k]); } }); return o.sort((a, b) => a[1] - b[1]); }, []);
  const C = [['#e0207c', '#f0509c', '#b81262'], ['#f03c8c', '#ff7ab0', '#c91f6c'], ['#c9186c', '#e6458c', '#9c0c50']];
  const Br = ({s, a, c, k}: {s: number; a: number; c: number; k: number}) => <g transform={`rotate(${a}) scale(${s})`}>{[0, 120, 240].map((q, i) => <g key={q} transform={`rotate(${q}) scale(${1 - 0.1 * k} 1)`}><path d="M0 4C-30 -6 -34 -42 0 -66C34 -42 30 -6 0 4Z" fill={C[c][i]} /><path d="M0 0V-56M0 -20l-12 -12M0 -20l12 -12" stroke="#fff" strokeOpacity={0.35} strokeWidth={2.4} fill="none" /></g>)}{[0, 120, 240].map((q) => <circle key={q} cx={Math.cos(q / 57.3) * 7} cy={Math.sin(q / 57.3) * 7} r={4.6} fill="#fff6d0" />)}</g>;
  return (
    <Svg bg="#5fb4e8">
      <defs><Lg id="s" c={['#3f9ce0', '#a5dcf5']} /><Lg id="w" c={['#ffffff', '#f3f1ec']} /></defs><rect width={W} height={H} fill="url(#s)" />{R(3).map((i) => <ellipse key={i} cx={fr(i / 3 + t) * 2500 - 300} cy={50 + i * 30} rx={150} ry={17} fill="#fff" opacity={0.7} />)}
      <path d="M0 250H420V170H760V120H1920V880H0Z" fill="url(#w)" /><path d="M0 250H420V170H760V120" stroke="#d3dfe8" strokeWidth={9} fill="none" /><path d="M420 176V880H440V170ZM760 126V880H778V120Z" fill="#c9d6e2" opacity={0.7} />{R(22).map((i) => <path key={i} d={`M${(i * 271) % 1900} ${300 + (i * 157) % 540}q40 -10 90 4`} stroke="#dfe3e4" strokeWidth={6} strokeLinecap="round" fill="none" />)}
      <g><path d="M1150 880V520C1150 420 1400 420 1400 520V880Z" fill="#d6e2ea" /><path d="M1170 880V526C1170 440 1380 440 1380 526V880Z" fill="#1f62b0" /><path d="M1275 462V880M1196 560H1256V690H1196ZM1294 560H1354V690H1294ZM1196 720H1256V850H1196ZM1294 720H1354V850H1294Z" stroke="#154a8c" strokeWidth={7} fill="none" /><circle cx={1262} cy={706} r={9} fill="#f2c14a" /><path d="M1130 880H1420V904H1130Z" fill="#c9d2d6" /></g>
      <g><rect x={560} y={400} width={120} height={160} rx={6} fill="#154a8c" /><path d="M620 400V560M560 480H680" stroke="#fff" strokeWidth={8} /><path d="M520 396H552V564H520ZM688 396H720V564H688Z" fill="#1f62b0" /><path d="M546 560H694V576H546Z" fill="#d3dfe8" /></g>
      <path d="M0 880H1920V1080H0Z" fill="#d9cdb8" />{R(5).map((j) => R(16).map((i) => <path key={`${i}${j}`} d={blob(56 + j * 7, 15 + j * 3, i * 7 + j, 0.1, 9)} transform={`translate(${i * 128 + (j % 2) * 64} ${900 + j * 42})`} fill={['#efe6d6', '#e3d6c0', '#f6f0e4'][(i + j) % 3]} />))}
      <g opacity={0.24} transform="translate(-46 62)">{B.filter((_, i) => i % 2 === 0).map(([x, y, k], i) => y < 800 ? <circle key={i} cx={x + wave(t, 1, x / 1800) * 7} cy={y} r={34 + k * 18} fill="#4a5f9c" /> : null)}</g>
      <path d="M1940 860C1880 700 1900 480 1800 300C1700 180 1500 130 1260 120C1160 116 1060 110 960 180" stroke="#8a6a50" strokeWidth={17} fill="none" strokeLinecap="round" />
      {B.map(([x, y, k, a, c], i) => i % 4 === 0 ? <path key={i} d={leaf(70, 24)} transform={`translate(${x + wave(t, 1, x / 1800) * 7} ${y}) rotate(${a + wave(t, 2, k) * 8})`} fill={c > 0.5 ? '#3f8a4c' : '#5fa858'} /> : null)}
      {B.map(([x, y, k, a, c], i) => i % 4 ? <g key={i} transform={`translate(${x + wave(t, 1, x / 1800) * 8} ${y + wave(t, 1, x / 1800 + 0.25) * 5})`}><Br s={0.6 + k * 0.4} a={a + wave(t, 2 + Math.floor(k * 2), c) * 11} c={Math.floor(c * 3)} k={0.5 + 0.5 * wave(t, 3, k)} /></g> : null)}
      <g transform="translate(1030 900)"><ellipse cy={4} rx={80} ry={13} fill="#8a7a64" opacity={0.4} /><path d="M-62 -100H62L46 0H-46Z" fill="#d9794a" /><path d="M-72 -124H72V-96H-72Z" fill="#e8935f" />{R(9).map((i) => <path key={i} d={leaf(150 - Math.abs(i - 4) * 9, 13)} transform={`translate(${(i - 4) * 9} -120) rotate(${(i - 4) * 14 + wave(t, 1, i * 0.1) * 3})`} fill={i % 2 ? '#4f9a54' : '#6fb562'} />)}</g>
      <g transform="translate(900 898)"><ellipse cy={4} rx={60} ry={9} fill="#8a7a64" opacity={0.4} /><path d={`M34 -6C80 -10 96 -50 ${78 + wave(t, 2) * 16} ${-78}`} stroke="#e8a04a" strokeWidth={13} strokeLinecap="round" fill="none" /><path d="M-32 0C-40 -60 -10 -90 10 -86C40 -80 50 -30 42 0Z" fill="#f0ad58" /><path d="M-34 -84L-40 -118L-18 -104H6L26 -120L24 -84C22 -58 -30 -56 -34 -84Z" fill="#f0ad58" /><path d="M-18 -84q5 -6 10 0M6 -84q5 -6 10 0M-3 -74l3 4l4 -4" stroke="#5f3a1c" strokeWidth={3.4} strokeLinecap="round" fill="none" /></g>
      {R(16).map((i) => { const q = fr(t + i / 16), l = ss(0.7, 0.72, q), x = 1750 - q * 1500 + (i * 131) % 500, y = lerp(260 + (i * 47) % 260, 940 + (i * 29) % 120, Math.min(1, q / 0.7)); return <g key={i} transform={`translate(${x + Math.sin(q * 11 + i) * 40 * (1 - l)} ${y}) rotate(${q * 900 * (1 - l * 0.6) + i * 40})`} opacity={Math.min(1, q * 9, (1 - q) * 8)}><path d="M0 4C-22 -5 -25 -30 0 -48C25 -30 22 -5 0 4Z" fill={C[i % 3][1]} /></g>; })}
    </Svg>
  );
};
