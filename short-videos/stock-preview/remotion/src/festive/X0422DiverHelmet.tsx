import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const mix = (a: string, b: string, k: number) => { const p = (c: string, i: number) => c.length < 5 ? parseInt(c[1 + i] + c[1 + i], 16) : parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lerp(p(a, i), p(b, i), clamp(k))).toString(16).padStart(2, '0')).join(''); };
const f1 = (n: number) => Math.round(n * 100) / 100;
const poly = (p: number[][], close = true) => 'M' + p.map((q) => f1(q[0]) + ' ' + f1(q[1])).join('L') + (close ? 'Z' : '');
/** Lengkung licin (Catmull-Rom) melalui titik. */
const sm = (p: number[][], close = false) => {
  const n = p.length, g = (i: number) => close ? p[(i + n) % n] : p[clamp(i, 0, n - 1)];
  let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (close ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`; }
  return d + (close ? 'Z' : '');
};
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
const Glow: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'g' + c.slice(1)}><stop offset="0" stopColor={c} stopOpacity="0.95" /><stop offset="0.18" stopColor={c} stopOpacity="0.55" /><stop offset="0.5" stopColor={c} stopOpacity="0.16" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#g${c.slice(1)})`} /></g>;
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

export const X0422DiverHelmet: React.FC = () => {
  const t = useT(), C = ['#ffd257', '#ff6f5e', '#7be0c9'];
  const cut = (d: string, f: string, k?: number) => <g key={k}><path d={d} fill="#07222c" opacity={0.3} transform="translate(9 11)" /><path d={d} fill={f} /></g>;
  const fish = (c: string, s: string) => <g>{cut('M-60 0C-30 -40 30 -40 64 0C30 40 -30 40 -60 0Z', c)}<path d={`M-52 0L-96 ${-30 + wave(t, 9) * 9}L-84 0L-96 ${30 + wave(t, 9) * 9}Z`} fill={s} /><path d="M-14 -28L2 -27L2 27L-14 28ZM20 -22L32 -18L32 18L20 22Z" fill={s} /><circle cx={44} cy={-6} r={7} fill="#fff" /><circle cx={46} cy={-6} r={4} fill="#07222c" /></g>;
  const k1 = mod(t), sw = (ph: number) => { const a = TAU * (t + ph), x = 1210 + Math.sin(a) * 620, y = 520 + Math.sin(a * 2) * 90; return {x, y, f: Math.cos(a) >= 0 ? 1 : -1, z: Math.cos(a)}; }, f1a = sw(0), f2a = sw(0.5);
  const rivets = (cx: number, cy: number, r: number, n: number) => ar(n, (i) => <circle key={i} cx={f1(cx + Math.cos(i * TAU / n) * r)} cy={f1(cy + Math.sin(i * TAU / n) * r)} r={10} fill="#ffe2a0" stroke="#7c4a1e" strokeWidth={4} />);
  return (
    <Svg bg="#0e6a78">
      {[['#118091', 180, 90], ['#0f7283', 390, 110], ['#0c6070', 600, 120]].map(([c, y, a]: any, i) => cut(sm(ar(14, (j) => [j * 160 - 80, y + Math.sin(j * 1.1 + i * 2) * a * 0.5 + wave(t, 1, j * 0.1 + i * 0.3) * 12])) + 'L2100 1120L-100 1120Z', c, i))}
      {[[90, 560, '#0a4f5c'], [1690, 480, '#0a4f5c'], [240, 420, '#0d5b68'], [1830, 620, '#0d5b68']].map(([x, h, c]: any, i) => cut(sm([...ar(8, (j) => [x - 40 + (j % 2) * 26 + wave(t, 1, j * 0.1 + i * 0.2) * j * 6, 1100 - (j / 7) * h]), ...ar(8, (j) => [x + 40 - ((7 - j) % 2) * 26 + wave(t, 1, (7 - j) * 0.1 + i * 0.2) * (7 - j) * 6, 1100 - ((7 - j) / 7) * h])], true), c, i))}
      {cut('M-20 930C300 880 640 950 960 905C1300 870 1600 930 1960 890V1120H-20Z', '#e8c98a')}{cut('M-20 1010C400 970 900 1030 1300 990C1600 965 1800 1010 1960 985V1120H-20Z', '#cf9f5c')}
      {[f1a, f2a].map((f, i) => f.z < 0 ? <T key={i} x={f.x} y={f.y} s={`${-1.05} 1.05`}>{fish(['#ff6f5e', '#ffd257'][i], ['#fff1d6', '#e2702f'][i])}</T> : null)}
      <g transform="rotate(-7 1210 640)">
        {cut('M930 900C920 850 960 820 1000 812H1420C1470 820 1504 850 1494 900C1480 960 1390 975 1210 975C1030 975 942 960 930 900Z', '#b06a2c')}<path d="M930 900C1030 940 1390 940 1494 900C1480 960 1390 975 1210 975C1030 975 942 960 930 900Z" fill="#7c4a1e" />{ar(9, (i) => <circle key={i} cx={972 + i * 60} cy={f1(902 + Math.sin(i / 8 * Math.PI) * 22)} r={13} fill="#ffe2a0" stroke="#7c4a1e" strokeWidth={4} />)}
        {cut('M1210 300C1420 300 1500 440 1500 590C1500 740 1450 830 1210 830C970 830 920 740 920 590C920 440 1000 300 1210 300Z', '#d98c3b')}<path d="M1210 300C1420 300 1500 440 1500 590C1500 740 1450 830 1210 830C1360 790 1430 720 1430 590C1430 450 1340 330 1210 300Z" fill="#a9622a" /><path d="M980 470C1000 400 1060 350 1130 336C1080 380 1040 430 1020 500Z" fill="#ffd58a" />
        {cut('M1160 300L1168 250H1252L1260 300Z', '#b06a2c')}{cut('M1140 250H1280V226H1140Z', '#ffd58a')}
        {[[948, 590, 62, 100], [1472, 590, 62, 100]].map(([x, y, a, b], i) => <g key={i}>{cut(`M${x - a} ${y}A${a} ${b} 0 1 0 ${x + a} ${y}A${a} ${b} 0 1 0 ${x - a} ${y}Z`, '#b06a2c')}<ellipse cx={x} cy={y} rx={a - 20} ry={b - 26} fill="#0b3b4a" />{[-20, 20].map((m) => <path key={m} d={`M${x + m} ${y - 60}V${y + 60}`} stroke="#ffd58a" strokeWidth={9} />)}</g>)}
        <circle cx={1210} cy={580} r={196} fill="#07222c" opacity={0.3} transform="translate(8 10)" /><circle cx={1210} cy={580} r={196} fill="#ffc46a" /><circle cx={1210} cy={580} r={150} fill="#0b3b4a" />
        <clipPath id="v"><circle cx={1210} cy={580} r={150} /></clipPath><g clipPath="url(#v)"><Glow x={1210} y={600} r={200} c="#ffcf6b" o={0.55 + 0.2 * wave(t, 2)} /><T x={1210} y={690}>{ar(5, (i) => <path key={i} d={sm(ar(5, (j) => [(i - 2) * 30 + wave(t, 2, j * 0.15 + i * 0.1) * j * 4, -j * 27]))} stroke={['#ff6f5e', '#7be0c9'][i % 2]} strokeWidth={15} strokeLinecap="round" fill="none" />)}</T><path d="M1060 530Q1210 620 1360 510" stroke="#fff1d6" strokeWidth={4} fill="none" />{ar(6, (i) => { const k = (i + 0.5) / 6, x = lerp(1060, 1360, k), y = 530 - 20 * k + 160 * k * (1 - k) * 1 + 8, on = 0.5 + 0.5 * wave(t, 3, i * 0.18); return <g key={i}><Glow x={x} y={y} r={56} c={C[i % 3]} o={on} /><path d={star(x, y + 6, 20, 5, 0.5)} fill={mix(C[i % 3], '#ffffff', on * 0.6)} /></g>; })}
          {(() => { const x = 1210 + wave(t, 1) * 90, d = Math.cos(TAU * t) >= 0 ? 1 : -1; return <T x={x} y={600 + wave(t, 2) * 14} s={`${d * 0.62} 0.62`}>{fish('#9be36b', '#2c8a5a')}</T>; })()}</g>
        <path d="M1090 520A140 140 0 0 1 1180 446" stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.6} />{rivets(1210, 580, 173, 12)}
        <Hat x={1216} y={232} s={1.5} r={4} w={wave(t, 1) * 5} />
      </g>
      {[[560, 950, '#ff6f5e', 1.1], [1660, 940, '#ff9e6b', 1]].map(([x, y, c, s]: any, i) => <T key={i} x={x} y={y} s={s}>{[-60, -24, 14, 52].map((a, j) => cut(`M${a * 0.4 - 10} 10C${a - 12} -40 ${a * 1.3 - 20} -90 ${a * 1.5 - 14} ${-130 - (j % 2) * 40}C${a * 1.5} ${-150 - (j % 2) * 40} ${a * 1.5 + 20} ${-136 - (j % 2) * 40} ${a * 1.4 + 14} -90C${a + 20} -40 ${a * 0.4 + 16} -10 ${a * 0.4 + 12} 10Z`, c, j))}</T>)}
      {cut(star(700, 1000, 46, 5, 0.5, -70), '#ffd257')}
      {[f1a, f2a].map((f, i) => f.z >= 0 ? <T key={i} x={f.x} y={f.y + 330} s="1.15 1.15">{fish(['#ff6f5e', '#ffd257'][i], ['#fff1d6', '#e2702f'][i])}</T> : null)}
      {ar(12, (i) => { const k = mod(k1 * 2 + i / 12); return <circle key={i} cx={f1(1236 + Math.sin(i * 2.1) * 30 + wave(t, 3, i * 0.2) * 14)} cy={f1(200 - k * 260)} r={f1(8 + (i % 4) * 6)} fill="none" stroke="#e5fbf5" strokeWidth={5} opacity={f1(0.9 * (1 - k))} />; })}
    </Svg>
  );
};
