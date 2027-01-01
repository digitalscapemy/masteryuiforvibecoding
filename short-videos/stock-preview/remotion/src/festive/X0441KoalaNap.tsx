import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const f1 = (n: number) => Math.round(n * 100) / 100;
/** Lengkung licin (Catmull-Rom) melalui titik. */
const sm = (p: number[][], close = false) => {
  const n = p.length, g = (i: number) => close ? p[(i + n) % n] : p[clamp(i, 0, n - 1)];
  let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (close ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`; }
  return d + (close ? 'Z' : '');
};
const leaf = (l: number, w: number) => `M0 0C${f1(l * 0.25)} ${f1(-w)} ${f1(l * 0.75)} ${f1(-w * 0.8)} ${f1(l)} 0C${f1(l * 0.75)} ${f1(w * 0.8)} ${f1(l * 0.25)} ${f1(w)} 0 0Z`;
const Svg: React.FC<{bg?: string; children?: React.ReactNode}> = ({bg, children}) => (
  <AbsoluteFill style={{background: bg}}>
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <defs>
        <radialGradient id="hi" cx="0.34" cy="0.28" r="0.5"><stop offset="0" stopColor="#fff" stopOpacity="0.85" /><stop offset="0.25" stopColor="#fff" stopOpacity="0.3" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        <radialGradient id="sh" cx="0.4" cy="0.35" r="0.68"><stop offset="0.35" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#0a0620" stopOpacity="0.55" /></radialGradient>
        <radialGradient id="sd"><stop offset="0" stopColor="#05030f" stopOpacity="0.55" /><stop offset="0.6" stopColor="#05030f" stopOpacity="0.22" /><stop offset="1" stopColor="#05030f" stopOpacity="0" /></radialGradient>
      </defs>
      {children}
    </svg>
  </AbsoluteFill>
);
/** Topi merah berbulu putih; asas di (0,0), lebar ~100. */
const Hat: React.FC<{x: number; y: number; s?: number; r?: number; w?: number; c?: string}> = ({x, y, s = 1, r = 0, w = 0, c = '#d3222f'}) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${s})`}>
    <path d={`M-50 -6C-46 -60 -12 -98 26 -96C58 -92 ${78 + w} -66 ${82 + w} -32C64 -52 50 -56 40 -52C48 -36 50 -20 50 -6Z`} fill={c} />
    <path d={`M40 -52C22 -62 4 -58 -8 -44C10 -52 26 -44 34 -6L50 -6C50 -20 48 -36 40 -52Z`} fill="#000" opacity={0.18} />
    <circle cx={82 + w} cy={-26} r={15} fill="#fff" /><circle cx={85 + w} cy={-22} r={11} fill="#dfe6f2" />
    <rect x={-60} y={-18} width={120} height={28} rx={14} fill="#fff" /><rect x={-52} y={-2} width={106} height={10} rx={5} fill="#d9e1ee" />
  </g>
);
const T: React.FC<{x?: number; y?: number; s?: number | string; r?: number; o?: number; children?: React.ReactNode}> = ({x = 0, y = 0, s, r, o, children}) => <g transform={`translate(${f1(x)} ${f1(y)})${r ? ` rotate(${Math.round(r * 100) / 100})` : ''}${s !== undefined ? ` scale(${s})` : ''}`} opacity={o}>{children}</g>;

export const X0441KoalaNap: React.FC = () => {
  const t = useT(), b = wave(t, 2), br = 1 + 0.018 * b;
  const blot = (x: number, y: number, rx: number, ry: number, s: number, c: string, o: number) => <g>{[1.05, 1, 0.9].map((k, j) => <path key={j} d={sm(rng(s + j, 16, (r, i) => { const a = (i / 16) * TAU, m = k * (0.94 + r() * 0.1); return [x + Math.cos(a) * rx * m, y + Math.sin(a) * ry * m]; }), true)} fill={c} opacity={o * (j === 0 ? 0.35 : 0.6)} />)}</g>;
  const tuft = (x: number, y: number, r: number, s: number) => <g><path d={sm(rng(s, 22, (q, i) => { const a = (i / 22) * TAU, m = r * (i % 2 ? 1.13 : 0.9) * (0.95 + q() * 0.1); return [x + Math.cos(a) * m, y + Math.sin(a) * m]; }), true)} fill="#a9b0bd" opacity={0.9} /><path d={sm(rng(s + 1, 18, (q, i) => { const a = (i / 18) * TAU, m = r * 0.62 * (i % 2 ? 1.1 : 0.88); return [x + Math.cos(a) * m, y + 6 + Math.sin(a) * m]; }), true)} fill="#e9d5d8" opacity={0.9} /></g>;
  const spray = (x: number, y: number, r: number, n: number, k: number, L: number) => { const s = wave(t, 1, k * 0.21) * 7; return <g key={k} transform={`translate(${x} ${y}) rotate(${f1(r + s)})`}><path d={`M0 0Q${L * 0.5} 26 ${L} 0`} stroke="#9a7b6a" strokeWidth={6} fill="none" opacity={0.8} />{ar(n, (i) => { const u = (i + 0.6) / n, px = u * L, py = 52 * u * (1 - u), f = i % 2 ? 1 : -1; return <T key={i} x={px} y={py} r={f * 62 + 12 + wave(t, 2, i * 0.11 + k * 0.2) * 7}><path d={leaf(104 - i * 3, 17)} fill={['#7fae93', '#5d9484', '#a3c6a3', '#6fa39a'][i % 4]} opacity={0.72} /><path d={leaf(104 - i * 3, 17)} fill="#4f8577" opacity={0.25} transform="scale(0.9 0.5)" /><path d={`M4 0H${90 - i * 3}`} stroke="#e7f3e6" strokeWidth={2} opacity={0.6} /></T>; })}</g>; };
  return (
    <Svg bg="#fdf8ef">
      {blot(1180, 480, 660, 460, 4, '#cfe6d6', 0.55)}{blot(640, 300, 420, 260, 9, '#fbe3c8', 0.6)}{blot(1620, 860, 420, 240, 14, '#f7d9cf', 0.5)}{blot(300, 860, 380, 210, 19, '#d9ebe0', 0.55)}<circle cx={600} cy={280} r={130} fill="#ffc98f" opacity={0.5} /><circle cx={604} cy={284} r={112} fill="#ffdca8" opacity={0.6} />
      {spray(1660, 90, 160, 9, 1, 420)}{spray(1060, 40, 60, 8, 2, 330)}
      <path d="M1560 -20C1530 200 1500 420 1520 660C1530 860 1560 980 1590 1100H1780C1730 940 1690 800 1690 640C1690 400 1720 200 1750 -20Z" fill="#d9c4b2" opacity={0.95} /><path d="M1640 -20C1610 260 1600 500 1620 700C1630 880 1660 1000 1690 1100H1780C1730 940 1690 800 1690 640C1690 400 1720 200 1750 -20Z" fill="#a98a7c" opacity={0.45} />{[[1560, 200, 30, 90], [1590, 480, 26, 120], [1570, 820, 30, 100], [1660, 330, 22, 80]].map(([x, y, a, c], i) => <path key={i} d={`M${x} ${y}c${a} 20 ${a} ${c} 0 ${c}c-16 -20 -16 -70 0 ${-c}Z`} fill="#8f7468" opacity={0.3} />)}
      <path d="M760 790C900 740 1100 770 1300 740C1420 722 1500 690 1560 640L1570 760C1480 810 1360 840 1220 850C1040 866 900 850 760 860C730 850 730 800 760 790Z" fill="#d9c4b2" /><path d="M740 850C900 850 1040 866 1220 850C1360 840 1480 810 1570 760L1568 730C1480 780 1360 806 1220 814C1040 826 900 820 736 824Z" fill="#a98a7c" opacity={0.5} />
      {spray(770, 826, 168, 8, 3, 330)}{spray(900, 800, 205, 6, 4, 240)}
      <ellipse cx={1180} cy={800} rx={230} ry={28} fill="#8f7468" opacity={0.3} />
      <g transform={`translate(1180 790) scale(${br} ${f1(1000 * (1 + 0.024 * b)) / 1000}) translate(-1180 -790)`}>
        {blot(1230, 640, 218, 176, 21, '#a9b0bd', 0.95)}{blot(1270, 690, 160, 120, 27, '#8b93a4', 0.4)}{blot(1150, 690, 110, 96, 31, '#f1ece8', 0.85)}
        <path d="M1380 720C1440 730 1450 800 1390 816C1330 826 1260 824 1220 806C1210 770 1300 720 1380 720Z" fill="#98a0b0" opacity={0.95} /><path d="M1200 812C1180 790 1210 770 1240 784C1262 796 1262 822 1236 826C1220 828 1208 822 1200 812Z" fill="#7d8596" />
        <g transform={`rotate(${f1(-9 + b * 1.1)} 1080 620)`}>
          {tuft(908, 470, 92, 41)}{tuft(1262, 470, 92, 51)}{blot(1085, 560, 190, 160, 61, '#b3bac6', 1)}{blot(1085, 640, 110, 62, 67, '#f4efea', 0.8)}
          <ellipse cx={1085} cy={584} rx={41} ry={62} fill="#4a4a5c" opacity={0.92} /><ellipse cx={1074} cy={556} rx={12} ry={18} fill="#9a9cb0" opacity={0.7} />{[988, 1182].map((x) => <g key={x}><path d={`M${x - 26} 556q26 24 52 0`} stroke="#4a4a5c" strokeWidth={8} fill="none" strokeLinecap="round" /><path d={`M${x - 20} 566l-8 9M${x + 20} 566l8 9`} stroke="#4a4a5c" strokeWidth={5} strokeLinecap="round" /></g>)}<path d="M1054 668Q1085 690 1118 668" stroke="#4a4a5c" strokeWidth={6} fill="none" strokeLinecap="round" />{[960, 1214].map((x) => <ellipse key={x} cx={x} cy={610} rx={34} ry={20} fill="#f2a9a9" opacity={0.5} />)}
          <Hat x={1092} y={418} s={1.9} r={-6} w={b * 3} />
        </g>
        <path d="M1010 740C960 730 920 770 940 810C970 840 1050 836 1090 810C1100 776 1060 742 1010 740Z" fill="#a9b0bd" />{[954, 984, 1014].map((x) => <path key={x} d={`M${x} 826q-4 16 6 22`} stroke="#4a4a5c" strokeWidth={7} strokeLinecap="round" fill="none" />)}
      </g>
      {[0, 1, 2].map((i) => { const k = mod(t * 2 + i / 3); return <circle key={i} cx={f1(1000 - k * 190 + wave(t, 2, i * 0.3) * 10)} cy={f1(560 - k * 330)} r={f1(9 + k * 30)} fill="#cfe2ee" opacity={f1(0.55 * Math.sin(Math.PI * k))} />; })}
      {rng(71, 46, (r, i) => <circle key={i} cx={f1(r() * W)} cy={f1(r() * H)} r={f1(2 + r() * 7)} fill={['#7fae93', '#e0a58f', '#a9b0bd'][i % 3]} opacity={0.25} />)}
    </Svg>
  );
};
