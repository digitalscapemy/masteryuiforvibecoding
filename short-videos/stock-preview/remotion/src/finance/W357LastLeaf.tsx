import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Dakwat basuh: daun emas terakhir berpaut pada dahan gondol, bergetar ditiup angin sementara daun kering lain terbang melintasi lembah berkabus. */
const K = '#16263a', G = '#e0a32e', r = mulberry32(357);
const FIB = Array.from({length: 150}, () => ({x: r() * W, y: r() * H, l: 20 + r() * 80, a: r() * 180}));
const FLY = Array.from({length: 17}, () => ({p: r(), k: 1 + Math.floor(r() * 2), y: 120 + r() * 760, s: 0.24 + r() * 0.42, w: r(), sp: (r() > 0.5 ? 1 : -1) * (2 + Math.floor(r() * 3))}));
const BARK = Array.from({length: 90}, () => ({u: r(), d: (r() - 0.5) * 0.8, l: 26 + r() * 70, w: 2 + r() * 5}));
type P2 = [number, number];
const br = (u: number): P2 => { const m = 1 - u, a: P2 = [1990, 150], b: P2 = [1720, 210], c: P2 = [1420, 110], d: P2 = [1130, 330]; return [0, 1].map((k) => m ** 3 * a[k] + 3 * m * m * u * b[k] + 3 * m * u * u * c[k] + u ** 3 * d[k]) as P2; };
const LEAF = 'M0 0C-20 26 -104 30 -128 92C-150 150 -112 214 -62 248C-34 268 -12 300 2 344C14 300 38 268 66 246C116 208 150 146 126 90C102 30 20 26 0 0Z';
const Leaf: React.FC<{f: string; v: string; h?: string}> = ({f, v, h}) => <g><path d={LEAF} fill={f} />{h && <path d="M0 0C20 26 102 30 126 90C150 146 116 208 66 246C38 268 14 300 2 344C-4 220 -6 110 0 0Z" fill={h} opacity={0.75} />}<path d="M0 0C-5 120 -2 240 2 336M-2 60C-40 62 -76 80 -104 106M-2 60C38 60 76 78 104 102M-3 130C-40 134 -80 156 -104 186M-3 130C38 132 78 154 104 182M-2 200C-26 206 -46 222 -58 238M-2 200C24 206 46 220 60 236" stroke={v} strokeWidth={5} fill="none" strokeLinecap="round" /></g>;
const Fog: React.FC<{y: number; h: number; k: number; p: number; t: number; o: number}> = ({y, h, k, p, t, o}) => { const x = -(((t * k + p) % 1) * W); return <g opacity={o} transform={`translate(${x} 0)`}>{[0, 1].map((j) => [[200, 560], [860, 700], [1500, 620]].map(([cx, rx], i) => <ellipse key={`${j}${i}`} cx={cx + j * W} cy={y + (i % 2) * 36} rx={rx} ry={h} fill="url(#f357)" />))}</g>; };
export const W357LastLeaf: React.FC = () => {
  const t = useT(), sw = 5 * wave(t, 1), n = 40, up: string[] = [], dn: string[] = [];
  for (let i = 0; i <= n; i++) { const u = i / n, [x, y] = br(u), w = 46 * (1 - u) ** 0.8 + 7 + 3 * Math.sin(i * 1.7); up.push(`${x} ${y - w * 0.6}`); dn.unshift(`${x} ${y + w * 0.6}`); }
  const gust = 0.5 + 0.5 * wave(t, 2, -0.1), la = -18 - 26 * gust + 7 * wave(t, 9) * (0.4 + gust * 0.6), tw = 0.78 + 0.2 * wave(t, 5, 0.2), [lx, ly] = br(0.86);
  return (
    <AbsoluteFill style={{background: '#b9cdd8'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="p357" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fb2c9" /><stop offset=".6" stopColor="#d3e2ea" /><stop offset="1" stopColor="#6d8798" /></linearGradient><radialGradient id="f357"><stop offset="0" stopColor="#eaf3f7" stopOpacity=".95" /><stop offset=".5" stopColor="#eaf3f7" stopOpacity=".5" /><stop offset="1" stopColor="#eaf3f7" stopOpacity="0" /></radialGradient><linearGradient id="m357" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3f6482" /><stop offset="1" stopColor="#b9cdd8" stopOpacity="0" /></linearGradient><radialGradient id="g357"><stop offset="0" stopColor="#ffe2a0" stopOpacity=".62" /><stop offset="1" stopColor="#ffe2a0" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#p357)" />{FIB.map((f, i) => <path key={i} d={`M${f.x} ${f.y}q${f.l / 2} 7 ${f.l} 0`} transform={`rotate(${f.a} ${f.x} ${f.y})`} stroke={K} strokeWidth={1.5} opacity={0.07} fill="none" />)}
      {/* banjaran berlapis */}<path d="M-20 820C120 620 250 520 360 500C480 540 560 660 700 720C840 660 960 560 1080 540C1240 580 1340 700 1500 740C1660 700 1800 620 1940 600V1100H-20Z" fill="url(#m357)" opacity={0.42} /><Fog y={720} h={110} k={1} p={0.1} t={t} o={0.9} /><path d="M-20 960C200 800 380 760 560 800C760 850 900 900 1100 850C1340 790 1600 840 1940 780V1100H-20Z" fill="url(#m357)" opacity={0.75} />
      {/* pain jauh */}{[120, 190, 270, 640, 720, 1560, 1650].map((x, i) => <path key={x} transform={`translate(${x} ${880 + (i % 3) * 16}) scale(${0.7 + (i % 3) * 0.2}) rotate(${1.6 * wave(t, 1, i * 0.2)})`} d="M0 -150L16 -96L8 -98L26 -52L14 -56L36 0H-36L-14 -56L-26 -52L-8 -98L-16 -96Z" fill={K} opacity={0.5} />)}
      <Fog y={920} h={130} k={1} p={0.55} t={t} o={0.95} />
      {/* angin: sapuan kering */}{Array.from({length: 9}, (_, i) => { const q = (t * (1 + (i % 2)) + i * 0.381) % 1, y = 150 + i * 88; return <path key={i} d={`M${W + 100 - q * (W + 900)} ${y}q180 -34 360 0t300 -14`} stroke="#fff" strokeWidth={5 + (i % 3) * 4} strokeLinecap="round" fill="none" opacity={Math.sin(q * Math.PI) * 0.42} />; })}
      {/* daun kering terbang di belakang */}{FLY.map((f, i) => { const q = (t * f.k + f.p) % 1; return <g key={i} transform={`translate(${W + 140 - q * (W + 280)} ${f.y + 90 * Math.sin(TAU * (q * 2 + f.w))}) rotate(${q * 360 * f.sp * 0.5 * 2}) scale(${f.s * (0.35 + 0.65 * Math.abs(Math.cos(TAU * q * 2 + f.w * 6)))} ${f.s})`} opacity={0.72}><g transform="translate(0 -170)"><Leaf f={i % 3 ? '#3f5a70' : '#6b8296'} v={K} /></g></g>; })}
      {/* dahan */}
      <g transform={`rotate(${sw * 0.32} 1960 150)`}><path d={`M${up.join('L')}L${dn.join('L')}Z`} fill={K} />{BARK.map((b, i) => { const [x, y] = br(b.u), [X, Y] = br(Math.min(1, b.u + 0.03)), a = (Math.atan2(Y - y, X - x) * 360) / TAU, w = 46 * (1 - b.u) ** 0.8; return <path key={i} transform={`translate(${x} ${y + b.d * w * 0.9}) rotate(${a})`} d={`M0 0q${b.l * 0.5} -5 ${b.l} 0`} stroke="#5d7990" strokeWidth={b.w} fill="none" strokeLinecap="round" opacity={0.5} />; })}
        <g stroke={K} fill="none" strokeLinecap="round"><path d="M1130 330C1080 366 1040 372 990 366M1130 330C1092 390 1076 430 1080 480" strokeWidth={8} /><path d="M1620 178C1560 270 1500 330 1410 372M1500 312C1490 360 1470 396 1440 430" strokeWidth={13} /><path d="M1410 372C1370 390 1340 392 1300 386" strokeWidth={7} /><path d="M1480 156C1420 90 1350 60 1270 50M1370 68C1340 40 1310 24 1280 16" strokeWidth={12} /><path d="M1780 176C1740 300 1690 400 1600 470M1690 380C1700 440 1690 490 1670 530" strokeWidth={15} /><path d="M1270 220C1220 180 1170 170 1110 176" strokeWidth={9} /></g>
        {[[990, 366], [1080, 480], [1300, 386], [1270, 50], [1110, 176], [1600, 470], [1670, 530], [1440, 430]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={7.5} fill={K} />)}
        {/* daun emas */}
        <g transform={`translate(${lx} ${ly + 8})`}><circle cx={-60} cy={210} r={330} fill="url(#g357)" opacity={0.85 + 0.12 * wave(t, 2)} /><g transform={`rotate(${-la})`}><path d={`M0 0C${8 * wave(t, 3)} 26 -4 44 0 66`} stroke="#8a5f14" strokeWidth={9} fill="none" strokeLinecap="round" /><g transform={`translate(0 62) scale(${tw} 1)`}><Leaf f={G} v="#8a5f14" h="#f6cc66" /></g></g></g>
      </g>
      <Fog y={1040} h={110} k={2} p={0.3} t={t} o={0.9} />
      {FLY.slice(0, 5).map((f, i) => { const q = (t + f.p) % 1; return <g key={i} transform={`translate(${W + 200 - q * (W + 400)} ${520 + i * 110 + 70 * Math.sin(TAU * (q * 2 + f.w))}) rotate(${q * 720 * (i % 2 ? 1 : -1)}) scale(${0.7 * (0.3 + 0.7 * Math.abs(Math.cos(TAU * q * 2)))} .7)`} opacity={0.9}><g transform="translate(0 -170)"><Leaf f="#24384c" v="#5d7990" /></g></g>; })}
    </svg></AbsoluteFill>
  );
};
