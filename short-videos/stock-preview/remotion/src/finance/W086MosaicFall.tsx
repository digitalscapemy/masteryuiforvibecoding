import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Mozek purba: cakera syiling emas daripada tesera di dinding; tesera gugur dalam gelombang mendedahkan lepaan, kemudian kembali satu demi satu. */
const r = mulberry32(186), CX = 1260, CY = 540;
const RINGS = Array.from({length: 13}, (_, k) => ({R: 26 + k * 33, n: Math.max(5, Math.round((TAU * (26 + k * 33)) / 34))}));
const col = (k: number, u: number) => { const L = (a: string[]) => a[Math.floor(r() * a.length)], a = u * TAU; if (k === 12) return L(['#7a2f1c', '#8f3a22', '#6b2716']); if (k === 11 || k === 9) return L(['#1f4e6b', '#2a6484', '#183f58']); if (k === 10) return Math.floor(u * 40) % 2 ? L(['#f4d58a', '#ecc873']) : L(['#b5482a', '#a53f24']); const s = Math.cos(a * 5 + Math.PI / 2) * 1.5 + 4.4; if (k < s) return L(['#a8482a', '#b85533', '#94391f']); return L(['#e8b23c', '#f2c65a', '#d99a28', '#f7d67c']); };
const TS = RINGS.flatMap((q, k) => Array.from({length: q.n}, (_, i) => { const u = (i + (k % 2) * 0.5) / q.n, a = u * TAU, x = q.R * Math.cos(a), y = q.R * Math.sin(a); return {x, y, a: (a * 180) / Math.PI + (r() - 0.5) * 9, c: col(k, u), s: 25 + r() * 5, h: r(), s0: 0.08 + (0.5 - x / 900) * 0.2 + (0.5 - y / 900) * 0.06 + r() * 0.1, go: r() < 0.62, b0: 0.56 + r() * 0.26, vx: (r() - 0.5) * 210, w: (r() - 0.5) * 900}; }));
const BGT = (() => { const o: any[] = []; for (let j = 0; j < 30; j++) for (let i = 0; i < 53; i++) { const x = i * 37 + (j % 2) * 18 + (r() - 0.5) * 6, y = j * 37 + (r() - 0.5) * 6; if (Math.hypot(x - CX, y - CY) < 452) continue; const e = x < 26 || y < 26 || y > H - 40, v = r(); o.push({x, y, a: (r() - 0.5) * 12, c: e ? ['#1f4e6b', '#2a6484'][Math.floor(v * 2)] : ['#e9dcc0', '#dfcfae', '#efe5cf', '#d6c39d', '#e4d4b4'][Math.floor(v * 5)]}); } return o; })();
const BGP = Array.from(new Set(BGT.map((b) => b.c))).map((c) => ({c, d: BGT.filter((b) => b.c === c).map((b) => { const s = 16, q = (b.a * Math.PI) / 180, C = Math.cos(q) * s, Z = Math.sin(q) * s; return `M${(b.x - C + Z).toFixed(1)} ${(b.y - Z - C).toFixed(1)}L${(b.x + C + Z).toFixed(1)} ${(b.y + Z - C).toFixed(1)}L${(b.x + C - Z).toFixed(1)} ${(b.y + Z + C).toFixed(1)}L${(b.x - C - Z).toFixed(1)} ${(b.y - Z + C).toFixed(1)}Z`; }).join('')}));
const ez = (u: number) => { const v = Math.max(0, Math.min(1, u)); return v * v * (3 - 2 * v); };
export const W086MosaicFall: React.FC = () => {
  const t = useT(), sw = (a: number) => Math.max(0, wave(t, 1, -a)) ** 6;
  return (
    <AbsoluteFill style={{background: '#a89374'}}>
      <svg width={W} height={H}>
        <defs><linearGradient id="w86v" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff6dc" stopOpacity=".3" /><stop offset=".5" stopColor="#fff6dc" stopOpacity="0" /><stop offset="1" stopColor="#3a2410" stopOpacity=".42" /></linearGradient><radialGradient id="w86p"><stop offset="0" stopColor="#9a8465" /><stop offset="1" stopColor="#84704f" /></radialGradient></defs>
        {BGP.map((b) => <g key={b.c}><path d={b.d} fill="#6f5c40" transform="translate(2.5 3.5)" /><path d={b.d} fill={b.c} /></g>)}
        <circle cx={CX} cy={CY} r={444} fill="#5f4d34" /><circle cx={CX} cy={CY} r={440} fill="url(#w86p)" />
        {[[-150, -90, -40, 30], [60, -200, 130, -60], [-60, 160, 90, 230], [190, 40, 260, 150]].map((c, i) => <path key={i} d={`M${CX + c[0]} ${CY + c[1]}l${(c[2] - c[0]) * 0.4} ${(c[3] - c[1]) * 0.6}l${(c[2] - c[0]) * 0.2} ${-20}L${CX + c[2]} ${CY + c[3]}`} stroke="#5f4d34" strokeWidth={6} fill="none" strokeLinejoin="round" />)}
        {TS.map((q, i) => <rect key={i} x={-q.s / 2} y={-q.s / 2} width={q.s} height={q.s} rx={3} transform={`translate(${CX + q.x} ${CY + q.y}) rotate(${q.a})`} fill="#6f5b3e" opacity={0.5} />)}
        {TS.map((q, i) => {
          const f = q.go ? Math.max(0, (t - q.s0) / 0.2) : 0, b = q.go ? ez((t - q.b0) / 0.13) : 0; let x = q.x, y = q.y, a = q.a, s = 1, lift = 0;
          if (f > 0 && b === 0) { if (f > 1) return null; x += q.vx * f; y += 1150 * f * f + 20 * f; a += q.w * f; lift = f; }
          if (b > 0 && b < 1) { const k = 1 - b; x += q.vx * 0.4 * k; y -= 190 * k; a += q.w * 0.25 * k; s = 1 + 0.9 * k; lift = k; }
          const g = sw((q.x + q.y + 900) / 1800 * 0.8 + q.h * 0.1);
          return <g key={i} transform={`translate(${CX + x} ${CY + y}) rotate(${a}) scale(${s})`} opacity={b > 0 && b < 0.25 ? b * 4 : 1}><rect x={-q.s / 2 + 2 + 10 * lift} y={-q.s / 2 + 4 + 16 * lift} width={q.s} height={q.s} rx={3} fill="#3a2914" opacity={0.6 - 0.3 * lift} /><rect x={-q.s / 2} y={-q.s / 2} width={q.s} height={q.s} rx={3} fill={q.c} /><rect x={-q.s / 2} y={-q.s / 2} width={q.s} height={q.s * 0.34} rx={3} fill="#fff" opacity={0.16 + 0.6 * g} /></g>;
        })}
        <path d={'M' + Array.from({length: 40}, (_, i) => `${i * 50} ${1080 - 26 - 22 * Math.abs(Math.sin(i * 1.7)) - 60 * Math.exp(-(((i * 50 - CX) / 330) ** 2))}`).join('L') + 'L1960 1090H-10Z'} fill="#8a7352" />
        {Array.from({length: 44}, (_, i) => <rect key={i} x={-13} y={-13} width={26} height={26} rx={3} transform={`translate(${CX - 420 + (i * 97) % 850} ${1046 - (i % 4) * 13 - 24 * Math.exp(-((((i * 97) % 850 - 420) / 260) ** 2))}) rotate(${i * 41})`} fill={['#e8b23c', '#b85533', '#f2c65a', '#2a6484'][i % 4]} stroke="#5f4d34" strokeWidth={2.5} />)}
        {Array.from({length: 22}, (_, i) => { const u = (t * 2 + i * 0.317) % 1; return <circle key={i} cx={CX - 420 + (i * 83) % 860 + 26 * wave(t, 1, i * 0.1)} cy={560 + u * 470} r={3 + (i % 4) * 1.6} fill="#efe5cf" opacity={0.5 * Math.sin(u * Math.PI)} />; })}
        <rect width={W} height={H} fill="url(#w86v)" />
      </svg>
    </AbsoluteFill>
  );
};
