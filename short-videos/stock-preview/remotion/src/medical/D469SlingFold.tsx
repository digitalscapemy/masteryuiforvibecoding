import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Origami: pembalut segi tiga (anduh) dilipat langkah demi langkah menjadi jalur, kemudian dibuka semula. Kertas biru di atas meja krim. Ruang teks kanan. */
type P = [number, number];
const S = (a: number, b: number, t: number) => { const u = Math.min(1, Math.max(0, (t - a) / (b - a))); return u * u * (3 - 2 * u); };
const pth = (p: P[]) => 'M' + p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';
/** potong poligon di sebelah atas/bawah garis y=c */
const clip = (p: P[], c: number, up: boolean): P[] => { const o: P[] = [], ins = (q: P) => (up ? q[1] <= c : q[1] >= c); p.forEach((a, i) => { const b = p[(i + 1) % p.length]; if (ins(a)) o.push(a); if (ins(a) !== ins(b)) { const u = (c - a[1]) / (b[1] - a[1]); o.push([a[0] + (b[0] - a[0]) * u, c]); } }); return o; };
const SPK = (() => { const r = mulberry32(8); return Array.from({length: 260}, () => [r() * W, r() * H, 1 + r() * 2.2, r()]); })();
const BB = 830, AP = 200, XL = 170, XR = 1170, CX = 670;
export const D469SlingFold: React.FC = () => {
  const t = (useT() + 0.04) % 1, seq = (i: number) => S(0.08 + i * 0.14, 0.2 + i * 0.14, t) * (1 - S(0.85 - i * 0.12, 0.96 - i * 0.12, t));
  const f1 = seq(0), f2 = seq(1), f3 = 0, f4 = seq(2);
  // lipatan 1: puncak turun ke tapak (y=c1). lipatan 2: bahagian atas turun lagi. lipatan 3: sekali lagi. lipatan 4: hujung kiri kanan dibawa ke tengah.
  const c1 = (AP + BB) / 2, c2 = (c1 + BB) / 2, c3 = (c2 + BB) / 2;
  const layers: {p: P[]; c: string; k?: number}[] = [];
  const tri: P[] = [[CX, AP], [XR, BB], [XL, BB]];
  const fold = (ps: {p: P[]; k: number}[], c: number, f: number) => { if (f <= 0.001) return {st: ps, mv: [] as {p: P[]; k: number}[]}; const st: {p: P[]; k: number}[] = [], mv: {p: P[]; k: number}[] = [], q = Math.cos(f * Math.PI); for (const s of ps) { const lo = clip(s.p, c, false), hi = clip(s.p, c, true); if (lo.length > 2) st.push({p: lo, k: s.k}); if (hi.length > 2) mv.push({p: hi.map(([x, y]) => { const h = (c - y) * q, z = (c - y) * Math.sin(f * Math.PI); return [x + (x - CX) * z * 0.00036, c - h - z * 0.16] as P; }), k: q > 0 ? s.k : s.k + 1}); } return {st, mv: mv.reverse()}; };
  let cur: {p: P[]; k: number}[] = [{p: tri, k: 0}], mvs: {p: P[]; k: number}[] = []; const cs = [c1, c2], fs = [f1, f2]; let lift = 0;
  for (let i = 0; i < 2; i++) { const r = fold(cur, cs[i], fs[i]); if (fs[i] >= 0.999) { cur = [...r.st, ...r.mv]; } else { cur = r.st; mvs = r.mv; if (fs[i] > 0.001) { lift = Math.sin(fs[i] * Math.PI); } break; } }
  const COL = ['#4a90d9', '#7fb6ec', '#3f82c9', '#93c3f0', '#3a7abf', '#a3cdf4', '#3573b5'], top = f3 > 0.999 ? c3 : f2 > 0.999 ? c2 : f1 > 0.999 ? c1 : AP;
  void top; for (const q of cur) layers.push({p: q.p, c: COL[q.k % 7], k: q.k});
  const end = f4 > 0.001, bx = CX, wL = 290, xl = (c3 + BB) / 2;
  void xl;
  const wing = (sd: -1 | 1) => { const x0 = bx + sd * wL, w = 288, q = Math.cos(f4 * Math.PI), z = Math.sin(f4 * Math.PI), px = (d: number, y: number): P => [x0 + sd * d * q, y - z * d * 0.4 - (q < 0 ? 0 : 0)]; return pth([px(0, c2), px(w, c2 + 40), px(w, BB), px(0, BB)]); };
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fdf3df" /><stop offset="1" stopColor="#ecd8b4" /></linearGradient><linearGradient id="sd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.28" /><stop offset="1" stopColor="#0b2a55" stopOpacity="0.2" /></linearGradient><pattern id="pt" width="64" height="64" patternUnits="userSpaceOnUse"><path d="M12 6H20V12H26V20H20V26H12V20H6V12H12Z" fill="#fff" opacity="0.3" /><path d="M48 58C36 48 40 38 48 44C56 38 60 48 48 58Z" fill="#fff" opacity="0.3" /></pattern><clipPath id="mid"><rect x={bx - wL} y={0} width={wL * 2} height={H} /></clipPath></defs>
      <rect width={W} height={H} fill="url(#bg)" />{SPK.map(([x, y, r, k], i) => <circle key={i} cx={x} cy={y} r={r} fill={k > 0.5 ? '#fff' : '#b99a66'} opacity={0.35} />)}
      {[-1, 0, 1, 2].map((i) => <path key={i} d={`M${XL + i * 420} 0L${XL + i * 420 - 500} 1080`} stroke="#fff" strokeWidth={90} opacity={0.13} />)}
      {/* bayang helaian */}
      <g transform={`translate(${16 + lift * 26} ${22 + lift * 34})`} opacity={0.2}>{(end ? [] : [...layers, ...mvs.map((m) => ({p: m.p}))]).map((l, i) => <path key={i} d={pth(l.p)} fill="#6b4a1c" />)}{end && <path d={pth([[bx - wL, c2], [bx + wL, c2], [bx + wL, BB], [bx - wL, BB]])} fill="#6b4a1c" />}</g>
      <g clipPath={end ? 'url(#mid)' : undefined}>{layers.map((l, i) => <g key={i}><path d={pth(l.p)} fill={l.c} stroke={l.c} strokeWidth={5} strokeLinejoin="round" />{l.k! % 2 === 0 && <path d={pth(l.p)} fill="url(#pt)" />}<path d={pth(l.p)} fill="url(#sd)" /></g>)}</g>
      {!end && mvs.map((m, i) => <g key={i}><path d={pth(m.p)} fill={COL[m.k % 7]} stroke="#dcecfb" strokeWidth={4} strokeLinejoin="round" />{m.k % 2 === 0 && <path d={pth(m.p)} fill="url(#pt)" />}<path d={pth(m.p)} fill="#fff" opacity={0.26 * lift} /></g>)}
      {f1 < 0.001 && <path d={`M${CX} ${AP + 34}L${XR - 52} ${BB - 20}H${XL + 52}Z`} fill="none" stroke="#fff" strokeWidth={5} strokeDasharray="20 13" strokeLinejoin="round" opacity={0.7} />}
      {/* garis lipatan panduan */}
      {!end && [c1, c2].map((c, i) => { const h = (c - AP) / (BB - AP), o = (1 - fs[i]) * (i === 0 || fs[i - 1] > 0.98 ? 1 : 0.25); return <path key={i} d={`M${CX - 500 * h + 14} ${c}H${CX + 500 * h - 14}`} stroke="#fff" strokeWidth={4} strokeDasharray="17 13" opacity={o * 0.85} />; })}
      {f2 > 0.98 && [c2 + 14].map((y) => <path key={y} d={`M${bx - wL + 10} ${y}H${bx + wL - 10}`} stroke="#fff" strokeWidth={5} opacity={0.5 * S(0.98, 1, f2)} />)}
      {end && [-1, 1].map((sd) => <g key={sd}><path d={wing(sd as -1 | 1)} fill="#6b4a1c" opacity={0.22} transform="translate(12 18)" /><path d={wing(sd as -1 | 1)} fill={f4 > 0.5 ? '#93c2f0' : COL[2]} stroke="#dcecfb" strokeWidth={4} strokeLinejoin="round" /><path d={wing(sd as -1 | 1)} fill="#fff" opacity={0.2 * Math.sin(f4 * Math.PI)} /></g>)}
      {f4 > 0.9 && <g opacity={S(0.9, 1, f4)} transform={`translate(${bx} ${(c2 + BB) / 2 + 8}) scale(${1.1 + 0.05 * wave(t, 5)})`}><path d="M0 34C-46 -4 -28 -42 0 -18C28 -42 46 -4 0 34Z" fill="#fff" /></g>}
      {/* pin keselamatan + gunting kertas */}
      <g transform={`translate(1330 850) rotate(${-18 + wave(t, 1) * 3})`} fill="none" strokeLinecap="round"><path d="M-110 -22H70A28 28 0 1 1 70 26H-100" stroke="#6b4a1c" strokeWidth={13} opacity={0.2} transform="translate(9 12)" /><path d="M-110 -22H70A28 28 0 1 1 70 26H-100" stroke="#8b97a5" strokeWidth={12} /><path d="M-110 -22H70" stroke="#e6ecf2" strokeWidth={4} /><path d="M-134 -34H-96V36H-134C-150 36 -150 -34 -134 -34Z" fill="#e5573f" stroke="none" /><path d="M-134 -24V20" stroke="#ff9a85" strokeWidth={6} /></g>
    </svg></AbsoluteFill>
  );
};
