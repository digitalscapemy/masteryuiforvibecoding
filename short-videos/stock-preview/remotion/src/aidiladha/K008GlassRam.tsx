import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tingkap kaca warna bulat berwajah biri-biri jantan: cahaya menyapu setiap keping, warna jatuh di dinding batu. */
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
const O = {x: 1290, y: 540, R: 440};
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const arc = (r0: number, r1: number, a0: number, a1: number) => { const p = (r: number, a: number) => `${f1(Math.cos(a) * r)} ${f1(Math.sin(a) * r)}`; return `M${p(r0, a0)}L${p(r1, a0)}A${r1} ${r1} 0 0 1 ${p(r1, a1)}L${p(r0, a1)}A${r0} ${r0} 0 0 0 ${p(r0, a0)}Z`; };
const CELLS = (() => { const r = mulberry32(12), o: {d: string; c: string; a: number}[] = [], S = [[150, 270, 12, ['#1d4fa8', '#2a6bd0', '#183f86']], [270, 372, 24, ['#0f7f8c', '#1a9aa0', '#1d4fa8', '#0c5f78']], [372, 432, 36, ['#c9352f', '#e2701f', '#f0a92c', '#a82545']]] as const; S.forEach(([a, b, n, c], k) => { for (let i = 0; i < n; i++) o.push({d: arc(a, b, ((i + k * 0.5) / n) * TAU, ((i + 1 + k * 0.5) / n) * TAU), c: k === 2 ? c[i % 3] : c[Math.floor(r() * c.length)], a: ((i + 0.5 + k * 0.5) / n) * TAU}); }); return o; })();
const FC: Record<string, string> = {head: '#f3ead2', jaw: '#d8b98a', muzzle: '#f0b7a0', ear: '#d98f5a', inner: '#e8736a', horn: '#f2b233', nostril: '#5a2530', eye: '#2a1a3a', glint: '#ffffff'};
const STONES = (() => { const r = mulberry32(2), o: {x: number; y: number; w: number; c: string}[] = []; for (let j = 0; j < 9; j++) { let x = -r() * 150; while (x < W) { const w = 150 + r() * 130; o.push({x, y: j * 122 - 10, w, c: ['#3b3845', '#443f4c', '#35323f', '#4a4552'][Math.floor(r() * 4)]}); x += w; } } return o; })();
export const K008GlassRam: React.FC = () => {
  const t = useT(), lit = (x: number, y: number) => 0.5 + 0.5 * wave(t, 1, -(x * 0.8 + y * 0.5) / 1300);
  const F = face('ram', {}), k = 1.62;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="hl"><stop offset="0" stopColor="#ffe9b0" stopOpacity=".55" /><stop offset=".5" stopColor="#ffbf6b" stopOpacity=".2" /><stop offset="1" stopColor="#ffbf6b" stopOpacity="0" /></radialGradient>
          <linearGradient id="dk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#0e0b14" stopOpacity=".55" /><stop offset=".6" stopColor="#0e0b14" stopOpacity=".1" /><stop offset="1" stopColor="#0e0b14" stopOpacity=".5" /></linearGradient>
          <pattern id="tx" width="90" height="90" patternUnits="userSpaceOnUse">{Array.from({length: 16}, (_, i) => <path key={i} d={`M${(i * 37) % 90} ${(i * 53) % 90}q8 ${(i % 5) - 2} 18 ${(i % 3) - 1}`} stroke="#fff" strokeWidth={2} opacity={0.13} fill="none" />)}</pattern>
          <clipPath id="hc"><path d={F.find((p) => p.n === 'head')!.d} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="#1f1c26" />
        {STONES.map((s, i) => <g key={i}><rect x={s.x + 3} y={s.y + 3} width={s.w - 6} height={116} rx={9} fill={s.c} /><path d={`M${s.x + 12} ${s.y + 7}h${s.w - 26}`} stroke="#8d8496" strokeWidth={3} opacity={0.35} /></g>)}
        {/* warna kaca jatuh pada dinding kiri */}
        <g transform={`translate(${300 + wave(t, 1) * 40} 640) skewX(-16) scale(.62 .8)`}>{CELLS.map((c, i) => <path key={i} d={c.d} fill={c.c} opacity={0.16 + 0.2 * lit(Math.cos(c.a) * 400, Math.sin(c.a) * 400)} />)}<circle r={150} fill="#f2b233" opacity={0.2} /></g>
        <rect width={W} height={H} fill="url(#dk)" />
        <circle cx={O.x} cy={O.y} r={760 + 30 * wave(t, 1)} fill="url(#hl)" />
        <g transform={`translate(${O.x} ${O.y})`}>
          <circle r={494} fill="#2b2833" /><circle r={486} fill="#6a6272" /><circle r={462} fill="#453f4e" />
          {Array.from({length: 24}, (_, i) => <path key={i} transform={`rotate(${i * 15})`} d="M0 -490V-448" stroke="#2b2833" strokeWidth={5} />)}
          <circle r={446} fill="#0f0c14" />
          {CELLS.map((c, i) => { const l = lit(Math.cos(c.a) * 380, Math.sin(c.a) * 380 + (i % 3) * 120); return <path key={i} d={c.d} fill={mix(c.c, '#fff3c0', l * 0.55)} stroke="#15111b" strokeWidth={8} />; })}
          <circle r={272} fill={mix('#6a1f4d', '#ffb08a', lit(0, 0) * 0.35)} stroke="#15111b" strokeWidth={9} />
          {Array.from({length: 12}, (_, i) => <path key={i} transform={`rotate(${i * 30 + 15})`} d="M0 0V-270" stroke="#15111b" strokeWidth={7} />)}
          {/* rumput & bintang kecil */}
          <g transform={`translate(0 24) scale(${k})`}>
            {F.map((p, i) => { const l = lit((p.s ?? 0) * 220, i * 20); return <path key={i} d={p.d} fill={mix(FC[p.n], '#fffbe0', p.n === 'eye' ? 0 : l * 0.5)} stroke={p.n === 'glint' || p.n === 'eye' ? 'none' : '#15111b'} strokeWidth={5.5} strokeLinejoin="round" />; })}
            <g clipPath="url(#hc)"><path d="M0 -150L-34 -84L0 -30L34 -84Z" fill={mix('#c9352f', '#ffd08a', lit(0, -200) * 0.6)} stroke="#15111b" strokeWidth={5} /><path d="M0 -30L-24 40L0 84L24 40Z" fill={mix('#e6d2a6', '#ffffff', lit(80, 40) * 0.7)} stroke="#15111b" strokeWidth={4} /><path d="M-34 -84L-90 -100M34 -84L90 -100M-24 40L-80 20M24 40L80 20" stroke="#15111b" strokeWidth={4.5} /></g>
            {F.filter((p) => ['eye', 'glint', 'nostril', 'muzzle'].includes(p.n)).map((p, i) => <path key={i} d={p.d} fill={FC[p.n]} stroke={p.n === 'muzzle' ? '#15111b' : 'none'} strokeWidth={5} />)}
            {[-1, 1].map((s) => Array.from({length: 9}, (_, i) => { const a = -2.1 + i * 0.6, r = 92 - i * 6; const x = s * (118 + Math.cos(a) * r), y = -76 + Math.sin(a) * r, q = 23 - i * 2.2; return <path key={s + '-' + i} d={`M${f1(x - s * Math.cos(a) * q)} ${f1(y - Math.sin(a) * q)}L${f1(x + s * Math.cos(a) * q)} ${f1(y + Math.sin(a) * q)}`} stroke="#15111b" strokeWidth={4} />; }))}
          </g>
          <circle r={432} fill="url(#tx)" /><circle r={440} fill="none" stroke="#15111b" strokeWidth={14} />
          <path d="M-330 -240A410 410 0 0 1 -120 -390" stroke="#fff" strokeWidth={10} strokeLinecap="round" fill="none" opacity={0.25 + 0.2 * wave(t, 1)} />
        </g>
        {Array.from({length: 40}, (_, i) => { const u = (t + i * 0.618) % 1; return <circle key={i} cx={1200 - u * 1000 + (i % 7) * 50} cy={120 + ((i * 131) % 760) + u * 160} r={1.5 + (i % 3)} fill="#ffe6b0" opacity={Math.sin(Math.PI * u) * 0.55} />; })}
      </svg>
    </AbsoluteFill>
  );
};
