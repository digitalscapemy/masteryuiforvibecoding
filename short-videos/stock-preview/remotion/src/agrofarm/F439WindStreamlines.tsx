import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pelan atas: garis angin mengalir membelok sekitar barisan pokok pelindung, tanaman di belakangnya terlindung. */
const r = mulberry32(439);
type T = {x: number; y: number; s: number; c: number; p: number};
const BELT: T[] = [];
for (const [x0, y0, x1, y1, n] of [[430, 170, 560, 620, 10], [900, 520, 1000, 960, 10]] as const) for (let i = 0; i < n; i++) for (let k = 0; k < 2; k++) { const u = (i + k * 0.5) / n; BELT.push({x: x0 + (x1 - x0) * u + k * 52 + (r() - 0.5) * 18, y: y0 + (y1 - y0) * u + (r() - 0.5) * 16, s: 32 + r() * 15, c: Math.floor(r() * 3), p: r()}); }
const OB = [[470, 300, 150], [535, 500, 140], [925, 640, 140], [985, 840, 150]];
const vel = (x: number, y: number) => { let u = 1, v = 0.05 * Math.sin(x / 330) + 0.05 * Math.sin(y / 170 + x / 600); for (const [ox, oy, R] of OB) { const dx = x - ox, dy = y - oy, q = dx * dx + dy * dy, k = (R * R) / Math.max(q, R * R * 0.75); u -= (k * (dx * dx - dy * dy)) / Math.max(q, 1) * 0.92; v -= (k * 2 * dx * dy) / Math.max(q, 1) * 0.92; } return [u, v]; };
const LINES = Array.from({length: 62}, (_, i) => { let x = -60, y = -120 + i * 21.6; const p: [number, number][] = [[x, y]]; let slow = 0; for (let n = 0; n < 420 && x < W + 60; n++) { const [u, v] = vel(x, y), l = Math.hypot(u, v) || 1; x += (u / l) * 7; y += (v / l) * 7; if (l < 0.6) slow++; p.push([x, y]); if (x < -100) break; } let d = `M${p[0][0]} ${p[0][1].toFixed(1)}`; for (let k = 3; k < p.length; k += 3) d += `L${p[k][0].toFixed(1)} ${p[k][1].toFixed(1)}`; const hit = p.some((q) => BELT.some((b) => Math.hypot(q[0] - b.x, q[1] - b.y) < b.s * 0.5)); return {d, hit, ph: r(), k: 2 + Math.floor(r() * 2), P: [300, 400][Math.floor(r() * 2)], c: Math.floor(r() * 4)}; });
const FIELD = [{p: '-20,-20 620,-20 470,240 330,560 -20,520', c: '#ecd9ac', a: 12, g: 26}, {p: '640,-20 1290,-20 1180,420 880,520 660,560 500,240', c: '#a8c48a', a: -68, g: 24}, {p: '1310,-20 1940,-20 1940,470 1200,420', c: '#e8c98a', a: 16, g: 30}, {p: '-20,545 330,585 640,600 860,560 760,1100 -20,1100', c: '#c9d79f', a: -8, g: 24}, {p: '885,545 1180,445 1290,1100 790,1100', c: '#dc9a6e', a: 74, g: 22}, {p: '1205,445 1940,495 1940,1100 1315,1100', c: '#93bba0', a: 4, g: 26}];
const crops = Array.from({length: 230}, () => ({x: 660 + r() * 480, y: 40 + r() * 440, p: r()})).filter((c) => c.x > 700 && c.x < 1190 && c.y < 420);

export const F439WindStreamlines: React.FC = () => {
  const t = useT(), G = ['#2f8f8c', '#5aaaa2', '#1f6f7a', '#fffaf0'];
  return (
    <AbsoluteFill style={{background: '#f3e8cc'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>{FIELD.map((f, i) => <clipPath key={i} id={`f${i}`}><polygon points={f.p} /></clipPath>)}
          <linearGradient id="fd" x1="0" y1="0" x2="1" y2="0"><stop offset="0.52" stopColor="#f7eed6" stopOpacity="0" /><stop offset="0.74" stopColor="#f7eed6" stopOpacity="0.72" /></linearGradient></defs>
        {FIELD.map((f, i) => <g key={i} clipPath={`url(#f${i})`}><polygon points={f.p} fill={f.c} /><g transform={`rotate(${f.a} 960 540)`}>{Array.from({length: Math.ceil(2700 / f.g)}, (_, k) => <g key={k}><path d={`M-500 ${-800 + k * f.g}H2500`} stroke="#5a4326" strokeOpacity={0.16} strokeWidth={f.g * 0.36} /><path d={`M-500 ${-800 + k * f.g - f.g * 0.3}H2500`} stroke="#fff" strokeOpacity={0.2} strokeWidth={2.4} strokeDasharray="14 9" /></g>)}</g><polygon points={f.p} fill="none" stroke="#6d5230" strokeOpacity={0.35} strokeWidth={12} /></g>)}
        <path d="M-20 532C300 570 600 590 870 540C1100 480 1190 430 1200 432C1500 450 1700 470 1940 482" stroke="#fbf3dc" strokeWidth={22} fill="none" /><path d="M1300 -20C1270 200 1200 380 1192 432C1220 640 1280 900 1302 1100" stroke="#fbf3dc" strokeWidth={22} fill="none" /><path d="M-20 532C300 570 600 590 870 540C1100 480 1190 430 1200 432C1500 450 1700 470 1940 482" stroke="#c9b083" strokeWidth={2.4} strokeDasharray="16 14" fill="none" />
        {crops.map((c, i) => <g key={i} transform={`translate(${c.x} ${c.y}) scale(${1 + 0.05 * wave(t, 2, c.p)}) rotate(${c.p * 90})`}>{[0, 60, 120].map((a) => <ellipse key={a} rx={11} ry={4} transform={`rotate(${a})`} fill={i % 2 ? '#4f8f4a' : '#6cab58'} />)}<circle r={3} fill="#c9e88a" /></g>)}
        <rect width={W} height={H} fill="url(#fd)" />
        {LINES.map((l, i) => l.hit ? null : <g key={i} fill="none" strokeLinecap="round"><path d={l.d} stroke={G[l.c]} strokeOpacity={0.24} strokeWidth={3} />{[[0.42, 3.4, 0.55], [0.26, 5.6, 0.75], [0.1, 8, 1]].map(([len, w, o], k) => <path key={k} d={l.d} stroke={G[l.c]} strokeOpacity={o} strokeWidth={w} strokeDasharray={`${l.P * len} ${l.P * (1 - len)}`} strokeDashoffset={-(t * l.k * 2 * l.P + l.ph * l.P) + l.P * len} />)}</g>)}
        {/* habuk tertahan di hadapan pelindung */}
        {OB.slice(0, 3).map(([x, y], k) => Array.from({length: 12}, (_, i) => { const p = (t * 2 + i / 12) % 1, a = Math.PI + (i % 2 ? 1 : -1) * (0.2 + p * 1.5), R = 150 + 30 * (i % 3) - 26 * p; return <circle key={`${k}${i}`} cx={x + Math.cos(a) * R - (1 - p) * 90} cy={y + Math.sin(a) * R} r={5 + (i % 3) * 3} fill="#c46a3c" opacity={0.6 * Math.sin(Math.PI * p)} />; }))}
        {BELT.map((b, i) => { const dx = 3 + 4 * wave(t, 3, -b.y / 900 + b.p * 0.2); return <g key={i} transform={`translate(${b.x} ${b.y})`}><ellipse cx={22} cy={20} rx={b.s * 1.12} ry={b.s * 1.02} fill="#2a2a18" opacity={0.36} /><g transform={`translate(${dx} 0)`}><path d={Array.from({length: 24}, (_, k) => { const a = (k / 24) * TAU, R = b.s * (1 + 0.11 * Math.sin(a * 6 + b.p * 9)); return `${k ? 'L' : 'M'}${(Math.cos(a) * R).toFixed(1)} ${(Math.sin(a) * R).toFixed(1)}`; }).join('') + 'Z'} fill={['#256b4a', '#2f7d52', '#1d5a44'][b.c]} strokeLinejoin="round" /><circle cx={-b.s * 0.18 + dx * 0.4} cy={-b.s * 0.2} r={b.s * 0.68} fill={['#3b8d5c', '#4a9d64', '#2f7a56'][b.c]} /><circle cx={-b.s * 0.3 + dx * 0.8} cy={-b.s * 0.34} r={b.s * 0.36} fill="#7cc07a" />{[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M${Math.cos(k * 1.3 + b.p * 6) * b.s * 0.7} ${Math.sin(k * 1.3 + b.p * 6) * b.s * 0.7}q5 -7 10 0`} stroke="#12402f" strokeOpacity={0.5} strokeWidth={3} fill="none" />)}</g></g>; })}
        {/* rumah ladang */}
        <g transform="translate(1245 610) rotate(12)"><path d="M-52 -34H60V44H-52Z" fill="#2a2a18" opacity={0.35} transform="translate(14 14)" /><path d="M-56 -38H56V0H-56Z" fill="#d9654a" /><path d="M-56 0H56V38H-56Z" fill="#a8432f" />{[-34, -12, 10, 32].map((x) => <path key={x} d={`M${x} -36V36`} stroke="#6d2417" strokeOpacity={0.4} strokeWidth={3} />)}<path d="M-56 0H56" stroke="#ffd0b0" strokeWidth={4} /></g>
      </svg>
    </AbsoluteFill>
  );
};
