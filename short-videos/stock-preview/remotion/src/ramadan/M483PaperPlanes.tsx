import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kapal terbang kertas membuat gelung di antara awan kertas berlapis di atas bandar kubah papercut. */
const cloud = (seed: number, n: number, w: number, h: number) => { const r = mulberry32(seed); let d = `M${-w} 0`, x = -w; for (let i = 0; i < n; i++) { const s = (w * 2) / n, p = Math.sin(((i + 0.5) / n) * Math.PI), y1 = i === n - 1 ? 0 : -h * Math.sin(((i + 1) / n) * Math.PI) * (0.75 + r() * 0.35), R = s * (0.62 + 0.12 * p); x += s; d += `A${R} ${R} 0 0 1 ${x.toFixed(1)} ${y1.toFixed(1)}`; } return d + 'Z'; };
const C1 = cloud(3, 6, 250, 90), C2 = cloud(8, 5, 180, 66), C3 = cloud(15, 7, 330, 110);
type P = {x: number; y: number; a: number; z: number};
/** Laluan tertutup dari luar kiri ke luar kanan, dengan satu gelung penuh. */
const L1 = (u: number): [number, number] => { const s = u * 1.25 - 0.125, lo = 0.36, hi = 0.62; const line = (q: number): [number, number] => [-60 + q * 2040, 800 - 230 * Math.sin(q * Math.PI * 0.9) - q * 130]; if (s < lo) return line(s / lo * 0.5); if (s > hi) return line(0.5 + (s - hi) / (1 - hi) * 0.5); const q = (s - lo) / (hi - lo), [cx, cy] = line(0.5), a = Math.PI / 2 - q * TAU; return [cx + Math.cos(a) * 165, cy - 165 + Math.sin(a) * 165]; };
const L2 = (u: number): [number, number] => { const s = u * 1.2 - 0.1; return [2020 - s * 2140, 250 + 90 * Math.sin(s * TAU * 1.5) + s * 60]; };
const at = (F: (u: number) => [number, number], u: number): P => { const [x, y] = F(u), [x1, y1] = F(u + 0.002), [x0, y0] = F(u - 0.002); return {x, y, a: Math.atan2(y1 - y0, x1 - x0), z: 0}; };
const TB = Array.from({length: 1201}, (_, i) => L1(i / 1200)), LEN = TB.reduce<number[]>((o, p, i) => { o.push(i ? o[i - 1] + Math.hypot(p[0] - TB[i - 1][0], p[1] - TB[i - 1][1]) : 0); return o; }, []);
const even = (v: number) => { const d = v * LEN[1200]; let a = 0, b = 1200; while (b - a > 1) { const m = (a + b) >> 1; LEN[m] < d ? (a = m) : (b = m); } return (a + (d - LEN[a]) / (LEN[b] - LEN[a] || 1)) / 1200; };
const Plane: React.FC<{c: string[]; roll: number}> = ({c, roll}) => <g><path d={`M96 0L-86 ${-58 - roll}L-52 -6Z`} fill={c[0]} /><path d="M96 0L-52 -6L-66 34Z" fill={c[2]} /><path d={`M96 0L-52 -6L-96 ${38 + roll}Z`} fill={c[1]} /><path d={`M96 0L-52 -6M96 0L-86 ${-58 - roll}`} stroke="#fff" strokeWidth={2.4} opacity={0.8} /></g>;
const WH = ['#ffffff', '#dbe9f2', '#a9c4d6'], CO = ['#ff9a7a', '#f0745a', '#bd4a3b'];

export const M483PaperPlanes: React.FC = () => {
  const t = useT(), u1 = even((t + 0.55) % 1), p1 = at(L1, u1), u2 = (t + 0.2) % 1, p2 = at(L2, u2), u3 = (t + 0.7) % 1, p3 = at(L2, u3);
  const trail = (F: (u: number) => [number, number], f: (v: number) => number, v: number, len: number, n: number) => 'M' + Array.from({length: n}, (_, i) => { const q = F(f(Math.max(0, v - 0.03 - (i / n) * len))); return `${q[0].toFixed(1)} ${q[1].toFixed(1)}`; }).join('L');
  const dr = (x: number, k: number, p: number) => (((x + k * 2500 * t + p) % 2500) + 2500) % 2500 - 290;
  const sh = {opacity: 0.2, fill: '#1e4a6b'};
  const Cl: React.FC<{d: string; x: number; y: number; s: number; c: string}> = ({d, x, y, s, c}) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d={d} transform="translate(14 20)" {...sh} /><path d={d} fill={c} /><path d={d} fill="none" stroke="#fff" strokeWidth={3} opacity={0.7} /></g>;
  const city = (y: number, seed: number, c: string) => { const r = mulberry32(seed); let x = -40, d = `M-40 ${H}V${y}`; while (x < W + 40) { const w = 90 + r() * 90, k = Math.floor(r() * 3), h = 20 + r() * 60; if (k === 0) d += `V${y - h}h${w * 0.2}C${x + w * 0.12} ${y - h - w * 0.5} ${x + w * 0.42} ${y - h - w * 0.56} ${x + w * 0.5} ${y - h - w * 0.9}C${x + w * 0.58} ${y - h - w * 0.56} ${x + w * 0.88} ${y - h - w * 0.5} ${x + w * 0.8} ${y - h}H${x + w}V${y}`; else if (k === 1) d += `H${x + w * 0.4}V${y - 150 - h}L${x + w * 0.5} ${y - 205 - h}L${x + w * 0.6} ${y - 150 - h}V${y}H${x + w}`; else d += `V${y - h * 0.8}H${x + w}V${y}`; x += w; } return d + `V${H}Z`; };
  return (
    <AbsoluteFill style={{background: '#8fcbe6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#58acd6" /><stop offset=".6" stopColor="#a5d8ea" /><stop offset="1" stopColor="#e6f5f5" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#sk)" />
        {[620, 470, 330].map((r, i) => <g key={r}><circle cx={1500} cy={330} r={r} fill="#1e4a6b" opacity={0.06} transform="translate(8 14)" /><circle cx={1500} cy={330} r={r} fill="#fff" opacity={0.12 + i * 0.04} /></g>)}
        <g transform={`translate(1500 330) rotate(${3 * wave(t, 1)})`}><path d="M36 -180A184 184 0 1 0 176 98A150 150 0 1 1 36 -180Z" transform="translate(14 20)" {...sh} /><path d="M36 -180A184 184 0 1 0 176 98A150 150 0 1 1 36 -180Z" fill="#fff2c9" /></g>
        <Cl d={C2} x={dr(300, 1, 0)} y={250} s={0.8} c="#d6edf5" /><Cl d={C1} x={dr(1500, 1, 0)} y={560} s={0.7} c="#d6edf5" />
        {[p3].map((p, i) => <g key={i} transform={`translate(${p.x} ${p.y}) scale(.42)`}><g transform={`rotate(${(p.a * 180) / Math.PI})`}><g transform="scale(1 -1)"><Plane c={WH} roll={6 * wave(t, 4)} /></g></g></g>)}
        <path d={city(880, 5, '')} transform="translate(8 12)" {...sh} /><path d={city(880, 5, '')} fill="#7fb9cf" /><path d={city(960, 11, '')} transform="translate(10 -14)" {...sh} /><path d={city(960, 11, '')} fill="#4f97b5" />
        <Cl d={C3} x={dr(700, 1, 300)} y={800} s={0.85} c="#eef8fb" />
        <g fill="none" stroke="#fff" strokeWidth={5} strokeDasharray="4 18" strokeLinecap="round"><path d={trail(L1, even, (t + 0.55) % 1, 0.42, 120)} opacity={0.95} /><path d={trail(L2, (v) => v, u2, 0.2, 50)} opacity={0.6} /></g>
        <g transform={`translate(${p2.x} ${p2.y}) scale(.72)`}><g transform="translate(26 60)"><g transform={`rotate(${(p2.a * 180) / Math.PI}) scale(1 -1)`} opacity={0.16} style={{filter: 'brightness(0)'}}><Plane c={CO} roll={0} /></g></g><g transform={`rotate(${(p2.a * 180) / Math.PI}) scale(1 -1)`}><Plane c={CO} roll={8 * wave(t, 3)} /></g></g>
        <g transform={`translate(${p1.x} ${p1.y}) scale(1.25)`}><g transform="translate(34 70)"><g transform={`rotate(${(p1.a * 180) / Math.PI})`} opacity={0.16} style={{filter: 'brightness(0)'}}><Plane c={WH} roll={0} /></g></g><g transform={`rotate(${(p1.a * 180) / Math.PI})`}><Plane c={WH} roll={8 * wave(t, 3)} /></g></g>
        <Cl d={C3} x={260 + 40 * wave(t, 1)} y={1100} s={1.5} c="#ffffff" /><Cl d={C1} x={980 + 34 * wave(t, 1, 0.3)} y={1110} s={1.5} c="#f4fbfd" /><Cl d={C3} x={1680 + 44 * wave(t, 1, 0.6)} y={1100} s={1.45} c="#ffffff" />
      </svg>
    </AbsoluteFill>
  );
};
