import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Lima baka kambing di rak jerami, pandangan depan: kepala turun makan bergilir, rahang mengunyah. */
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
const BREED: Record<string, string>[] = [
  {head: '#fbf4e6', jaw: '#e2d3ba', muzzle: '#f0b7a4', ear: '#e9dcc4', inner: '#f0b7a4', horn: '#c49a68', beard: '#fff', nostril: '#8a5146', eye: '#e9b34a', glint: '#2a1a12', neck: '#ece0c9'},
  {head: '#8f4a2b', jaw: '#6e3520', muzzle: '#f4e4cf', ear: '#fbf1e2', inner: '#e8a893', horn: '#6b5648', beard: '#5a2b1a', nostril: '#4a2a20', eye: '#f0c050', glint: '#1a0f0a', neck: '#fbf1e2'},
  {head: '#2f2a30', jaw: '#1e1a1f', muzzle: '#c9bcae', ear: '#2f2a30', inner: '#b98a80', horn: '#a08a72', beard: '#1a171b', nostril: '#1a1214', eye: '#f2c65a', glint: '#0d0a0c', neck: '#26222a'},
  {head: '#d79a55', jaw: '#b37a3c', muzzle: '#fbe9cf', ear: '#c2853f', inner: '#f3c0a5', horn: '#7b6250', beard: '#f7e3c4', nostril: '#6a3d22', eye: '#f5d270', glint: '#1f120a', neck: '#d08f49'},
  {head: '#a9a7ad', jaw: '#85838b', muzzle: '#f4efec', ear: '#8b8992', inner: '#e6b3aa', horn: '#5b5358', beard: '#e9e6e6', nostril: '#4a4048', eye: '#efc061', glint: '#17131a', neck: '#9b99a1'},
];
const HAY = (() => { const r = mulberry32(3); return Array.from({length: 420}, () => ({x: r() * W, y: 742 + r() * 190, a: -90 + (r() - 0.5) * 130, l: 50 + r() * 90, c: ['#f6d06b', '#e3b34a', '#fbe29a', '#c99534', '#b7b04a'][Math.floor(r() * 5)], p: r()})).sort((a, b) => a.y - b.y); })();
export const K005HayRackRow: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c9583a" /><stop offset="1" stopColor="#8a3426" /></linearGradient><linearGradient id="dk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a120e" stopOpacity="0" /><stop offset="1" stopColor="#3a120e" stopOpacity=".6" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 17}, (_, i) => <g key={i}><rect x={i * 120 - 40} width={112} height={H} fill={i % 2 ? '#d2623f' : '#c25236'} opacity={0.55} /><path d={`M${i * 120 + 20} ${(i * 131) % 300}q14 60 0 130M${i * 120 + 36} ${420 + (i * 71) % 200}q-12 50 0 110`} stroke="#7a2a1c" strokeWidth={3} fill="none" opacity={0.35} /></g>)}
        {/* tingkap bulat & cahaya */}
        {[330, 960, 1590].map((x, i) => <g key={x}><circle cx={x} cy={150} r={96} fill="#7a2a1c" /><circle cx={x} cy={150} r={80} fill="#ffdf9a" /><circle cx={x + 24 + wave(t, 1, i * 0.3) * 8} cy={138} r={34} fill="#fff4cf" /><path d={`M${x - 80} 150h160M${x} 70v160`} stroke="#7a2a1c" strokeWidth={12} /></g>)}
        <rect y={250} width={W} height={34} fill="#7a2a1c" /><rect y={250} width={W} height={9} fill="#e88a5e" />
        {BREED.map((c, i) => {
          const x = 210 + i * 375, eat = (0.5 + 0.5 * wave(t, 2, -i / 5)) ** 2, y = 500 + eat * 118, chew = wave(t, 14, i * 0.2) * (0.35 + 0.65 * (1 - eat)), s = 1.02 + (i % 2) * 0.1, rot = wave(t, 1, i * 0.27) * 5 * (1 - eat);
          return (
            <g key={i}>
              <path d={`M${x - 150} 1080C${x - 150} 760 ${x - 96} ${y + 60} ${x - 70} ${y}H${x + 70}C${x + 96} ${y + 60} ${x + 150} 760 ${x + 150} 1080Z`} fill={c.neck} /><path d={`M${x + 10} 1080C${x + 30} 800 ${x + 60} ${y + 120} ${x + 60} ${y}H${x + 70}C${x + 96} ${y + 60} ${x + 150} 760 ${x + 150} 1080Z`} fill="#2a0e0a" opacity={0.18} />
              <g transform={`translate(${x} ${f1(y)}) rotate(${f1(rot)}) scale(${s} ${s * (1 - eat * 0.08)})`}>
                {face('goat', {e: wave(t, 3, i * 0.31), j: chew}).map((p, q) => <path key={q} d={p.d} fill={c[p.n]} />)}
                <path d="M0 -146C46 -140 72 -90 70 -60C62 0 46 60 38 118C30 60 20 -60 0 -146Z" fill="#2a0e0a" opacity={0.13} />
                {i === 1 && <path d="M-14 -146H14L22 0L16 90H-16L-22 0Z" fill="#fbf1e2" />}{i === 3 && <path d="M-46 -120L-30 -124L-14 60L-26 70ZM46 -120L30 -124L14 60L26 70Z" fill="#5b3a1e" />}{i === 2 && <path d="M-16 -140Q0 -96 16 -140Q0 -156 -16 -140Z" fill="#fff" />}
                {[-1, 1].map((q) => <rect key={q} x={q * 52 - 8} y={-65} width={16} height={6} rx={3} fill="#1a0f0a" />)}
                {Array.from({length: 6}, (_, q) => <path key={q} d={`M${-26 + q * 10} ${138}q${(q - 2.5) * 9} ${16 + chew * 5} ${(q - 2.5) * 22} ${24 + (q % 3) * 12}`} stroke={['#f6d06b', '#e3b34a', '#fbe29a'][q % 3]} strokeWidth={6} fill="none" strokeLinecap="round" />)}
              </g>
            </g>
          );
        })}
        {HAY.map((h, i) => { const a = h.a + wave(t, 2, h.x / W + h.p * 0.2) * 5; return <path key={i} d={`M${f1(h.x)} ${f1(h.y + 80)}l${f1(Math.cos((a * TAU) / 360) * h.l)} ${f1(Math.sin((a * TAU) / 360) * h.l)}`} stroke={h.c} strokeWidth={6} strokeLinecap="round" />; })}
        <rect y={850} width={W} height={230} fill="#7d4a2a" /><rect y={850} width={W} height={22} fill="#e0a868" /><rect y={872} width={W} height={12} fill="#4f2a17" opacity={0.5} />
        {[930, 1006].map((y) => <path key={y} d={`M0 ${y}H${W}`} stroke="#54301b" strokeWidth={5} />)}
        {Array.from({length: 6}, (_, i) => <g key={i}><rect x={i * 375 + 4} y={690} width={38} height={400} fill="#9c6238" /><rect x={i * 375 + 4} y={690} width={11} height={400} fill="#d49a62" /><path d={`M${i * 375 - 6} 690h58l-10 -22h-38Z`} fill="#e0a868" />{[900, 1040].map((y) => <circle key={y} cx={i * 375 + 25} cy={y} r={6} fill="#3a2012" />)}</g>)}
        <rect y={700} width={W} height={380} fill="url(#dk)" opacity={0.6} />
        {Array.from({length: 24}, (_, i) => { const u = (t * (1 + (i % 2)) + i * 0.41) % 1; return <rect key={i} x={((i * 223) % W) + Math.sin(u * 7 + i) * 40} y={240 + u * 560} width={16} height={4} rx={2} fill="#ffe29a" opacity={Math.sin(Math.PI * u) * 0.8} transform={`rotate(${u * 360 + i * 40} ${(i * 223) % W} ${240 + u * 560})`} />; })}
      </svg>
    </AbsoluteFill>
  );
};
