import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Isometrik: biri-biri di atas penimbang ternakan; jarum tanpa angka berayun, seekor lagi menunggu di jalan masuk. */
type Pt = [number, number];
const f1 = (n: number) => n.toFixed(1);
/** Lengkung licin (Catmull-Rom) melalui titik. */
const curve = (p: Pt[], closed = true) => {
  const n = p.length, g = (i: number) => (closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
    d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`;
  }
  return closed ? d + 'Z' : d;
};
/** Tiub berlainan tebal sepanjang titik (kaki, leher, tanduk, ekor). */
const tube = (p: Pt[], w: number[]) => {
  const l: Pt[] = [], r: Pt[] = [];
  p.forEach(([x, y], i) => {
    const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], q = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const nx = (-(b[1] - a[1]) / q) * w[i] / 2, ny = ((b[0] - a[0]) / q) * w[i] / 2;
    l.push([x + nx, y + ny]); r.unshift([x - nx, y - ny]);
  });
  return curve([...l, ...r]);
};
const X0 = 1060, Y0 = 640, S = 1.35;
const iso = (x: number, y: number, z: number): Pt => [X0 + (x - y) * 0.866 * S, Y0 + (x + y) * 0.5 * S - z * S];
const poly = (p: Pt[]) => 'M' + p.map(([a, b]) => `${f1(a)} ${f1(b)}`).join('L') + 'Z';
const Box: React.FC<{x: number; y: number; z: number; w: number; d: number; h: number; c: [string, string, string]}> = ({x, y, z, w, d, h, c}) => <g><path d={poly([iso(x, y, z + h), iso(x + w, y, z + h), iso(x + w, y + d, z + h), iso(x, y + d, z + h)])} fill={c[0]} /><path d={poly([iso(x, y + d, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x, y + d, z + h)])} fill={c[1]} /><path d={poly([iso(x + w, y, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x + w, y, z + h)])} fill={c[2]} /></g>;
const YL: [string, string, string] = ['#ffd95a', '#f0b42e', '#c98a1c'], GY: [string, string, string] = ['#e9eff3', '#b9c6cf', '#8d9ca7'], BL: [string, string, string] = ['#4f9fd8', '#2f7ab5', '#205a8c'], WD: [string, string, string] = ['#e3b074', '#bd8347', '#925f2e'];
/** Biri-biri isometrik menghadap +x (kanan bawah). */
const Ewe: React.FC<{x: number; y: number; z: number; s: number; t: number; ph: number; wool: [string, string]; face: string; walk?: number}> = ({x, y, z, s, t, ph, wool, face, walk = 0}) => {
  const q = (a: number, b: number, c: number) => iso(x + a * s, y + b * s, z + c * s), r = mulberry32(5);
  const legs = [[-44, -18, 0], [44, -18, 0.5], [-44, 20, 0.5], [44, 20, 0]].map(([a, b, p], i) => { const st = walk * wave(t, 6, p + ph) * 12, [u, v] = q(a, b, 46), [m, n] = q(a + st, b, Math.max(0, walk * wave(t, 6, p + ph + 0.25)) * 8); return <path key={i} d={`M${f1(u)} ${f1(v)}L${f1(m)} ${f1(n)}`} stroke={i < 2 ? '#2a2226' : face} strokeWidth={17 * s} strokeLinecap="round" />; });
  const puffs = Array.from({length: 34}, (_, i) => { const a = i * 2.4, k = Math.sqrt((i + 0.5) / 34), h = Math.sqrt(1 - k * k * 0.92); return {a: Math.cos(a) * 66 * k, b: Math.sin(a) * 32 * k, c: 74 + h * 34 + (i % 3) * 3, r: 25 + r() * 6}; }).sort((m, n) => m.a + m.b - (n.a + n.b) + (m.c - n.c) * 0.4);
  const nod = wave(t, 2, ph) * 4, [hx, hy] = q(92, 4, 112 + nod), [sx, sy] = iso(x, y, z);
  return <g><ellipse cx={sx} cy={sy} rx={112 * s * S} ry={50 * s * S} fill="#1c3b52" opacity={0.25} transform={`rotate(30 ${sx} ${sy})`} />{legs}
    {[[0, 0, 62, 60]].map(([a, b, c, w], i) => { const [u, v] = q(a, b, c + 12); return <ellipse key={i} cx={u} cy={v} rx={w * 1.42 * s} ry={w * 0.86 * s} fill={wool[1]} transform={`rotate(24 ${u} ${v})`} />; })}
    {puffs.map((p, i) => { const [u, v] = q(p.a, p.b, p.c); return <g key={i}><circle cx={u} cy={v + 4 * s} r={p.r * s * 1.12} fill={wool[1]} /><circle cx={u - 2 * s} cy={v - 3 * s} r={p.r * s} fill={wool[0]} /></g>; })}
    <g transform={`translate(${f1(hx)} ${f1(hy)}) scale(${s * 1.28})`}><path d="M-32 -16C-56 -22 -66 -4 -68 8C-50 14 -36 8 -26 -4Z" fill={face} transform={`rotate(${wave(t, 3, ph) * 7} -30 -8)`} /><path d="M20 -24C40 -38 56 -32 62 -22C50 -8 34 -8 20 -12Z" fill={face} transform={`rotate(${-wave(t, 3, ph) * 7} 22 -18)`} /><path d="M-28 -28C-10 -44 18 -42 26 -24C36 0 40 26 30 42C18 54 2 48 -8 34C-22 18 -36 -8 -28 -28Z" fill={face} /><path d="M8 34C18 26 30 28 33 36C30 50 14 50 8 34Z" fill="#fff" opacity={0.22} /><ellipse cx={-8} cy={-4} rx={5.5} ry={6.5} fill="#fff" /><circle cx={-7} cy={-3} r={3.6} fill="#121013" /><ellipse cx={21} cy={-9} rx={4.5} ry={6} fill="#fff" /><circle cx={22} cy={-8} r={3.2} fill="#121013" />{[[-20, -36, 17], [-2, -44, 19], [16, -38, 16]].map(([a, b, c], i) => <circle key={i} cx={a} cy={b} r={c} fill={wool[0]} stroke={wool[1]} strokeWidth={2} />)}</g></g>;
};
export const K030WeighPlatform: React.FC = () => {
  const t = useT(), sag = 6 + wave(t, 2) * 4 + wave(t, 6) * 1.5, nd = 34 + wave(t, 2, -0.06) * 24 + wave(t, 6, -0.06) * 6;
  const rail = (y: number, k: string) => <g key={k}>{[-150, -50, 50, 150].map((x) => <Box key={x} x={x - 6} y={y - 6} z={30} w={12} d={12} h={118} c={BL} />)}{[72, 134].map((z) => <Box key={z} x={-156} y={y - 5} z={z} w={312} d={10} h={11} c={BL} />)}</g>;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c8ebf7" /><stop offset="1" stopColor="#8cc8e4" /></linearGradient><radialGradient id="sh"><stop offset="0" stopColor="#1c5a80" stopOpacity=".5" /><stop offset="1" stopColor="#1c5a80" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 9}, (_, i) => <path key={i} d={poly([iso(-1200, -900 + i * 220, 0), iso(1200, -900 + i * 220, 0), iso(1200, -890 + i * 220, 0), iso(-1200, -890 + i * 220, 0)])} fill="#fff" opacity={0.2} />)}
        <ellipse cx={1040} cy={760} rx={860} ry={300} fill="url(#sh)" />
        <Box x={-520} y={-230} z={-26} w={860} d={460} h={26} c={['#9edb8b', '#6db562', '#4f9450']} />
        {Array.from({length: 70}, (_, i) => { const x = -506 + ((i * 137) % 830), y = -216 + ((i * 89) % 430); if (Math.abs(y) < 110 && x > -500) return null; const [a, b] = iso(x, y, 0), s = wave(t, 2, i * 0.07) * 3; return <path key={i} d={`M${a - 6} ${b}q${s - 3} -9 ${s - 5} -17M${a} ${b}q${s} -12 ${s + 1} -23M${a + 6} ${b}q${s + 3} -8 ${s + 8} -15`} stroke={i % 2 ? '#4f9450' : '#7cc26c'} strokeWidth={4} fill="none" strokeLinecap="round" />; })}
        {/* jalan masuk kayu */}
        <Box x={-500} y={-86} z={0} w={320} d={172} h={16} c={WD} />{Array.from({length: 8}, (_, i) => <path key={i} d={poly([iso(-496 + i * 40, -84, 16), iso(-492 + i * 40, -84, 16), iso(-492 + i * 40, 84, 16), iso(-496 + i * 40, 84, 16)])} fill="#925f2e" opacity={0.7} />)}
        {/* penimbang */}
        <Box x={-170} y={-100} z={0} w={340} d={200} h={12} c={GY} />{[[-150, -80], [130, -80], [-150, 60], [130, 60]].map(([x, y], i) => <Box key={i} x={x} y={y} z={12} w={20} d={20} h={22 - sag} c={['#5c6b76', '#44525c', '#333f47']} />)}
        {rail(-100, 'a')}
        <Box x={-164} y={-94} z={34 - sag} w={328} d={188} h={14} c={YL} />{Array.from({length: 7}, (_, i) => <path key={i} d={poly([iso(-140 + i * 44, -80, 48 - sag), iso(-120 + i * 44, -80, 48 - sag), iso(-120 + i * 44, 80, 48 - sag), iso(-140 + i * 44, 80, 48 - sag)])} fill="#e09f22" opacity={0.5} />)}
        <Ewe x={-6} y={0} z={48 - sag} s={1.12} t={t} ph={0} wool={['#fffaf0', '#d5cdbf']} face="#3a3136" />
        {rail(100, 'b')}
        <Ewe x={-350} y={4} z={16} s={0.94} t={t} ph={0.35} wool={['#f3dcb6', '#cda877']} face="#7b4a32" />
        {/* tiang dail */}
        <Box x={206} y={-60} z={0} w={22} d={22} h={250} c={BL} />
        {(() => { const [a, b] = iso(217, -49, 330); return <g transform={`translate(${a} ${b})`}><circle cx={10} cy={8} r={128} fill="#205a8c" /><circle r={128} fill="#4f9fd8" /><circle r={108} fill="#fff" />{[['#7fd08a', -120, -40], ['#ffd95a', -40, 40], ['#ff8a6b', 40, 120]].map(([c, x, y], i) => { const p = (d: number, r: number) => `${f1(Math.sin(((d as number) * Math.PI) / 180) * r)} ${f1(-Math.cos(((d as number) * Math.PI) / 180) * r)}`; return <path key={i} d={`M${p(x as number, 96)}A96 96 0 0 1 ${p(y as number, 96)}L${p(y as number, 76)}A76 76 0 0 0 ${p(x as number, 76)}Z`} fill={c as string} />; })}{Array.from({length: 25}, (_, i) => <path key={i} transform={`rotate(${-120 + i * 10})`} d={`M0 -96V${i % 4 ? -88 : -72}`} stroke="#2b3f4e" strokeWidth={i % 4 ? 3 : 5} />)}<g transform={`rotate(${nd - 30})`}><path d="M-6 22L0 -80L6 22Z" fill="#d8432f" /></g><circle r={13} fill="#2b3f4e" /><circle r={5} fill="#fff" /><path d="M-84 -50A98 98 0 0 1 -30 -93" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.7} fill="none" /></g>; })()}
        {/* baldi & jerami */}
        <Box x={250} y={120} z={0} w={80} d={64} h={50} c={['#ffe08a', '#eebf55', '#c9953a']} /><path d={poly([iso(272, 120, 50.5), iso(282, 120, 50.5), iso(282, 184, 50.5), iso(272, 184, 50.5)])} fill="#d8432f" /><path d={poly([iso(272, 184, 0), iso(282, 184, 0), iso(282, 184, 50), iso(272, 184, 50)])} fill="#b5321f" />
        {[0, 1, 2].map((i) => { const x = ((i * 0.35 + t) % 1) * 2500 - 300; return <path key={i} transform={`translate(${x} ${110 + i * 74}) scale(${0.9 - i * 0.15})`} d="M-130 30C-150 0 -90 -22 -66 -8C-54 -48 14 -50 30 -18C64 -36 110 -18 106 8C140 8 146 30 126 30Z" fill="#fff" opacity={0.75} />; })}
      </svg>
    </AbsoluteFill>
  );
};
