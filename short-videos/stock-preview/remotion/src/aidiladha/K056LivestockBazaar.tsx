import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Isometrik tinggi: pasar haiwan berpetak pagar dengan kanopi warna-warni, haiwan mundar-mandir, lori memasuki pasar. */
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
const X0 = 860, Y0 = 60, S = 1.42;
const iso = (x: number, y: number, z = 0): Pt => [X0 + (x - y) * 0.866 * S, Y0 + (x + y) * 0.5 * S - z * S];
const poly = (p: Pt[]) => 'M' + p.map(([a, b]) => `${f1(a)} ${f1(b)}`).join('L') + 'Z';
type C3 = [string, string, string];
const Box = (k: string, x: number, y: number, z: number, w: number, d: number, h: number, c: C3) => <g key={k}><path d={poly([iso(x, y, z + h), iso(x + w, y, z + h), iso(x + w, y + d, z + h), iso(x, y + d, z + h)])} fill={c[0]} /><path d={poly([iso(x, y + d, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x, y + d, z + h)])} fill={c[1]} /><path d={poly([iso(x + w, y, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x + w, y, z + h)])} fill={c[2]} /></g>;
const WD: C3 = ['#d9a66a', '#b07c42', '#8a5c2c'];
const KIND = {cow: {l: 40, h: 34, b: 13, c: [['#fff4e2', '#dcc8ac', '#b5997a'], ['#b06a38', '#8a4e26', '#663818'], ['#4a3834', '#352725', '#241a18']]}, sheep: {l: 24, h: 22, b: 11, c: [['#fffaf0', '#e6dac4', '#c4b397'], ['#ecd6b0', '#cdb287', '#a88d62']]}, goat: {l: 25, h: 24, b: 8, c: [['#8a5232', '#6b3c22', '#4c2914'], ['#f7ead4', '#d6c3a2', '#b19b78'], ['#3a3640', '#29262e', '#1b191f']]}, camel: {l: 44, h: 54, b: 12, c: [['#e6b878', '#c4914e', '#9a6c34']]}} as const;
type A = {k: keyof typeof KIND; cx: number; cy: number; rx: number; ry: number; p: number; c: number; n: number};
const AN: A[] = (() => { const r = mulberry32(12), o: A[] = []; const pen = (k: A['k'], x: number, y: number, w: number, d: number, n: number) => { for (let i = 0; i < n; i++) o.push({k, cx: x + w * (0.22 + 0.56 * ((i % 3) / 2)), cy: y + d * (0.25 + 0.5 * (Math.floor(i / 3) / Math.max(1, Math.ceil(n / 3) - 1 || 1))), rx: 10 + r() * 16, ry: 7 + r() * 11, p: r(), c: Math.floor(r() * 3), n: r() > 0.5 ? 1 : -1}); }; pen('cow', 40, 40, 260, 190, 5); pen('sheep', 350, 40, 230, 190, 9); pen('camel', 40, 300, 260, 200, 4); pen('goat', 350, 300, 230, 200, 9); pen('cow', 640, 300, 230, 200, 4); return o; })();
const Tent: React.FC<{x: number; y: number; w: number; d: number; c: string; c2: string; t: number; p: number}> = ({x, y, w, d, c, c2, t, p}) => { const z = 92, ap = iso(x + w / 2, y + d / 2, z + 46), q = [iso(x, y, z), iso(x + w, y, z), iso(x + w, y + d, z), iso(x, y + d, z)], n = 6; const face = (a: Pt, b: Pt, dark: number) => Array.from({length: n}, (_, i) => { const l = (u: number): Pt => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]; return <g key={i}><path d={poly([ap, l(i / n), l((i + 1) / n)])} fill={i % 2 ? c2 : c} stroke={i % 2 ? c2 : c} strokeWidth={0.8} /><path d={poly([ap, l(i / n), l((i + 1) / n)])} fill="#2a1408" opacity={dark} /><path d={`M${l(i / n).map(f1).join(' ')}Q${f1(l((i + 0.5) / n)[0] + wave(t, 3, p + i * 0.1) * 2)} ${f1(l((i + 0.5) / n)[1] + 24 + wave(t, 3, p + i * 0.1) * 3)} ${l((i + 1) / n).map(f1).join(' ')}Z`} fill={i % 2 ? c2 : c} /></g>; }); return <g>{[[x, y], [x + w - 6, y], [x, y + d - 6], [x + w - 6, y + d - 6]].map(([a, b], i) => Box('p' + i, a, b, 0, 6, 6, z, WD))}{face(q[0], q[1], 0.02)}{face(q[3], q[0], 0.1)}{face(q[1], q[2], 0.26)}{face(q[2], q[3], 0.08)}<path d={`M${ap[0]} ${ap[1]}v-22`} stroke="#8a5c2c" strokeWidth={4} /><path d={`M${ap[0]} ${ap[1] - 22}q${14 + wave(t, 4, p) * 4} ${4 + wave(t, 4, p) * 4} 30 6l-30 10Z`} fill={c} /></g>; };
export const K056LivestockBazaar: React.FC = () => {
  const t = useT(), items: [number, React.ReactNode][] = [];
  const beastI = (a: A, i: number) => {
    const K = KIND[a.k], th = TAU * (t * a.n + a.p), x = a.cx + Math.cos(th) * a.rx, y = a.cy + Math.sin(th) * a.ry, vx = -Math.sin(th) * a.n * a.rx, al = vx >= 0 ? 1 : -1, c = K.c[a.c % K.c.length] as unknown as C3, g = (q: number) => wave(t, 8, a.p + q) * 4, eat = Math.max(0, wave(t, 2, a.p));
    const lg = (u: number, v: number, q: number) => { const [m, n] = iso(x + u, y + v, K.h * 0.55), [e, f] = iso(x + u + g(q), y + v, 0); return <path d={`M${f1(m)} ${f1(n)}L${f1(e)} ${f1(f)}`} stroke={c[2]} strokeWidth={a.k === 'cow' || a.k === 'camel' ? 6.5 : 4.6} strokeLinecap="round" />; };
    const L = K.l / 2, z0 = K.h * 0.5, bh = a.k === 'camel' ? 20 : K.h * 0.55, [sx, sy] = iso(x, y), hx = x + al * (L + (a.k === 'camel' ? 14 : 8)), hz = z0 + bh + (a.k === 'camel' ? 34 : a.k === 'goat' ? 10 : 2) - eat * (a.k === 'camel' ? 14 : 15), [hh, hv] = iso(hx, y, hz), [nx, ny] = iso(x + al * L * 0.8, y, z0 + bh * 0.6), bm = iso(x, y, z0 + bh);
    return <g key={'a' + i}><ellipse cx={sx} cy={sy} rx={K.l * 0.72} ry={K.l * 0.36} fill="#5a3414" opacity={0.28} transform={`rotate(${30} ${sx} ${sy})`} />{lg(-L * 0.7, -5, 0)}{lg(L * 0.7, -5, 0.5)}
      {a.k === 'sheep' ? <g>{[-0.7, 0, 0.7].map((u, j) => { const [p, q] = iso(x + u * L, y, z0 + bh * 0.4); return <g key={j}><circle cx={p} cy={q + 3} r={13} fill={c[1]} /><circle cx={p - 1} cy={q - 2} r={12} fill={c[0]} /></g>; })}</g> : Box('b', x - L, y - K.b / 2, z0, K.l, K.b, bh, c)}
      {a.k === 'camel' && <path d={`M${f1(bm[0] - 14)} ${f1(bm[1] + 1)}Q${f1(bm[0] - 1)} ${f1(bm[1] - 34)} ${f1(bm[0] + 15)} ${f1(bm[1] + 8)}Z`} fill={c[0]} />}{a.k === 'cow' && a.c === 0 && <ellipse cx={bm[0]} cy={bm[1]} rx={9} ry={5} fill="#3a2e2c" transform={`rotate(28 ${bm[0]} ${bm[1]})`} />}
      <path d={`M${f1(nx)} ${f1(ny)}L${f1(hh)} ${f1(hv)}`} stroke={a.k === 'sheep' ? '#4a3a36' : c[0]} strokeWidth={a.k === 'camel' ? 8 : 9} strokeLinecap="round" /><ellipse cx={hh + al * 4} cy={hv + 2} rx={a.k === 'cow' ? 10 : 8} ry={6.5} fill={a.k === 'sheep' ? '#4a3a36' : c[1]} transform={`rotate(${al * 30} ${hh} ${hv})`} />{(a.k === 'cow' || a.k === 'goat') && <path d={`M${hh - 4} ${hv - 4}q-4 -8 0 -13M${hh + 4} ${hv - 4}q5 -7 3 -13`} stroke="#f0e0c0" strokeWidth={3} fill="none" strokeLinecap="round" />}
      {lg(-L * 0.7, 5, 0.5)}{lg(L * 0.7, 5, 0)}</g>;
  };
  AN.forEach((a, i) => { const th = TAU * (t * a.n + a.p); items.push([a.cx + Math.cos(th) * a.rx + a.cy + Math.sin(th) * a.ry, beastI(a, i)]); });
  const pens = [[40, 40, 260, 190], [350, 40, 230, 190], [40, 300, 260, 200], [350, 300, 230, 200], [640, 300, 230, 200]];
  const fence = (x: number, y: number, w: number, d: number, front: boolean, k: string) => { const o: React.ReactNode[] = []; const run = (x0: number, y0: number, dx: number, dy: number, id: string) => { const n = 5; for (let i = 0; i <= n; i++) o.push(Box(id + i, x0 + (dx * i) / n - 3, y0 + (dy * i) / n - 3, 0, 6, 6, 32, WD)); [12, 24].forEach((z) => o.push(Box(id + 'r' + z, x0, y0, z, dx || 4, dy || 4, 5, WD))); }; if (front) { run(x, y + d, w, 0, 'a'); run(x + w, y, 0, d, 'b'); } else { run(x, y, w, 0, 'c'); run(x, y, 0, d, 'd'); } return <g key={k}>{o}</g>; };
  const TR = [[640, 40, 110, 90, '#d9402f', '#fff3dc'], [770, 50, 110, 90, '#1f7a7a', '#fff3dc'], [640, 150, 100, 80, '#f0a92c', '#fff3dc'], [770, 160, 100, 80, '#3f5fae', '#fff3dc'], [70, 560, 120, 100, '#1f7a7a', '#fff3dc'], [230, 570, 120, 100, '#d9402f', '#fff3dc'], [560, 580, 120, 100, '#8a3f8a', '#fff3dc']] as const;
  const tx = 960 - (((t + 0.55) % 1) * 1500), ty = 246;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fbe0ac" /><stop offset="1" stopColor="#e6b169" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 120}, (_, i) => <path key={i} d={`M${(i * 173) % 1920} ${(i * 97) % 1080}q14 -5 30 0`} stroke={i % 2 ? '#fff1cf' : '#c98d44'} strokeWidth={4} fill="none" opacity={0.45} strokeLinecap="round" />)}
        <path d={poly([iso(-700, 236), iso(1300, 236), iso(1300, 294), iso(-700, 294)])} fill="#cf9a56" /><path d={poly([iso(300, -500), iso(346, -500), iso(346, 1100), iso(300, 1100)])} fill="#cf9a56" />
        {pens.map(([x, y, w, d], i) => <path key={i} d={poly([iso(x, y), iso(x + w, y), iso(x + w, y + d), iso(x, y + d)])} fill={i % 2 ? '#e9c98d' : '#f3d9a4'} />)}
        {Array.from({length: 190}, (_, i) => { const p = pens[i % 5], [a, b] = iso(p[0] + 8 + ((i * 47) % (p[2] - 16)), p[1] + 8 + ((i * 31) % (p[3] - 16))); return <path key={i} d={`M${f1(a)} ${f1(b)}l${8 + (i % 4) * 4} ${(i % 5) - 2}`} stroke={i % 3 ? '#f9e08c' : '#a8792f'} strokeWidth={3} strokeLinecap="round" />; })}
        {pens.map(([x, y, w, d], i) => fence(x, y, w, d, false, 'f' + i))}
        {pens.map(([x, y, w], i) => <g key={'t' + i}>{Box('t', x + w * 0.3, y + 8, 0, 90, 18, 13, ['#7fbf5a', '#8a5c2c', '#6b4420'])}</g>)}
        {items.sort((a, b) => a[0] - b[0]).map((x) => x[1])}
        {pens.map(([x, y, w, d], i) => fence(x, y, w, d, true, 'g' + i))}
        {/* lori di jalan utama */}
        <g>{Box('u1', tx, ty, 10, 120, 40, 10, ['#4a5560', '#343d46', '#242b32'])}{Box('u2', tx + 38, ty, 20, 82, 40, 40, ['#4f9fd8', '#2f7ab5', '#205a8c'])}{[30, 44].map((z) => <path key={z} d={poly([iso(tx + 42, ty + 40.4, z), iso(tx + 116, ty + 40.4, z), iso(tx + 116, ty + 40.4, z + 6), iso(tx + 42, ty + 40.4, z + 6)])} fill="#fff" opacity={0.75} />)}{Box('u3', tx, ty, 20, 34, 40, 34, ['#fff', '#dfe8ea', '#b9c7cb'])}<path d={poly([iso(tx + 5, ty + 40.4, 36), iso(tx + 28, ty + 40.4, 36), iso(tx + 28, ty + 40.4, 50), iso(tx + 5, ty + 40.4, 50)])} fill="#5fb3d9" />{[18, 98].map((q) => { const [a, b] = iso(tx + q, ty + 42, 9); return <g key={q} transform={`matrix(.866 .5 0 1 ${f1(a)} ${f1(b)})`}><circle r={12} fill="#22282e" /><circle r={5} fill="#dfe8ea" /></g>; })}{Array.from({length: 6}, (_, i) => { const u = (t * 8 + i / 6) % 1, [a, b] = iso(tx + 124 + u * 90, ty + 24, 4 + u * 10); return <circle key={i} cx={a} cy={b} r={6 + u * 14} fill="#fbe6bf" opacity={(1 - u) * 0.6} />; })}</g>
        {[...TR].sort((a, b) => a[0] + a[1] - b[0] - b[1]).map(([x, y, w, d, c, c2], i) => <g key={i}><path d={poly([iso(x + 16, y + 16), iso(x + w + 30, y + 16), iso(x + w + 30, y + d + 30), iso(x + 16, y + d + 30)])} fill="#7a4a1c" opacity={0.25} />{Box('c', x + 16, y + d - 34, 0, w - 34, 20, 24, WD)}{[0, 1, 2].map((q) => { const [a, b] = iso(x + 28 + q * 26, y + d - 24, 28); return <circle key={q} cx={a} cy={b} r={8} fill={['#e0693f', '#7fbf5a', '#f2c14e'][(q + i) % 3]} />; })}<Tent x={x} y={y} w={w} d={d} c={c} c2={c2} t={t} p={i * 0.21} /></g>)}
        {[[380, 600], [440, 640], [410, 560], [-60, 200], [-90, 430]].map(([x, y], i) => <g key={'h' + i}>{Box('h', x, y, 0, 44, 26, 22, ['#f7d777', '#dcae45', '#b3862c'])}</g>)}
      </svg>
    </AbsoluteFill>
  );
};
