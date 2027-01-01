import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {fr, G, seq, Sv} from './P0601StartCorral';

const r = mulberry32(671), C = ['#39ff88', '#ff3fb0', '#ffe23a', '#36d6ff'], GS = seq(70, () => [r() * W, 800 + r() * 260, r() * 180, Math.floor(r() * 4), r()]);
/** Gerbang dibina daripada batang glow; warna berlari sepanjang gerbang. */
export const P0713GlowStickArch: React.FC = () => {
  const t = useT();
  const stick = (x: number, y: number, a: number, L: number, c: string, o: number, k: React.Key, w = 15) => { const dx = Math.cos(a) * L / 2, dy = Math.sin(a) * L / 2, d = `M${x - dx} ${y - dy}L${x + dx} ${y + dy}`; return <g key={k} strokeLinecap="round"><path d={d} stroke={c} strokeWidth={w * 3.4} opacity={0.09 * o + 0.03} /><path d={d} stroke={c} strokeWidth={w * 2} opacity={0.2 * o + 0.05} /><path d={d} stroke={c} strokeWidth={w} opacity={0.45 + 0.55 * o} /><path d={d} stroke="#fff" strokeWidth={w * 0.36} opacity={0.3 + 0.7 * o} /></g>; };
  const N = 34, arc = (i: number, R: number) => { const u = i / (N - 1), L0 = 330, tot = 2 * L0 + Math.PI * R, d = u * tot; if (d < L0) return {x: 960 - R, y: 850 - d, a: Math.PI / 2}; if (d > L0 + Math.PI * R) return {x: 960 + R, y: 850 - L0 + (d - L0 - Math.PI * R), a: Math.PI / 2}; const q = Math.PI + (d - L0) / R; return {x: 960 + Math.cos(q) * R, y: 850 - L0 + Math.sin(q) * R, a: q + Math.PI / 2}; };
  return (
    <Sv bg="#06060f">
      <defs><G id="s" s={[[0, '#05050f'], [0.6, '#15113a'], [0.78, '#2c1d5e'], [1, '#05050c']]} /><G id="g" r s={[[0, '#8a4bff', 0.5], [1, '#8a4bff', 0]]} /></defs>
      <rect width={W} height={H} fill="url(#s)" />{seq(80, (i) => <circle key={i} cx={(i * 443) % W} cy={(i * 197) % 600} r={1 + (i % 3) * 0.6} fill="#cfd0ff" opacity={0.35 + 0.3 * wave(t, 2, i * 0.13)} />)}
      <ellipse cx={960} cy={790} rx={900} ry={220} fill="url(#g)" /><path d="M0 800C400 760 1500 760 1920 800V1080H0Z" fill="#07090c" />
      {seq(18, (i) => { const x = i * 112 + 6, h = 90 + 80 * fr(i * 0.618); return Math.abs(x - 960) < 330 ? null : <path key={i} d={`M${x - h * 0.3} 800L${x} ${800 - h}L${x + h * 0.3} 800Z`} fill="#0b0d1c" />; })}
      {/* laluan batang glow */}
      {seq(11, (i) => { const u = fr(i / 11 - t * 1 * (4 / 11) * 0), z = (i / 10) ** 1.7, y = 800 + z * 280, hw = 90 + z * 640, on = 0.5 + 0.5 * Math.sin(TAU * (i / 5.5 + 3 * t)); void u; return [-1, 1].map((d) => stick(960 + d * hw, y - 18 - z * 26, Math.PI / 2 + d * 0.1, 44 + z * 90, C[(i + (d > 0 ? 1 : 0)) % 4], on, `${i}${d}`, 8 + z * 12)); })}
      {/* tiga lapis gerbang */}
      {[330, 400, 470].map((R, k) => seq(N, (i) => { const p = arc(i, R), ph = fr(i / N * 2 - t * 2 + k * 0.17), on = Math.max(0, Math.sin(TAU * ph)) ** 1.5, ci = (Math.floor(fr(i / N - (k % 2 ? -1 : 1) * t) * 4)) % 4; return stick(p.x, p.y, p.a + (i % 2 ? 0.5 : -0.5) * (k === 1 ? 1 : 0.25), k === 1 ? 74 : 60, C[ci], on, `${k}${i}`, k === 1 ? 13 : 11); }))}
      {/* batang berselerak di rumput */}
      {GS.filter(([x, y]) => Math.abs(x - 960) > 130 + ((y - 800) / 280) * 690).map(([x, y, a, c, p], i) => stick(x, y, (a * Math.PI) / 180, 26 + (y - 790) * 0.18, C[c], 0.4 + 0.5 * Math.max(0, wave(t, 2, p)), i, 5 + (y - 790) * 0.025))}
      {/* batang dilempar berpusing */}
      {seq(7, (i) => { const u = fr(t + i / 7), x = 200 + ((i * 557) % 1560) + 60 * Math.sin(TAU * u), y = 760 - 640 * 4 * u * (1 - u) * (0.7 + 0.3 * fr(i * 0.618)); return <g key={i} opacity={Math.min(1, u * 10, (1 - u) * 10)}>{stick(x, y, TAU * (u * 3 + i * 0.2), 84, C[i % 4], 1, i, 12)}</g>; })}
    </Sv>
  );
};
