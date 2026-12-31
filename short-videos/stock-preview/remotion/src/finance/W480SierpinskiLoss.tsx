import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Segi tiga Sierpinski: zum tanpa henti ke puncak; segi tiga tengah menyala emas lalu gugur keluar meninggalkan lompang. */
const S3 = Math.sqrt(3);
export const W480SierpinskiLoss: React.FC = () => {
  const t = useT(), Z = 2, z = 2 ** ((t * Z) % 1), DEP = 7, L = 1700; // satu zum x2 = keserupaan diri; Z kitar
  const AX = 1180, AY = 60; // puncak tetap
  const u = (t * Z) % 1, tris: React.ReactNode[] = [];
  const tri = (x: number, y: number, s: number) => `M${x.toFixed(1)} ${y.toFixed(1)}l${(s / 2).toFixed(1)} ${((s * S3) / 2).toFixed(1)}h${(-s).toFixed(1)}Z`;
  const inv = (x: number, y: number, s: number) => `M${(x - s / 2).toFixed(1)} ${y.toFixed(1)}h${s.toFixed(1)}l${(-s / 2).toFixed(1)} ${((s * S3) / 2).toFixed(1)}Z`;
  let solid = '', holes: {x: number; y: number; s: number; d: number}[] = [];
  const rec = (x: number, y: number, s: number, d: number) => { const h = (s * S3) / 2; if (y > H + 30 || x + s / 2 < -30 || x - s / 2 > W + 30) return; if (d === DEP || s < 17) { solid += tri(x, y, s); return; } holes.push({x, y: y + h / 2, s: s / 2, d}); rec(x, y, s / 2, d + 1); rec(x - s / 4, y + h / 2, s / 2, d + 1); rec(x + s / 4, y + h / 2, s / 2, d + 1); };
  rec(AX, AY, L * z, 0); void holes;
  const lvl = (s: number) => Math.log2(s / 34); // aras skala
  holes.forEach((q, i) => { const k = lvl(q.s), h = (((q.x - AX) / q.s + 40) * 7 + Math.round((q.y - AY) / q.s) * 3); void h; // jatuh berlaku pada julat saiz tertentu
    const f = Math.min(1, Math.max(0, (k - 1.1) / 1.6)), g = Math.min(1, Math.max(0, (k + 0.4) / 1.3)); if (f >= 1 || k < -0.4) { if (k < -0.4) tris.push(<path key={i} d={inv(q.x, q.y, q.s)} fill="#2f2a27" />); return; } const cy = q.y + q.s * 0.29; tris.push(<g key={i}><path d={inv(q.x, q.y, q.s)} transform={`translate(${(q.x * f).toFixed(1)} ${(cy * f).toFixed(1)}) scale(${(1 - f).toFixed(3)})`} fill={`rgb(${Math.round(47 + 190 * g)},${Math.round(42 + 126 * g)},${Math.round(39 + 20 * g)})`} opacity={1 - f * 0.5} /></g>); });
  void u;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f3f0ea" /><stop offset="1" stopColor="#cdc6ba" /></linearGradient><linearGradient id="s" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={H}><stop offset="0" stopColor="#4a423d" /><stop offset="1" stopColor="#1f1b19" /></linearGradient><linearGradient id="v" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ece8e0" stopOpacity="0.96" /><stop offset="0.3" stopColor="#ece8e0" stopOpacity="0.5" /><stop offset="0.48" stopColor="#ece8e0" stopOpacity="0" /></linearGradient><radialGradient id="g"><stop offset="0" stopColor="#ffcf6b" stopOpacity="0.75" /><stop offset="1" stopColor="#ffcf6b" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#b)" /><circle cx={AX} cy={AY + 40} r={330} fill="url(#g)" opacity={0.8 + 0.15 * wave(t, 2)} />
      <path d={solid} fill="url(#s)" stroke="#4a423d" strokeWidth={0.6} />{tris}
      <rect width={W} height={H} fill="url(#v)" />
    </svg></AbsoluteFill>
  );
};
