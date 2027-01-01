import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = clamp((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const mod = (v: number, m = 1) => ((v % m) + m) % m;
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
const Glow: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'g' + c.slice(1)}><stop offset="0" stopColor={c} stopOpacity="0.95" /><stop offset="0.18" stopColor={c} stopOpacity="0.55" /><stop offset="0.5" stopColor={c} stopOpacity="0.16" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#g${c.slice(1)})`} /></g>;
const Shade: React.FC<{x: number; y: number; w: number; h: number; o?: number}> = ({x, y, w, h, o = 1}) => <ellipse cx={x} cy={y} rx={w} ry={h} fill="url(#sd)" opacity={o} />;

export const X0508PaperPanels: React.FC = () => {
  const t0 = useT(), t = Math.floor(t0 * 100 + 1e-6) / 100, j = (s: number, a: number) => (mulberry32(Math.floor(t * 100) * 31 + s)() - 0.5) * a, X = 720, N = 8, st = (i: number) => { const a = 0.04 + i * 0.065, b = 0.64 + i * 0.038; return ss(a, a + 0.055, t) * (1 - ss(b, b + 0.03, t)); }, Yt = 250, Yb = 800, Rw = 300;
  const px = (u: number) => X + Math.sin(u * Math.PI / 2) * Rw, bow = (u: number, v: number) => { const r = Math.pow(Math.sin(Math.PI * (0.14 + v * 0.72)), 0.55) * 1.07; return [X + Math.sin(u * Math.PI / 2) * Rw * r, lerp(Yt, Yb, v) + Math.cos(u * Math.PI / 2) * 30]; };
  const strip = (a: number, b: number) => sm([...ar(9, (i) => bow(a, i / 8)), ...ar(9, (i) => bow(b, 1 - i / 8))], true), lit = ss(0.57, 0.6, t) * (1 - ss(0.62, 0.64, t));
  return (
    <Svg bg="#c98f5c">
      <rect width={W} height={700} fill="#e9d3ae" />{ar(12, (i) => <path key={i} d={`M${i * 170} 0V700`} stroke="#d4b685" strokeWidth={6} />)}<path d="M0 690H1920V1080H0Z" fill="#b9794a" />{ar(6, (i) => <path key={i} d={`M0 ${716 + i * 66}C500 ${706 + i * 68} 1300 ${726 + i * 62} 1920 ${712 + i * 66}`} stroke="#94592f" strokeWidth={5} opacity={0.5} fill="none" />)}
      <g transform="translate(1500 300)"><path d="M-240 -150H240V150H-240Z" fill="#8a5630" /><path d="M-220 -130H220V130H-220Z" fill="#f7ecd4" />{[[-110, 0, 74], [90, 20, 54]].map(([x, y, r], i) => <g key={i}><ellipse cx={x} cy={y} rx={r} ry={r * 0.86} fill="none" stroke="#c8402a" strokeWidth={6} />{[-0.6, 0, 0.6].map((u) => <path key={u} d={`M${x + u * r * 0.5} ${y - r * 0.8}Q${x + u * r * 1.3} ${y} ${x + u * r * 0.5} ${y + r * 0.8}`} stroke="#c8402a" strokeWidth={4} fill="none" />)}<path d={`M${x} ${y + r * 0.86}v36`} stroke="#c8402a" strokeWidth={6} /></g>)}</g>
      <Shade x={X + 20} y={890} w={360} h={38} /><path d={`M${X - 130} 880L${X - 90} 820H${X + 90}L${X + 130} 880Z`} fill="#7a4a28" />
      {lit > 0 && <Glow x={X} y={530} r={640} c="#ffb04a" o={0.8 * lit} />}
      {ar(9, (i) => { const u = -1 + i * 0.25; return <path key={i} d={sm(ar(9, (q) => { const p = bow(u, q / 8); return [p[0], p[1] - 2 * Math.cos(u * Math.PI / 2) * 30]; }))} stroke="#a67c40" strokeWidth={7} fill="none" opacity={0.6} />; })}<ellipse cx={X} cy={525} rx={190} ry={210} fill="#fff3cf" opacity={0.35 + 0.5 * lit} />
      {ar(N, (i) => { const k = st(i), a = -1 + i * 0.25, b = a + 0.262, sd = 0.62 + 0.38 * Math.cos((a + 0.25) * 1.4); if (k <= 0.01) return null; const jx = j(i, 3), jy = j(i + 20, 3), ro = k < 1 ? (1 - k) * 34 : j(i + 40, 0.5), dx = (1 - k) * (560 - i * 30), dy = -(1 - k) * 90 + Math.sin(k * 3.14) * -70; return <g key={i} transform={`translate(${f1(dx + jx)} ${f1(dy + jy)}) rotate(${f1(ro)} ${f1(px(a + 0.12))} 530)`}>{k < 1 && <path d={strip(a, b)} fill="#3a140c" opacity={0.25} transform="translate(16 26)" />}<path d={strip(a, b)} fill={mix(mix('#8a1a1c', '#e2402e', sd), '#ff9a4a', lit * 0.45)} stroke="#7a1416" strokeWidth={2.5} />{rng(i + 60, 9, (r, q) => { const p = bow(lerp(a, b, 0.2 + r() * 0.6), 0.1 + r() * 0.8); return <path key={q} d={`M${f1(p[0])} ${f1(p[1])}l${f1(r() * 16 - 8)} ${f1(r() * 20)}`} stroke="#ffb0a0" strokeWidth={2.4} opacity={0.35} />; })}</g>; })}
      {ar(9, (i) => { const u = -1 + i * 0.25; return <path key={i} d={sm(ar(9, (q) => bow(u, q / 8)))} stroke="#dcb56c" strokeWidth={i % 8 ? 8 : 11} fill="none" />; })}
      <path d={`M${X - 150} ${Yt - 36}C${X - 150} ${Yt - 10} ${X + 150} ${Yt - 10} ${X + 150} ${Yt - 36}V${Yt + 22}C${X + 150} ${Yt + 54} ${X - 150} ${Yt + 54} ${X - 150} ${Yt + 22}Z`} fill="#c99a3c" /><ellipse cx={X} cy={Yt - 36} rx={150} ry={22} fill="#f0cc74" /><path d={`M${X - 150} ${Yb - 6}C${X - 150} ${Yb + 26} ${X + 150} ${Yb + 26} ${X + 150} ${Yb - 6}V${Yb + 30}C${X + 150} ${Yb + 60} ${X - 150} ${Yb + 60} ${X - 150} ${Yb + 30}Z`} fill="#c99a3c" />
      <g transform={`translate(${f1(j(80, 2))} ${f1(j(81, 2))})`}><path d="M1180 860L1420 800L1520 900L1270 970Z" fill="#3a140c" opacity={0.25} transform="translate(8 12)" />{ar(5, (i) => <path key={i} d={`M${1180 + i * 5} ${860 - i * 7}L${1420 + i * 4} ${800 - i * 7}L${1520 + i * 3} ${900 - i * 7}L${1270 + i * 4} ${970 - i * 7}Z`} fill={i % 2 ? '#d8392c' : '#b32822'} />)}</g>
      <g><ellipse cx={1690} cy={930} rx={110} ry={28} fill="#3a140c" opacity={0.25} /><path d="M1600 840V910C1600 950 1770 950 1770 910V840Z" fill="#e8e2d2" /><ellipse cx={1685} cy={840} rx={85} ry={24} fill="#fffdf2" /><ellipse cx={1685} cy={842} rx={68} ry={17} fill="#f3e6bf" /></g>
      {(() => { const q = mod(t / 0.065), on = t < 0.56, x = on ? lerp(1640, 1660, q) : 1650; return <g transform={`translate(${f1(x + j(90, 4))} ${f1(790 + (on ? Math.sin(q * 6.28) * 26 : 0) + j(91, 3))}) rotate(${f1(-24 + (on ? Math.sin(q * 6.28) * 8 : 0))})`}><path d="M-13 -260H13L16 -40H-16Z" fill="#b5713a" /><path d="M-22 -44H22V-6H-22Z" fill="#c9ccd2" /><path d="M-22 -6H22C26 30 14 56 4 74C-10 56 -26 30 -22 -6Z" fill="#4a2c1c" /><path d="M-8 40C-4 60 2 66 4 74C10 64 14 52 14 40Z" fill="#fff6d8" /></g>; })()}
    </Svg>
  );
};
