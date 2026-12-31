import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Isometrik: lembu berbaris menaiki tanjakan ke dalam lori ternakan; lampu isyarat berkelip, jerami di lantai. */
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
const X0 = 930, Y0 = 640, S = 1.3;
const iso = (x: number, y: number, z: number): Pt => [X0 + (x - y) * 0.866 * S, Y0 + (x + y) * 0.5 * S - z * S];
const poly = (p: Pt[]) => 'M' + p.map(([a, b]) => `${f1(a)} ${f1(b)}`).join('L') + 'Z';
type C3 = [string, string, string];
const Box: React.FC<{x: number; y: number; z: number; w: number; d: number; h: number; c: C3; o?: number}> = ({x, y, z, w, d, h, c, o = 1}) => <g opacity={o}><path d={poly([iso(x, y, z + h), iso(x + w, y, z + h), iso(x + w, y + d, z + h), iso(x, y + d, z + h)])} fill={c[0]} /><path d={poly([iso(x, y + d, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x, y + d, z + h)])} fill={c[1]} /><path d={poly([iso(x + w, y, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x + w, y, z + h)])} fill={c[2]} /></g>;
const RD: C3 = ['#f0644a', '#d0432c', '#a52f1f'], WH: C3 = ['#ffffff', '#dfe8ea', '#b9c7cb'], DK: C3 = ['#4a5560', '#343d46', '#242b32'], WD: C3 = ['#e6b87c', '#c08a4c', '#946432'];
/** Lembu isometrik berjalan ke arah -x (kiri atas). */
const Cow: React.FC<{x: number; y: number; z: number; t: number; ph: number; c: C3; p?: string; walk: number; pitch?: number}> = ({x, y, z, t, ph, c, p, walk, pitch = 0}) => {
  const zz = (a: number) => z - a * pitch, Q = (a: number, b: number, h: number) => iso(x + a, y + b, zz(a) + h), bob = Math.abs(wave(t, walk, ph)) * 2;
  const leg = (a: number, b: number, q: number) => { const s = wave(t, walk, ph + q) * 11, l = Math.max(0, wave(t, walk, ph + q + 0.25)) * 7, [u, v] = Q(a, b, 40), [m, n] = Q(a - s, b, l + 3); return <path d={`M${f1(u)} ${f1(v)}L${f1(m)} ${f1(n)}`} stroke={c[2]} strokeWidth={15} strokeLinecap="round" />; };
  const slab = (a0: number, a1: number, b: number, h0: number, h1: number, cc: C3) => <g><path d={poly([Q(a0, -b, h1), Q(a1, -b, h1), Q(a1, b, h1), Q(a0, b, h1)])} fill={cc[0]} stroke={cc[0]} strokeWidth={9} strokeLinejoin="round" /><path d={poly([Q(a0, b, h0), Q(a1, b, h0), Q(a1, b, h1), Q(a0, b, h1)])} fill={cc[1]} stroke={cc[1]} strokeWidth={9} strokeLinejoin="round" /><path d={poly([Q(a1, -b, h0), Q(a1, b, h0), Q(a1, b, h1), Q(a1, -b, h1)])} fill={cc[2]} stroke={cc[2]} strokeWidth={9} strokeLinejoin="round" /></g>;
  const [sx, sy] = Q(0, 0, 0), tl = Q(58, 4, 82), [hx, hy] = Q(-74, 0, 92 + wave(t, walk, ph + 0.1) * 3);
  return <g><ellipse cx={sx} cy={sy} rx={96} ry={42} fill="#14302a" opacity={0.25} transform={`rotate(30 ${sx} ${sy})`} />
    {leg(-38, -14, 0)}{leg(38, -14, 0.5)}
    <g transform={`translate(-104 60) translate(104 ${-60 - bob})`}>{slab(-50, 52, 21, 44, 88, c)}{p && [[-20, 6, 26, 20], [26, -8, 20, 16]].map(([a, b, r1, r2], i) => { const [u, v] = Q(a, b, 90); return <ellipse key={i} cx={u} cy={v} rx={r1} ry={r2 * 0.8} fill={p} transform={`rotate(28 ${u} ${v})`} />; })}{p && (() => { const [u, v] = Q(14, 24, 66); return <ellipse cx={u} cy={v} rx={20} ry={17} fill={p} />; })()}
      <path d={`M${f1(tl[0])} ${f1(tl[1])}q${20 + wave(t, 3, ph) * 8} 14 ${12 + wave(t, 3, ph) * 14} 54`} stroke={c[2]} strokeWidth={6} fill="none" strokeLinecap="round" />
      <g transform={`translate(${f1(hx)} ${f1(hy)})`}><path d="M18 -8L52 16L40 44L6 24Z" fill={c[1]} stroke={c[1]} strokeWidth={14} strokeLinejoin="round" /><path d="M-6 -30Q-22 -46 -14 -62M22 -26Q34 -44 26 -60" stroke="#f3e3c4" strokeWidth={8} fill="none" strokeLinecap="round" /><path d="M-20 -26C-4 -38 26 -32 32 -14C36 6 14 26 -8 34C-26 38 -42 30 -40 16C-36 -2 -34 -18 -20 -26Z" fill={c[0]} /><path d="M-40 14C-42 32 -26 40 -8 34C-2 24 -10 10 -24 8C-32 8 -38 8 -40 14Z" fill="#f3b9a6" /><circle cx={-30} cy={20} r={3} fill="#6b3a30" /><circle cx={-18} cy={26} r={3} fill="#6b3a30" /><circle cx={-14} cy={-6} r={4.4} fill="#1a1210" /><circle cx={14} cy={2} r={4.4} fill="#1a1210" /><path d="M30 -18q24 -8 34 6q-16 12 -32 6Z" fill={c[1]} transform={`rotate(${wave(t, 3, ph) * 8} 30 -14)`} /></g></g>
    {leg(-38, 16, 0.5)}{leg(38, 16, 0)}</g>;
};
const COL: {c: C3; p?: string}[] = [{c: ['#fff6e6', '#e0cfb8', '#b8a28a'], p: '#3a2e2c'}, {c: ['#c9803f', '#a5622c', '#7c4720']}, {c: ['#5a4440', '#43312e', '#2e211f']}, {c: ['#f0d9b4', '#d3b486', '#a98a5e']}];
export const K053LoadingRamp: React.FC = () => {
  const t = useT(), N = 4, gap = 165, path = N * gap; // tiap loop maju 4 jarak = tiada perubahan
  const cows = Array.from({length: 11}, (_, i) => { const s = 700 - (i * gap) + ((t * path) % path); const x = 560 - s; return {x, i: ((i % 4) + 4) % 4, k: i}; });
  const RX0 = 60, RX1 = 330, ZT = 92; // tanjakan dari x=330 (tanah) ke x=60 (lantai lori)
  const zAt = (x: number) => (x > RX1 ? 0 : x < RX0 ? ZT : (ZT * (RX1 - x)) / (RX1 - RX0));
  const truckFloor = <g><Box x={-430} y={-86} z={62} w={490} d={172} h={30} c={DK} /></g>;
  const inT = cows.filter((c) => c.x < RX0 + 20 && c.x > -400), out = cows.filter((c) => c.x >= RX0 + 20 && c.x < 800);
  const post = (x: number, y: number) => <Box key={x + '-' + y} x={x} y={y} z={92} w={10} d={8} h={150} c={RD} />;
  const wheel = (x: number) => { const [a, b] = iso(x, 90, 34); return <g key={x} transform={`matrix(.866 .5 0 1 ${f1(a)} ${f1(b)})`}><circle r={46} cx={-7} cy={-4} fill="#161a1e" /><circle r={46} fill="#2a3036" /><circle r={25} fill="#dfe8ea" /><circle r={9} fill="#7c8a92" />{[0, 72, 144, 216, 288].map((q) => <circle key={q} cx={Math.cos((q * TAU) / 360) * 17} cy={Math.sin((q * TAU) / 360) * 17} r={3.4} fill="#7c8a92" />)}</g>; };
  const bl = wave(t, 8) > 0;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d8f3e2" /><stop offset="1" stopColor="#8fd3b4" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <path d={poly([iso(-640, -260, -1), iso(900, -260, -1), iso(900, 300, -1), iso(-640, 300, -1)])} fill="#7cc79a" /><path d={poly([iso(-640, 300, -1), iso(900, 300, -1), iso(900, 300, -40), iso(-640, 300, -40)])} fill="#4f9f74" />
        <path d={poly([iso(-640, -110, 0), iso(330, -110, 0), iso(330, 130, 0), iso(-640, 130, 0)])} fill="#9aa8ae" />{Array.from({length: 7}, (_, i) => <path key={i} d={poly([iso(-610 + i * 140, 150, 0), iso(-530 + i * 140, 150, 0), iso(-530 + i * 140, 160, 0), iso(-610 + i * 140, 160, 0)])} fill="#fff" opacity={0.7} />)}
        <path d={poly([iso(330, -80, 0), iso(900, -80, 0), iso(900, 80, 0), iso(330, 80, 0)])} fill="#d9b27a" />
        {Array.from({length: 60}, (_, i) => { const [a, b] = iso(340 + ((i * 91) % 540), -70 + ((i * 43) % 140), 0); return <path key={i} d={`M${f1(a)} ${f1(b)}l${12 + (i % 4) * 5} ${(i % 5) - 2}`} stroke={i % 2 ? '#f7dc94' : '#a87a3c'} strokeWidth={4} strokeLinecap="round" />; })}
        {/* pagar belakang laluan */}
        {[380, 500, 620, 740, 860].map((x) => <Box key={x} x={x} y={-94} z={0} w={12} d={12} h={104} c={WD} />)}{[46, 86].map((z) => <Box key={z} x={350} y={-92} z={z} w={540} d={8} h={14} c={WD} />)}
        {truckFloor}
        {/* dinding belakang lori */}
        {[-300, -210, -120, -30, 48].map((x) => post(x, -86))}{[110, 160, 212].map((z) => <Box key={z} x={-310} y={-86} z={z} w={370} d={7} h={24} c={RD} />)}
        {inT.sort((a, b) => a.x - b.x).map((c) => <Cow key={c.k} x={c.x} y={0} z={ZT} t={t} ph={c.k * 0.23} c={COL[c.i].c} p={COL[c.i].p} walk={8} />)}
        <Box x={-316} y={-86} z={92} w={10} d={172} h={150} c={WH} />
        {/* dinding depan lori: jeriji */}
        {[-310, -210, -120, -30, 48].map((x) => post(x, 78))}{[104, 150, 196].map((z) => <Box key={z} x={-310} y={80} z={z} w={370} d={7} h={20} c={RD} />)}
        <Box x={-314} y={-88} z={236} w={378} d={10} h={12} c={WH} /><Box x={-314} y={78} z={236} w={378} d={10} h={12} c={WH} />
        {/* kabin */}
        <Box x={-440} y={-82} z={40} w={112} d={164} h={150} c={WH} /><Box x={-436} y={-78} z={190} w={100} d={156} h={10} c={RD} /><path d={poly([iso(-426, 82.5, 110), iso(-352, 82.5, 110), iso(-352, 82.5, 172), iso(-426, 82.5, 172)])} fill="#5fb3d9" /><path d={poly([iso(-426, 82.5, 140), iso(-390, 82.5, 172), iso(-426, 82.5, 172)])} fill="#cfeefb" /><path d={poly([iso(-440, 82.6, 78), iso(-328, 82.6, 78), iso(-328, 82.6, 92), iso(-440, 82.6, 92)])} fill="#d0432c" /><path d={poly([iso(-372, 82.6, 96), iso(-352, 82.6, 96), iso(-352, 82.6, 102), iso(-372, 82.6, 102)])} fill="#7c8a92" />
        {wheel(-384)}{wheel(-180)}{wheel(-80)}
        {(() => { const [a, b] = iso(50, 88, 76); return <g><circle cx={a} cy={b} r={bl ? 26 : 12} fill="#ffb12c" opacity={bl ? 0.35 : 0.2} /><circle cx={a} cy={b} r={10} fill={bl ? '#ffd76b' : '#a8691c'} /></g>; })()}
        {/* tanjakan */}
        <path d={poly([iso(RX0, -70, ZT), iso(RX1, -70, 0), iso(RX1, 70, 0), iso(RX0, 70, ZT)])} fill="#c9d4d8" /><path d={poly([iso(RX0, 70, ZT), iso(RX1, 70, 0), iso(RX0, 70, ZT - 16)])} fill="#8d9ba2" />{Array.from({length: 11}, (_, i) => { const x = RX0 + 12 + i * 24; return <path key={i} d={poly([iso(x, -66, zAt(x)), iso(x + 7, -66, zAt(x + 7)), iso(x + 7, 66, zAt(x + 7)), iso(x, 66, zAt(x))])} fill="#8d9ba2" />; })}
        <path d={poly([iso(RX0, -72, ZT + 70), iso(RX1, -72, 70), iso(RX1, -72, 56), iso(RX0, -72, ZT + 56)])} fill="#d0432c" />
        {out.sort((a, b) => a.x - b.x).map((c) => <Cow key={c.k} x={c.x} y={0} z={zAt(c.x)} t={t} ph={c.k * 0.23} c={COL[c.i].c} p={COL[c.i].p} walk={8} pitch={c.x > RX0 && c.x < RX1 ? 0.34 : 0} />)}
        <path d={poly([iso(RX0, 74, ZT + 60), iso(RX1, 74, 60), iso(RX1, 74, 48), iso(RX0, 74, ZT + 48)])} fill="#f0644a" />{[RX0 + 4, 190, RX1 - 6].map((x) => <path key={x} d={poly([iso(x, 74, zAt(x)), iso(x + 9, 74, zAt(x)), iso(x + 9, 74, zAt(x) + 58), iso(x, 74, zAt(x) + 58)])} fill="#d0432c" />)}
        {[380, 500, 620, 740, 860].map((x) => <Box key={x} x={x} y={84} z={0} w={12} d={12} h={78} c={WD} />)}{[34, 62].map((z) => <Box key={z} x={350} y={86} z={z} w={540} d={8} h={12} c={WD} />)}
        {[[-560, 230], [420, 220], [640, 250], [-200, 240], [120, -220], [560, -200]].map(([x, y], i) => { const [a, b] = iso(x, y, 0), w = wave(t, 2, i * 0.2) * 3; return <g key={i}>{[-16, -6, 5, 15].map((q, k) => <path key={k} d={`M${a + q * 0.5} ${b}q${q * 0.3 + w} -16 ${q + w * 1.5} ${-30 - (k % 2) * 9}`} stroke={k % 2 ? '#4f9f74' : '#3f8a60'} strokeWidth={6} fill="none" strokeLinecap="round" />)}</g>; })}
        {[0, 1, 2].map((i) => <path key={i} transform={`translate(${((i * 0.36 + t) % 1) * 2500 - 300} ${90 + i * 60}) scale(${0.85 - i * 0.15})`} d="M-130 30C-150 0 -90 -22 -66 -8C-54 -48 14 -50 30 -18C64 -36 110 -18 106 8C140 8 146 30 126 30Z" fill="#fff" opacity={0.8} />)}
      </svg>
    </AbsoluteFill>
  );
};
