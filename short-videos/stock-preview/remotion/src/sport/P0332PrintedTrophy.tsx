import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const ease = (k: number) => { const c = cl(k); return c * c * (3 - 2 * c); };
/** Naik licin 0→1 antara fasa a dan b. */
const win = (t: number, a: number, b: number) => ease((t - a) / (b - a));
/** Naik a→b, kekal, turun c→d. */
const hold = (t: number, a: number, b: number, c: number, d: number) => win(t, a, b) * (1 - win(t, c, d));
const mix = (p: string, q: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(p.slice(i, i + 2), 16) * (1 - cl(k)) + parseInt(q.slice(i, i + 2), 16) * cl(k)).toString(16).padStart(2, '0')).join('');
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const RG = ({id, s, o, c = [0.5, 0.5, 0.5]}: A) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]}>{s.map((k: A, i: number) => <stop key={i} offset={Array.isArray(k) ? k[0] : i / (s.length - 1)} stopColor={Array.isArray(k) ? k[1] : k} stopOpacity={Array.isArray(k) ? k[2] ?? 1 : o ? o[i] : 1} />)}</radialGradient>;
const R = ({f, o, ...p}: A) => <rect x={0} y={0} width={W} height={H} fill={f} opacity={o} {...p} />;
/** Kamera 3D ringkas. Unit dunia = kaki: x lebar gelanggang, y tinggi, z panjang. ortho = skala tetap (isometrik). */
const cam = ({eye, at = [0, 0, 0], f = 1400, cx = W / 2, cy = H / 2, ortho}: A) => {
  const d = [at[0] - eye[0], at[1] - eye[1], at[2] - eye[2]], q = Math.atan2(d[0], d[2]), p = Math.atan2(-d[1], Math.hypot(d[0], d[2])), cq = Math.cos(q), sq = Math.sin(q), cp = Math.cos(p), sp = Math.sin(p);
  const C = (X: number, Y: number, Z: number) => { const a = X - eye[0], b = Y - eye[1], c = Z - eye[2], z1 = a * sq + c * cq; return [a * cq - c * sq, b * cp + z1 * sp, z1 * cp - b * sp]; };
  const V = (c: A) => { const s = ortho ?? f / Math.max(c[2], 0.05); return [cx + c[0] * s, cy - c[1] * s, s, c[2]]; };
  const P: A = (X: number, Y: number, Z: number) => V(C(X, Y, Z)); P.C = C; P.V = V; P.o = ortho; return P;
};
/** Poligon dunia → path, dipotong pada satah dekat. */
const pg = (P: A, pts: A, close = true) => {
  const c = pts.map((p: A) => P.C(p[0], p[1], p[2])), o: A = [], n = c.length, e = 0.3;
  c.forEach((a: A, i: number) => { const b = c[(i + 1) % n], A1 = P.o || a[2] > e, B1 = P.o || b[2] > e; if (A1) o.push(a); if (A1 !== B1 && (close || i < n - 1)) { const k = (e - a[2]) / (b[2] - a[2]); o.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, e]); } });
  return o.length > 1 ? 'M' + o.map((v: A) => { const s = P.V(v); return `${s[0].toFixed(1)} ${s[1].toFixed(1)}`; }).join('L') + (close ? 'Z' : '') : '';
};
/** Kotak 3D: pusat tapak (x,y,z), saiz w h d; hanya muka yang menghadap kamera. */
const Box = ({P, x = 0, y = 0, z = 0, w = 1, h = 1, d = 1, c = '#cccccc', top, l, r, st}: A) => { const a = x - w / 2, b = x + w / 2, e = z - d / 2, g = z + d / 2, u = y + h;
  const F: A = [[[[a, y, e], [b, y, e], [b, u, e], [a, u, e]], l ?? mix(c, '#000000', 0.12)], [[[b, y, e], [b, y, g], [b, u, g], [b, u, e]], r ?? mix(c, '#000000', 0.32)], [[[b, y, g], [a, y, g], [a, u, g], [b, u, g]], l ?? mix(c, '#000000', 0.2)], [[[a, y, g], [a, y, e], [a, u, e], [a, u, g]], r ?? mix(c, '#000000', 0.28)], [[[a, u, e], [b, u, e], [b, u, g], [a, u, g]], top ?? mix(c, '#ffffff', 0.18)]];
  return <g>{F.map(([q, k]: A, i: number) => { const s = q.map((p: A) => P(p[0], p[1], p[2])); let ar = 0; s.forEach((p: A, j: number) => { const n = s[(j + 1) % 4]; ar += p[0] * n[1] - n[0] * p[1]; }); return ar < 0 ? <path key={i} d={pg(P, q)} fill={k} stroke={st ?? k} strokeWidth={st ? 2 : 0.7} strokeLinejoin="round" /> : null; })}</g>; };

const P = cam({eye: [-9, 8.5, -17], at: [0, 4.3, 0], f: 1300, cx: 1180, cy: 530});
const ring = (h: number, tw = 0) => { let w, d; if (h < 0.12) { w = 2.4; d = 2.4; } else if (h < 0.2) { const k = (h - 0.12) / 0.08; w = lerp(2.4, 0.5, ease(k)); d = lerp(2.4, 0.5, ease(k)); } else if (h < 0.36) { w = 0.45; d = 0.45; } else { const k = (h - 0.36) / 0.64; w = 0.45 + 1.95 * Math.min(1, (k / 0.16)) ** 0.6 * (k > 0.86 ? Math.sqrt(Math.max(0, 1 - ((k - 0.86) / 0.14) ** 2)) * 0.35 + 0.65 : 1); d = 0.5; } return arr(20, (i: number) => { const a = (i / 20) * TAU, c = Math.cos(a), s = Math.sin(a), x = Math.sign(c) * Math.abs(c) ** 0.6 * w, z = Math.sign(s) * Math.abs(s) ** 0.6 * d; return [x * Math.cos(tw) + z * Math.sin(tw), h * 8.4 + 0.25, -x * Math.sin(tw) + z * Math.cos(tw)]; }); };
export const P0332PrintedTrophy = () => {
  const t = fr(useT() + 0.6), k = cl((t - 0.03) / 0.77), fade = 1 - win(t, 0.9, 0.99), nL = 56, L = k * nL, li = Math.floor(L), tw = 0.5, R0 = ring(k, tw), hq = fr(t * 16) * 20, hi = Math.floor(hq), hp = R0[hi].map((v: number, j: number) => lerp(v, R0[(hi + 1) % 20][j], hq - hi)), hd = k < 1 ? hp : [3.6, 8.9 + 0.25, -2], H1 = P(hd[0], hd[1], hd[2]), zy = hd[1] + 1.7, O = '#ff8a2c';
  const ln = (a: A, b: A, w: number, c = '#5b6576') => <path d={pg(P, [a, b], false)} stroke={c} strokeWidth={w} strokeLinecap="round" />, Fr = 5.4, Tp = 12.6;
  return <S bg="#12151c"><defs><RG id="bg" s={['#2b323f', '#171b24', '#0c0e13']} c={[0.6, 0.45, 0.7]} /><RG id="gl" s={['#ffd9a8', '#ff8a2c']} o={[0.9, 0]} /></defs><R f="url(#bg)" /><path d={arr(41, (i: number) => pg(P, [[-40 + i * 2, -1, -16], [-40 + i * 2, -1, 40]], false)).join('') + arr(29, (i: number) => pg(P, [[-40, -1, -16 + i * 2], [40, -1, -16 + i * 2]], false)).join('')} stroke="#232a36" strokeWidth={1.6} />
    <Box P={P} y={-1} w={12} h={0.8} d={12} c="#2b323f" top="#343c4b" /><Box P={P} y={-0.1} w={8.6} h={0.28} d={8.6} c="#1c212b" top="#232a36" /><path d={arr(9, (i: number) => pg(P, [[-4 + i, 0.19, -4], [-4 + i, 0.19, 4]], false) + pg(P, [[-4, 0.19, -4 + i], [4, 0.19, -4 + i]], false)).join('')} stroke="#4b566a" strokeWidth={1.6} />
    {[[-Fr, Fr], [Fr, Fr]].map(([x, z], i) => <g key={i}>{ln([x, -0.2, z], [x, Tp, z], 15)}</g>)}{ln([-Fr, Tp, Fr], [Fr, Tp, Fr], 15)}{ln([-Fr, zy, Fr], [-Fr, zy, -Fr], 9, '#7a879c')}{ln([Fr, zy, Fr], [Fr, zy, -Fr], 9, '#7a879c')}
    <g opacity={fade}>{arr(Math.min(nL, li) + 1, (i: number) => { const h = Math.min(k, i / nL), rg = ring(h, tw), age = L - i, c = mix(O, '#ffe2b8', Math.exp(-age / 3)); return <g key={i}><path d={pg(P, rg)} fill="#1a1410" opacity={0.5} /><path d={pg(P, rg)} fill="none" stroke={c} strokeWidth={age < 3 ? 4 : 2.2} opacity={0.5 + 0.5 * Math.exp(-age / 6)} /></g>; })}{k > 0.03 && <path d={arr(10, (j: number) => pg(P, arr(Math.max(2, Math.floor(k * 28)), (i: number) => ring((i / 28), tw)[j * 2]), false)).join('')} stroke="#ffb56a" strokeWidth={1.6} fill="none" opacity={0.55} />}</g>
    {k >= 1 && arr(10, (i: number) => { const r = mulberry32(i + 5), p = P(r() * 6 - 3, 2 + r() * 8, -1), q = hold(t, 0.8 + r() * 0.06, 0.84 + r() * 0.04, 0.88, 0.95); return <path key={i} d="M0 -26Q3 -3 26 0Q3 3 0 26Q-3 3 -26 0Q-3 -3 0 -26Z" fill="#fff0d0" transform={`translate(${p[0]} ${p[1]}) scale(${q})`} />; })}
    {ln([-Fr, zy, hd[2]], [Fr, zy, hd[2]], 11, '#9aa8be')}{[[-Fr, -Fr], [Fr, -Fr]].map(([x, z], i) => <g key={i}>{ln([x, -0.2, z], [x, Tp, z], 17, '#4b566a')}</g>)}{ln([-Fr, Tp, -Fr], [Fr, Tp, -Fr], 17, '#4b566a')}{ln([-Fr, Tp, Fr], [-Fr, Tp, -Fr], 15)}{ln([Fr, Tp, Fr], [Fr, Tp, -Fr], 15)}
    <g transform={`translate(${H1[0]} ${H1[1]})`}><circle r={54} fill="url(#gl)" opacity={k < 1 && t > 0.03 ? 0.85 : 0.1} /><path d="M-7 -8L0 4L7 -8L16 -34H-16Z" fill="#d9a441" /><path d="M-34 -34H34V-118H-34Z" fill="#3a4354" stroke="#8a97ad" strokeWidth={4} /><path d="M-24 -46H24M-24 -58H24M-24 -70H24" stroke="#8a97ad" strokeWidth={4} /><circle cy={-95} r={10} fill="#ff8a2c" /><path d={`M0 -118C10 -220 ${120} -260 ${P(Fr, Tp, Fr)[0] - H1[0]} ${P(Fr, Tp, Fr)[1] - H1[1]}`} stroke="#ff8a2c" strokeWidth={6} fill="none" /></g></S>;
};
