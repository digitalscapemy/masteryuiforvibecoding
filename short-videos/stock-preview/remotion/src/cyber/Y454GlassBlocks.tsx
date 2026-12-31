import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Isometrik kaca: rantai blok bergerak satu langkah setiap pusingan; blok baru turun dan terkunci di hujung depan. */
const S = 118, I = (x: number, y: number, z = 0): [number, number] => [1250 + (x - y) * 0.866 * S, 700 + (x + y) * 0.5 * S - z * S];
const pp = (a: [number, number][]) => 'M' + a.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + 'Z';
const sm = (x: number) => { const c = Math.max(0, Math.min(1, x)); return c * c * (3 - 2 * c); }, GAP = 2.05, B = 1.3;
const HUE: [string, string, string][] = [['#cfe3ff', '#8fb6ff', '#6a92ef'], ['#e2d6ff', '#b59cff', '#8f74ec'], ['#c9f2ff', '#86d6f4', '#58b4de']];
const Cube: React.FC<{x: number; z: number; k: number; t: number; o: number; glow: number}> = ({x, z, k, t, o, glow}) => {
  const y = 0, c = HUE[((k % 3) + 3) % 3], v = (a: number, b: number, q: number) => I(x + a * B, y + b * B, z + q * B), r = mulberry32(((k % 6) + 6) % 6 * 31 + 7);
  const inner = Array.from({length: 9}, (_, i) => ({a: 0.22 + (i % 3) * 0.22, b: 0.22 + Math.floor(i / 3) * 0.22, h: 0.15 + r() * 0.5, p: r()}));
  return (
    <g opacity={o} strokeLinejoin="round">
      <path d={pp([v(0, 0, 0), v(1, 0, 0), v(1, 1, 0), v(0, 1, 0)])} fill={c[2]} opacity={0.35} /><path d={pp([v(0, 0, 0), v(0, 1, 0), v(0, 1, 1), v(0, 0, 1)])} fill={c[1]} opacity={0.22} stroke="#fff" strokeOpacity={0.5} strokeWidth={2} /><path d={pp([v(0, 0, 0), v(1, 0, 0), v(1, 0, 1), v(0, 0, 1)])} fill={c[1]} opacity={0.22} stroke="#fff" strokeOpacity={0.5} strokeWidth={2} />
      {inner.sort((m, n) => m.a + m.b - n.a - n.b).map((q, i) => { const h = q.h * (0.85 + 0.15 * wave(t, 2, q.p)), e = 0.15; return <g key={i}><path d={pp([v(q.a, q.b, h), v(q.a + e, q.b, h), v(q.a + e, q.b + e, h), v(q.a, q.b + e, h)])} fill="#fff" /><path d={pp([v(q.a, q.b + e, h), v(q.a + e, q.b + e, h), v(q.a + e, q.b + e, 0.04), v(q.a, q.b + e, 0.04)])} fill={c[1]} /><path d={pp([v(q.a + e, q.b, h), v(q.a + e, q.b + e, h), v(q.a + e, q.b + e, 0.04), v(q.a + e, q.b, 0.04)])} fill={c[2]} /></g>; })}
      <path d={pp([v(0, 1, 0), v(1, 1, 0), v(1, 1, 1), v(0, 1, 1)])} fill={c[1]} opacity={0.36} /><path d={pp([v(1, 0, 0), v(1, 1, 0), v(1, 1, 1), v(1, 0, 1)])} fill={c[2]} opacity={0.4} /><path d={pp([v(0, 0, 1), v(1, 0, 1), v(1, 1, 1), v(0, 1, 1)])} fill={c[0]} opacity={0.62} />
      <path d={pp([v(0.08, 1, 0.92), v(0.3, 1, 0.92), v(0.12, 1, 0.1), v(0.08, 1, 0.1)])} fill="#fff" opacity={0.42} /><path d={pp([v(1, 0.7, 0.92), v(1, 0.9, 0.92), v(1, 0.9, 0.3), v(1, 0.8, 0.2)])} fill="#fff" opacity={0.28} />
      <path d={`${pp([v(0, 1, 0), v(1, 1, 0), v(1, 1, 1), v(0, 1, 1)])}${pp([v(1, 0, 0), v(1, 1, 0), v(1, 1, 1), v(1, 0, 1)])}${pp([v(0, 0, 1), v(1, 0, 1), v(1, 1, 1), v(0, 1, 1)])}`} fill="none" stroke={glow > 0 ? '#fff' : '#f3f7ff'} strokeWidth={4 + 5 * glow} /><path d={pp([v(0.22, 0.22, 1), v(0.78, 0.22, 1), v(0.78, 0.78, 1), v(0.22, 0.78, 1)])} fill="none" stroke="#fff" strokeWidth={3} opacity={0.8} />
    </g>
  );
};
export const Y454GlassBlocks: React.FC = () => {
  const t = (useT() + 0.06) % 1, e = t * 3, n = Math.floor(e), f = e - n, mv = sm((f - 0.55) / 0.4), drop = sm(f / 0.38), z = 3.1 * (1 - drop), glow = Math.max(0, 1 - Math.abs(f - 0.42) / 0.1);
  const link = (x: number, k: number, o: number) => <g key={`l${k}`} opacity={o}>{[0, 1, 2].map((i) => { const c = I(x + B + 0.14 + i * 0.235, B / 2, B * 0.45), q = i % 2; return <ellipse key={i} cx={c[0]} cy={c[1]} rx={q ? 12 : 26} ry={q ? 26 : 17} fill="none" stroke="#5f7fd8" strokeWidth={11} transform={`rotate(30 ${c[0]} ${c[1]})`} />; })}{[0, 1, 2].map((i) => { const c = I(x + B + 0.14 + i * 0.235, B / 2, B * 0.45), q = i % 2; return <ellipse key={i} cx={c[0] - 1.5} cy={c[1] - 2.5} rx={q ? 12 : 26} ry={q ? 26 : 17} fill="none" stroke="#dfe9ff" strokeWidth={4} transform={`rotate(30 ${c[0]} ${c[1]})`} />; })}</g>;
  const X = (i: number) => 1.7 - (i + mv) * GAP;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#dfe8fb'}}>
      <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f6f9ff" /><stop offset="0.55" stopColor="#dce6fb" /><stop offset="1" stopColor="#bccbf0" /></linearGradient><radialGradient id="gl"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {Array.from({length: 24}, (_, i) => { const a = I(-14 + i, -6), b = I(-14 + i, 7), c = I(-14, -10 + i), d = I(8, -10 + i); return <path key={i} d={`M${a}L${b}M${c}L${d}`} stroke="#fff" strokeWidth={2.4} opacity={0.75} />; })}
      {/* rel */}
      <path d={pp([I(-14, 0.12), I(3.6, 0.12), I(3.6, B - 0.12), I(-14, B - 0.12)])} fill="#a9bdf0" opacity={0.32} /><path d={`M${I(-14, 0.12)}L${I(3.6, 0.12)}M${I(-14, B - 0.12)}L${I(3.6, B - 0.12)}`} stroke="#7f9be6" strokeWidth={5} opacity={0.6} />
      {[6, 5, 4, 3, 2, 1, 0].map((i) => { const x = X(i), k = n - i + 90, s = I(x + B / 2, B / 2), o = i === 6 ? 1 - mv : 1; return <g key={i} opacity={o}><path d={pp([I(x + 0.1, 0.25), I(x + B + 0.1, 0.25), I(x + B + 0.1, B + 0.25), I(x + 0.1, B + 0.25)])} fill="#4f6cc0" opacity={0.22 * (i === 0 ? drop : 1)} /><Cube x={x} z={i === 0 ? z : 0} k={k} t={t} o={i === 0 ? Math.min(1, f * 7) : 1} glow={i === 0 ? glow : 0} />{i > 0 && link(x, k, i === 1 ? sm((f - 0.36) / 0.08) : 1)}{i === 0 && glow > 0 && <circle cx={s[0]} cy={s[1] - 60} r={270} fill="url(#gl)" opacity={glow * 0.75} />}</g>; })}
      {Array.from({length: 12}, (_, i) => { const q = (t * 3 + i / 12) % 1, p = I(2.2 + ((i * 37) % 10) * 0.1, 0.2 + ((i * 53) % 9) * 0.1, 3.8 - q * 3); return <rect key={i} x={p[0]} y={p[1]} width={6} height={22} rx={3} fill="#8fb0ff" opacity={0.6 * Math.sin(Math.PI * q)} />; })}
    </svg>
  );
};
