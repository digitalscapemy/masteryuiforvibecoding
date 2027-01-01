import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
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
const T: React.FC<{x?: number; y?: number; s?: number | string; r?: number; o?: number; children?: React.ReactNode}> = ({x = 0, y = 0, s, r, o, children}) => <g transform={`translate(${f1(x)} ${f1(y)})${r ? ` rotate(${Math.round(r * 100) / 100})` : ''}${s !== undefined ? ` scale(${s})` : ''}`} opacity={o}>{children}</g>;

export const X0443WalrusAccordion: React.FC = () => {
  const t = useT(), k = 0.5 + 0.5 * wave(t, 4), w = lerp(46, 170, k), b = Math.abs(wave(t, 4, 0.25)) * 9, tl = wave(t, 4) * 2.4, O = '#1f2a36';
  const note = (i: number) => { const q = mod(t * 2 + i / 7), x = 900 - q * 520 + Math.sin(i * 2.1) * 90, y = 560 - q * 400 + wave(t, 2, i * 0.2) * 20; return <T key={i} x={x} y={y} s={0.85 + (i % 3) * 0.25} r={wave(t, 2, i * 0.3) * 14} o={f1(Math.min(1, q * 8, (1 - q) * 4))}>{i % 2 ? <g><ellipse cx={-26} cy={30} rx={19} ry={13} fill={O} transform="rotate(-20 -26 30)" /><ellipse cx={34} cy={18} rx={19} ry={13} fill={O} transform="rotate(-20 34 18)" /><path d="M-9 26V-44L51 -58V12" stroke={O} strokeWidth={6} fill="none" /><path d="M-9 -44L51 -58V-40L-9 -26Z" fill={O} /></g> : <g><ellipse cx={0} cy={28} rx={20} ry={14} fill="#e0533a" transform="rotate(-20 0 28)" /><path d="M18 22V-52C24 -30 48 -30 44 -4" stroke="#e0533a" strokeWidth={6} fill="none" strokeLinecap="round" /></g>}</T>; };
  return (
    <Svg bg="#3aa6a0">
      <rect width={W} height={760} fill="#43b0a8" /><path d="M0 0H640L240 760H0Z" fill="#54bdb2" /><path d="M1180 0H1560L1900 760H1180Z" fill="#3aa098" />
      {rng(4, 30, (r, i) => { const x = r() * W, y = r() * 660, s = 12 + r() * 22, a = wave(t, 1 + (i % 3), r()); return <g key={i} stroke={['#f7e9c6', '#f2b63c'][i % 2]} strokeWidth={4} strokeLinecap="round" transform={`translate(${f1(x)} ${f1(y)}) rotate(${i * 23}) scale(${f1((0.8 + 0.25 * a) * 100) / 100})`}>{[0, 45, 90, 135].map((q, j) => <path key={q} d={`M0 ${-s * (j % 2 ? 0.6 : 1)}V${s * (j % 2 ? 0.6 : 1)}`} transform={`rotate(${q})`} />)}</g>; })}
      {[[180, 300], [420, 210], [1690, 330]].map(([x, h], i) => <g key={i}><path d={`M${x} ${760 - h}L${x + 110} 770H${x - 110}Z`} fill={['#1f7f7c', '#f2b63c', '#1f7f7c'][i]} /><path d={`M${x} ${760 - h}L${x + 110} 770H${x}Z`} fill={O} opacity={0.18} />{ar(3, (j) => <circle key={j} cx={x + (j % 2 ? -18 : 14)} cy={760 - h * 0.28 - j * h * 0.18} r={9} fill="#f7e9c6" />)}<path d={star(x, 752 - h, 22, 8, 0.35)} fill="#f7e9c6" /></g>)}
      <rect y={760} width={W} height={320} fill="#23706f" />{ar(20, (i) => <path key={i} d={`M${f1(mod(i * 211 + wave(t, 1, i * 0.1) * 30, W))} ${790 + (i * 53) % 260}h${60 + (i * 37) % 110}`} stroke="#5fc0b6" strokeWidth={6} strokeLinecap="round" opacity={0.6} />)}
      <g transform={`translate(0 ${f1(wave(t, 1) * 6)})`}><path d="M780 900L860 850H1700L1800 890L1740 950H840Z" fill="#fdf7e6" /><path d="M780 900L840 950H1740L1800 890L1770 990L1600 1020H960L820 990Z" fill="#a9d9d4" /><path d="M960 1020L1000 950M1300 1020L1280 950M1600 1020L1560 950" stroke="#7fbfba" strokeWidth={6} />
        <ellipse cx={1280} cy={884} rx={360} ry={24} fill={O} opacity={0.18} />
        <path d="M1500 850C1600 860 1680 830 1700 780C1720 740 1770 730 1790 760C1760 770 1760 790 1780 820C1750 810 1730 820 1720 840C1690 890 1580 900 1480 890Z" fill="#7a4c3a" />
        <g transform={`translate(0 ${f1(-b * 0.4)})`}><path d="M1010 880C980 640 1040 420 1230 380C1440 360 1560 560 1570 760C1574 840 1540 884 1480 884Z" fill="#9c6248" /><path d="M1300 380C1470 400 1560 580 1570 760C1574 840 1540 884 1480 884H1380C1480 760 1440 480 1300 380Z" fill="#7a4c3a" />{ar(7, (i) => <path key={i} d={`M${1420 + (i % 3) * 36} ${560 + i * 36}q14 -12 28 0`} stroke="#5c3527" strokeWidth={6} fill="none" strokeLinecap="round" />)}<path d="M1000 884C960 880 950 850 990 840C1050 836 1100 850 1110 884ZM1290 884C1280 850 1330 836 1390 842C1430 850 1420 884 1390 884Z" fill="#7a4c3a" />
          <g transform={`translate(1190 690) rotate(${f1(-6 + tl)})`}>
            {(() => { const n = 9, xs = ar(n + 1, (i) => lerp(-w, w, i / n)); return <g>{ar(n, (i) => <g key={i}><path d={poly([[xs[i], -112 + (i % 2 ? 9 : 0) - Math.sin((i / n) * Math.PI) * 26 * k], [xs[i + 1], -112 + (i % 2 ? 0 : 9) - Math.sin(((i + 1) / n) * Math.PI) * 26 * k], [xs[i + 1], 112 - (i % 2 ? 0 : 9) - Math.sin(((i + 1) / n) * Math.PI) * 10 * k], [xs[i], 112 - (i % 2 ? 9 : 0) - Math.sin((i / n) * Math.PI) * 10 * k]])} fill={i % 2 ? '#f7e9c6' : '#e0533a'} /></g>)}</g>; })()}
            <g transform={`translate(${f1(-w - 46)} 0) rotate(${f1(-k * 7)})`}><rect x={-46} y={-132} width={94} height={264} rx={20} fill="#c43b2c" /><rect x={-30} y={-112} width={30} height={224} rx={6} fill="#fdf7e6" />{ar(8, (i) => <path key={i} d={`M-30 ${-84 + i * 28}H0`} stroke={O} strokeWidth={4} />)}{[0, 1, 3, 4, 5].map((i) => <rect key={i} x={-18} y={-94 + i * 28} width={18} height={17} fill={O} />)}<circle cx={24} cy={-76} r={9} fill="#f2b63c" /><circle cx={24} cy={76} r={9} fill="#f2b63c" /></g>
            <g transform={`translate(${f1(w + 46)} 0) rotate(${f1(k * 7)})`}><rect x={-48} y={-132} width={94} height={264} rx={20} fill="#c43b2c" />{ar(15, (i) => <circle key={i} cx={-20 + (i % 3) * 20} cy={-88 + Math.floor(i / 3) * 44} r={7} fill="#f7e9c6" />)}</g>
            <path d={`M${f1(-w - 190)} -50C${f1(-w - 150)} 30 ${f1(-w - 110)} 70 ${f1(-w - 40)} 50C${f1(-w - 20)} 30 ${f1(-w - 30)} -10 ${f1(-w - 60)} -10C${f1(-w - 90)} -10 ${f1(-w - 100)} -60 ${f1(-w - 110)} -110Z`} fill="#9c6248" stroke="#7a4c3a" strokeWidth={4} /><path d={`M${f1(w + 210)} -90C${f1(w + 190)} 20 ${f1(w + 130)} 80 ${f1(w + 50)} 56C${f1(w + 30)} 36 ${f1(w + 40)} -8 ${f1(w + 70)} -8C${f1(w + 100)} -10 ${f1(w + 120)} -70 ${f1(w + 130)} -130Z`} fill="#8a543e" stroke="#5c3527" strokeWidth={4} /></g>
          <g transform={`translate(0 ${f1(-b)}) rotate(${f1(tl * 1.6)} 1200 480)`}><path d="M1060 400C1060 290 1130 240 1210 240C1300 240 1370 300 1370 400C1370 470 1300 510 1214 510C1130 510 1060 470 1060 400Z" fill="#9c6248" />{[1140, 1276].map((x) => <path key={x} d={`M${x - 20} 356q20 -24 40 0`} stroke={O} strokeWidth={9} fill="none" strokeLinecap="round" />)}<path d="M1156 480L1148 600L1184 500ZM1274 480L1282 600L1246 500Z" fill="#fdf7e6" /><path d="M1214 404C1150 380 1094 410 1100 456C1106 500 1180 506 1214 474C1248 506 1324 500 1330 456C1336 410 1280 380 1214 404Z" fill="#d9a787" />{[-1, 1].map((s) => ar(7, (i) => <circle key={s + '' + i} cx={1214 + s * (36 + (i % 4) * 20)} cy={430 + Math.floor(i / 4) * 24} r={4.5} fill={O} />))}{[-1, 1].map((s) => ar(4, (i) => <path key={s + '' + i} d={`M${1214 + s * (60 + i * 15)} ${470 + i * 2}q${s * (20 + i * 9)} 26 ${s * (16 + i * 20)} ${54 - i * 9}`} stroke="#fdf7e6" strokeWidth={4} fill="none" strokeLinecap="round" />))}<ellipse cx={1214} cy={396} rx={25} ry={16} fill={O} /><Hat x={1214} y={272} s={1.7} r={2} w={tl * 3} /></g>
        </g></g>
      {ar(7, note)}
    </Svg>
  );
};
