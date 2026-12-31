import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Siluet kerbau dari depan di paya malam: tanduk sabit membingkai bulan penuh, burung hinggap, kabus dan pantulan. */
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
/** Muka depan haiwan, simetri x=0, dahi ~y -150, muncung ~y 150. e = gerak telinga, j = kunyah. */
const mir = (p: Pt[]): Pt[] => [...p, ...[...p].reverse().map(([x, y]): Pt => [-x, y])];
const flipP = (p: Pt[], s: number): Pt[] => p.map(([x, y]) => [x * s, y]);
const face = (k: 'ram' | 'goat' | 'cow' | 'buffalo' | 'camel', o: {e?: number; j?: number} = {}) => {
  const {e = 0, j = 0} = o, out: {n: string; d: string; s?: number}[] = [];
  const two = (n: string, f: (s: number) => string) => [-1, 1].forEach((s) => out.push({n, d: f(s), s}));
  const jx = j * 9;
  const head: Record<string, Pt[]> = {
    ram: [[24, -150], [66, -122], [80, -62], [66, 10], [50, 80], [44, 124], [22, 148]],
    goat: [[20, -146], [58, -120], [72, -66], [58, 6], [42, 80], [38, 120], [18, 142]],
    cow: [[30, -156], [84, -132], [94, -66], [72, 20], [60, 80], [74, 122], [52, 156], [20, 166]],
    buffalo: [[40, -148], [96, -120], [98, -56], [74, 24], [64, 80], [80, 122], [58, 156], [22, 166]],
    camel: [[18, -120], [52, -104], [66, -52], [54, 0], [56, 50], [64, 96], [44, 130], [14, 142]],
  };
  if (k === 'ram') two('horn', (s) => tube(flipP(Array.from({length: 15}, (_, i): Pt => { const a = -2.35 + i * 0.44, r = 92 - i * 4.4; return [118 + Math.cos(a) * r, -76 + Math.sin(a) * r]; }), s), Array.from({length: 15}, (_, i) => 54 - i * 3.4)));
  if (k === 'goat') two('horn', (s) => tube(flipP([[24, -132], [40, -200], [76, -262], [130, -300]], s), [32, 27, 18, 4]));
  if (k === 'cow') two('horn', (s) => tube(flipP([[62, -138], [116, -168], [150, -218], [146, -272]], s), [34, 30, 20, 4]));
  if (k === 'buffalo') two('horn', (s) => tube(flipP([[56, -128], [130, -124], [206, -150], [250, -216], [236, -280]], s), [48, 48, 38, 24, 4]));
  const E: Record<string, [Pt[], number[]]> = {
    ram: [[[66, -84], [112, -66 + e * 10], [160, -30 + e * 22]], [22, 40, 6]], goat: [[[60, -92], [112, -78 + e * 12], [166, -38 + e * 28]], [22, 44, 6]],
    cow: [[[80, -112], [138, -100 + e * 12], [198, -62 + e * 30]], [26, 56, 7]], buffalo: [[[84, -84], [140, -66 + e * 12], [196, -30 + e * 26]], [24, 52, 7]],
    camel: [[[40, -106], [62, -132 - e * 6], [72, -166 - e * 10]], [20, 30, 6]],
  };
  two('ear', (s) => tube(flipP(E[k][0], s), E[k][1]));
  two('inner', (s) => tube(flipP(E[k][0].map(([x, y]): Pt => [x + 6, y + 3]), s), E[k][1].map((v) => v * 0.5)));
  if (k === 'goat') out.push({n: 'beard', d: curve(mir([[2, 226 + j * 6], [18, 190 + j * 5], [30, 138]]))});
  out.push({n: 'jaw', d: curve(mir(head[k].slice(-3).map(([x, y]): Pt => [x * 0.8, y + 10 + j * 7])).map(([x, y]): Pt => [x + jx, y]))});
  out.push({n: 'head', d: curve(mir(head[k]))});
  const my = k === 'camel' ? 92 : 116, mw = k === 'cow' || k === 'buffalo' ? 68 : k === 'camel' ? 56 : 38, mh = k === 'cow' || k === 'buffalo' ? 44 : 32;
  out.push({n: 'muzzle', d: curve(mir([[mw * 0.5, my - mh], [mw, my - 4], [mw * 0.72, my + mh * 0.75], [mw * 0.2, my + mh]]))});
  two('nostril', (s) => tube(flipP([[mw * 0.34, my - 6], [mw * 0.52, my - 14]], s), [9, 12]));
  const ex = k === 'cow' ? 66 : k === 'buffalo' ? 72 : k === 'camel' ? 48 : 52, ey = k === 'camel' ? -58 : -62;
  two('eye', (s) => `M${s * ex - 13} ${ey}a13 12 0 1 0 26 0a13 12 0 1 0 -26 0Z`);
  two('glint', (s) => `M${s * ex - 1} ${ey - 4}a4 4 0 1 0 8 0a4 4 0 1 0 -8 0Z`);
  return out;
};
const INK = '#050b1c', X = 1080;
const RD = (() => { const r = mulberry32(6); return Array.from({length: 96}, (_, i) => ({x: i < 40 ? r() * 620 : i < 62 ? 1560 + r() * 380 : r() * W, h: 150 + r() * 330, p: r(), t: r() > 0.5, w: 5 + r() * 7, y: i < 62 ? 1000 : 1110})); })();
export const K059BuffaloMoon: React.FC = () => {
  const t = useT(), nod = wave(t, 1) * 1.7, F = face('buffalo', {e: wave(t, 2) + pulse(t, 0.3, 0.02) * 2.4 + pulse(t, 0.76, 0.02) * 2, j: 0.5 + 0.5 * wave(t, 6)}), bl = 1 - 0.95 * Math.max(pulse(t, 0.22, 0.011), pulse(t, 0.63, 0.011));
  const buf = (glow: boolean) => (
    <g>
      <path d="M-330 560C-420 420 -400 210 -270 110C-180 40 -90 10 0 10S180 40 270 110C400 210 420 420 330 560Z" fill={INK} />{glow && <path d="M-376 300C-370 200 -330 140 -270 104C-180 40 -90 10 0 10S180 40 270 104C330 140 370 200 376 300" stroke="#8fb4e6" strokeWidth={5} fill="none" opacity={0.6} />}
      <g transform={`translate(0 86) rotate(${nod} 0 120) scale(1.5)`}>{F.map((p, i) => <path key={i} d={p.d} fill={p.n === 'eye' ? '#6f97d6' : p.n === 'glint' ? '#ffffff' : p.n === 'nostril' ? '#16264d' : p.n === 'muzzle' ? '#0b1530' : p.n === 'inner' ? '#101c3c' : INK} transform={p.n === 'eye' || p.n === 'glint' ? `translate(0 ${-62 * (1 - bl * 0.5)}) scale(1 ${bl * 0.5})` : undefined} stroke={glow && (p.n === 'horn' || p.n === 'ear') ? '#9fc3f0' : 'none'} strokeWidth={2.4} strokeOpacity={0.75} />)}
        {glow && [-1, 1].map((s) => Array.from({length: 9}, (_, i) => { const u = i / 8, x = s * (74 + u * 166), y = -128 - u * u * 60; return <path key={s + '-' + i} d={`M${f1(x)} ${f1(y - 17 + u * 6)}q${s * 9} 15 ${s * 2} ${34 - u * 12}`} stroke="#5f86c4" strokeWidth={2} fill="none" opacity={0.5} />; }))}</g>
    </g>);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#071233" /><stop offset=".6" stopColor="#1d3f7a" /><stop offset="1" stopColor="#4f7fb8" /></linearGradient><radialGradient id="mg"><stop offset=".3" stopColor="#dcebff" stopOpacity=".6" /><stop offset="1" stopColor="#7faae6" stopOpacity="0" /></radialGradient><radialGradient id="mn" cx=".4" cy=".35" r=".8"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#c9dcf4" /></radialGradient><linearGradient id="wt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4f7fb8" /><stop offset="1" stopColor="#0a1a40" /></linearGradient><radialGradient id="ft"><stop offset="0" stopColor="#c9dcf4" stopOpacity=".5" /><stop offset="1" stopColor="#c9dcf4" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#sk)" />
        {Array.from({length: 90}, (_, i) => <circle key={i} cx={(i * 211) % 1920} cy={(i * 97) % 560} r={0.9 + (i % 4) * 0.6} fill="#fff" opacity={0.35 + 0.6 * Math.abs(wave(t, 1 + (i % 3), i * 0.13))} />)}
        <circle cx={X} cy={300} r={560 + 16 * wave(t, 1)} fill="url(#mg)" /><circle cx={X} cy={300} r={236} fill="url(#mn)" />{[[-80, -60, 46], [60, -100, 30], [90, 20, 54], [-30, 60, 34], [-120, 50, 24], [20, -20, 18]].map(([x, y, r], i) => <circle key={i} cx={X + x} cy={300 + y} r={r} fill="#a9c2e2" opacity={0.42} />)}
        <path d="M0 720C240 640 480 690 760 700C1080 650 1400 700 1920 660V900H0Z" fill="#1a386c" />{Array.from({length: 24}, (_, i) => <path key={i} transform={`translate(${i * 84} ${702 + (i % 3) * 8}) scale(${0.6 + (i % 4) * 0.18}) rotate(${wave(t, 1, i * 0.1) * 1.4})`} d="M-6 0C-4 -60 -10 -90 0 -120C10 -90 6 -60 8 0ZM0 -120C-46 -130 -60 -100 -66 -76C-40 -90 -20 -96 0 -100C22 -98 44 -88 64 -70C58 -100 44 -130 0 -120Z" fill="#142c58" />)}
        {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={((i * 0.27 + t) % 1) * 3000 - 540} cy={740 + (i % 2) * 60} rx={540} ry={60} fill="url(#ft)" />)}
        <rect y={860} width={W} height={220} fill="url(#wt)" />
        {Array.from({length: 13}, (_, i) => <path key={i} d={`M${X - 150 + i * 9 + wave(t, 2, i * 0.16) * 26} ${884 + i * 15}h${300 - i * 18}`} stroke="#e3efff" strokeWidth={7} strokeLinecap="round" opacity={0.62 - i * 0.035} />)}
        <g transform={`translate(${X} 470)`}>{buf(true)}</g>
        <path d={`M${X - 420} 900Q${X} 868 ${X + 420} 900L${X + 470} 1090H${X - 470}Z`} fill="#0b1c42" />
        {[0, 1, 2].map((i) => { const u = (t * 2 + i / 3) % 1; return <ellipse key={i} cx={X} cy={916} rx={400 + u * 240} ry={24 + u * 36} fill="none" stroke="#a9c9f0" strokeWidth={5 * (1 - u)} opacity={Math.min(1, u * 6) * (1 - u) * 0.8} />; })}
        {Array.from({length: 20}, (_, i) => { const y = 930 + ((i * 37) % 130), x = (i * 211) % 1920, s = wave(t, 2, i * 0.17) * 22; return <path key={i} d={`M${x + s} ${y}h${60 + (i % 4) * 30}`} stroke="#8fb4e6" strokeWidth={4} opacity={0.35} strokeLinecap="round" />; })}
        {/* burung di hujung tanduk & belakang */}
        {[[X + 268, 292, 1, 0.1], [X - 250, 560, -1, 0.5]].map(([x, y, s, p], i) => { const h = pulse(t, 0.4 + i * 0.3, 0.02) * 24; return <g key={i} transform={`translate(${x + (i ? 0 : nod * -5)} ${y - h}) scale(${(s as number) * 1.05} 1.05)`}><path d="M-8 0L-4 22M8 0L8 22" stroke={INK} strokeWidth={4} /><path d="M-60 14C-40 -6 -20 -30 8 -34C14 -52 40 -54 46 -38L68 -32L46 -26C46 -4 20 12 -10 8Z" fill={INK} /><path d="M-10 -20q14 8 30 0" stroke="#9fc3f0" strokeWidth={3} fill="none" opacity={0.7} transform={`rotate(${h ? -20 : 0})`} /><circle cx={36} cy={-40} r={2.6} fill="#d9e9ff" /></g>; })}
        {RD.map((r, i) => { const s = (wave(t, 2, -r.x / 900 + r.p * 0.1) + 0.4) * r.h * 0.09, tx = r.x + s, ty = r.y - r.h; return <g key={i}><path d={`M${r.x - r.w / 2} ${r.y + 90}Q${f1(r.x + s * 0.2)} ${f1(r.y - r.h * 0.5)} ${f1(tx)} ${f1(ty)}Q${f1(r.x + r.w + s * 0.2)} ${f1(r.y - r.h * 0.5)} ${r.x + r.w / 2} ${r.y + 90}Z`} fill={INK} />{r.t && <rect x={f1(tx - 7)} y={f1(ty - 10)} width={14} height={64} rx={7} fill={INK} transform={`rotate(${f1(s * 0.4)} ${f1(tx)} ${f1(ty)})`} />}</g>; })}
        {Array.from({length: 26}, (_, i) => { const u = (t * (1 + (i % 2)) + i * 0.618) % 1, x = ((i * 193) % 1900) + Math.sin(u * TAU * 2 + i) * 50, y = 940 - u * 320 + Math.cos(u * TAU + i) * 30; return <g key={i} opacity={Math.max(0, Math.sin(Math.PI * u) * (0.5 + 0.5 * wave(t, 6, i * 0.3)))}><circle cx={x} cy={y} r={11} fill="#d8ff9a" opacity={0.25} /><circle cx={x} cy={y} r={4} fill="#e9ffbf" /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
