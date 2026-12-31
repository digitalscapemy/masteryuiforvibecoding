import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pandangan atas: gelanggang pameran bulat berhabuk kayu; lembu berjalan mengelilingi, cahaya sorot mengekor, bangku bertingkat kosong. */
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
const X = 960, Y = 540, R = 330;
const SAW = (() => { const r = mulberry32(4); return Array.from({length: 620}, () => { const a = r() * TAU, q = Math.sqrt(r()) * 420; return {x: Math.cos(a) * q, y: Math.sin(a) * q, a: r() * 180, l: 5 + r() * 13, c: Math.floor(r() * 4)}; }); })();
const Bull: React.FC<{t: number; p: number; c: string; d: string; h: string; patch?: string}> = ({t, p, c, d, h, patch}) => { const w = wave(t, 10, p), sw = wave(t, 5, p) * 5; return (
  <g><g transform="translate(16 20)" opacity={0.34} fill="#3a1f08"><path d={curve([[-104, 0], [-84, -38], [-10, -44], [60, -40], [92, -20], [96, 0], [92, 20], [60, 40], [-10, 44], [-84, 38]])} /><path d={curve([[84, -20], [130, -20], [160, -12], [166, 0], [160, 12], [130, 20], [84, 20]])} /></g>
    {[[-70, -30, 1], [-70, 30, -1], [58, -32, -1], [58, 32, 1]].map(([x, y, s], i) => <ellipse key={i} cx={x + s * w * 17} cy={y} rx={19} ry={11} fill={d} />)}
    <path d={curve([[-98, 0], [-122, sw], [-144, sw * 2.2], [-160, sw * 3.4]], false)} stroke={d} strokeWidth={7} fill="none" strokeLinecap="round" /><circle cx={-162} cy={sw * 3.4} r={8} fill={h} />
    <path d={curve([[-104, 0], [-84, -38], [-10, -44], [60, -40], [92, -20], [96, 0], [92, 20], [60, 40], [-10, 44], [-84, 38]])} fill={c} />{patch && <><path d={curve([[-70, -30], [-20, -40], [0, -14], [-30, 10], [-72, 0]])} fill={patch} /><path d={curve([[20, 10], [54, 6], [64, 30], [24, 38]])} fill={patch} /></>}
    <path d={curve([[-104, 0], [-84, 38], [-10, 44], [60, 40], [92, 20], [96, 0], [40, 14], [-60, 14]])} fill={d} opacity={0.42} /><path d="M-90 -2Q0 -12 84 0" stroke="#fff" strokeWidth={6} opacity={0.2} fill="none" /><ellipse cx={54} rx={28} ry={20} fill={c} stroke={d} strokeWidth={3} />
    <g transform={`translate(88 0) rotate(${sw * 0.9})`}><path d="M22 -16C16 -40 28 -58 50 -66C40 -48 40 -34 40 -18ZM22 16C16 40 28 58 50 66C40 48 40 34 40 18Z" fill="#f3e6c8" stroke="#8a7350" strokeWidth={2.4} /><path d={`M16 -18C-2 -36 -14 -44 -26 -44C-24 -28 -8 -14 8 -8ZM16 18C-2 36 -14 44 -26 44C-24 28 -8 14 8 8Z`} fill={d} /><path d={curve([[-6, 0], [6, -24], [34, -22], [62, -15], [78, -9], [82, 0], [78, 9], [62, 15], [34, 22], [6, 24]])} fill={c} /><path d={curve([[62, -14], [78, -9], [82, 0], [78, 9], [62, 14]])} fill={h} /><circle cx={34} cy={-20} r={4} fill="#1a100a" /><circle cx={34} cy={20} r={4} fill="#1a100a" /></g></g>); };
const BL = [{c: '#a5532c', d: '#6b2f16', h: '#3a1c10'}, {c: '#fbf3e2', d: '#cdbb9c', h: '#e0a08c', patch: '#2f2824'}, {c: '#3f3634', d: '#241d1c', h: '#161110'}, {c: '#e6c48f', d: '#b08a55', h: '#6b4a2c'}];
export const K083AuctionRing: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg"><stop offset="0" stopColor="#2f7a58" /><stop offset=".7" stopColor="#1f5a44" /><stop offset="1" stopColor="#0f3329" /></radialGradient><radialGradient id="fl"><stop offset="0" stopColor="#f3cf8c" /><stop offset=".75" stopColor="#dfae62" /><stop offset="1" stopColor="#b9853f" /></radialGradient><radialGradient id="sp"><stop offset="0" stopColor="#fff6cf" stopOpacity=".75" /><stop offset=".65" stopColor="#fff0b8" stopOpacity=".36" /><stop offset="1" stopColor="#fff0b8" stopOpacity="0" /></radialGradient><pattern id="gu" width="320" height="320" patternUnits="userSpaceOnUse">{Array.from({length: 60}, (_, i) => <path key={i} d={`M${(i * 71) % 320} ${(i * 113) % 320}q${14 + (i % 5) * 5} ${(i % 7) - 3} ${32 + (i % 4) * 9} 0`} stroke={i % 2 ? '#fff' : '#0a1f18'} strokeWidth={3} opacity={i % 2 ? 0.1 : 0.12} fill="none" strokeLinecap="round" />)}</pattern></defs>
        <rect width={W} height={H} fill="#0f3329" /><circle cx={X} cy={Y} r={1180} fill="url(#bg)" />
        {/* bangku bertingkat */}
        {[600, 700, 800, 900, 1000].map((r, k) => <g key={r}><circle cx={X} cy={Y} r={r} fill="none" stroke={['#c98f4f', '#b57d40', '#a06c34', '#8a5b2a', '#754b22'][k]} strokeWidth={62} /><circle cx={X} cy={Y} r={r + 27} fill="none" stroke="#fff0cc" strokeWidth={4} opacity={0.35} /><circle cx={X} cy={Y} r={r - 31} fill="none" stroke="#1c0f05" strokeWidth={9} opacity={0.42} />
          {Array.from({length: 26 + k * 4}, (_, i) => { const a = (i / (26 + k * 4)) * TAU + k * 0.07; if (Math.abs(((a * 8) / TAU + 0.5) % 1 - 0.5) < 0.1) return null; const c = ['#d9472f', '#f2b632', '#f7ecd2', '#2f8f86'][(i * 3 + k) % 4]; return <g key={i} transform={`translate(${f1(X + Math.cos(a) * r)} ${f1(Y + Math.sin(a) * r)}) rotate(${f1((a * 360) / TAU)})`}><rect x={-19} y={-30} width={38} height={60} rx={10} fill="#1c0f05" opacity={0.3} transform="translate(4 5)" /><rect x={-19} y={-30} width={38} height={60} rx={10} fill={c} /><rect x={-13} y={-24} width={9} height={48} rx={4} fill="#fff" opacity={0.3} /></g>; })}</g>)}
        {Array.from({length: 8}, (_, i) => <g key={i} transform={`translate(${X} ${Y}) rotate(${i * 45})`}><rect x={556} y={-34} width={520} height={68} fill="#1f5a44" />{Array.from({length: 13}, (_, k) => <rect key={k} x={562 + k * 40} y={-34} width={20} height={68} fill="#2f7a58" />)}</g>)}
        {/* pagar gelanggang */}
        <circle cx={X + 12} cy={Y + 18} r={484} fill="#0a1f18" opacity={0.5} /><circle cx={X} cy={Y} r={486} fill="#f7ecd2" /><circle cx={X} cy={Y} r={472} fill="#8a5b2a" /><circle cx={X} cy={Y} r={456} fill="url(#fl)" />
        {Array.from({length: 40}, (_, i) => { const a = (i / 40) * TAU; return <circle key={i} cx={X + Math.cos(a) * 479} cy={Y + Math.sin(a) * 479} r={12} fill={i % 2 ? '#d9472f' : '#2f8f86'} stroke="#fff" strokeWidth={4} />; })}
        {SAW.map((s, i) => <path key={i} transform={`translate(${f1(X + s.x)} ${f1(Y + s.y)}) rotate(${f1(s.a)})`} d={`M0 0h${f1(s.l)}`} stroke={['#fbe3ac', '#b57d36', '#e9bf74', '#8f5f24'][s.c]} strokeWidth={4} strokeLinecap="round" opacity={0.65} />)}
        <circle cx={X} cy={Y} r={R + 64} fill="none" stroke="#a8743a" strokeWidth={4} strokeDasharray="20 24" opacity={0.5} /><circle cx={X} cy={Y} r={R - 66} fill="none" stroke="#a8743a" strokeWidth={4} strokeDasharray="20 24" opacity={0.5} />
        {/* jejak tapak */}
        {Array.from({length: 84}, (_, i) => { const a = (i / 84) * TAU, r = R + (i % 2 ? 24 : -24); return <ellipse key={i} transform={`translate(${f1(X + Math.cos(a) * r)} ${f1(Y + Math.sin(a) * r)}) rotate(${f1((a * 360) / TAU + 90)})`} rx={10} ry={7} fill="#8f5f24" opacity={0.42} />; })}
        {/* tengah: ruang teks */}
        <circle cx={X + 5} cy={Y + 8} r={186} fill="#7a4d1c" opacity={0.3} /><circle cx={X} cy={Y} r={184} fill="#1f5a44" /><circle cx={X} cy={Y} r={170} fill="none" stroke="#f2b632" strokeWidth={6} /><g transform={`rotate(${-t * 30} ${X} ${Y})`}>{Array.from({length: 24}, (_, i) => <path key={i} transform={`translate(${X} ${Y}) rotate(${i * 15}) translate(0 -153)`} d="M0 -9L8 0L0 9L-8 0Z" fill={i % 2 ? '#f7ecd2' : '#d9472f'} />)}</g>
        {BL.map((b, i) => { const a = (i / 4) * TAU + t * TAU, x = X + Math.cos(a) * R, y = Y + Math.sin(a) * R; return <g key={i}><circle cx={f1(x)} cy={f1(y)} r={i ? 0 : 190 + 7 * wave(t, 3)} fill="url(#sp)" /><g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1((a * 360) / TAU + 90)}) scale(${i % 2 ? 0.98 : 1.06})`}><Bull t={t} p={i * 0.27} {...b} /></g>{Array.from({length: 6}, (_, k) => { const u = (t * 10 + k / 6 + i * 0.2) % 1, q = a - 0.2 - u * 0.2; return <circle key={k} cx={f1(X + Math.cos(q) * (R + (k % 2 ? 26 : -26)))} cy={f1(Y + Math.sin(q) * (R + (k % 2 ? 26 : -26)))} r={6 + u * 19} fill="#fbe6b8" opacity={(1 - u) * Math.min(1, u * 6) * 0.6} />; })}</g>; })}
        {/* rasuk cahaya sorot dari bumbung */}
        {[0, 1].map((k) => { const a = t * TAU + 0.02, x = X + Math.cos(a) * R, y = Y + Math.sin(a) * R, sx = k ? W + 60 : -60, d = Math.atan2(y + 60, x - sx), nx = -Math.sin(d) * 165, ny = Math.cos(d) * 165; return <path key={k} d={`M${sx} -60L${f1(x + nx)} ${f1(y + ny)}L${f1(x - nx)} ${f1(y - ny)}Z`} fill="#fff3c4" opacity={0.09} />; })}
        <rect width={W} height={H} fill="url(#gu)" />
      </svg>
    </AbsoluteFill>
  );
};
