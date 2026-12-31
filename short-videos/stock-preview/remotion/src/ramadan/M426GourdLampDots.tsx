import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pointillism: lampu labu berlubang berputar, seluruh gambar dibina daripada titik cahaya. */
const CX = 960, CY = 560, SYM = 6;
/** jejari labu pada ketinggian v (0 atas .. 1 bawah) */
const rad = (v: number) => { const neck = 0.2 * Math.exp(-(((v - 0.05) / 0.2) ** 2)), up = 0.36 * Math.exp(-(((v - 0.26) / 0.13) ** 2)), lo = Math.sqrt(Math.max(0, 1 - ((v - 0.67) / 0.335) ** 2)); return 330 * Math.max(neck, up, lo * 0.98 * (v > 0.335 ? 1 : 0)); };
const Y = (v: number) => CY - 430 + v * 850;
const R = mulberry32(3);
const PAL = ['#fff3c4', '#ffd36b', '#ff9d3c', '#ff6a3a', '#ff4f6e', '#7fe0d0'];
type D = {v: number; a: number; r: number; c: string; b: number; p: number};
const DOT: D[] = (() => {
  const o: D[] = [], rows = 58;
  for (let j = 1; j < rows; j++) { const v = j / rows, rr = rad(v); if (rr < 14) continue; const n = Math.max(1, Math.round((TAU * rr) / 24 / SYM)); for (let s = 0; s < SYM; s++) for (let i = 0; i < n; i++) {
    const u = (i + (j % 2) * 0.5) / n - 0.5, a = ((s + u) * TAU) / SYM, X = (u * TAU * rr) / SYM / 100, YY = ((v - 0.67) * 850) / 100, d = Math.hypot(X, YY), th = Math.atan2(YY, X);
    let r = 2.2, c = PAL[2];
    const pet = 1.05 + 0.42 * Math.cos(8 * th); // bunga lapan kelopak
    if (v > 0.38) { if (d < 0.28) { r = 6.4; c = PAL[0]; } else if (d < pet) { r = 7.6 - d * 2; c = d < pet * 0.6 ? PAL[1] : PAL[3]; } else if (d < pet + 0.26) { r = 3; c = PAL[5]; } else if (Math.abs(v - 0.95) < 0.025 || Math.abs(v - 0.41) < 0.02) { r = 6; c = PAL[1]; } else { r = 3 + 2.4 * Math.max(0, Math.cos(u * TAU)) * 0 + (i + j) % 3; c = (i + j) % 3 ? PAL[2] : PAL[4]; } }
    else { const z = Math.abs(Math.sin(v * 60 + u * TAU)); r = 2.4 + 3.4 * z; c = z > 0.6 ? PAL[1] : PAL[3]; }
    o.push({v, a, r, c, b: rr, p: R()});
  } }
  return o;
})();
const AIR = Array.from({length: 900}, () => { const a = R() * TAU, d = 330 + R() ** 0.8 * 900; return {a, d, r: 1.5 + R() * 4.6, c: PAL[Math.floor(R() * 6)], p: R()}; }).map((q) => ({...q, x: CX + Math.cos(q.a) * q.d * 1.15, y: CY + 60 + Math.sin(q.a) * q.d * 0.85})).filter((q) => q.x > -20 && q.x < W + 20 && q.y > -20 && q.y < 960);
const FLR = Array.from({length: 520}, () => { const x = R() * W, y = 965 + R() * 115; return {x, y, r: 2 + R() * 5, p: R(), k: Math.max(0.08, 1 - Math.abs(x - CX) / 900)}; });
export const M426GourdLampDots: React.FC = () => {
  const t = useT(), rot = (t * TAU) / SYM;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.5" cy="0.56" r="0.7"><stop offset="0" stopColor="#3b140f" /><stop offset="0.5" stopColor="#1b0b12" /><stop offset="1" stopColor="#0a060d" /></radialGradient>
          <radialGradient id="bd" cx="0.42" cy="0.42" r="0.65"><stop offset="0" stopColor="#8a3a16" /><stop offset="0.7" stopColor="#4d1c10" /><stop offset="1" stopColor="#220b0a" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* gelang titik cahaya di udara, gelombang keluar */}
        {AIR.map((q, i) => { const g = 0.5 + 0.5 * Math.sin(TAU * (2 * t - q.d / 260)), f = Math.max(0, 1 - (q.d - 330) / 900); return <circle key={i} cx={q.x + Math.cos(q.a) * 9 * g} cy={q.y + Math.sin(q.a) * 9 * g} r={q.r * (0.5 + 0.9 * g)} fill={q.c} opacity={(0.12 + 0.75 * g) * f} />; })}
        {FLR.map((q, i) => <ellipse key={i} cx={q.x} cy={q.y} rx={q.r * 1.7} ry={q.r * 0.7} fill={i % 3 ? '#ff9d3c' : '#ff6a3a'} opacity={q.k * (0.3 + 0.3 * wave(t, 2, q.p))} />)}
        <ellipse cx={CX} cy={985} rx={250} ry={22} fill="#050306" opacity={0.75} />
        <path d={`M${CX - 130} 958H${CX + 130}L${CX + 160} 990H${CX - 160}Z`} fill="#3a1a10" /><path d={`M${CX - 130} 958H${CX + 130}`} stroke="#b8622a" strokeWidth={6} />
        {/* badan */}
        <path d={'M' + Array.from({length: 81}, (_, i) => { const v = i / 80; return `${(CX - rad(v)).toFixed(1)} ${Y(v).toFixed(1)}`; }).join('L') + 'L' + Array.from({length: 81}, (_, i) => { const v = 1 - i / 80; return `${(CX + rad(v)).toFixed(1)} ${Y(v).toFixed(1)}`; }).join('L') + 'Z'} fill="url(#bd)" />
        <path d={`M${CX - 12} ${Y(0) + 24}C${CX - 10} ${Y(0) - 20} ${CX + 6} ${Y(0) - 50} ${CX + 48} ${Y(0) - 66}C${CX + 60} ${Y(0) - 56} ${CX + 54} ${Y(0) - 44} ${CX + 42} ${Y(0) - 40}C${CX + 20} ${Y(0) - 26} ${CX + 16} ${Y(0)} ${CX + 16} ${Y(0) + 24}Z`} fill="#6a3318" />
        {DOT.map((d, i) => { const a = d.a + rot, z = Math.cos(a); if (z < 0.02) return null; const x = CX + Math.sin(a) * d.b, y = Y(d.v) - z * d.b * 0.1 + 8, g = 0.84 + 0.16 * wave(t, 3, d.v * 2), r = d.r * g; return <g key={i} opacity={Math.min(1, z * 2.4)}><ellipse cx={x} cy={y} rx={(r + 3.4) * Math.max(0.25, z)} ry={r + 3.4} fill={d.c} opacity={0.26} /><ellipse cx={x} cy={y} rx={r * Math.max(0.2, z)} ry={r} fill={d.c} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
