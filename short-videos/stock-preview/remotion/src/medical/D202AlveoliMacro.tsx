import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Makro alveolus: gugusan pundi udara kembang kempis, sel darah biru masuk dan keluar merah selepas ambil oksigen. */
const r0 = mulberry32(12);
const SACS = (() => {
  const a: {x: number; y: number; r: number; z: number; p: number}[] = [];
  for (let n = 0; n < 4000 && a.length < 34; n++) {
    const an = r0() * TAU, d = Math.sqrt(r0()) * 330, x = Math.cos(an) * d * 1.05, y = Math.sin(an) * d * 0.95, r = 84 + r0() * 42;
    if (a.every((q) => Math.hypot(q.x - x, q.y - y) > (q.r + r) * 0.5)) a.push({x, y, r, z: 1 - d / 330 + r0() * 0.3, p: r0() * 0.14});
  }
  return a.sort((p, q) => p.z - q.z);
})();
const vessel = (u: number, k: number) => {
  // laluan kapilari: masuk dari kiri bawah, melingkari gugusan, keluar kanan atas
  const s = u * 1.0;
  const x = -760 + s * 1700, y = 430 - 90 * k - Math.sin(s * Math.PI) * (520 - k * 170) + Math.sin(s * TAU * 2 + k) * 46 + (s > 0.5 ? (s - 0.5) * 460 : 0);
  return [x, y];
};
const line = (k: number) => 'M' + Array.from({length: 61}, (_, i) => vessel(i / 60, k).map((v) => v.toFixed(1)).join(' ')).join('L');
const V = [0, 1.25];
const CELLS = Array.from({length: 44}, (_, i) => ({u: (i % 22) / 22 + r0() * 0.018, k: V[i < 22 ? 0 : 1], o: (r0() - 0.5) * 26, a: r0() * 360, f: 0.55 + r0() * 0.45}));
const mix = (u: number) => {const m = Math.min(1, Math.max(0, (u - 0.34) / 0.3)), c = (a: number, b: number) => Math.round(a + (b - a) * m); return [`rgb(${c(96, 222)},${c(78, 44)},${c(168, 58)})`, `rgb(${c(58, 140)},${c(44, 14)},${c(118, 34)})`, `rgb(${c(160, 255)},${c(150, 132)},${c(226, 124)})`];};
const BG = Array.from({length: 26}, () => ({x: r0() * W, y: r0() * H, r: 60 + r0() * 170, p: r0()}));
const MOL = Array.from({length: 30}, () => ({a: r0() * TAU, p: r0(), s: 6 + r0() * 6}));

export const D202AlveoliMacro: React.FC = () => {
  const t = useT(), b = 0.5 + 0.5 * Math.cos(TAU * 3 * t);
  return (
    <AbsoluteFill style={{background: '#fbd9cf'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f39a90" /><stop offset="0.55" stopColor="#fbcabd" /><stop offset="1" stopColor="#fdeadd" /></linearGradient>
          <radialGradient id="sac" cx="0.36" cy="0.3" r="0.78"><stop offset="0" stopColor="#fff1ea" /><stop offset="0.25" stopColor="#ffc3b4" /><stop offset="0.7" stopColor="#ee7f7a" /><stop offset="0.93" stopColor="#c44a5c" /><stop offset="1" stopColor="#f3a199" /></radialGradient>
          <radialGradient id="soft"><stop offset="0" stopColor="#fff4ec" stopOpacity="0.7" /><stop offset="0.7" stopColor="#ffd8cc" stopOpacity="0.25" /><stop offset="1" stopColor="#ffd8cc" stopOpacity="0" /></radialGradient>
          <linearGradient id="ves" gradientUnits="userSpaceOnUse" x1="-500" y1="0" x2="640" y2="0"><stop offset="0.2" stopColor="#6d62b8" /><stop offset="0.6" stopColor="#c8415a" /><stop offset="1" stopColor="#e25a55" /></linearGradient>
          <radialGradient id="ox"><stop offset="0" stopColor="#ffffff" /><stop offset="0.5" stopColor="#a5ecff" /><stop offset="1" stopColor="#47b9e6" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {BG.map((c, i) => <circle key={i} cx={c.x + wave(t, 1, c.p) * 24} cy={c.y + wave(t, 1, c.p + 0.3) * 18} r={c.r} fill="url(#soft)" />)}
        <g transform="translate(720 560) scale(1.12)">
          {/* salur udara */}
          <path d="M-620 -620C-420 -520 -250 -420 -90 -190" stroke="#b8475a" strokeWidth={172} fill="none" /><path d="M-620 -620C-420 -520 -250 -420 -90 -190" stroke="#f39c92" strokeWidth={148} fill="none" />
          <path d="M-640 -590C-430 -486 -270 -390 -130 -190" stroke="#ffd5c8" strokeWidth={34} fill="none" opacity={0.75} />
          {Array.from({length: 7}, (_, i) => <path key={i} d={`M${-520 + i * 62} ${-640 + i * 58}q-10 86 -92 116`} stroke="#ffe6db" strokeWidth={17} opacity={0.5} fill="none" strokeLinecap="round" />)}
          {[0].map((k) => <g key={k} fill="none" strokeLinecap="round"><path d={line(V[1])} stroke="#7d2d58" strokeWidth={74} opacity={0.85} /><path d={line(V[1])} stroke="url(#ves)" strokeWidth={62} /></g>)}
          {CELLS.filter((c) => c.k > 0).map((c, i) => <Cell key={i} c={c} t={t} />)}
          {SACS.map((s, i) => {
            const e = 0.9 + 0.2 * (0.5 - 0.5 * Math.cos(TAU * (3 * t - s.p + 0.5))), g = 1 + b * 0.06;
            return (
              <g key={i} transform={`translate(${s.x * g} ${s.y * g}) scale(${e})`}>
                <circle r={s.r} fill="url(#sac)" />
                <path d={`M${-s.r * 0.9} ${s.r * 0.1}Q${-s.r * 0.3} ${s.r * 0.5} ${s.r * 0.2} ${s.r * 0.3}T${s.r * 0.92} ${-s.r * 0.1}M${-s.r * 0.1} ${s.r * 0.42}Q${s.r * 0.1} ${s.r * 0.8} ${s.r * 0.32} ${s.r * 0.9}`} stroke={i % 2 ? '#b63350' : '#7a62b5'} strokeWidth={7} fill="none" opacity={0.55} strokeLinecap="round" />
                <ellipse cx={-s.r * 0.34} cy={-s.r * 0.46} rx={s.r * 0.26} ry={s.r * 0.15} fill="#fff" opacity={0.75} transform={`rotate(-34 ${-s.r * 0.34} ${-s.r * 0.46})`} />
              </g>
            );
          })}
          <g fill="none" strokeLinecap="round"><path d={line(V[0])} stroke="#7d2d58" strokeWidth={86} opacity={0.9} /><path d={line(V[0])} stroke="url(#ves)" strokeWidth={72} /><path d={line(V[0])} stroke="#fff" strokeWidth={8} opacity={0.35} transform="translate(-6 -24)" /></g>
          {CELLS.filter((c) => c.k === 0).map((c, i) => <Cell key={i} c={c} t={t} />)}
          {MOL.map((m, i) => {
            const u = (t * 2 + m.p) % 1, d = 200 + u * 330;
            return <circle key={i} cx={Math.cos(m.a) * d} cy={Math.sin(m.a) * d * 0.92} r={m.s} fill="url(#ox)" opacity={Math.sin(u * Math.PI)} />;
          })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
const Cell: React.FC<{c: (typeof CELLS)[0]; t: number}> = ({c, t}) => {
  const u = (c.u + t) % 1, [x, y] = vessel(u, c.k), [a, d, l] = mix(u);
  return (
    <g transform={`translate(${x} ${y + c.o}) rotate(${c.a + wave(t, 1, c.u) * 50}) scale(1 ${c.f})`}>
      <circle r={29} fill={d} /><circle r={27} cy={-1} fill={a} /><circle r={14} fill={d} opacity={0.75} /><path d="M-20 -10A23 23 0 0 1 6 -22" stroke={l} strokeWidth={5} fill="none" strokeLinecap="round" />
    </g>
  );
};
