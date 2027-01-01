import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = clamp((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const f1 = (n: number) => Math.round(n * 100) / 100;
const poly = (p: number[][], close = true) => 'M' + p.map((q) => f1(q[0]) + ' ' + f1(q[1])).join('L') + (close ? 'Z' : '');
const star = (x: number, y: number, r: number, n = 5, k = 0.42, a = -90) => poly(ar(n * 2, (i) => { const q = ((a + (i * 180) / n) * Math.PI) / 180, R = i % 2 ? r * k : r; return [x + Math.cos(q) * R, y + Math.sin(q) * R]; }));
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

export const X0444CatPaw: React.FC = () => {
  const t = useT(), u = mod(t * 2), go = u < 0.5 ? ss(0, 0.5, u) : 1 - ss(0.5, 1, u), bx = lerp(905, 420, go), hit = Math.exp(-((Math.min(u, 1 - u) / 0.07) ** 2)), wg = wave(t, 4) * 10, tail = wave(t, 2) * 30, look = lerp(0, -14, go), bl = pulse(t, 0.35, 0.012) + pulse(t, 0.77, 0.012);
  const scr = (s: number, n: number, x0: number, y0: number, w: number, h: number, c: string, o: number, l: number, an: number, sw = 6) => <g stroke={c} strokeWidth={sw} strokeLinecap="round" opacity={o}>{rng(s, n, (r, i) => { const x = x0 + r() * w, y = y0 + r() * h, L = l * (0.5 + r()); return <path key={i} d={`M${f1(x)} ${f1(y)}q${f1(Math.cos(an) * L * 0.5 + 3)} ${f1(Math.sin(an) * L * 0.5 - 4)} ${f1(Math.cos(an) * L)} ${f1(Math.sin(an) * L)}`} fill="none" />; })}</g>;
  const body = 'M1130 940C1090 840 1110 690 1200 600C1290 520 1480 520 1560 640C1630 750 1620 880 1580 944C1440 966 1260 964 1130 940Z', head = 'M1000 470C980 400 990 310 1012 262C1050 290 1080 314 1104 334C1150 318 1210 318 1256 336C1284 312 1318 288 1356 262C1376 320 1380 420 1354 490C1320 570 1250 596 1180 596C1100 596 1030 560 1000 470Z';
  return (
    <Svg bg="#f6e3c5">
      {scr(3, 260, 0, 0, W, 760, '#e9c79a', 0.5, 90, -0.6, 8)}{scr(4, 140, 0, 0, W, 760, '#fff5e0', 0.6, 80, -0.6, 8)}<path d="M0 762C500 756 1300 770 1920 758" stroke="#b98a5f" strokeWidth={9} fill="none" /><rect y={764} width={W} height={320} fill="#d99a62" />{scr(5, 200, 0, 780, W, 290, '#c07f49', 0.5, 130, 0.02, 9)}
      <ellipse cx={920} cy={930} rx={860} ry={130} fill="#b63543" /><ellipse cx={920} cy={926} rx={790} ry={108} fill="none" stroke="#f8e6c4" strokeWidth={9} strokeDasharray="44 22" />{scr(6, 150, 200, 850, 1420, 150, '#8f2434', 0.5, 90, 0.04, 8)}{ar(30, (i) => { const a = (i / 30) * TAU; return <path key={i} d={`M${f1(920 + Math.cos(a) * 860)} ${f1(930 + Math.sin(a) * 130)}l${f1(Math.cos(a) * 34)} ${f1(Math.sin(a) * 18 + 8)}`} stroke="#f8e6c4" strokeWidth={8} strokeLinecap="round" />; })}
      <path d={`M1560 900C1690 900 1760 ${f1(820 + tail * 0.4)} 1740 ${f1(710 + tail * 0.2)}C${f1(1726 + tail * 0.5)} 640 ${f1(1770 + tail)} 590 ${f1(1810 + tail)} 620`} stroke="#9c4716" strokeWidth={70} fill="none" strokeLinecap="round" /><path d={`M1560 900C1690 900 1760 ${f1(820 + tail * 0.4)} 1740 ${f1(710 + tail * 0.2)}C${f1(1726 + tail * 0.5)} 640 ${f1(1770 + tail)} 590 ${f1(1810 + tail)} 620`} stroke="#f0883a" strokeWidth={54} fill="none" strokeLinecap="round" /><path d={`M1560 900C1690 900 1760 ${f1(820 + tail * 0.4)} 1740 ${f1(710 + tail * 0.2)}C${f1(1726 + tail * 0.5)} 640 ${f1(1770 + tail)} 590 ${f1(1810 + tail)} 620`} stroke="#c9601f" strokeWidth={54} fill="none" strokeDasharray="20 46" />
      <ellipse cx={1370} cy={956} rx={320} ry={30} fill="#5c1a24" opacity={0.4} /><path d={body} fill="#f0883a" stroke="#9c4716" strokeWidth={10} strokeLinejoin="round" /><clipPath id="bo"><path d={body} /></clipPath><g clipPath="url(#bo)">{scr(8, 120, 1100, 540, 520, 420, '#ffb26a', 0.7, 70, 1.1, 8)}{scr(9, 60, 1400, 560, 240, 400, '#c9601f', 0.6, 70, 1.1, 8)}{[620, 690, 760].map((y, i) => <path key={y} d={`M${1640} ${y}C1580 ${y + 6} 1540 ${y + 20} ${1500 - i * 6} ${y + 56}`} stroke="#c9601f" strokeWidth={22} fill="none" strokeLinecap="round" />)}<path d="M1120 960C1110 860 1150 760 1220 740C1290 760 1300 880 1280 970Z" fill="#fff0d8" /></g>
      <path d="M1420 944C1380 900 1420 830 1500 834C1570 846 1580 930 1540 946Z" fill="#f0883a" stroke="#9c4716" strokeWidth={9} /><path d="M1240 760C1260 840 1250 900 1236 946H1160C1150 880 1160 800 1180 740Z" fill="#f7a050" stroke="#9c4716" strokeWidth={9} strokeLinejoin="round" /><path d="M1150 946C1150 920 1240 920 1246 946Z" fill="#fff0d8" stroke="#9c4716" strokeWidth={8} />
      <g transform={`rotate(${f1(look * 0.5 + wg * 0.1)} 1190 560)`}><path d={head} fill="#f0883a" stroke="#9c4716" strokeWidth={10} strokeLinejoin="round" /><clipPath id="he"><path d={head} /></clipPath><g clipPath="url(#he)">{scr(11, 90, 990, 280, 380, 320, '#ffb26a', 0.7, 60, 0.8, 8)}{[1136, 1180, 1224].map((x, i) => <path key={x} d={`M${x} ${316}V${i === 1 ? 396 : 376}`} stroke="#c9601f" strokeWidth={18} strokeLinecap="round" />)}{[440, 486].map((y) => <path key={y} d={`M985 ${y}h54M1375 ${y}h-54`} stroke="#c9601f" strokeWidth={16} strokeLinecap="round" />)}<ellipse cx={1180} cy={540} rx={86} ry={60} fill="#fff0d8" /></g><path d="M1026 300L1036 366L1078 340ZM1342 300L1330 366L1284 342Z" fill="#f6a9a0" />
        {[1102, 1262].map((x) => <g key={x}><ellipse cx={x} cy={440} rx={38} ry={f1(Math.max(4, 42 * (1 - bl)))} fill="#fffbe8" stroke="#3a2028" strokeWidth={7} />{bl < 0.5 && <g><ellipse cx={f1(x - 10 - go * 8)} cy={452} rx={18} ry={25} fill="#2b2330" /><circle cx={f1(x - 15 - go * 8)} cy={442} r={6} fill="#fff" /></g>}</g>)}<path d="M1164 504H1198L1181 522Z" fill="#e0566a" stroke="#3a2028" strokeWidth={5} strokeLinejoin="round" /><path d="M1181 522V534M1181 534C1170 550 1150 548 1144 538M1181 534C1192 550 1212 548 1218 538" stroke="#3a2028" strokeWidth={6} fill="none" strokeLinecap="round" />{[-1, 1].map((s) => [0, 1, 2].map((i) => <path key={s + '' + i} d={`M${1181 + s * 74} ${522 + i * 13}l${s * 120} ${-16 + i * 19}`} stroke="#fff" strokeWidth={4.5} strokeLinecap="round" />))}<Hat x={1190} y={322} s={1.45} r={4} w={wg * 0.5} /></g>
      {(() => { const px = lerp(1086, 988, hit), py = lerp(870, 852, hit); return <g><path d={`M1180 740C1130 770 ${f1(px + 50)} 800 ${f1(px)} ${f1(py)}`} stroke="#9c4716" strokeWidth={86} fill="none" strokeLinecap="round" /><path d={`M1180 740C1130 770 ${f1(px + 50)} 800 ${f1(px)} ${f1(py)}`} stroke="#f7a050" strokeWidth={68} fill="none" strokeLinecap="round" /><circle cx={f1(px - 4)} cy={f1(py + 6)} r={33} fill="#fff0d8" />{[-16, 0, 15].map((q) => <path key={q} d={`M${f1(px - 30)} ${f1(py + 6 + q)}h15`} stroke="#9c4716" strokeWidth={5} strokeLinecap="round" />)}</g>; })()}
      <ellipse cx={f1(bx)} cy={958} rx={84} ry={15} fill="#5c1a24" opacity={0.45} /><g transform={`translate(${f1(bx)} 880) rotate(${f1((bx - 905) * 0.72)})`}><rect x={-17} y={-96} width={34} height={26} rx={5} fill="#f2c04a" stroke="#8a5a14" strokeWidth={6} /><path d="M-9 -96C-12 -118 12 -118 9 -96" stroke="#8a5a14" strokeWidth={6} fill="none" /><circle r={76} fill="#e2303c" stroke="#7d1322" strokeWidth={9} /><path d="M-74 -14Q0 20 74 -14M-72 20Q0 54 72 20" stroke="#ffe9a8" strokeWidth={9} fill="none" />{ar(5, (i) => <path key={i} d={star(-44 + i * 22, 20 + Math.sin(i / 4 * 3.14) * 13 - 12, 10, 5, 0.5)} fill="#fff" />)}</g><path d={`M${f1(bx - 44)} 846A56 56 0 0 1 ${f1(bx - 12)} 824`} stroke="#fff" strokeWidth={12} strokeLinecap="round" fill="none" opacity={0.85} />
      {hit > 0.15 && ar(4, (i) => { const a = Math.PI * (0.8 + i * 0.17); return <path key={i} d={`M${f1(940 + Math.cos(a) * 60)} ${f1(800 + Math.sin(a) * 60)}l${f1(Math.cos(a) * 44 * hit)} ${f1(Math.sin(a) * 44 * hit)}`} stroke="#9c4716" strokeWidth={8} strokeLinecap="round" opacity={f1(hit)} />; })}
    </Svg>
  );
};
