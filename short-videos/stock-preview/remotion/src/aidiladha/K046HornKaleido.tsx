import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Kaleidoskop tanduk: dua belas baji cermin; tanduk berlingkar, bulu dan manik meluncur dan bertukar bentuk di dalam baji. */
type Pt = [number, number];
const f1 = (n: number) => n.toFixed(1);
/** Lengkung licin (Catmull-Rom) melalui titik. */
const curve = (p: Pt[], closed = true) => {
  const n = p.length, g = (i: number) => (closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
    d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`;
  }
  return closed ? d + 'Z' : d;
};
/** Tiub berlainan tebal sepanjang titik (kaki, leher, tanduk, ekor). */
const tube = (p: Pt[], w: number[]) => {
  const l: Pt[] = [], r: Pt[] = [];
  p.forEach(([x, y], i) => {
    const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], q = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const nx = (-(b[1] - a[1]) / q) * w[i] / 2, ny = ((b[0] - a[0]) / q) * w[i] / 2;
    l.push([x + nx, y + ny]); r.unshift([x - nx, y - ny]);
  });
  return curve([...l, ...r]);
};
const N = 12, IV = '#f6e8cc', BR = '#8a5a34', DK = '#2e1b14', TL = '#17807e', DT = '#0b4448', GD = '#e0a848', RS = '#b8483a';
const horn = (x: number, y: number, r0: number, a0: number, k: number, w: number, n = 16): {d: string; r: string[]} => { const P = Array.from({length: n}, (_, i): Pt => { const a = a0 + i * 0.4, r = r0 * (1 - (i / n) * k); return [x + Math.cos(a) * r, y + Math.sin(a) * r]; }), Wd = P.map((_, i) => w * (1 - (i / n) * 0.93)); return {d: tube(P, Wd), r: P.slice(0, -2).flatMap((_, i) => [0, 0.5].map((h) => { const a = a0 + (i + h) * 0.4, r = r0 * (1 - ((i + h) / n) * k), q = w * (1 - ((i + h) / n) * 0.93) * 0.47; return `M${f1(x + Math.cos(a) * (r - q))} ${f1(y + Math.sin(a) * (r - q))}Q${f1(x + Math.cos(a + 0.12) * r)} ${f1(y + Math.sin(a + 0.12) * r)} ${f1(x + Math.cos(a) * (r + q))} ${f1(y + Math.sin(a) * (r + q))}`; }))}; };
export const K046HornKaleido: React.FC = () => {
  const t = useT(), HR = [
    {h: horn(345 + wave(t, 1) * 46, wave(t, 1, 0.25) * 16, 66, 2.6 + wave(t, 1) * 1.1, 0.86, 40), f: IV, l: BR}, {h: horn(620 + wave(t, 1, 0.4) * 50, wave(t, 1, 0.1) * 26, 124, 3.6 + wave(t, 1, 0.3) * 1.2, 0.86, 70), f: '#c98f58', l: DK}, {h: horn(960 + wave(t, 1, 0.7) * 50, wave(t, 1, 0.6) * 40, 176, 1.2 - wave(t, 1, 0.5) * 0.8, 0.86, 92), f: GD, l: DK}, {h: horn(170 + wave(t, 2, 0.2) * 16, 30, 64, 4 + wave(t, 1, 0.2) * 1.2, 0.86, 34), f: GD, l: DK}];
  const half = Math.PI / N, wedge = `M0 0L1300 ${f1(-Math.tan(half) * 1300)}V${f1(Math.tan(half) * 1300)}Z`;
  const cell = (
    <g clipPath="url(#wg)">
      <path d={wedge} fill={DT} />
      {Array.from({length: 13}, (_, i) => { const u = (t + i / 13) % 1, r = 60 + u * 1240; return <path key={i} d={`M${f1(r)} -420Q${f1(r + 90 + wave(t, 1, i / 13) * 40)} 0 ${f1(r)} 420`} stroke={i % 2 ? TL : RS} strokeWidth={14 + u * 34} fill="none" opacity={Math.min(1, u * 6, (1 - u) * 6) * 0.8} />; })}
      {/* juntaian bulu */}
      {Array.from({length: 34}, (_, i) => { const x = 210 + i * 31, s = wave(t, 2, -i / 17) * 34; return <path key={i} d={`M${x} -330C${f1(x + s)} -200 ${f1(x + 40 - s)} -90 ${f1(x + 24 + s)} ${-40 + (i % 5) * 18}`} stroke={i % 3 ? IV : '#d3b98f'} strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.92} />; })}
      {HR.map((q, i) => <g key={i}><path d={q.h.d} fill={DK} transform="translate(9 12)" opacity={0.5} /><path d={q.h.d} fill={q.f} stroke={DK} strokeWidth={5} />{q.h.r.map((d, k) => <path key={k} d={d} stroke={q.l} strokeWidth={k % 2 ? 3 : 7} fill="none" strokeLinecap="round" opacity={0.85} />)}</g>)}
      {/* manik */}
      {Array.from({length: 9}, (_, i) => { const u = (t + i / 9) % 1, r = 90 + u * 1150, y = Math.sin(u * TAU * 2 + i) * r * 0.16, s = (12 + u * 26) * Math.min(1, u * 8, (1 - u) * 8); return <g key={i} transform={`translate(${f1(r)} ${f1(y)})`}><circle r={s} fill={[RS, GD, TL][i % 3]} stroke={DK} strokeWidth={4} /><circle cx={-s * 0.3} cy={-s * 0.3} r={s * 0.28} fill="#fff" opacity={0.8} /></g>; })}
      <path d={`M0 0L1300 ${f1(-Math.tan(half) * 1300)}M0 0L1300 ${f1(Math.tan(half) * 1300)}`} stroke={GD} strokeWidth={5} opacity={0.5} />
    </g>
  );
  return (
    <AbsoluteFill style={{background: DT}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><clipPath id="wg"><path d={`M-3 0L1300 ${f1(-Math.tan(half) * 1303)}V${f1(Math.tan(half) * 1303)}Z`} /></clipPath><g id="cell">{cell}</g><radialGradient id="ct"><stop offset="0" stopColor="#fffaf0" /><stop offset=".6" stopColor={IV} /><stop offset="1" stopColor="#d3b98f" /></radialGradient><radialGradient id="vg" gradientUnits="userSpaceOnUse" cx={960} cy={540} r={1130}><stop offset=".5" stopColor="#07211f" stopOpacity="0" /><stop offset="1" stopColor="#07211f" stopOpacity=".72" /></radialGradient></defs>
        <g transform={`translate(960 540) rotate(${(t * 60).toFixed(3)})`}>{Array.from({length: N}, (_, i) => <use key={i} href="#cell" transform={`rotate(${(i * 360) / N}) scale(1 ${i % 2 ? -1 : 1})`} />)}</g>
        <circle cx={960} cy={540} r={218} fill={DK} opacity={0.35} /><circle cx={960} cy={540} r={206} fill="url(#ct)" stroke={GD} strokeWidth={8} /><circle cx={960} cy={540} r={184} fill="none" stroke={BR} strokeWidth={3} strokeDasharray={`${(TAU * 184) / 72} ${(TAU * 184) / 72}`} transform={`rotate(${-t * 60} 960 540)`} />
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
