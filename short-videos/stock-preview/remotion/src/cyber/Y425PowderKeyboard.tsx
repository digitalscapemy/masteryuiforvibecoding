import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Makro condong: berus serbuk menyapu papan kekunci kosong; kekunci yang disentuh penceroboh menyala emas. */
const O: [number, number] = [250, 640], U = [118, -26], V = [-46, 92];
const P = (x: number, y: number, z = 0): [number, number] => [O[0] + x * U[0] + y * V[0], O[1] + x * U[1] + y * V[1] - z];
const ROWS = [[1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.6], [1.5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.1], [1.8, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.8], [2.3, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.3], [1.3, 1.3, 1.3, 5.8, 1.3, 1.3, 1.3]];
const KEYS = ROWS.flatMap((r, j) => { let x = 0; return r.map((w, i) => { const k = {x, y: j, w: w - 0.08, id: j * 20 + i}; x += w; return k; }); });
const HOT = new Set([4, 27, 30, 46, 49, 66, 83]);
const poly = (a: [number, number][]) => 'M' + a.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + 'Z';
const RP = (() => { const r = mulberry32(77); return Array.from({length: 190}, () => ({x: r() * 14, y: r() * 5.2, s: 1 + r() * 3, o: r()})); })();
const HAIR = (() => { const r = mulberry32(5); return Array.from({length: 64}, (_, i) => ({a: (i / 63 - 0.5) * 2, l: 0.9 + r() * 0.16, c: ['#f6e7c8', '#d9bd8a', '#fff8e6', '#b8935a'][Math.floor(r() * 4)]})); })();
export const Y425PowderKeyboard: React.FC = () => {
  const t = (useT() + 0.2) % 1, bx = 6.6 + 6.1 * wave(t, 1), by = 2.1 + 1.5 * wave(t, 2, 0.12), [px, py] = P(bx, by, 44), vel = Math.cos(Math.PI * 2 * t), tilt = -18 * vel;
  const near = (x: number, y: number) => { let m = 0; for (let k = 0; k < 14; k++) { const q = (t - k * 0.024 + 1) % 1, X = 6.6 + 6.1 * wave(q, 1), Y = 2.1 + 1.5 * wave(q, 2, 0.12); m = Math.max(m, Math.exp(-(((X - x) / 1.2) ** 2) - ((Y - y) / 1.3) ** 2) * (1 - k / 14)); } return m; };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#15131a'}}>
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stopColor="#2b2732" /><stop offset="0.5" stopColor="#1b1920" /><stop offset="1" stopColor="#0c0b10" /></linearGradient>
        <radialGradient id="lt" cx="0.3" cy="0.05" r="0.9"><stop offset="0" stopColor="#ffdfa6" stopOpacity="0.36" /><stop offset="1" stopColor="#ffdfa6" stopOpacity="0" /></radialGradient>
        <linearGradient id="kt" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#4c4854" /><stop offset="1" stopColor="#2a2730" /></linearGradient>
        <linearGradient id="kh" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#fff0b8" /><stop offset="0.5" stopColor="#ffc94a" /><stop offset="1" stopColor="#d68a14" /></linearGradient>
        <radialGradient id="g"><stop offset="0" stopColor="#ffd05a" stopOpacity="0.8" /><stop offset="1" stopColor="#ffb52e" stopOpacity="0" /></radialGradient>
        <radialGradient id="pw"><stop offset="0" stopColor="#fff1cf" stopOpacity="0.5" /><stop offset="1" stopColor="#fff1cf" stopOpacity="0" /></radialGradient>
        <linearGradient id="hd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#1c0f0a" /><stop offset="0.3" stopColor="#a4552c" /><stop offset="0.45" stopColor="#f0b083" /><stop offset="0.6" stopColor="#8a3f1c" /><stop offset="1" stopColor="#1c0f0a" /></linearGradient>
        <linearGradient id="fr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6a4c14" /><stop offset="0.35" stopColor="#fff0b8" /><stop offset="0.6" stopColor="#c8952f" /><stop offset="1" stopColor="#5a3e0e" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#lt)" />
      <path d={poly([P(-0.9, -0.9, -30), P(14.9, -0.9, -30), P(14.9, 5.7, -30), P(-0.9, 5.7, -30)])} fill="#000" opacity={0.5} transform="translate(26 40)" />
      <path d={poly([P(-0.5, 5.35, 0), P(14.3, 5.35, 0), P(14.3, 5.35, -46), P(-0.5, 5.35, -46)])} fill="#0b0a0e" /><path d={poly([P(-0.5, -0.45), P(14.3, -0.45), P(14.3, 5.35), P(-0.5, 5.35)])} fill="#131117" stroke="#5a5463" strokeWidth={4} />
      {KEYS.map((k) => { const cx = k.x + k.w / 2, cy = k.y + 0.45, m = near(cx, cy), hot = HOT.has(k.id), press = 9 * Math.exp(-(((bx - cx) / 0.9) ** 2) - ((by - cy) / 0.9) ** 2), z = 34 - press, i = 0.1, g = hot ? Math.min(1, m * 1.35) : 0;
        const c = P(cx, cy, z);
        return <g key={k.id} strokeLinejoin="round">
          <path d={poly([P(k.x, k.y + 0.88, 0), P(k.x + k.w, k.y + 0.88, 0), P(k.x + k.w - i, k.y + 0.8, z), P(k.x + i, k.y + 0.8, z)])} fill="#17151b" stroke="#17151b" strokeWidth={6} /><path d={poly([P(k.x + k.w, k.y, 0), P(k.x + k.w, k.y + 0.88, 0), P(k.x + k.w - i, k.y + 0.8, z), P(k.x + k.w - i, k.y + 0.08, z)])} fill="#0e0d12" stroke="#0e0d12" strokeWidth={6} /><path d={poly([P(k.x, k.y, 0), P(k.x, k.y + 0.88, 0), P(k.x + i, k.y + 0.8, z), P(k.x + i, k.y + 0.08, z)])} fill="#37333e" stroke="#37333e" strokeWidth={6} />
          <path d={poly([P(k.x + i, k.y + 0.08, z), P(k.x + k.w - i, k.y + 0.08, z), P(k.x + k.w - i, k.y + 0.8, z), P(k.x + i, k.y + 0.8, z)])} fill="url(#kt)" stroke="#524d5b" strokeWidth={7} />
          {g > 0.02 && <g opacity={g}><path d={poly([P(k.x + i, k.y + 0.08, z), P(k.x + k.w - i, k.y + 0.08, z), P(k.x + k.w - i, k.y + 0.8, z), P(k.x + i, k.y + 0.8, z)])} fill="url(#kh)" stroke="#ffe39a" strokeWidth={7} /><circle cx={c[0]} cy={c[1]} r={130} fill="url(#g)" />
            {[9, 17, 25].map((r) => <ellipse key={r} cx={c[0]} cy={c[1]} rx={r} ry={r * 0.72} stroke="#8a5208" strokeWidth={3} strokeDasharray={`${r * 2.2} ${r * 0.5}`} fill="none" transform={`rotate(-14 ${c[0]} ${c[1]})`} />)}</g>}
        </g>; })}
      {RP.map((q, i) => { const m = near(q.x, q.y), p = P(q.x, q.y, 36); return m > 0.05 && <circle key={i} cx={p[0]} cy={p[1]} r={q.s} fill="#fff1cf" opacity={m * (0.4 + 0.6 * q.o)} />; })}
      <ellipse cx={px} cy={py - 10} rx={250} ry={150} fill="url(#pw)" />
      {Array.from({length: 34}, (_, i) => { const e = (t * 4 + i / 34) % 1, a = i * 2.39; return <circle key={i} cx={px + Math.cos(a) * (40 + 190 * e)} cy={py - 20 + Math.sin(a) * (20 + 70 * e) - 90 * e} r={(2 + (i % 4)) * (1 - e)} fill="#ffe9bd" opacity={0.85 * (1 - e)} />; })}
      {/* berus */}
      <g transform={`translate(${px} ${py})`}>
        <ellipse cx={34} cy={30} rx={120} ry={34} fill="#000" opacity={0.45} />
        <g transform={`rotate(${20 + tilt * 0.5} 0 -260)`}>
          {HAIR.map((h, i) => { const top = h.a * 48, bot = h.a * 128 + tilt * 3.2; return <path key={i} d={`M${top} -196C${top * 1.5} -130 ${bot * 1.05} -80 ${bot} ${-6 - 34 * h.a * h.a - (1 - h.l) * 80}`} stroke={h.c} strokeWidth={9} fill="none" strokeLinecap="round" />; })}
          <path d="M-54 -300L-56 -186C-30 -176 30 -176 56 -186L54 -300Z" fill="url(#fr)" /><path d="M-55 -270C-30 -262 30 -262 55 -270M-56 -214C-30 -205 30 -205 56 -214" stroke="#5a3e0e" strokeWidth={5} fill="none" />
          <path d="M-52 -298C-60 -380 -34 -430 -26 -560C-22 -640 -20 -760 0 -790C20 -760 22 -640 26 -560C34 -430 60 -380 52 -298Z" fill="url(#hd)" />
        </g>
      </g>
    </svg>
  );
};
