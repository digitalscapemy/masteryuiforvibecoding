import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Low-poly: burung madu terapung menghirup nektar heliconia yang tergantung; semua bentuk dibina daripada faset. */
type RGB = number[];
const mix = (a: RGB, b: RGB, k: number) => a.map((v, i) => v + (b[i] - v) * Math.max(0, Math.min(1, k)));
const css = (c: RGB) => `rgb(${c.map((v) => Math.round(Math.max(0, Math.min(255, v)))).join(',')})`;
/** Jaring segi tiga berjitter dalam kotak, warna ikut kedudukan. */
const mesh = (seed: number, x0: number, y0: number, w: number, h: number, nx: number, ny: number, f: (u: number, v: number, q: number) => RGB) => {
  const r = mulberry32(seed), V = Array.from({length: ny + 1}, (_, j) => Array.from({length: nx + 1}, (_, i) => [x0 + (i / nx) * w + (i % nx ? (r() - 0.5) * (w / nx) * 0.8 : 0), y0 + (j / ny) * h + (j % ny ? (r() - 0.5) * (h / ny) * 0.8 : 0)]));
  const out: {d: string; c: string; x: number; y: number}[] = [];
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = V[j][i], b = V[j][i + 1], c = V[j + 1][i], d = V[j + 1][i + 1]; for (const t of (i + j) % 2 ? [[a, b, c], [b, d, c]] : [[a, b, d], [a, d, c]]) { const cx = (t[0][0] + t[1][0] + t[2][0]) / 3, cy = (t[0][1] + t[1][1] + t[2][1]) / 3; out.push({d: `M${t.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L')}Z`, c: css(f((cx - x0) / w, (cy - y0) / h, r())), x: cx, y: cy}); } }
  return out;
};
const M: React.FC<{m: ReturnType<typeof mesh>; clip: string; o?: number}> = ({m, clip, o = 1}) => <g clipPath={`url(#${clip})`} opacity={o}>{m.map((t, i) => <path key={i} d={t.d} fill={t.c} stroke={t.c} strokeWidth={1} />)}</g>;
const BG = mesh(3, 0, 0, W, H, 17, 10, (u, v, q) => { const g = Math.exp(-(((u - 0.62) / 0.32) ** 2 + ((v - 0.4) / 0.42) ** 2)); return mix(mix([10, 52, 58], [22, 96, 84], v + (q - 0.5) * 0.5), [142, 208, 142], g * 0.72 + (q - 0.5) * 0.12); });
const BODY = 'M250 -92L214 -132L160 -146L108 -128L74 -92L20 -66L-60 -20L-140 50L-196 116L-160 124L-90 116L-10 92L70 48L128 -6L160 -46L206 -68Z';
const bodyM = mesh(7, -210, -160, 480, 300, 13, 9, (u, v, q) => { const throat = Math.exp(-(((u - 0.8) / 0.12) ** 2 + ((v - 0.42) / 0.2) ** 2)), top = 1 - v; let c = mix([12, 96, 84], [44, 196, 128], top + (q - 0.5) * 0.5); if (v > 0.5 + (0.75 - u) * 0.36) c = mix([214, 236, 214], [150, 190, 176], q); c = mix(c, [236, 40, 76], throat * 1.6 > 0.7 ? 0.95 - q * 0.35 : 0); return mix(c, [190, 255, 170], top > 0.72 ? 0.35 * q : 0); });
const TAIL = 'M-120 40L-300 190L-262 206L-226 200L-206 226L-164 196L-90 112Z', tailM = mesh(9, -310, 30, 230, 210, 6, 5, (u, v, q) => mix([14, 42, 76], [36, 128, 132], q * 0.8 + u * 0.3));
const WING = 'M0 0L-30 -90L-84 -200L-150 -296L-214 -372L-206 -300L-180 -250L-196 -254L-158 -190L-168 -186L-128 -128L-134 -122L-92 -72L-94 -62L-44 -20Z', wingM = mesh(12, -230, -380, 240, 390, 7, 10, (u, v, q) => mix(mix([24, 74, 110], [92, 206, 196], v * 0.8 + (q - 0.5) * 0.6), [220, 255, 236], u > 0.7 ? 0.3 : 0));
// heliconia: braktea berselang seli bergantung
const BR = Array.from({length: 7}, (_, i) => ({y: 150 + i * 112, d: i % 2 ? 1 : -1, s: 1.12 - i * 0.085}));
const brD = 'M0 -34L60 -44L130 -26L196 20L236 74L180 60L120 58L56 40L0 34Z', brM = mesh(15, -4, -50, 246, 130, 8, 4, (u, v, q) => mix(mix([214, 34, 52], [255, 108, 60], 1 - v + (q - 0.5) * 0.5), [255, 208, 78], u > 0.74 ? 0.8 : u > 0.6 ? 0.35 : 0));
const LEAF = 'M0 0L90 -120L230 -210L400 -250L560 -230L470 -130L340 -40L180 20Z', leafM = mesh(18, -4, -254, 570, 280, 9, 5, (u, v, q) => mix([16, 84, 66], [96, 184, 88], 0.9 - v + (q - 0.5) * 0.45));

export const F431HummingbirdFacets: React.FC = () => {
  const t = useT(), F = 38, x = 985 + 26 * wave(t, 2) + 12 * wave(t, 3, 0.2), y = 520 + 20 * wave(t, 2, 0.25) + 7 * wave(t, 5), sway = 1.8 * wave(t, 2, 0.1);
  const wing = (ph: number) => { const s = wave(t, F, ph); return {a: -8 + s * 62, k: 0.72 + 0.28 * Math.cos(s * 1.2)}; };
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>{[['b', BODY], ['t', TAIL], ['w', WING], ['r', brD], ['l', LEAF]].map(([i, d]) => <clipPath key={i} id={i}><path d={d} /></clipPath>)}
          <linearGradient id="dk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#06262c" stopOpacity="0.75" /><stop offset="0.5" stopColor="#06262c" stopOpacity="0" /></linearGradient></defs>
        {BG.map((p, i) => <path key={i} d={p.d} fill={p.c} stroke={p.c} strokeWidth={1.2} />)}
        {BG.map((p, i) => i % 3 ? null : <path key={i} d={p.d} fill="#e6ffc4" opacity={Math.max(0, 0.16 * wave(t, 2, -(p.x + p.y) / 1500))} />)}
        <rect width={W} height={H} fill="url(#dk)" />
        {[[1980, 900, 1.5, -168, 0], [-60, 1080, 1.2, -6, 0.3], [330, 1150, 1.0, -34, 0.5], [2000, 260, 1.1, 172, 0.7], [1500, 1160, 1.1, 196, 0.2]].map(([a, b, s, q, p], i) => <g key={i} transform={`translate(${a} ${b}) rotate(${q + 2.5 * wave(t, 1, p)}) scale(${s} ${q > 90 || q < -90 ? -s : s})`} opacity={i > 2 ? 0.75 : 1}><M m={leafM} clip="l" /><path d="M0 0L230 -110L560 -230" stroke="#c9f09a" strokeWidth={5} fill="none" /></g>)}
        <g transform={`translate(1545 -60) rotate(${sway})`}>
          <path d={`M-12 0L${-8} 960L8 960L12 0Z`} fill="#c22a3c" /><path d="M2 0L0 960L8 960L12 0Z" fill="#7d1530" />
          {BR.map((b, i) => <g key={i} transform={`translate(0 ${b.y}) scale(${b.d * b.s} ${b.s}) rotate(${10 + 1.6 * wave(t, 2, i * 0.12)})`}><path d="M150 14L196 -34L214 -40L206 -16L178 24Z" fill="#ffe08a" /><path d="M186 30L236 -4L252 -4L240 18L206 44Z" fill="#ffb84a" /><M m={brM} clip="r" /></g>)}
          <path d="M-8 940L0 1010L8 940Z" fill="#ff9a4a" />
        </g>
        <g transform={`translate(${x} ${y}) rotate(${-10 + 3 * wave(t, 2, 0.4)})`}>
          {[0.05, 0].map((p, i) => { const w = wing(p + 0.06); return <g key={i} transform={`translate(70 -84) rotate(${w.a + 38}) scale(${w.k * 0.94} 0.94)`} opacity={i ? 0.75 : 0.25}><M m={wingM} clip="w" /></g>; })}
          <g transform={`rotate(${5 * wave(t, 4)} -110 80)`}><M m={tailM} clip="t" /></g>
          <M m={bodyM} clip="b" />
          <path d="M236 -104L420 -122L246 -86Z" fill="#1b2433" /><path d="M236 -104L420 -122L240 -96Z" fill="#54657e" /><path d={`M418 -122L${440 + 14 * wave(t, 8)} -126`} stroke="#ffb0b8" strokeWidth={3.4} strokeLinecap="round" />
          <path d="M184 -112L198 -122L212 -114L208 -100L192 -98Z" fill="#0b1018" /><path d="M196 -116L204 -118L202 -110Z" fill="#fff" /><path d="M170 -104L180 -110L182 -100Z" fill="#f4fff0" />
          <path d="M20 84L34 112M20 84L16 114M40 76L56 102M40 76L38 106" stroke="#2b3444" strokeWidth={5} strokeLinecap="round" />
          {[0.09, 0.045, 0].map((p, i) => { const w = wing(p); return <g key={i} transform={`translate(44 -58) rotate(${w.a}) scale(${w.k * 1.1} 1.1)`} opacity={[0.18, 0.34, 0.95][i]}><M m={wingM} clip="w" /></g>; })}
          <path d="M60 -80L10 -56L36 -30L84 -46Z" fill="#2fb487" /><path d="M60 -80L84 -46L36 -30Z" fill="#17806c" />
        </g>
        {Array.from({length: 16}, (_, i) => { const p = (t * 2 + i / 16) % 1, xx = 1330 + 120 * Math.sin(i * 2.7) + 60 * p, yy = 420 + (i * 37) % 160 + p * 300; return <path key={i} transform={`translate(${xx} ${yy}) rotate(${p * 200 + i * 40}) scale(${Math.sin(Math.PI * p)})`} d="M-8 0L0 -8L8 0L0 8Z" fill="#ffe28a" opacity={0.85} />; })}
      </svg>
    </AbsoluteFill>
  );
};
