import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = clamp((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const f1 = (n: number) => Math.round(n * 100) / 100;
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
const Lg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</linearGradient>;
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;
const Shade: React.FC<{x: number; y: number; w: number; h: number; o?: number}> = ({x, y, w, h, o = 1}) => <ellipse cx={x} cy={y} rx={w} ry={h} fill="url(#sd)" opacity={o} />;
const T: React.FC<{x?: number; y?: number; s?: number | string; r?: number; o?: number; children?: React.ReactNode}> = ({x = 0, y = 0, s, r, o, children}) => <g transform={`translate(${f1(x)} ${f1(y)})${r ? ` rotate(${Math.round(r * 100) / 100})` : ''}${s !== undefined ? ` scale(${s})` : ''}`} opacity={o}>{children}</g>;

export const X0447PangolinRoll: React.FC = () => {
  const t = useT(), C = ['#c8323f', '#2f7d5b', '#e0a93a', '#a3263a', '#3f9a72', '#f0c869'], roll = ss(0.14, 0.24, t) * (1 - ss(0.76, 0.86, t)), trav = ss(0.24, 0.5, t) - ss(0.5, 0.76, t), X = 1330 - trav * 760, ang = -trav * 760 / 190 * 57.3, br = wave(t, 3) * 4 * (1 - roll), st = 'url(#st)';
  const scale = (x: number, y: number, r: number, s: number, c: string, k: any) => <g key={k} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${f1(s * 100) / 100})`}><path d="M-34 -30C-40 10 -20 40 0 52C20 40 40 10 34 -30Z" fill="#2c1a1e" opacity={0.35} transform="translate(3 6)" /><path d="M-34 -30C-40 10 -20 40 0 52C20 40 40 10 34 -30Z" fill={c} /><path d="M-25 -24C-30 8 -14 32 0 41C14 32 30 8 25 -24" stroke="#fff3da" strokeWidth={3.4} strokeDasharray="7 6" fill="none" opacity={0.8} /></g>;
  const leafs = (s: number, n: number, y0: number, y1: number, o: number) => rng(s, n, (r, i) => <T key={i} x={r() * W} y={lerp(y0, y1, r())} r={r() * 360}><path d={leaf(54, 17)} fill={['#b4713a', '#8f5330', '#cf954a', '#6f7f45'][i % 4]} opacity={o} /><path d="M4 0H46" stroke="#f3dcb0" strokeWidth={2.4} strokeDasharray="6 5" opacity={0.7} /></T>);
  return (
    <Svg bg="#d8c8a4">
      <defs><pattern id="st" width={26} height={26} patternUnits="userSpaceOnUse"><path d="M3 5l7 3M15 12l6 -4M8 19l5 4M20 21l4 -3" stroke="#fff" strokeWidth={1.6} opacity={0.2} /></pattern><Lg id="bg" s={[[0, '#e9e0c2'], [1, '#b9c29a']]} /></defs><Full f="url(#bg)" />
      {[[140, 150], [470, 110], [820, 130], [1180, 110], [1540, 150], [1830, 120]].map(([x, w], i) => <g key={i}><path d={`M${x - w / 2} -20C${x - w / 2 + 12} 300 ${x - w / 2 + 4} 600 ${x - w / 2 - 30} 790H${x + w / 2 + 30}C${x + w / 2 - 6} 600 ${x + w / 2 - 14} 300 ${x + w / 2} -20Z`} fill={['#a9946c', '#b7a47c'][i % 2]} /><path d={`M${x - w / 2 + 14} -20C${x - w / 2 + 26} 300 ${x - w / 2 + 18} 600 ${x - w / 2 - 12} 780`} stroke="#f3e9cc" strokeWidth={4} strokeDasharray="14 11" fill="none" /></g>)}
      <path d="M0 720C160 640 300 700 420 740C640 660 860 700 1000 750C1260 670 1560 690 1920 730V1080H0Z" fill="#7f9560" /><path d="M0 738C160 658 300 718 420 758C640 678 860 718 1000 768C1260 688 1560 708 1920 748" stroke="#e7ecc4" strokeWidth={4} strokeDasharray="14 11" fill="none" /><path d="M0 850C500 820 1200 860 1920 835V1080H0Z" fill="#8a5f3c" /><Full f={st} />{leafs(5, 60, 860, 1070, 1)}
      {[[250, 850, 1], [1750, 870, 0.9], [620, 880, 0.6]].map(([x, y, s], i) => <T key={i} x={x} y={y} s={s}><path d="M-16 10V-70H16V10Z" fill="#f3e6cb" /><path d="M-78 -60C-76 -140 76 -140 78 -60Z" fill="#c8323f" /><path d="M-66 -68C-60 -124 60 -124 66 -68" stroke="#fff3da" strokeWidth={4} strokeDasharray="9 7" fill="none" />{[[-34, -88], [6, -104], [38, -82]].map(([a, b], j) => <circle key={j} cx={a} cy={b} r={10} fill="#fff3da" />)}</T>)}
      <Shade x={X} y={962} w={lerp(330, 200, roll)} h={28} />
      {roll < 0.5 ? <g transform={`translate(${f1(X)} ${f1(930)}) scale(${f1((1 - roll * 0.5) * 100) / 100} ${f1((1 + roll * 0.3) * 100) / 100}) rotate(${f1(-roll * 30)})`}>
        {[[-110, 0], [90, 0]].map(([x], i) => <g key={i}><path d={`M${x - 34} -70C${x - 40} -20 ${x - 36} 10 ${x - 40} 24H${x + 30}C${x + 36} 0 ${x + 36} -40 ${x + 36} -70Z`} fill="#c9a07a" />{[-26, -6, 14].map((u) => <path key={u} d={`M${x + u} 24l-9 12h15Z`} fill="#4a3026" />)}</g>)}
        <path d={`M170 -130C270 -110 330 -40 ${f1(430 + wave(t, 3) * 6)} ${f1(10 - roll * 120)}C330 30 230 20 150 -10Z`} fill="#a88058" /><path d={`M-190 -60C-200 -190 -60 -260 40 -240C140 -220 210 -150 200 -50C130 0 -130 0 -190 -60Z`} fill="#c9a07a" />
        {ar(5, (r) => ar(8, (i) => { const u = 0.03 + (i + (r % 2) * 0.5) / 8.2, a = Math.PI * (1 - u), R = 215 - r * 44; return r > 3 && (i < 1 || i > 6) ? null : scale(Math.cos(a) * R * 0.98 + 4, -40 - Math.sin(a) * (R - 8) - br * (1 - r * 0.2), (90 - (a * 180) / Math.PI) * 0.75 + 62, 0.94, C[(i + r * 2) % 6], r + '-' + i); })).reverse()}
        {ar(6, (i) => { const k = i / 6; return scale(lerp(190, 400, k), lerp(-96, 0, k) - roll * 110 * k, -62 + k * 20, lerp(0.86, 0.36, k), C[(i * 2 + 1) % 6], 't' + i); })}
        <g transform={`translate(${f1(-178 + roll * 60)} ${f1(-70 - br + roll * 50)}) rotate(${f1(wave(t, 2, 0.1) * 5 + roll * 60)})`}><path d="M40 -74C-20 -90 -80 -50 -170 10C-186 24 -176 38 -156 36C-80 40 -10 50 40 30Z" fill="#dcb48c" /><path d="M30 -64C-20 -76 -70 -42 -150 12" stroke="#fff3da" strokeWidth={3.4} strokeDasharray="8 7" fill="none" /><circle cx={-166} cy={22} r={10} fill="#3a2224" /><circle cx={-52} cy={-18} r={13} fill="#2a181c" /><circle cx={-56} cy={-23} r={4.5} fill="#fff" /><path d="M0 -40C20 -54 38 -36 28 -16C12 -10 -4 -22 0 -40Z" fill="#b98a62" /><ellipse cx={-70} cy={14} rx={17} ry={10} fill="#ec9a86" opacity={0.7} />{scale(36, -78, 70, 0.56, C[1], 'h1')}{scale(8, -84, 62, 0.48, C[2], 'h2')}</g>
      </g> : <g transform={`translate(${f1(X)} ${f1(772)}) rotate(${f1(ang)}) scale(${f1((0.86 + 0.14 * roll) * 100) / 100})`}><circle r={176} fill="#a88058" />{ar(3, (r) => ar([15, 11, 6][r], (i) => { const n = [15, 11, 6][r], a = ((i + (r % 2) * 0.5) / n) * TAU, R = [158, 104, 50][r]; return scale(Math.cos(a) * R, Math.sin(a) * R, (a * 180) / Math.PI - 90 + 18, [1, 0.96, 0.84][r], C[(i * (r + 1) + r) % 6], r + '-' + i); }))}<circle r={26} fill={C[2]} /><circle r={19} stroke="#fff3da" strokeWidth={3.4} strokeDasharray="7 6" fill="none" /></g>}
      {ar(10, (i) => { const v = Math.sin(Math.PI * clamp((t - 0.24) / 0.26)) + Math.sin(Math.PI * clamp((t - 0.5) / 0.26)), q = mod(t * 9 + i / 10), dir = t < 0.5 ? 1 : -1; return v > 0.05 ? <T key={i} x={X + dir * (60 + q * 260)} y={940 - Math.sin(Math.PI * q) * (40 + (i * 31) % 80)} r={q * 360} s={0.7} o={f1(v * (1 - q))}><path d={leaf(54, 17)} fill={['#b4713a', '#cf954a', '#6f7f45'][i % 3]} /></T> : null; })}{leafs(15, 22, 1010, 1075, 1)}
    </Svg>
  );
};
