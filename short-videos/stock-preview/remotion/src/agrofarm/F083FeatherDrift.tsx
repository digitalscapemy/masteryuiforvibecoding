import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Bulu pelepah angsa putih jatuh berayun dan berpusing dalam ruang biru debu; tiga lapis kedalaman, bayang lembut di dinding. */
const r = mulberry32(83);
type Barb = {u: number; s: 1 | -1; l: number; a: number; c: number};
const mk = (seed: number) => { const q = mulberry32(seed); return Array.from({length: 150}, (_, i): Barb => { const u = i / 150; return {u, s: i % 2 ? 1 : -1, l: (0.9 + q() * 0.16) * (q() > 0.96 ? 0.6 : 1), a: 0.62 + q() * 0.1, c: q()}; }); };
const SETS = [mk(1), mk(2), mk(3)];
/** Bulu lentur sepanjang L; bend = lengkung tangkai, squash = putaran 3D (cos). */
const Feather: React.FC<{set: number; L: number; bend: number; sq: number; soft?: boolean; id: string}> = ({set, L, bend, sq, soft, id}) => {
  const at = (u: number) => { const x = Math.sin(u * Math.PI * 0.9) * bend, y = (0.5 - u) * L; return [x, y]; };
  const prof = (u: number, s: number) => L * (s > 0 ? 0.13 : 0.19) * Math.pow(Math.sin(Math.min(1, u * 1.02 + 0.04) * Math.PI), 0.62) * (0.7 + 0.45 * (1 - u));
  let edgeA = '', edgeB = '';
  for (let i = 0; i <= 26; i++) { const u = 0.2 + (i / 26) * 0.8, p = at(u), w = prof((u - 0.2) / 0.8, 1), v = prof((u - 0.2) / 0.8, -1); edgeA += `${i ? 'L' : 'M'}${((p[0] + w) * sq).toFixed(1)} ${(p[1] - w * 0.5).toFixed(1)}`; edgeB = `L${((p[0] - v) * sq).toFixed(1)} ${(p[1] - v * 0.5).toFixed(1)}` + edgeB; }
  const st = [0, 0.25, 0.5, 0.75, 1].map((u) => { const p = at(u); return `${(p[0] * sq).toFixed(1)} ${p[1].toFixed(1)}`; });
  return (
    <g>
      <path d={edgeA + edgeB + 'Z'} fill={`url(#${id})`} />
      {!soft && SETS[set].map((b, i) => { const u = 0.2 + b.u * 0.8, p = at(u), w = prof(b.u, b.s) * b.l, dx = b.s * w; return <path key={i} d={`M${(p[0] * sq).toFixed(1)} ${p[1].toFixed(1)}Q${((p[0] + dx * 0.6) * sq).toFixed(1)} ${(p[1] - w * 0.12).toFixed(1)} ${((p[0] + dx) * sq).toFixed(1)} ${(p[1] - w * b.a).toFixed(1)}`} stroke={b.c > 0.55 ? '#ffffff' : b.c > 0.2 ? '#d3e0ec' : '#a9bfd4'} strokeWidth={L * 0.0062} fill="none" strokeLinecap="round" opacity={0.85} />; })}
      {!soft && Array.from({length: 22}, (_, i) => { const u = 0.13 + (i / 22) * 0.12, p = at(u), s = i % 2 ? 1 : -1, l = L * (0.05 + (i % 5) * 0.014), w = s * l; return <path key={`d${i}`} d={`M${p[0] * sq} ${p[1]}q${w * 0.7 * sq} ${l * 0.1} ${w * sq} ${-l * 0.5 + (i % 3) * l * 0.4}`} stroke="#f7fbff" strokeWidth={L * 0.004} fill="none" strokeLinecap="round" opacity={0.8} />; })}
      <path d={`M${st[0]}Q${st[1]} ${st[2]}T${st[4]}`} stroke="#8fa9c2" strokeWidth={L * 0.017} fill="none" strokeLinecap="round" transform="translate(1.5 1.5)" /><path d={`M${st[0]}Q${st[1]} ${st[2]}T${st[4]}`} stroke="#fdfeff" strokeWidth={L * 0.012} fill="none" strokeLinecap="round" />
    </g>
  );
};
/** Lapisan: jauh (kecil, kabur warna), tengah, dekat. */
const F = [
  ...Array.from({length: 11}, (_, i) => ({x: 60 + i * 178 + r() * 60, ph: r(), L: 120 + r() * 60, z: 0, set: i % 3, sw: 50 + r() * 40, k: 2, rk: 1, a: r() * 360})),
  ...Array.from({length: 5}, (_, i) => ({x: [250, 760, 1180, 1500, 1790][i], ph: [0.1, 0.66, 0.35, 0.86, 0.5][i], L: 300 + r() * 90, z: 1, set: i % 3, sw: 110 + r() * 60, k: 2 + (i % 2), rk: 1, a: 40 + r() * 80})),
  {x: 1330, ph: 0.0, L: 640, z: 2, set: 1, sw: 150, k: 2, rk: 1, a: 60},
  {x: 640, ph: 0.52, L: 540, z: 2, set: 2, sw: 130, k: 2, rk: 1, a: -50},
];

export const F083FeatherDrift: React.FC = () => {
  const t = useT();
  const pose = (f: (typeof F)[0]) => { const p = (t + f.ph) % 1, m = f.L * 0.75, s = wave(t, f.k, f.ph), v = wave(t, f.k, f.ph + 0.25); return {x: f.x + s * f.sw, y: -m + p * (H + 2 * m) - Math.abs(s) * f.sw * 0.34, rot: f.a + v * 34 + s * 12, sq: 0.62 + 0.38 * wave(t, f.k, f.ph + 0.4), bend: f.L * 0.13 * v + f.L * 0.05}; };
  return (
    <AbsoluteFill style={{background: '#a9c3d8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#dbe8f2" /><stop offset="0.45" stopColor="#b3cbdf" /><stop offset="1" stopColor="#6f93b4" /></linearGradient>
          <linearGradient id="ry" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="0.5" stopColor="#fff" stopOpacity="0.5" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
          <linearGradient id="f1" x1="0" y1="0" x2="1" y2="0.4"><stop offset="0" stopColor="#fafdff" /><stop offset="0.5" stopColor="#dfe9f3" /><stop offset="1" stopColor="#b3c8dc" /></linearGradient>
          <linearGradient id="f0" x1="0" y1="0" x2="1" y2="0.4"><stop offset="0" stopColor="#e6eff7" /><stop offset="1" stopColor="#c2d5e6" /></linearGradient>
          <linearGradient id="fs"><stop offset="0" stopColor="#3f6488" /><stop offset="1" stopColor="#3f6488" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={-200 + i * 420 + wave(t, 1, i * 0.23) * 60} y={-300} width={150 + i * 50} height={1700} fill="url(#ry)" opacity={0.45 + 0.15 * wave(t, 1, i * 0.3)} transform={`rotate(24 ${i * 420} 540)`} />)}
        {F.map((f, i) => { const p = pose(f); return <g key={i} transform={`translate(${p.x + 40 + f.z * 50} ${p.y + 50 + f.z * 60}) rotate(${p.rot}) scale(${1 + f.z * 0.05})`} opacity={[0.05, 0.1, 0.1][f.z]}><Feather set={f.set} L={f.L} bend={p.bend} sq={p.sq} soft id="fs" /></g>; })}
        {F.map((f, i) => { const p = pose(f); return <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.rot})`} opacity={f.z ? 1 : 0.6}><Feather set={f.set} L={f.L} bend={p.bend} sq={p.sq} id={f.z ? 'f1' : 'f0'} soft={!f.z} /></g>; })}
        {Array.from({length: 44}, (_, i) => { const p = (t * (1 + (i % 2)) + i / 44) % 1, x = (i * 313) % 1920; return <circle key={i} cx={x + wave(t, 2, i * 0.17) * 30} cy={-10 + p * 1100} r={1.6 + (i % 4)} fill="#fff" opacity={0.55} />; })}
      </svg>
    </AbsoluteFill>
  );
};
