import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;
const star = (x: number, y: number, R: number, r: number, n = 5, a = -Math.PI / 2) => poly(seq(n * 2).map((i) => { const q = i % 2 ? r : R, b = a + (i * Math.PI) / n; return [x + Math.cos(b) * q, y + Math.sin(b) * q]; }));

const PAD = [[1030, 430, 150], [1290, 300, 190], [1480, 440, 165], [1180, 560, 120], [1610, 590, 120]];
const ND = PAD.map(([x, y, w], k) => rg(k + 3, 90, (r) => { const u = r() * 2 - 1, h = Math.sqrt(1 - u * u), px = u * w, py = -r() * h * w * 0.42, a = (-90 + u * 62 + (r() - 0.5) * 50) * Math.PI / 180, L = 20 + r() * 22; return {d: `M${(x + px).toFixed(1)} ${(y + py).toFixed(1)}l${(Math.cos(a) * L).toFixed(1)} ${(Math.sin(a) * L).toFixed(1)}`, o: r()}; }));
const BA = [[960, 448], [1100, 446], [1190, 322], [1330, 318], [1440, 262], [1400, 460], [1560, 456], [1190, 580], [1640, 608]];
export const X0029BonsaiPine: React.FC = () => {
  const t = useT();

  return (
    <Svg bg="#efe6d3">
      <defs><RG id="b" c={['#f8f1e2', '#ece1ca .6', '#cfbf9f']} x={0.5} y={0.4} r={0.85} /><RG id="mn" c={['#fffdf6', '#f6ecd6 .7', '#e6d8ba']} /><RG id="pd" c={['#2b3331 0 .78', '#3e4a46 .5 .5', '#5b6a63 1 0']} /><RG id="ms" c={['#fbf6ea 0 .95', '#fbf6ea .5 .55', '#fbf6ea 1 0']} /><LG id="pt" h c={['#5f2f28', '#a1503f .3', '#3e1c19']} /><RG id="bl" c={['#ff8a6a', '#c9261f .5', '#7d1210']} x={0.35} y={0.3} r={0.75} /></defs>
      <rect width={W} height={H} fill="url(#b)" />{seq(30).map((i) => <path key={i} d={`M0 ${i * 37 + 8}C600 ${i * 37 + Math.sin(i) * 8} 1300 ${i * 37 - Math.cos(i * 2) * 8} ${W} ${i * 37 + 6}`} stroke="#b7a47e" strokeWidth={1} fill="none" opacity={0.2} />)}
      <circle cx={1330} cy={470} r={400} fill="url(#mn)" /><circle cx={1330} cy={470} r={400} fill="none" stroke="#3b3430" strokeWidth={10} opacity={0.75} /><circle cx={1336} cy={474} r={412} fill="none" stroke="#3b3430" strokeWidth={4} opacity={0.3} strokeDasharray="900 60 300 30" />
      <path d="M960 620C1080 520 1150 560 1240 500C1330 430 1420 520 1500 500C1580 480 1660 560 1706 600A400 400 0 0 1 960 620Z" fill="#8b9a95" opacity={0.28} /><path d="M940 660C1080 620 1240 640 1380 600C1500 580 1600 640 1716 650A400 400 0 0 1 946 660Z" fill="#6d7d78" opacity={0.25} />
      <rect y={930} width={W} height={150} fill="#c9b184" opacity={0.55} />{seq(12).map((i) => <path key={i} d={`M0 ${936 + i * 13}H${W}`} stroke="#8e7748" strokeWidth={1.6} opacity={0.3} />)}<path d={`M0 930H${W}`} stroke="#3b3430" strokeWidth={5} opacity={0.6} />
      <ellipse cx={1340} cy={980} rx={330} ry={22} fill="#3b2f20" opacity={0.35} />
      <path d="M1080 862H1600L1560 950Q1550 966 1530 966H1150Q1130 966 1120 950Z" fill="url(#pt)" /><rect x={1060} y={846} width={560} height={26} rx={10} fill="#8d4335" /><path d="M1150 966v14h60v-14M1470 966v14h60v-14" fill="#3e1c19" /><path d="M1100 848C1180 800 1290 826 1360 812C1450 800 1520 824 1580 848Z" fill="#4c5a42" /><path d="M1130 846C1220 820 1380 826 1560 846" stroke="#7e8f66" strokeWidth={6} fill="none" opacity={0.7} />
      <path d="M1290 846C1262 760 1330 720 1390 660C1440 606 1390 560 1330 520C1270 480 1272 420 1290 330L1312 332C1304 420 1312 452 1366 490C1450 548 1490 610 1440 690C1400 752 1372 780 1396 850Z" fill="#2c2420" /><path d="M1318 840C1300 770 1352 730 1404 674C1446 620 1410 570 1350 530" stroke="#86756a" strokeWidth={7} fill="none" opacity={0.55} strokeLinecap="round" />
      <path d="M1322 520C1230 490 1120 490 1030 436M1368 496C1420 470 1450 460 1486 446M1420 690C1500 680 1560 640 1610 596M1380 680C1290 660 1230 620 1180 570" stroke="#2c2420" strokeWidth={17} fill="none" strokeLinecap="round" />
      {PAD.map(([x, y, w], k) => { const s = 1 + 0.016 * wave(t, 1, k * 0.17); return <g key={k} transform={`translate(${x} ${y}) rotate(${0.9 * wave(t, 1, k * 0.2)}) scale(${s}) translate(${-x} ${-y})`}><ellipse cx={x} cy={y - w * 0.18} rx={w * 1.1} ry={w * 0.42} fill="url(#pd)" /><path d={`M${x - w} ${y}Q${x} ${y + 16} ${x + w} ${y}Q${x} ${y - 14} ${x - w} ${y}Z`} fill="#232a28" opacity={0.7} />{ND[k].map((n, i) => <path key={i} d={n.d} stroke={i % 3 ? '#1f2826' : '#56695f'} strokeWidth={2.6} strokeLinecap="round" opacity={0.45 + n.o * 0.5} />)}</g>; })}
      {BA.map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${9 * wave(t, 2, i * 0.13)})`}><path d="M0 -6V12" stroke="#2c2420" strokeWidth={2.2} /><circle cy={28} r={17} fill="url(#bl)" /><rect x={-5} y={7} width={10} height={7} fill="#c9a24a" /></g>)}
      <g transform={`translate(1302 226) scale(${1 + 0.04 * wave(t, 2)})`}><path d={star(0, 0, 38, 15)} fill="#d8a93c" stroke="#8a5f17" strokeWidth={2.5} /></g>
      {[[0, 640, 1.5, 1], [0.35, 760, 1.9, 1], [0.7, 530, 1.1, 1], [0.15, 860, 2.1, 1]].map(([p, y, s, k], i) => { const q = mod(p + t * k); return <ellipse key={i} cx={q * 2700 - 400} cy={y + 10 * wave(t, 1, p)} rx={330 * s} ry={44 * s} fill="url(#ms)" opacity={0.85 * Math.sin(q * Math.PI)} />; })}
      <g transform={`translate(${260 + 4 * wave(t, 1)} 860)`} fill="#b3261e" opacity={0.85}><circle r={10} /><circle cx={28} cy={10} r={7} /><circle cx={12} cy={26} r={5} /></g>
    </Svg>
  );
};
