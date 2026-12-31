import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Glob kaca warna: panel benua amber dan laut aqua; jangkitan merah merebak panel demi panel lalu pulih. */
const CX = 1230, CY = 540, R = 420, NB = 12, NL = 22;
const land = (la: number, lo: number) => Math.sin(lo * 2 + 1.2 * Math.sin(la * 2.4) + 0.5) + 0.8 * Math.sin(lo * 3.2 - la * 3 + 2) + 0.35 * Math.cos(la * 5) > 0.5;
const PAN = (() => { const r = mulberry32(6), o: {la: number; lo: number; l: boolean; j: number}[] = []; for (let b = 0; b < NB; b++) for (let l = 0; l < NL; l++) { const la = -Math.PI / 2 + (b / NB) * Math.PI, lo = (l / NL) * TAU; o.push({la, lo, l: land(la + 0.13, lo + 0.14), j: r()}); } return o; })();
const BG = (() => { const r = mulberry32(9), o: {d: string; k: number; p: number}[] = []; for (let i = 0; i < 30; i++) { const a = (i / 30) * TAU, b = ((i + 1) / 30) * TAU; [[430, 640], [640, 900], [900, 1300], [1300, 1800]].forEach(([p, q], j) => { const of = (j % 2) * 0.1, P = (R0: number, an: number) => `${(CX + Math.cos(an + of) * R0).toFixed(1)} ${(CY + Math.sin(an + of) * R0).toFixed(1)}`; o.push({d: `M${P(p, a)}L${P(q, a)}L${P(q, b)}L${P(p, b)}Z`, k: Math.floor(r() * 4), p: r()}); }); } return o; })();
export const W469GlassAtlas: React.FC = () => {
  const t = useT(), ro = TAU * t + Math.PI - 0.1, ti = -0.36, ct = Math.cos(ti), st = Math.sin(ti);
  const pj = (la: number, lo: number) => { const x = Math.cos(la) * Math.sin(lo + ro), y = Math.sin(la), z = Math.cos(la) * Math.cos(lo + ro), y1 = y * ct - z * st, z1 = y * st + z * ct; const c2 = Math.cos(0.3), s2 = Math.sin(0.3); return [CX + (x * c2 - y1 * s2) * R, CY - (x * s2 + y1 * c2) * R, z1]; };
  const dl = Math.PI / NB, dn = TAU / NL;
  const PL = [[88, 40, 96], [70, 32, 88], [112, 52, 104], [58, 28, 78]];
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="g" gradientUnits="userSpaceOnUse" cx={CX} cy={CY} r={900}><stop offset="0.4" stopColor="#ffd9a0" stopOpacity="0.55" /><stop offset="1" stopColor="#ffd9a0" stopOpacity="0" /></radialGradient><radialGradient id="h" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff" stopOpacity="0.42" /><stop offset="0.5" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#0a0612" stopOpacity="0.55" /></radialGradient></defs>
      <rect width={W} height={H} fill="#120a18" />
      {BG.map((b, i) => { const k = 0.85 + 0.35 * (0.5 + 0.5 * wave(t, 1, b.p)); return <path key={i} d={b.d} fill={`rgb(${PL[b.k].map((v) => Math.round(v * k)).join(',')})`} stroke="#120a18" strokeWidth={8} strokeLinejoin="round" />; })}
      <rect width={W} height={H} fill="url(#g)" opacity={0.75 + 0.12 * wave(t, 1)} /><circle cx={CX} cy={CY} r={R + 12} fill="#120a18" />
      {PAN.map((p, i) => { const m = pj(p.la + dl / 2, p.lo + dn / 2); if (m[2] < -0.12) return null; const E = [0, 0.5, 1], pts = [...E.map((u) => pj(p.la, p.lo + dn * u)), ...E.map((u) => pj(p.la + dl, p.lo + dn * (1 - u)))]; if (pts.some((q) => q[2] < -0.2)) return null;
        // jangkitan: jarak dari panel sumber (koordinat glob tetap)
        const sl = 0.35, so = -0.35 + 0.4, cd = Math.acos(Math.max(-1, Math.min(1, Math.sin(p.la + dl / 2) * Math.sin(sl) + Math.cos(p.la + dl / 2) * Math.cos(sl) * Math.cos(p.lo + dn / 2 - so)))), f = 0.5 - 0.5 * Math.cos(TAU * t), rd = f * 2.5 - 0.25, inf = Math.min(1, Math.max(0, (rd - cd + p.j * 0.3) * 4)), fl = inf * (0.86 + 0.14 * wave(t, 6, p.j)); const lt = 0.62 + 0.46 * m[2] + 0.14 * (p.j - 0.5), b = p.l ? [[255, 190, 74], [246, 158, 52], [255, 212, 112]][i % 3] : [[64, 190, 206], [42, 158, 190], [96, 214, 214]][i % 3], rr = p.l ? [255, 62, 48] : [170, 34, 62];
        return <path key={i} d={'M' + pts.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + 'Z'} fill={`rgb(${b.map((v, n) => Math.min(255, Math.round((v + (rr[n] - v) * fl) * lt * (1 + 0.18 * inf)))).join(',')})`} stroke="#120a18" strokeWidth={7} strokeLinejoin="round" />; })}
      <circle cx={CX} cy={CY} r={R} fill="url(#h)" /><circle cx={CX} cy={CY} r={R + 6} fill="none" stroke="#120a18" strokeWidth={18} /><circle cx={CX} cy={CY} r={R + 6} fill="none" stroke="#8a7a6a" strokeWidth={4} />
    </svg></AbsoluteFill>
  );
};
