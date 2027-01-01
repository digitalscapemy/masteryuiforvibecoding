import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

/** simpul dan leher belon gergasi | tali bergulung berayun, kilauan bergerak | makro | dekat | makro gradient | merah pekat, hitam | kiri */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const many = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const star = (R: number, r = R * 0.45, n = 5) => pl(Array.from({length: n * 2}, (_, i) => { const a = (i / n) * Math.PI - Math.PI / 2, k = i % 2 ? r : R; return [Math.cos(a) * k, Math.sin(a) * k]; }));
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Lg: React.FC<{id: string; s: (string | number)[][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const Rg: React.FC<{id: string; s: (string | number)[][]; c?: number[]; u?: boolean}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</radialGradient>;


export const C0242KnotMacro: React.FC = () => {
  const t = useT();
const a = wave(t, 1) * 2.5, hx = wave(t, 1, 0.1) * 60;
  const K = 120, rb = Array.from({length: K}, (_, i) => { const u = i / (K - 1), ph = TAU * (u * 4.5 - t * 1); return {x: 1290 + wave(t, 1, -u * 0.3) * 40 * u + Math.sin(ph) * (26 + u * 82), y: 520 + u * 640, z: Math.cos(ph), u}; });
  const seg2 = (front: boolean) => rb.slice(0, -1).map((p, i) => { const q = rb[i + 1]; if (p.z > 0 !== front) return null; const w = 15 + p.u * 10, l = 0.5 + 0.5 * Math.sin(Math.atan2(q.y - p.y, q.x - p.x) * 2 + p.z); return <path key={i} d={`M${p.x} ${p.y - w}L${q.x + 1} ${q.y - w}L${q.x + 1} ${q.y + w}L${p.x} ${p.y + w}Z`} fill={front ? mix('#b87a1c', '#fff0b8', l * 0.85) : mix('#5e3608', '#a8701c', l)} />; });
  return <AbsoluteFill><Svg>
    <defs><Rg id="bg" c={[0.66, 0.5, 0.75]} s={[[0, '#5a1420'], [0.5, '#260810'], [1, '#0a0306']]} /><Rg id="bd" u c={[1130, -240, 1000]} s={[[0, '#ff8a80'], [0.3, '#ee2f3c'], [0.56, '#b60d22'], [0.72, '#6a0414'], [1, '#2c0108']]} /><Lg id="nk" a={[0, 0, 1, 0]} s={[[0, '#5c0410'], [0.3, '#f04a50'], [0.55, '#c0142a'], [1, '#4a020c']]} /></defs>
    <rect width={W} height={H} fill="url(#bg)" />{many(9, 3, (r) => [r() * W, r() * H, 60 + r() * 120, r()]).map((b, i) => <circle key={i} cx={b[0]} cy={b[1]} r={b[2]} fill="#ff6a5c" opacity={0.04 + 0.03 * wave(t, 2, b[3])} />)}
    {seg2(false)}{seg2(true)}
    <g transform={`rotate(${a} 1290 -400)`}><path d="M560 -600H2020C2060 -100 1760 130 1480 250C1380 296 1340 330 1330 388H1250C1240 330 1200 296 1100 250C820 130 520 -100 560 -600Z" fill="url(#bd)" />
      {Array.from({length: 13}, (_, i) => { const k = (i - 6) / 6; return <path key={i} d={`M${1290 + k * 34} 386C${1290 + k * 46} 320 ${1290 + k * 130} 270 ${1290 + k * 250} ${212 - Math.abs(k) * 50}`} stroke={i % 2 ? '#ff8a86' : '#4a020c'} strokeWidth={4} fill="none" opacity={0.34} />; })}
      <path d={`M${800 + wave(t, 1) * 12} -60C850 60 960 130 1080 176C980 110 900 20 870 -80Q830 -110 800 -60Z`} fill="#fff" opacity={0.6} /><path d={`M${1740 - wave(t, 1) * 12} 20C1660 110 1560 160 1470 200C1580 176 1700 110 1770 20Z`} fill="#ffb4ac" opacity={0.3} />
      <path d="M1232 392C1222 366 1358 366 1348 392C1372 410 1372 446 1344 460C1352 484 1228 484 1236 460C1208 446 1208 410 1232 392Z" fill="url(#nk)" /><path d="M1236 410Q1290 440 1346 408M1230 436Q1290 466 1350 434" stroke="#4a020c" strokeWidth={6} fill="none" opacity={0.7} /><path d="M1250 398Q1274 388 1300 390" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.7} />
      <path d="M1244 468H1336C1344 520 1372 548 1390 566Q1290 600 1190 566C1208 548 1236 520 1244 468Z" fill="url(#nk)" /><path d="M1190 566Q1290 600 1390 566Q1290 540 1190 566Z" fill="#3a0109" /><path d="M1262 480Q1254 530 1226 566M1290 480V582M1318 480Q1326 530 1354 566" stroke="#4a020c" strokeWidth={5} fill="none" opacity={0.5} />
      <path d="M1222 446Q1290 480 1358 446V478Q1290 512 1222 478Z" fill="#e0a838" /><path d="M1226 452Q1290 484 1354 452" stroke="#fff3c4" strokeWidth={6} fill="none" /></g>
    {many(20, 7, (r) => [940 + r() * 760, 300 + r() * 760, r(), 3 + r() * 5]).map((p, i) => <path key={i} d={star(p[3] * 3, p[3] * 0.5, 4)} transform={`translate(${p[0]} ${p[1]}) scale(${Math.max(0, wave(t, 2, p[2]))})`} fill="#ffe3a0" />)}
  </Svg></AbsoluteFill>;
};
