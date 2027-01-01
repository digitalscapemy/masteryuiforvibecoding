import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = clamp((v - a) / (b - a)); return k * k * (3 - 2 * k); };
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

export const X0440SlothStrand: React.FC = () => {
  const t = useT(), C = ['#ff5f57', '#ffd03c', '#43c7ff', '#ff8fd0', '#7be36b'], sw = wave(t, 1) * 6, d = 150 + wave(t, 1, 0.25) * 8, L = ar(33, (i) => { const k = i / 32, s = -60 + k * 2040; return [s, 150 + 4 * d * k * (1 - k) + 130 * Math.exp(-(((s - 1180) / 260) ** 2))]; }), at = (x: number) => L.reduce((a, b) => Math.abs(b[0] - x) < Math.abs(a[0] - x) ? b : a), bl = ss(0.5, 1, wave(t, 1, 0.1));
  const mon = (x: number, y: number, s: number, r: number, c: string, e: string, k: number) => <T key={k} x={x} y={y} s={s} r={r + wave(t, 1, k * 0.19) * 4}><path d="M0 0C-60 -40 -190 -70 -230 40C-250 130 -180 260 0 330C180 260 250 130 230 40C190 -70 60 -40 0 0Z" fill={c} />{[[70, 1], [130, 1], [190, 1], [70, -1], [130, -1], [190, -1]].map(([v, f], i) => <path key={i} d={`M${f * 90} ${v + 20}Q${f * 170} ${v + 4} ${f * 250} ${v + 30}L${f * 230} ${v + 52}Q${f * 160} ${v + 26} ${f * 90} ${v + 20}Z`} fill="#0d3d33" />)}<path d="M0 0V310" stroke={e} strokeWidth={7} />{[60, 120, 180, 240].map((v) => <path key={v} d={`M0 ${v}L${150 - v * 0.2} ${v - 26}M0 ${v}L${-150 + v * 0.2} ${v - 26}`} stroke={e} strokeWidth={4} />)}</T>;
  const sx = 1180, a1 = at(1050), a2 = at(1310), limb = (p: number[], q: number[], m: number[], c: string, w: number) => <g><path d={`M${p[0]} ${p[1]}Q${m[0]} ${m[1]} ${q[0]} ${q[1]}`} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" />{[-12, 2, 16].map((u) => <path key={u} d={`M${f1(q[0] + u)} ${f1(q[1] + 10)}C${f1(q[0] + u - 8)} ${f1(q[1] - 26)} ${f1(q[0] + u + 4)} ${f1(q[1] - 40)} ${f1(q[0] + u + 14)} ${f1(q[1] - 24)}`} stroke="#f3e2c0" strokeWidth={8} fill="none" strokeLinecap="round" />)}</g>;
  return (
    <Svg>
      <defs><Lg id="bg" s={[[0, '#7fd1a0'], [0.5, '#3a9a7c'], [1, '#14574c']]} /></defs><Full f="url(#bg)" /><Glow x={560} y={240} r={620} c="#fff6b8" o={0.7} />
      {[[190, 90], [520, 60], [900, 80], [1460, 70], [1760, 100]].map(([x, w], i) => <g key={i}><path d={`M${x - w / 2} -20C${x - w / 2 + 12} 400 ${x - w / 2 - 6} 800 ${x - w / 2 - 20} 1100H${x + w / 2 + 20}C${x + w / 2 + 6} 800 ${x + w / 2 - 12} 400 ${x + w / 2} -20Z`} fill="#2b7c69" opacity={0.75} /></g>)}{ar(7, (i) => <path key={i} d={sm(ar(7, (j) => [130 + i * 280 + wave(t, 1, j * 0.1 + i * 0.2) * j * 3, -20 + j * (50 + (i % 3) * 24)]))} stroke="#1c6454" strokeWidth={7} fill="none" />)}
      {mon(80, 700, 1.1, -32, '#1f7f63', '#5fc08f', 1)}{mon(1860, 640, 1.2, 36, '#1f7f63', '#5fc08f', 2)}{mon(420, 840, 0.9, 12, '#2a9a72', '#7fd6a0', 3)}{mon(1620, 860, 0.9, -14, '#2a9a72', '#7fd6a0', 4)}
      <path d={sm(L)} stroke="#123c34" strokeWidth={9} fill="none" />
      {L.filter((_, i) => i % 2 === 1).map((p, i) => { const c = C[i % 5], on = 0.35 + 0.65 * Math.max(0, wave(t, 2, i * 0.4)); return Math.abs(p[0] - 1050) < 40 || Math.abs(p[0] - 1310) < 40 ? null : <g key={i}><Glow x={p[0]} y={p[1] + 38} r={110} c={c} o={f1(on)} /><rect x={f1(p[0] - 9)} y={f1(p[1] - 2)} width={18} height={20} rx={4} fill="#123c34" /><path d={`M${f1(p[0] - 11)} ${f1(p[1] + 17)}C${f1(p[0] - 26)} ${f1(p[1] + 44)} ${f1(p[0] - 10)} ${f1(p[1] + 66)} ${f1(p[0])} ${f1(p[1] + 72)}C${f1(p[0] + 10)} ${f1(p[1] + 66)} ${f1(p[0] + 26)} ${f1(p[1] + 44)} ${f1(p[0] + 11)} ${f1(p[1] + 17)}Z`} fill={mix(c, '#ffffff', on * 0.3)} /><path d={`M${f1(p[0] - 9)} ${f1(p[1] + 34)}q-4 12 2 20`} stroke="#fff" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.8} /></g>; })}
      <g transform={`rotate(${f1(sw)} ${sx} ${f1(at(sx)[1])})`}>
        {limb([1130, 640], [a1[0] + 90, a1[1] + 30], [1090, 500], '#7a5a3e', 62)}{limb([1260, 660], [a2[0] + 60, a2[1] + 6], [1340, 520], '#7a5a3e', 62)}
        <path d="M1060 660C1050 560 1110 500 1200 500C1300 500 1350 570 1340 670C1330 790 1280 850 1196 850C1110 850 1068 780 1060 660Z" fill="#9a7550" /><path d="M1110 680C1106 610 1150 570 1200 570C1256 570 1296 616 1290 690C1284 770 1244 810 1196 810C1146 810 1114 760 1110 680Z" fill="#c9a878" />{ar(9, (i) => <path key={i} d={`M${1080 + i * 30} ${530 + Math.abs(i - 4) * 14}q6 20 -2 36`} stroke="#7a5a3e" strokeWidth={6} fill="none" strokeLinecap="round" />)}
        {limb([1090, 620], [a1[0], a1[1] + 2], [1010, 480], '#9a7550', 66)}{limb([1310, 620], [a2[0], a2[1] + 2], [1390, 470], '#9a7550', 66)}
        <g transform={`rotate(${f1(-8 + wave(t, 1, 0.3) * 7)} 1196 560)`}><path d="M1070 486C1066 400 1120 356 1196 356C1274 356 1330 400 1324 486C1320 560 1264 592 1196 592C1130 592 1074 560 1070 486Z" fill="#9a7550" /><path d="M1096 492C1094 430 1140 398 1196 398C1254 398 1300 430 1298 492C1294 548 1248 572 1196 572C1146 572 1100 548 1096 492Z" fill="#f1dfbd" /><path d="M1100 500C1120 458 1160 456 1176 478C1160 504 1130 520 1100 500ZM1294 500C1274 458 1234 456 1218 478C1234 504 1264 520 1294 500Z" fill="#6b4a34" />{[1148, 1246].map((x) => bl > 0.55 ? <path key={x} d={`M${x - 14} 480q14 12 28 0`} stroke="#1d1420" strokeWidth={6} fill="none" strokeLinecap="round" /> : <g key={x}><circle cx={x} cy={480} r={14} fill="#1d1420" /><circle cx={x + 4} cy={475} r={4.5} fill="#fff" /></g>)}<ellipse cx={1197} cy={508} rx={22} ry={15} fill="#3a2630" /><path d="M1150 532Q1197 566 1244 532" stroke="#6b4a34" strokeWidth={7} fill="none" strokeLinecap="round" /><Hat x={1200} y={380} s={1.7} r={-4} w={-sw} /></g>
      </g>
      {mon(-20, 940, 1.3, -50, '#0f5a4b', '#3f9a78', 5)}{mon(1960, 980, 1.3, 50, '#0f5a4b', '#3f9a78', 6)}{mon(960, 1010, 0.8, 6, '#0f5a4b', '#3f9a78', 7)}{mon(700, 1030, 0.9, -20, '#0f5a4b', '#3f9a78', 8)}
    </Svg>
  );
};
