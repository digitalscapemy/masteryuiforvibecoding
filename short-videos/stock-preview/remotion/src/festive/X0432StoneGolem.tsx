import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const mix = (a: string, b: string, k: number) => { const p = (c: string, i: number) => c.length < 5 ? parseInt(c[1 + i] + c[1 + i], 16) : parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lerp(p(a, i), p(b, i), clamp(k))).toString(16).padStart(2, '0')).join(''); };
const f1 = (n: number) => Math.round(n * 100) / 100;
/** Lengkung licin (Catmull-Rom) melalui titik. */
const sm = (p: number[][], close = false) => {
  const n = p.length, g = (i: number) => close ? p[(i + n) % n] : p[clamp(i, 0, n - 1)];
  let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (close ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`; }
  return d + (close ? 'Z' : '');
};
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
const Lg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</linearGradient>;
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;
const Glow: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'g' + c.slice(1)}><stop offset="0" stopColor={c} stopOpacity="0.95" /><stop offset="0.18" stopColor={c} stopOpacity="0.55" /><stop offset="0.5" stopColor={c} stopOpacity="0.16" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#g${c.slice(1)})`} /></g>;
const Shade: React.FC<{x: number; y: number; w: number; h: number; o?: number}> = ({x, y, w, h, o = 1}) => <ellipse cx={x} cy={y} rx={w} ry={h} fill="url(#sd)" opacity={o} />;
/** n+1 titik tali melendut antara a dan b. */
const sag = (a: number[], b: number[], d: number, n: number) => ar(n + 1, (i) => { const k = i / n; return [lerp(a[0], b[0], k), lerp(a[1], b[1], k) + 4 * d * k * (1 - k)]; });
const T: React.FC<{x?: number; y?: number; s?: number | string; r?: number; o?: number; children?: React.ReactNode}> = ({x = 0, y = 0, s, r, o, children}) => <g transform={`translate(${f1(x)} ${f1(y)})${r ? ` rotate(${Math.round(r * 100) / 100})` : ''}${s !== undefined ? ` scale(${s})` : ''}`} opacity={o}>{children}</g>;

export const X0432StoneGolem: React.FC = () => {
  const t = useT(), b = wave(t, 1) * 11, bl = pulse(t, 0.36, 0.02) + pulse(t, 0.82, 0.02), C = ['#ffd75a', '#ff7a6b', '#7fe3c6', '#9cc4ff'];
  const rock = (d: string, c: string, s: number, x: number, y: number, r: number) => <g><path d={d} fill={c} /><clipPath id={'r' + s}><path d={d} /></clipPath><g clipPath={`url(#r${s})`}><path d={d} fill="url(#rk)" />{rng(s, 9, (q, i) => { const a = x + (q() - 0.5) * 2 * r, e = y + (q() - 0.5) * 2 * r; return <path key={i} d={`M${f1(a)} ${f1(e)}l${f1(14 + q() * 26)} ${f1(-8 + q() * 16)}l${f1(8 + q() * 20)} ${f1(10 + q() * 20)}`} stroke="#2e3440" strokeWidth={4} fill="none" opacity={0.28} strokeLinecap="round" />; })}{rng(s + 50, 12, (q, i) => <circle key={i} cx={f1(x + (q() - 0.5) * 2 * r)} cy={f1(y - r * 0.5 - q() * r * 0.7)} r={f1(10 + q() * 26)} fill={['#7ba653', '#5f8c46', '#96bd62'][i % 3]} opacity={0.85} />)}</g></g>;
  const tree = (x: number, y: number, s: number, c: string, k: number) => <T key={k} x={x} y={y} s={s}><path d="M-12 0V-60H12V0Z" fill="#3a2c34" /><path d={`M${f1(wave(t, 1, k * 0.13) * 6)} -330L90 -190H56L118 -90H76L140 0H-140L-76 -90H-118L-56 -190H-90Z`} fill={c} /></T>;
  return (
    <Svg>
      <defs><Lg id="sk" s={[[0, '#21455e'], [0.5, '#4f8a80'], [1, '#f3c98b']]} /><Lg id="rk" a={[0.15, 0, 0.8, 1]} s={[[0, '#fff4d8', 0.5], [0.4, '#fff4d8', 0], [0.6, '#1a2030', 0], [1, '#1a2030', 0.5]]} /></defs><Full f="url(#sk)" /><Glow x={480} y={480} r={620} c="#ffe3a1" />
      <path d="M0 620C260 430 520 520 760 600C1000 440 1400 400 1920 560V1080H0Z" fill="#5e9788" opacity={0.7} />{ar(15, (i) => tree(40 + i * 132, 730 + (i % 3) * 14, 0.85 + (i % 4) * 0.13, ['#3f7a6c', '#366b62'][i % 2], i))}<path d="M0 730C500 690 1200 740 1920 700V1080H0Z" fill="#4b8561" />{[[60, 900, 1.5], [1850, 880, 1.6], [330, 850, 1]].map(([x, y, s], i) => tree(x, y, s, '#22514c', i + 20))}
      <path d="M0 880C400 830 900 900 1300 860C1600 840 1800 860 1920 850V1080H0Z" fill="#3c6f4a" /><Shade x={1200} y={950} w={500} h={56} />
      <g transform={`translate(0 ${f1(-b * 0.5)})`}>
        {rock(`M960 560C${940 - b} 470 1060 410 1200 410C1350 410 1460 480 1450 590C1446 740 1400 860 1200 870C1010 862 970 720 960 560Z`, '#8a93a0', 1, 1200, 640, 250)}
        {rock(`M880 560C840 500 880 440 950 440C1020 436 1040 500 1020 570C1000 650 900 640 880 560Z`, '#9aa3ae', 2, 950, 530, 90)}{rock('M1390 560C1370 490 1400 436 1470 440C1540 446 1560 510 1530 580C1500 640 1410 640 1390 560Z', '#7b8492', 3, 1465, 530, 90)}
        {rock(`M840 690C830 620 900 590 950 620C990 650 980 760 950 820C920 860 850 850 842 790Z`, '#8a93a0', 4, 905, 720, 110)}{rock('M1450 620C1500 590 1570 620 1562 690C1560 760 1566 820 1530 850C1480 860 1450 820 1442 760Z', '#6f7886', 5, 1505, 720, 110)}
      </g>
      {rock('M1010 960C980 860 1060 800 1150 830C1210 860 1200 950 1180 970C1120 990 1040 990 1010 960Z', '#9aa3ae', 6, 1100, 900, 90)}{rock('M1220 970C1200 860 1270 800 1360 830C1430 860 1420 950 1390 968C1340 990 1260 990 1220 970Z', '#838c99', 7, 1310, 900, 90)}
      {rock('M850 830C870 790 990 790 1020 850C1030 900 960 930 900 916C850 900 836 870 850 830Z', '#a5adb7', 8, 935, 860, 70)}{rock('M1390 850C1420 800 1530 800 1556 850C1560 900 1500 930 1446 916C1400 904 1380 890 1390 850Z', '#8a93a0', 9, 1470, 860, 70)}
      <g transform={`translate(0 ${f1(-b)}) rotate(${f1(wave(t, 1, 0.2) * 1.6)} 1200 440)`}>
        {rock('M1010 330C1000 220 1090 150 1210 150C1330 150 1410 220 1400 330C1396 430 1320 470 1204 470C1090 470 1016 430 1010 330Z', '#a0a9b4', 10, 1205, 310, 180)}
        <path d="M1050 290C1090 262 1150 264 1180 290M1232 290C1264 264 1324 262 1360 290" stroke="#565f6c" strokeWidth={20} strokeLinecap="round" fill="none" />{[1116, 1296].map((x) => <g key={x}><ellipse cx={x} cy={324} rx={27} ry={f1(Math.max(3, 28 * (1 - bl)))} fill="#fff3b8" /><Glow x={x} y={324} r={80} c="#ffe28a" o={0.6 * (1 - bl)} /><circle cx={x - 5} cy={324} r={f1(13 * (1 - bl))} fill="#3a4048" /></g>)}<path d="M1176 340L1160 378H1244L1228 340Z" fill="#7b8492" /><path d="M1140 418Q1204 448 1270 416" stroke="#4a525e" strokeWidth={11} fill="none" strokeLinecap="round" />
        <g>{[[1130, 160, 0.9], [1200, 146, 1.2], [1290, 164, 0.8]].map(([x, y, s], i) => <T key={i} x={x} y={y} s={s} r={wave(t, 2, i * 0.2) * 5}><path d="M-7 6V-34H7V6Z" fill="#f5e6cf" /><path d="M-32 -30C-30 -64 30 -64 32 -30Z" fill="#e2503f" /><circle cx={-10} cy={-44} r={5} fill="#fff" /><circle cx={12} cy={-40} r={4} fill="#fff" /></T>)}</g>
      </g>
      <g transform={`translate(0 ${f1(-b * 0.5)})`}><path d="M1410 446C1420 486 1540 486 1552 446Z" fill="#7a5233" />{ar(12, (i) => <path key={i} d={`M${1404 + i * 12} ${446 + (i % 3) * 8}l${24} ${(i % 2 ? 12 : -10)}`} stroke={['#9c6d43', '#5e3d26'][i % 2]} strokeWidth={5} strokeLinecap="round" />)}
        {[0, 1].map((i) => { const h = Math.max(0, wave(t, 4, i * 0.5)) * 22 * (wave(t, 1, i * 0.4) > -0.2 ? 1 : 0.3), x = 1450 + i * 62; return <g key={i} transform={`translate(${x} ${f1(432 - h)}) scale(${i ? -1 : 1} 1)`}><path d="M-26 6C-32 -30 0 -40 20 -24C34 -10 26 16 4 18C-10 20 -22 16 -26 6Z" fill={['#e2503f', '#4f8fd0'][i]} /><path d="M10 -18L34 -12L12 -4Z" fill="#ffc34a" transform="translate(8 2)" /><circle cx={10} cy={-16} r={4.5} fill="#1d1d2a" /><path d="M-24 4L-46 -10L-40 10Z" fill={['#a8352c', '#2f66a3'][i]} /><path d="M-14 0C-6 -10 8 -6 8 4C0 14 -12 12 -14 0Z" fill={['#a8352c', '#2f66a3'][i]} /></g>; })}
        {[[[930, 486], [1470, 560], 130], [[966, 600], [1452, 700], 110]].map(([p, q, d]: any, j) => { const L = sag(p, q, d, 22); return <g key={j}><path d={sm(L)} stroke="#24422f" strokeWidth={6} fill="none" />{L.filter((_, i) => i % 2 === 1).map((e, i) => { const c = C[(i + j) % 4], on = 0.4 + 0.6 * Math.max(0, wave(t, 3, i * 0.27 + j * 0.4)); return <g key={i}><Glow x={e[0]} y={e[1] + 14} r={66} c={c} o={f1(on)} /><ellipse cx={f1(e[0])} cy={f1(e[1] + 14)} rx={11} ry={15} fill={mix(c, '#ffffff', on * 0.6)} /></g>; })}</g>; })}</g>
      {rng(7, 60, (r, i) => { const x = r() * W, y = 930 + r() * 130; return <path key={i} d={`M${f1(x)} ${f1(y + 20)}q${f1(wave(t, 2, x / 900) * 6 - 6)} -24 ${f1(-12 + wave(t, 2, x / 900) * 9)} -40M${f1(x)} ${f1(y + 20)}q4 -22 ${f1(12 + wave(t, 2, x / 900) * 9)} -34`} stroke={['#7fb265', '#5c9455'][i % 2]} strokeWidth={6} strokeLinecap="round" fill="none" />; })}
      {rng(9, 30, (r, i) => { const x = r() * W, y = 420 + r() * 560, p = r(); return <circle key={i} cx={f1(x + wave(t, 1, p) * 60)} cy={f1(y + wave(t, 2, p) * 26)} r={4.5} fill="#fff3a8" opacity={f1(0.5 + 0.5 * wave(t, 3, p * 7))} />; })}
    </Svg>
  );
};
