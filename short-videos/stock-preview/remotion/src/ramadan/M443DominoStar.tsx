import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Domino di atas laluan bintang lapan: rebah berantai, kemudian bangun semula di belakang gelombang. */
type V = [number, number, number];
const ss = (x: number) => { const c = Math.max(0, Math.min(1, x)); return c * c * (3 - 2 * c); };
const RO = 545, RI = 312, PV: [number, number][] = Array.from({length: 16}, (_, i) => { const a = (i * TAU) / 16, r = i % 2 ? RI : RO; return [Math.cos(a) * r, Math.sin(a) * r]; });
const EDGE = PV.map((p, i) => { const q = PV[(i + 1) % 16]; return Math.hypot(q[0] - p[0], q[1] - p[1]); });
const PER = EDGE.reduce((a, b) => a + b, 0), N = 96;
const PTS = Array.from({length: N}, (_, k) => { let s = (k / N) * PER + EDGE[0] / 12, i = 0; s %= PER; while (s > EDGE[i]) { s -= EDGE[i]; i++; } const p = PV[i], q = PV[(i + 1) % 16], u = s / EDGE[i], n = PV[(i + 2) % 16]; const a0 = Math.atan2(q[1] - p[1], q[0] - p[0]), a1 = Math.atan2(n[1] - q[1], n[0] - q[0]); let d = a1 - a0; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; const b = ss((u - 0.72) / 0.28) * 0.5 - (1 - ss(u / 0.28)) * 0; const pr = PV[(i + 15) % 16], am = Math.atan2(p[1] - pr[1], p[0] - pr[0]); let e = a0 - am; if (e > Math.PI) e -= TAU; if (e < -Math.PI) e += TAU; return {x: p[0] + (q[0] - p[0]) * u, y: p[1] + (q[1] - p[1]) * u, a: a0 + d * b - e * (1 - ss(u / 0.28)) * 0.5, k}; });
const PT = 0.92, CP = Math.cos(PT), SP = Math.sin(PT);
const cam = ([x, y, z]: V): [number, number, number] => { const Y = y * SP - z * CP, D = -y * CP - z * SP, k = 2600 / (2600 + D); return [960 + x * k, 560 + Y * k, D]; };
const COL = [['#ffffff', '#cfe3da', '#a9c8bb'], ['#8fd3bd', '#5fb09a', '#3f8a77'], ['#f3c55c', '#d49a2c', '#a87318'], ['#8fd3bd', '#5fb09a', '#3f8a77']];
const poly = (p: V[]) => 'M' + p.map((v) => cam(v).slice(0, 2).map((n) => n.toFixed(1)).join(' ')).join('L') + 'Z';
const star = (r: number, k: number, x: number, y: number): V[] => Array.from({length: 16}, (_, i) => { const a = (i * TAU) / 16, q = i % 2 ? r * k : r; return [x + Math.cos(a) * q, y + Math.sin(a) * q, 0.5]; });
export const M443DominoStar: React.FC = () => {
  const t = useT(), hw = 27, th = 7, ht = 92;
  const rows = PTS.map((p) => {
    const q = (((t - p.k / N) % 1) + 1) % 1, f = ss(q / 0.035) , up = ss((q - 0.42) / 0.12), ov = q > 0.54 && q < 0.66 ? -0.09 * Math.sin(((q - 0.54) / 0.12) * TAU) * (1 - (q - 0.54) / 0.12) : 0, an = 1.17 * f * (1 - up) + ov, c = Math.cos(p.a), s = Math.sin(p.a);
    const L = (u: number, v: number, w: number): V => { // u ke depan, v sisi, w tinggi; pusing pada tapak depan
      const uu = u - th, x = th + uu * Math.cos(an) + w * Math.sin(an), z = -uu * Math.sin(an) + w * Math.cos(an); return [p.x + x * c - v * s, p.y + x * s + v * c, Math.max(0, z)]; };
    const F: [V[], number][] = [[[L(-th, -hw, ht), L(th, -hw, ht), L(th, hw, ht), L(-th, hw, ht)], 0], [[L(th, -hw, 0), L(th, hw, 0), L(th, hw, ht), L(th, -hw, ht)], 1], [[L(-th, -hw, 0), L(-th, hw, 0), L(-th, hw, ht), L(-th, -hw, ht)], 1], [[L(-th, -hw, 0), L(th, -hw, 0), L(th, -hw, ht), L(-th, -hw, ht)], 2], [[L(-th, hw, 0), L(th, hw, 0), L(th, hw, ht), L(-th, hw, ht)], 2]];
    const fs = F.map(([v, k]) => ({v, k, z: v.reduce((m, q2) => m + cam(q2)[2], 0) / 4})).sort((a, b) => b.z - a.z);
    const orn = (side: number): V[] => [[0, -13], [16, 0], [0, 13], [-16, 0]].map(([w, v]) => L(side * (th + 0.4), v, ht * 0.5 + w));
    const cz = cam([p.x, p.y, 30])[2], face = Math.sin(p.a) > 0 ? 1 : -1;
    return {k: p.k, z: cz, an, sh: poly([L(-th, -hw, 0), L(-th, hw, 0), [...L(th, hw, ht).slice(0, 2), 0] as unknown as V, [...L(th, -hw, ht).slice(0, 2), 0] as unknown as V]), sh2: poly([[p.x - hw * 1.2 + 14, p.y - hw * 0.6 + 12, 0], [p.x + hw * 1.6 + 26, p.y - hw * 0.4 + 14, 0], [p.x + hw * 1.6 + 26, p.y + hw + 14, 0], [p.x - hw * 1.2 + 14, p.y + hw + 14, 0]]), fs, orn: an > 0.4 ? orn(-1) : orn(face), hit: q < 0.05};
  }).sort((a, b) => b.z - a.z);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg" cx="0.5" cy="0.45" r="0.75"><stop offset="0" stopColor="#dff3ea" /><stop offset="0.6" stopColor="#b9dfd0" /><stop offset="1" stopColor="#84bdab" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {[1240, 1010, 800].map((r, i) => <path key={r} d={poly(star(r, 0.77, 0, 0))} fill="none" stroke="#fff" strokeWidth={5 - i} opacity={0.3 + 0.12 * wave(t, 1, i / 3)} strokeLinejoin="round" />)}
        <path d={poly(star(655, 0.62, 0, 0))} fill="#cdeadf" stroke="#fff" strokeWidth={6} strokeLinejoin="round" /><path d={poly(star(210, 0.7, 0, 0))} fill="#e9f8f1" stroke="#8fd3bd" strokeWidth={6} strokeLinejoin="round" />
        {rows.map((r) => <path key={r.k} d={r.an > 0.3 ? r.sh : r.sh2} fill="#2f6d5c" opacity={0.2} />)}
        {rows.map((r) => { const c = COL[r.k % 4]; return <g key={r.k} strokeLinejoin="round">{r.fs.map((f, i) => <path key={i} d={poly(f.v)} fill={c[f.k]} stroke={c[f.k]} strokeWidth={1.4} />)}<path d={poly(r.orn)} fill={r.k % 4 === 0 ? '#5fb09a' : '#fff'} opacity={0.95} /><path d={poly(r.fs[4].v)} fill="none" stroke="#fff" strokeWidth={1.6} opacity={0.5} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
