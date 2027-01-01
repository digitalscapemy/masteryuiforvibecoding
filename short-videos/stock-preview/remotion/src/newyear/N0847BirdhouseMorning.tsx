import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

/** burung menjenguk dari rumah burung: burung keluar masuk, daun bergoyang. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const md = (a: number, b = 1) => ((a % b) + b) % b;
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

export const N0847BirdhouseMorning: React.FC = () => {
  const t = useT();
const k = md(t + 0.5), pk = ss(0.06, 0.16, k) * (1 - ss(0.86, 0.95, k)), lk = ss(0.24, 0.3, k) * (1 - ss(0.42, 0.48, k)) - ss(0.5, 0.56, k) * (1 - ss(0.7, 0.76, k)), bl = pulse(k, 0.2, 0.014) + pulse(k, 0.46, 0.014) + pulse(k, 0.64, 0.014), ch = (pulse(k, 0.3, 0.02) + pulse(k, 0.36, 0.02) + pulse(k, 0.58, 0.02));
  return (
    <AbsoluteFill style={{background: '#c6d2ca'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="s" s="#a9bbb3 #c9d6cd:0.5 #e8e2d2" /><LG id="m" s="#dfe6dd@0 #dfe6dd@0.9:0.5 #dfe6dd@0" a={90} /><LG id="w" s="#c23a2e #8f2419" a={20} /><LG id="r" s="#6b7a78 #3f4c4b" a={60} /><LG id="t" s="#5b4a3c #7a6552:0.4 #3f3228" a={0} /></defs><rect {...R(W, H)} fill="url(#s)" />
{[[0.25, '#b3c3ba', 26, 0.3], [0.4, '#9fb2a8', 20, 0.6], [0.6, '#869c91', 15, 1]].map(([h, c, n, p], j) => <g key={j}><g transform={`translate(${13 * (p as number) * wave(t, 1)} 0)`}>{rep(n as number, (i) => { const x = (i + 0.3) * 2000 / (n as number) - 40, w = 13 + j * 12 + (i * 7) % 9; return <g key={i}><path d={`M${x - w / 2} 1080L${x - w * 0.3} -10H${x + w * 0.3}L${x + w / 2} 1080Z`} fill={c as string} />{rep(3, (q) => <path key={q} d={`M${x} ${130 + q * 210 + (i * 61) % 120}L${x + (q % 2 ? 1 : -1) * (70 + j * 30)} ${60 + q * 210 + (i * 61) % 120}`} stroke={c as string} strokeWidth={4 + j * 2} />)}</g>; })}</g><rect x={-200} y={300 + j * 200 + 15 * wave(t, 1, j * 0.3)} width={2400} height={330} fill="url(#m)" opacity={0.75} /></g>)}
<path d="M1160 1080L1180 -20H1330L1370 1080Z" fill="url(#t)" />{rep(16, (i) => <path key={i} d={`M${1190 + (i % 4) * 38} ${i * 70 - 20}c9 30 -9 50 3 90`} stroke="#2f251d" strokeWidth={6} fill="none" opacity={0.55} />)}<path d="M1330 250C1480 210 1640 200 1960 120V160C1660 240 1490 260 1340 320Z" fill="url(#t)" />{[[1540, 208], [1680, 184], [1830, 150]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${4 * wave(t, 2, i * 0.2)})`}><path d="M0 0C20 -40 30 -70 60 -96M0 0C10 40 6 70 20 104" stroke="#4a3a2e" strokeWidth={8} fill="none" />{[[60, -96], [34, -56], [20, 104], [9, 60]].map(([a, b], q) => <ellipse key={q} cx={a} cy={b} rx={19} ry={11} fill="#7f9a6a" transform={`rotate(${q * 40} ${a} ${b})`} />)}</g>)}
<path d="M0 1000C400 950 900 1010 1920 970V1080H0Z" fill="#6b8075" />
<g transform={`translate(840 560) rotate(${0.7 * wave(t, 1)} 300 0)`}><path d="M230 -40H360V10H230Z" fill="#4a3a2e" /><path d="M-214 -110L0 -260L214 -110V290H-214Z" fill="#3f4c4b" opacity={0.3} transform="translate(22 26)" /><path d="M-200 -130L0 -270L200 -130V290H-200Z" fill="url(#w)" />{rep(7, (i) => <path key={i} d={`M-200 ${-90 + i * 56}H200`} stroke="#6f1a12" strokeWidth={5} opacity={0.6} />)}<path d="M200 -130V290L232 262V-120Z" fill="#6f1a12" /><path d="M-264 -96L0 -292L264 -96L238 -62L0 -236L-238 -62Z" fill="url(#r)" /><path d="M-264 -96L0 -292L264 -96" stroke="#a9b8b4" strokeWidth={8} fill="none" opacity={0.7} strokeLinejoin="round" /><path d="M-216 286H244V316H-226Z" fill="#8a7460" />
<circle cy={40} r={104} fill="#f2e6cf" /><circle cy={40} r={86} fill="#1f1512" /><clipPath id="d"><circle cy={40} r={86} /></clipPath>
<g clipPath="url(#d)"><g transform={`translate(${lk * 15} ${150 - 96 * pk}) scale(1.06)`}><path d="M-84 120C-96 20 -66 -56 0 -60C66 -56 96 20 84 120Z" fill="#4f7fa8" /><path d="M-60 120C-64 50 -40 16 0 16C40 16 64 50 60 120Z" fill="#e8884a" /><path d="M-66 -6C-60 -56 60 -56 66 -6C60 -26 30 -30 0 -30S-60 -26 -66 -6Z" fill="#3a6690" /><g transform={`translate(${lk * 13} 0)`}><circle cx={-32} cy={-8} r={20} fill="#fff3e0" /><circle cx={32} cy={-8} r={20} fill="#fff3e0" />{[-30, 34].map((x) => <g key={x} transform={`translate(${x + lk * 5} -7) scale(1 ${1 - 0.9 * Math.min(1, bl)})`}><circle r={12.5} fill="#1a1412" /><circle cx={-4} cy={-5} r={4} fill="#fff" /></g>)}<path d={`M-15 6L17 6L${1 + lk * 9} ${24}Z`} fill="#f2b02e" transform={`rotate(${-9 * ch} 0 6)`} /><path d={`M-11 11L13 11L${1 + lk * 7} ${24 + 10 * ch}Z`} fill="#c9821e" /></g></g></g>
<path d="M0 176V236" stroke="#8a7460" strokeWidth={19} strokeLinecap="round" /><circle cy={238} r={11} fill="#c9ad86" /></g>
{[0, 1, 2].map((i) => { const q = cl((k - 0.28 - i * 0.14) * 7); return <path key={i} d={`M${700 - i * 4} ${560 - i * 20}q-24 -10 -46 4M${696 - i * 4} ${590 - i * 6}q-24 4 -40 20`} stroke="#8f2419" strokeWidth={9} strokeLinecap="round" fill="none" opacity={Math.sin(Math.PI * q) * 0.85} />; })}{rep(12, (i) => { const q = md(t + i / 12); return <ellipse key={i} cx={(i * 197) % 1900 + 40 * wave(t, 1, i * 0.2)} cy={q * 1180 - 50} rx={9} ry={5} fill="#a9744a" opacity={0.7} transform={`rotate(${q * 720 + i * 40} ${(i * 197) % 1900} ${q * 1180 - 50})`} />; })}
      </svg>
    </AbsoluteFill>
  );
};
