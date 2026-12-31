import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Perigi Nilometer dilihat menjunam: tangga batu mengelilingi dinding, tiang ukur bersegi, air sungai naik dan turun. */
const VX = 1000, VY = 560, F = 760, S = 900;
const pj = (x: number, y: number, z: number): [number, number] => { const k = F / (F + z); return [VX + x * k, VY + y * k]; };
const pl = (v: [number, number][]) => 'M' + v.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + 'Z';
const wp = (s: number, u: number, z: number, r = S): [number, number] => s === 0 ? pj(u * S, -r * 0.72, z) : s === 1 ? pj(r, u * S * 0.72, z) : s === 2 ? pj(-u * S, r * 0.72, z) : pj(-r, -u * S * 0.72, z);
const mix = (a: number[], b: number[], k: number) => `rgb(${a.map((q, i) => Math.round(q + (b[i] - q) * k)).join()})`;
const LV = 15, DZ = 130;
const rn = mulberry32(12);
const TONE = Array.from({length: 4 * LV * 12}, () => rn());
const LIT = [0.62, 0.5, 1, 1.16];
const COLX = -330, COLY = -130, CR = 74;

export const M272Nilometer: React.FC = () => {
  const t = useT();
  const zw = 1120 + 330 * Math.sin(TAU * t + 0.6), kw = F / (F + zw);
  const fog = (z: number) => Math.min(1, z / 1800);
  const stone = (s: number, z: number, q: number) => mix([236 * LIT[s] * (0.9 + q * 0.14), 196 * LIT[s] * (0.9 + q * 0.14), 138 * LIT[s] * (0.9 + q * 0.14)].map((v) => Math.min(255, v)), [30, 46, 48], fog(z) * 0.85);
  const cp = (i: number, z: number, r = CR) => pj(COLX + r * Math.cos((i / 8) * TAU + 0.39), COLY + r * Math.sin((i / 8) * TAU + 0.39), z);
  const w0 = pj(-S, -S * 0.72, zw), w1 = pj(S, S * 0.72, zw), ww = w1[0] - w0[0], wh = w1[1] - w0[1];
  return (
    <AbsoluteFill style={{background: '#c99a5e'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="wa" cx="0.42" cy="0.4" r="0.75"><stop offset="0" stopColor="#5fc0ad" /><stop offset="0.5" stopColor="#23877f" /><stop offset="1" stopColor="#0b3f45" /></radialGradient>
          <linearGradient id="sun" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0bf" stopOpacity="0.5" /><stop offset="0.6" stopColor="#ffd98a" stopOpacity="0.06" /><stop offset="1" stopColor="#ffd98a" stopOpacity="0" /></linearGradient>
          <clipPath id="wc"><rect x={w0[0]} y={w0[1]} width={ww} height={wh} /></clipPath>
          <radialGradient id="vg" cx="0.52" cy="0.52" r="0.72"><stop offset="0.6" stopColor="#2a1608" stopOpacity="0" /><stop offset="1" stopColor="#2a1608" stopOpacity="0.5" /></radialGradient>
        </defs>
        {/* dinding: blok batu berlapis dari dalam ke luar */}
        {[0, 1, 2, 3].map((s) => <path key={s} d={pl([wp(s, -1, 0), wp(s, 1, 0), wp(s, 1, LV * DZ), wp(s, -1, LV * DZ)])} fill={stone(s, 700, 0.5)} />)}
        {Array.from({length: LV}, (_, l) => LV - 1 - l).map((l) => [0, 1, 2, 3].map((s) => { const n = s % 2 ? 8 : 11, z = l * DZ; if (z > zw + DZ) return null; return Array.from({length: n + 1}, (_, i) => { const o = l % 2 ? 0.5 : 0, a = Math.max(-1, -1 + (2 * (i - o)) / n), b = Math.min(1, -1 + (2 * (i + 1 - o)) / n); if (b <= a) return null; return <path key={`${l}${s}${i}`} d={pl([wp(s, a, z), wp(s, b, z), wp(s, b, z + DZ - 9), wp(s, a, z + DZ - 9)])} fill={stone(s, z, TONE[(l * 48 + s * 12 + i) % TONE.length])} stroke="#4a2f18" strokeOpacity={0.35} strokeWidth={1.4} />; }); }))}
        {/* ceruk lengkung */}
        {[0, 1, 2, 3].map((s) => [-0.5, 0.02, 0.54].map((u) => { const z0 = 330, z1 = 900, w = s % 2 ? 0.15 : 0.12; if (z1 > zw + 500) return null; const pts: [number, number][] = [wp(s, u - w, z1), wp(s, u - w, z0 + 190)]; for (let i = 1; i < 10; i++) { const q = i / 10, x = -1 + 2 * q; pts.push(wp(s, u + x * w, z0 + 190 * Math.pow(Math.abs(x), 1.6))); } pts.push(wp(s, u + w, z0 + 190), wp(s, u + w, z1)); return <g key={`${s}${u}`}><path d={pl(pts)} fill="#22302f" opacity={0.75} /><path d={pl(pts)} fill="none" stroke="#f0cf96" strokeWidth={5} opacity={0.6} /></g>; }))}
        {/* tangga menurun mengikut dinding */}
        {[3, 2, 1, 0].map((s) => Array.from({length: 12}, (_, i) => { const u0 = -0.92 + i * 0.155, z = 60 + s * 0 + ((s * 12 + i) % 48) * 34, r = S * 0.82; if (z > zw) return null; const u1 = u0 + 0.165, A = wp(s, u0, z), B = wp(s, u1, z), C = wp(s, u1 * 0.98, z, r), D = wp(s, u0 * 0.98, z, r), E = wp(s, u1 * 0.98, z + 60, r), G = wp(s, u0 * 0.98, z + 60, r); return <g key={`${s}${i}`}><path d={pl([D, C, E, G])} fill={mix([120, 82, 48], [20, 34, 36], fog(z))} /><path d={pl([A, B, C, D])} fill={mix([255, 226, 172].map((v) => v * (0.8 + LIT[s] * 0.2)), [40, 62, 62], fog(z) * 0.8)} stroke="#4a2f18" strokeWidth={1.6} strokeOpacity={0.5} /></g>; }))}
        {/* permukaan air */}
        <rect x={w0[0]} y={w0[1]} width={ww} height={wh} fill="url(#wa)" />
        <g clipPath="url(#wc)">
          <path d={`M${w0[0]} ${w0[1]}H${w0[0] + ww * 0.62}L${w0[0]} ${w0[1] + wh * 0.8}Z`} fill="#d8ffe6" opacity={0.18} />
          {[0, 0.25, 0.5, 0.75].map((o) => { const q = (t * 2 + o) % 1, [x, y] = pj(COLX, COLY, zw); return <ellipse key={o} cx={x} cy={y} rx={(CR + q * 430) * kw} ry={(CR + q * 430) * kw} fill="none" stroke="#d6fff0" strokeWidth={5 * (1 - q) + 0.5} opacity={(1 - q) * 0.6 * Math.min(1, q * 8)} />; })}
          {Array.from({length: 26}, (_, i) => { const x = w0[0] + ww * ((i * 0.618) % 1), y = w0[1] + wh * ((i * 0.377 + 0.1) % 1); return <path key={i} d={`M${x + wave(t, 1, i * 0.13) * 14} ${y}q${26 * kw * 2} ${-9 * wave(t, 2, i * 0.2)} ${70 * kw * 2} 0`} stroke="#c8fff0" strokeWidth={2.4} fill="none" opacity={0.3 + 0.25 * wave(t, 2, i * 0.31)} />; })}
          {[[0.62, 0.66, 1], [0.7, 0.58, 0.7], [0.8, 0.8, 0.85]].map(([x, y, s], i) => <g key={i} transform={`translate(${w0[0] + ww * x + wave(t, 1, i * 0.3) * 12} ${w0[1] + wh * y}) rotate(${i * 80 + wave(t, 1, i * 0.2) * 12}) scale(${s * kw * 2})`}><path d="M0 0L30 -8A32 32 0 1 1 26 16Z" fill="#2f7a46" stroke="#a5d68a" strokeWidth={2} />{i === 0 && Array.from({length: 8}, (_, k) => <path key={k} transform={`translate(-14 -6) rotate(${k * 45})`} d="M0 0C7 -8 6 -20 0 -27C-6 -20 -7 -8 0 0Z" fill="#ffe9ef" stroke="#e8a2b8" strokeWidth={1} />)}</g>)}
        </g>
        <rect x={w0[0]} y={w0[1]} width={ww} height={wh} fill="none" stroke="#c8fff0" strokeWidth={5} opacity={0.5} />
        {/* tiang ukur: segmen bersegi lapan, jalur bertanda */}
        {(() => { const top = 130, seg = 100, out: React.ReactNode[] = []; const zs: number[] = []; for (let z = top; z < zw; z += seg) zs.push(z); for (const z of zs.reverse()) { const z2 = Math.min(z + seg, zw), k = Math.round((z - top) / seg); for (const i of [5, 6, 7, 4, 3, 0, 1, 2]) { const A = cp(i, z), B = cp(i + 1, z), C = cp(i + 1, z2), D = cp(i, z2); let ar = 0; [A, B, C, D].forEach((p, j, q) => { const n = q[(j + 1) % 4]; ar += p[0] * n[1] - n[0] * p[1]; }); if (ar > 0) continue; const l = 0.72 + 0.4 * Math.max(0, Math.cos((i / 8) * TAU + 0.39 + 0.39 - 0.6)); out.push(<g key={`${z}${i}`}><path d={pl([A, B, C, D])} fill={mix((k % 2 ? [246, 232, 204] : [58, 132, 136]).map((v) => Math.min(255, v * l)), [24, 40, 42], fog(z) * 0.7)} stroke="#3a2a18" strokeOpacity={0.5} strokeWidth={1.4} />{k % 2 === 1 && <path d={pl([[A[0] + (B[0] - A[0]) * 0.3, A[1] + (B[1] - A[1]) * 0.3], [A[0] + (B[0] - A[0]) * 0.7, A[1] + (B[1] - A[1]) * 0.7], [D[0] + (C[0] - D[0]) * 0.5 , D[1] + (C[1] - D[1]) * 0.5]])} fill="#c4552f" opacity={0.8} />}</g>); } } return out; })()}
        <path d={pl(Array.from({length: 8}, (_, i) => cp(i, 100, 104)))} fill="#f7e6c2" stroke="#7a5230" strokeWidth={4} /><path d={pl(Array.from({length: 8}, (_, i) => cp(i, 100, 78)))} fill="#2f7f84" /><path d={pl(Array.from({length: 16}, (_, i) => { const a = (i / 16) * TAU, q = i % 2 ? 34 : 66; return pj(COLX + q * Math.cos(a), COLY + q * Math.sin(a), 100); }))} fill="#f0c76a" />
        {/* rasuk kayu merentang memegang tiang */}
        {[-1, 1].map((d) => <g key={d}><path d={pl([pj(d < 0 ? -S : COLX + 90, COLY - 24, 90), pj(d < 0 ? COLX - 90 : S, COLY - 24, 90), pj(d < 0 ? COLX - 90 : S, COLY + 24, 90), pj(d < 0 ? -S : COLX + 90, COLY + 24, 90)])} fill="#8a4f26" stroke="#3a1d0a" strokeWidth={3} /><path d={pl([pj(d < 0 ? -S : COLX + 90, COLY - 14, 90), pj(d < 0 ? COLX - 90 : S, COLY - 14, 90), pj(d < 0 ? COLX - 90 : S, COLY - 8, 90), pj(d < 0 ? -S : COLX + 90, COLY - 8, 90)])} fill="#d99a5c" /></g>)}
        <rect width={W} height={H} fill="url(#sun)" /><rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
