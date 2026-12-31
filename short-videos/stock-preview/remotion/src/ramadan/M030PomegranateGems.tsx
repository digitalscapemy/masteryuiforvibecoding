import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Biji delima sebagai permata low-poly: setiap biji polyhedron 3D berputar dengan pantulan faset sebenar. */
type P3 = [number, number, number];
// bentuk titis berfaset: cincin segi enam + puncak
const RING: [number, number, number][] = [[-0.96, 0.26, 0], [-0.52, 0.76, 0.5], [0.12, 0.86, 0], [0.66, 0.5, 0.5]];
const NS = 7, V: P3[] = [[0, -1.12, 0]]; RING.forEach(([y, r, o]) => { for (let i = 0; i < NS; i++) { const a = ((i + o) / NS) * TAU; V.push([Math.cos(a) * r, y, Math.sin(a) * r]); } }); V.push([0, 1.0, 0]);
const F: number[][] = (() => { const f: number[][] = [], id = (k: number, i: number) => 1 + k * NS + ((i % NS) + NS) % NS; for (let i = 0; i < NS; i++) { f.push([0, id(0, i), id(0, i + 1)]); for (let k = 0; k < 3; k++) { const s = RING[k + 1][2] > RING[k][2] ? 0 : 1; if (s === 0) { f.push([id(k, i), id(k + 1, i), id(k, i + 1)]); f.push([id(k, i + 1), id(k + 1, i), id(k + 1, i + 1)]); } else { f.push([id(k, i), id(k + 1, i), id(k + 1, i + 1)]); f.push([id(k, i), id(k + 1, i + 1), id(k, i + 1)]); } } f.push([id(3, i), V.length - 1, id(3, i + 1)]); } return f; })();
const cross = (a: P3, b: P3): P3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a: P3): P3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const ramp = (s: number) => { const c = [[40, 2, 14], [110, 4, 28], [190, 14, 44], [240, 52, 78], [255, 140, 150], [255, 240, 236]], q = Math.max(0, Math.min(4.999, s * 5)), i = Math.floor(q), f = q - i; return `rgb(${c[i].map((v, k) => Math.round(v + (c[i + 1][k] - v) * f)).join(',')})`; };

const Gem: React.FC<{x: number; y: number; s: number; ry: number; rz: number; rx: number; t: number; ph: number; dim?: number}> = ({x, y, s, ry, rz, rx, t, ph, dim = 1}) => {
  const [ca, sa, cb, sb, cc, sc] = [Math.cos(ry), Math.sin(ry), Math.cos(rx), Math.sin(rx), Math.cos(rz), Math.sin(rz)];
  const v = V.map(([a, b, c]) => { const x1 = a * ca + c * sa, z1 = -a * sa + c * ca, y2 = b * cb - z1 * sb, z2 = b * sb + z1 * cb; return [x1 * cc - y2 * sc, x1 * sc + y2 * cc, z2] as P3; });
  const L = norm([-0.55 + 0.3 * wave(t, 1, 0.1), -0.7, 0.62 + 0.15 * wave(t, 1, 0.35)]);
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s})`}>
      {F.map((f, i) => { const [a, b, c] = f.map((k) => v[k]); let n = norm(cross([b[0] - a[0], b[1] - a[1], b[2] - a[2]], [c[0] - a[0], c[1] - a[1], c[2] - a[2]])); const m = [(a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3, (a[2] + b[2] + c[2]) / 3]; if (n[0] * m[0] + n[1] * m[1] + n[2] * m[2] < 0) n = [-n[0], -n[1], -n[2]]; if (n[2] < 0.02) return null; const d = n[0] * L[0] + n[1] * L[1] + n[2] * L[2], h = norm([L[0], L[1], L[2] + 1]), sp = Math.pow(Math.max(0, n[0] * h[0] + n[1] * h[1] + n[2] * h[2]), 26), back = Math.max(0, -(n[0] * L[0] + n[1] * L[1])) * 0.34; const col = ramp((0.1 + Math.max(0, d) * 0.46 + back + sp * 0.62) * dim); return <path key={i} d={`M${a[0].toFixed(3)} ${a[1].toFixed(3)}L${b[0].toFixed(3)} ${b[1].toFixed(3)}L${c[0].toFixed(3)} ${c[1].toFixed(3)}Z`} fill={col} stroke={col} strokeWidth={0.014} strokeLinejoin="round" />; })}
      {/* biji dalam samar */}
      <g transform={`rotate(${(rz * 180) / Math.PI})`}><ellipse cy={0.1} rx={0.2} ry={0.42} fill="#ffd9c4" opacity={0.17 + 0.08 * wave(t, 1, ph)} /></g>
    </g>
  );
};
// kelompok: susunan heksagon dalam bulatan di kiri, dari belakang ke depan
const CLU = (() => { const r = mulberry32(9), o: {x: number; y: number; s: number; a: number; z: number; p: number; k: number; d: number}[] = []; for (let j = -5; j <= 5; j++) for (let i = -6; i <= 6; i++) { const x = (i + (j % 2 ? 0.5 : 0)) * 142, y = j * 116, d = Math.hypot(x / 640, y / 560); if (d > 1.02) continue; o.push({x: 540 + x + (r() - 0.5) * 26, y: 540 + y + (r() - 0.5) * 24, s: 84 + r() * 12 - d * 12, a: r() * TAU, z: Math.atan2(y, x) + Math.PI / 2 + (r() - 0.5) * 0.7, p: r(), k: r() > 0.5 ? 1 : -1, d}); } return o.sort((a, b) => b.d - a.d); })();
const FLY = [[1190, 250, 64, 0.1], [1290, 760, 80, 0.4], [1530, 910, 48, 0.7], [1420, 140, 38, 0.25], [1160, 930, 44, 0.85], [1660, 640, 30, 0.55]];
const GLIT = (() => { const r = mulberry32(19); return Array.from({length: 40}, () => ({x: 40 + r() * 1300, y: 40 + r() * 1000, p: r(), k: 1 + Math.floor(r() * 3), s: 0.4 + r() * 0.8})); })();

export const M030PomegranateGems: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#16030a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg" cx="0.28" cy="0.5" r="0.85"><stop offset="0" stopColor="#8a0f2c" /><stop offset="0.45" stopColor="#420717" /><stop offset="1" stopColor="#120208" /></radialGradient>
          <linearGradient id="md" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff2d2" /><stop offset="1" stopColor="#d99a72" /></linearGradient><radialGradient id="fd" gradientUnits="userSpaceOnUse" cx="480" cy="480" r="760"><stop offset="0.45" stopColor="#16030a" stopOpacity="0" /><stop offset="1" stopColor="#16030a" stopOpacity="0.62" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* poligon latar */}
        {Array.from({length: 26}, (_, i) => { const x = 1000 + ((i * 397) % 960), y = (i * 251) % 1080; return <path key={i} d={`M${x} ${y}l${120 + (i % 4) * 40} ${-60 + (i % 5) * 34}l${-40 + (i % 3) * 30} ${150}Z`} fill="#c2224a" opacity={0.05 + 0.04 * wave(t, 1, i * 0.11)} />; })}
        {/* kulit & membran berfaset */}
        {Array.from({length: 22}, (_, i) => { const a = (i / 22) * TAU, b = ((i + 1) / 22) * TAU, p = (r: number, q: number) => `${540 + Math.cos(q) * r * 1.13} ${540 + Math.sin(q) * r}`, l = 0.5 + 0.5 * Math.cos(a + 2.4 + 0.3 * wave(t, 1)); return <g key={i}><path d={`M${p(590, a)}L${p(682 + (i % 2) * 14, a)}L${p(682 + ((i + 1) % 2) * 14, b)}L${p(590, b)}Z`} fill={ramp(0.16 + l * 0.42)} /><path d={`M${p(560, a)}L${p(612, a)}L${p(612, b)}L${p(560, b)}Z`} fill={i % 2 ? '#f4d9b4' : '#e2b98e'} opacity={0.62 + l * 0.38} /></g>; })}
        <ellipse cx={540} cy={540} rx={650} ry={572} fill="#5a0a1e" />
        {[20, 95, 168, 236, 305].map((a, i) => <path key={a} transform={`translate(540 540) rotate(${a})`} d="M0 -12L620 -44L640 0L620 40L0 12Z" fill="url(#md)" opacity={0.8} />)}
        {CLU.map((c, i) => <Gem key={i} x={c.x} y={c.y + 5 * wave(t, 2, c.p)} s={c.s * (1 + 0.03 * wave(t, 2, c.p + 0.2))} ry={c.a + c.k * TAU * t} rx={0.35 + 0.2 * wave(t, 1, c.p)} rz={c.z} t={t} ph={c.p} dim={1.08 - c.d * 0.25} />)}
        <circle cx={480} cy={480} r={760} fill="url(#fd)" />
        {/* biji terbang */}
        {FLY.map(([x, y, s, p], i) => <Gem key={i} x={x + 26 * wave(t, 1, p)} y={y + 34 * wave(t, 1, p + 0.25)} s={s} ry={p * TAU + (i % 2 ? 1 : -1) * TAU * t} rx={0.5 + p * 2} rz={p * 6 + 0.4 * wave(t, 1, p)} t={t} ph={p} />)}
        {GLIT.map((g, i) => { const v = Math.max(0, wave(t, g.k, g.p)) ** 6 * g.s; return <path key={i} transform={`translate(${g.x} ${g.y}) scale(${v})`} d="M0 -44L5 -5L44 0L5 5L0 44L-5 5L-44 0L-5 -5Z" fill="#fff4ee" />; })}
      </svg>
    </AbsoluteFill>
  );
};
