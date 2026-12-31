import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Pelan biru isometrik: reban kayu beroda terpisah kepada bahagian-bahagiannya dan bercantum semula. Tanpa huruf atau angka. */
type V = [number, number, number];
const C = 0.866, S = 0.5, OX = 1210, OY = 700, U = 1;
const iso = ([x, y, z]: V): [number, number] => [OX + (x - y) * C * U, OY + (x + y) * S * U - z * U];
const P = (...v: V[]) => 'M' + v.map((q) => iso(q).map((n) => n.toFixed(1)).join(' ')).join('L') + 'Z';
const L = (...v: V[]) => 'M' + v.map((q) => iso(q).map((n) => n.toFixed(1)).join(' ')).join('L');
const LN = '#eaf4ff', FL = '#2f6fc4';
const Face: React.FC<{d: string; o?: number; w?: number}> = ({d, o = 0.55, w = 4}) => <path d={d} fill={FL} fillOpacity={o} stroke={LN} strokeWidth={w} strokeLinejoin="round" />;
const Box: React.FC<{x: number; y: number; z: number; w: number; d: number; h: number; o?: number}> = ({x, y, z, w, d, h, o = 0.55}) => <g><Face d={P([x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h])} o={o} /><Face d={P([x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h])} o={o * 0.7} /><Face d={P([x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h])} o={o * 1.25} /></g>;
const ease = (u: number) => { const v = Math.max(0, Math.min(1, u)); return v * v * v * (v * (6 * v - 15) + 10); };
const X = 170, Y = 120, FH = 90, WH = 170;

export const F095CoopBlueprint: React.FC = () => {
  const t = useT();
  /** e: 0 bercantum (0–0.12), 1 terpisah (0.42–0.62), bahagian mula berperingkat. */
  const e = (lag: number) => ease((t - 0.1 - lag * 0.1) / 0.24) - ease((t - 0.6 - (1 - lag) * 0.1) / 0.24);
  const [e0, e1, e2, e3] = [e(0), e(0.33), e(0.66), e(1)];
  const wheel = (y: number, dy: number, sp: number) => { const p = (a: number, q: number): V => [-60 + Math.cos(a) * q, y + dy, 46 + Math.sin(a) * q - e0 * 20]; const ring = (q: number) => P(...Array.from({length: 28}, (_, i) => p((i / 28) * TAU, q))); return <g><Face d={ring(58)} o={0.7} w={6} /><Face d={ring(45)} o={0.35} w={3} />{Array.from({length: 6}, (_, i) => <path key={i} d={L(p((i / 6) * TAU + sp, 10), p((i / 6) * TAU + sp, 45))} stroke={LN} strokeWidth={5} />)}<Face d={ring(11)} o={1} /></g>; };
  const planks = (pt: (u: number, z: number) => V, n: number, z0: number, z1: number) => Array.from({length: n}, (_, i) => <path key={i} d={L(pt((i + 1) / (n + 1), z0), pt((i + 1) / (n + 1), z1))} stroke={LN} strokeWidth={2} opacity={0.65} />);
  const z = FH + 16 + e1 * 36, bx = e2 * 190, by = e2 * 190, rz = z + WH + e3 * 104;
  const dash = {stroke: LN, strokeWidth: 3, strokeDasharray: '4 11', strokeLinecap: 'round' as const, fill: 'none', strokeDashoffset: -t * 150};
  const spin = e0 * 2.2;
  return (
    <AbsoluteFill style={{background: '#12408a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.55" cy="0.45" r="0.85"><stop offset="0" stopColor="#2a68bd" /><stop offset="0.6" stopColor="#164a98" /><stop offset="1" stopColor="#0b2c66" /></radialGradient>
          <pattern id="g1" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" stroke="#9cc6f5" strokeWidth={1} fill="none" opacity={0.26} /></pattern><pattern id="g2" width="150" height="150" patternUnits="userSpaceOnUse"><path d="M150 0H0V150" stroke="#bfdcfb" strokeWidth={2} fill="none" opacity={0.4} /></pattern>
          <filter id="pp" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.02" numOctaves={3} seed={14} /><feColorMatrix values="0 0 0 0 0.8 0 0 0 0 0.9 0 0 0 0 1 0 0 0 0.9 -0.42" /></filter>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} filter="url(#pp)" opacity={0.3} /><rect width={W} height={H} fill="url(#g1)" /><rect width={W} height={H} fill="url(#g2)" />
        {/* bayang tapak */}
        <path d={P([-X - 90, -Y - 60, 0], [X + 250, -Y - 60, 0], [X + 250, Y + 90, 0], [-X - 90, Y + 90, 0])} fill="#071f4d" opacity={0.35} />
        {/* garis panduan letupan */}
        <g opacity={Math.max(e1, e2, e3)}>{([[-X, -Y], [X, -Y], [X, Y], [-X, Y]] as const).map(([x, y], i) => <path key={i} d={L([x, y, FH], [x, y, rz + 90])} {...dash} />)}<path d={L([X, 0, z + 80], [X + bx + 40, 0, z + 80])} {...dash} /><path d={L([0, Y, z + 80], [0, Y + by + 40, z + 80])} {...dash} /></g>
        {/* roda belakang + rangka */}
        {wheel(-Y - 24, -e0 * 90, spin)}
        <Box x={-X - 20} y={-Y - 6} z={FH - 26} w={2 * X + 40} d={18} h={22} /><Box x={-X - 20} y={-Y} z={FH - 26} w={18} d={2 * Y} h={22} />
        {([[X - 6, -Y]] as const).map(([x, y], i) => <Box key={i} x={x} y={y} z={0} w={16} d={16} h={FH - 26} />)}
        <Box x={X} y={-Y} z={FH - 26} w={18} d={2 * Y} h={22} /><Box x={-X - 20} y={Y - 12} z={FH - 26} w={2 * X + 40} d={18} h={22} />
        <Box x={X - 6} y={Y - 14} z={0} w={16} d={16} h={FH - 26} />
        {/* pemegang tolak */}
        <path d={L([X + 18, -Y + 20, FH - 14], [X + 170, -Y + 20, FH + 20], [X + 170, Y - 20, FH + 20], [X + 18, Y - 20, FH - 14])} stroke={LN} strokeWidth={9} fill="none" strokeLinejoin="round" strokeLinecap="round" />
        {/* lantai */}
        <Box x={-X} y={-Y} z={FH + e1 * 36} w={2 * X} d={2 * Y} h={12} />{Array.from({length: 8}, (_, i) => <path key={i} d={L([-X + (i + 1) * 37.8, -Y, FH + e1 * 36 + 12], [-X + (i + 1) * 37.8, Y, FH + e1 * 36 + 12])} stroke={LN} strokeWidth={2} opacity={0.6} />)}
        {/* dinding belakang + kiri */}
        <g><Face d={P([-X, -Y - e2 * 60, z], [X, -Y - e2 * 60, z], [X, -Y - e2 * 60, z + WH], [-X, -Y - e2 * 60, z + WH])} />{planks((u, q) => [-X + u * 2 * X, -Y - e2 * 60, q], 9, z, z + WH)}</g>
        <g>{(() => { const x = -X - e2 * 90; return <><Face d={P([x, -Y, z], [x, Y, z], [x, Y, z + WH], [x, 0, z + WH + 74], [x, -Y, z + WH])} />{planks((u, q) => [x, -Y + u * 2 * Y, q], 6, z, z + WH)}</>; })()}</g>
        {/* tenggek + sarang jerami */}
        <g opacity={0.95}><path d={L([-X + 30, -50, z + 80], [X - 20, -50, z + 80])} stroke={LN} strokeWidth={11} strokeLinecap="round" />{[-90, 0, 90].map((x) => <g key={x}><Face d={P(...Array.from({length: 20}, (_, i): V => [x + Math.cos((i / 20) * TAU) * 36, 40 + Math.sin((i / 20) * TAU) * 30, z + 8]))} o={0.8} />{[-10, 10].map((q) => { const p = iso([x + q, 40, z + 22]); return <ellipse key={q} cx={p[0]} cy={p[1]} rx={13} ry={16} fill={LN} fillOpacity={0.9} stroke="#164a98" strokeWidth={2} />; })}</g>)}</g>
        {/* dinding hadapan (kiri bawah) dengan tingkap jaring */}
        <g>{(() => { const y = Y + by; return <><Face d={P([-X, y, z], [X, y, z], [X, y, z + WH], [-X, y, z + WH])} o={0.62} />{planks((u, q) => [-X + u * 2 * X, y, q], 9, z, z + WH)}<Face d={P([-120, y, z + 60], [20, y, z + 60], [20, y, z + 140], [-120, y, z + 140])} o={0.95} w={6} />{Array.from({length: 6}, (_, i) => <path key={i} d={L([-120 + i * 24 + 10, y, z + 60], [-120 + i * 24 + 10, y, z + 140])} stroke={LN} strokeWidth={1.8} />)}{[74, 92, 110, 128].map((q) => <path key={q} d={L([-120, y, z + q], [20, y, z + q])} stroke={LN} strokeWidth={1.8} />)}<Face d={P([64, y, z], [140, y, z], [140, y, z + 120], [64, y, z + 120])} o={0.95} w={6} /><path d={L([64, y, z], [140, y, z + 120])} stroke={LN} strokeWidth={4} /></>; })()}</g>
        {/* tanjakan */}
        <g>{(() => { const y = Y + by + e2 * 40; return <><Face d={P([68, y + 4, z], [136, y + 4, z], [136, y + 170, 4], [68, y + 170, 4])} o={0.75} />{[0.15, 0.32, 0.49, 0.66, 0.83].map((u) => <path key={u} d={L([68, y + 4 + 166 * u, z + (4 - z) * u + 4], [136, y + 4 + 166 * u, z + (4 - z) * u + 4])} stroke={LN} strokeWidth={6} />)}</>; })()}</g>
        {/* dinding kanan + kotak telur */}
        <g>{(() => { const x = X + bx; return <><Face d={P([x, -Y, z], [x, Y, z], [x, Y, z + WH], [x, 0, z + WH + 74], [x, -Y, z + WH])} o={0.5} />{planks((u, q) => [x, -Y + u * 2 * Y, q], 6, z, z + WH)}<Box x={x + e2 * 50} y={-Y + 24} z={z + 20} w={74} d={2 * Y - 48} h={64} o={0.7} /><Face d={P([x + e2 * 50, -Y + 18, z + 110 + e2 * 30], [x + e2 * 50 + 88, -Y + 18, z + 84 + e2 * 30], [x + e2 * 50 + 88, Y - 18, z + 84 + e2 * 30], [x + e2 * 50, Y - 18, z + 110 + e2 * 30])} o={0.9} /></>; })()}</g>
        {wheel(Y + 24, e0 * 90, spin)}
        {/* bumbung dua belah */}
        <g>{[-1, 1].map((s) => { const oy = s * e3 * 34, a: V = [-X - 34, s * (Y + 34) + oy, rz - 20], b: V = [X + 34, s * (Y + 34) + oy, rz - 20], c: V = [X + 34, oy, rz + 84], d: V = [-X - 34, oy, rz + 84]; return <g key={s}><Face d={P(a, b, c, d)} o={s > 0 ? 0.85 : 0.6} w={5} />{[0.2, 0.4, 0.6, 0.8].map((u) => <path key={u} d={L([-X - 34, s * (Y + 34) * (1 - u) + oy, rz - 20 + 104 * u], [X + 34, s * (Y + 34) * (1 - u) + oy, rz - 20 + 104 * u])} stroke={LN} strokeWidth={2.4} opacity={0.75} />)}{Array.from({length: 9}, (_, i) => { const x = -X - 34 + ((i + 1) * (2 * X + 68)) / 10; return <path key={i} d={L([x, s * (Y + 34) + oy, rz - 20], [x, oy, rz + 84])} stroke={LN} strokeWidth={1.6} opacity={0.5} />; })}</g>; })}<path d={L([-X - 38, 0, rz + 90 + e3 * 40], [X + 38, 0, rz + 90 + e3 * 40])} stroke={LN} strokeWidth={11} strokeLinecap="round" /></g>
        {/* perincian kecil di kiri bawah: kompas, tanpa angka */}
        <g transform="translate(330 830)" stroke={LN} fill="none" strokeWidth={3} opacity={0.85}><circle r={96} strokeDasharray="4 9" /><circle r={70} /><g transform={`rotate(${t * 360})`}><path d="M0 -92L11 0L0 92L-11 0Z" fill={LN} fillOpacity={0.25} /></g><path d="M-120 0H120M0 -120V120" strokeWidth={1.8} /></g>
        <g transform="translate(130 640)" stroke={LN} strokeWidth={3} opacity={0.6 + 0.2 * wave(t, 2)}><path d="M0 0H400M0 -12V12M400 -12V12M100 -7V7M200 -9V9M300 -7V7" fill="none" /></g>
        <rect x={34} y={34} width={W - 68} height={H - 68} fill="none" stroke={LN} strokeWidth={5} /><rect x={48} y={48} width={W - 96} height={H - 96} fill="none" stroke={LN} strokeWidth={2} opacity={0.7} />
      </svg>
    </AbsoluteFill>
  );
};
