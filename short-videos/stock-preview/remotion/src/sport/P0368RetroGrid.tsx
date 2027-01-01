import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const fr = (x: number) => ((x % 1) + 1) % 1;
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const LG = ({id, s, x = 0, y = 1, u, o}: A) => <linearGradient id={id} x1={0} y1={0} x2={x} y2={y} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {})}>{s.map((c: A, i: number) => <stop key={i} offset={Array.isArray(c) ? c[0] : i / (s.length - 1)} stopColor={Array.isArray(c) ? c[1] : c} stopOpacity={Array.isArray(c) ? c[2] ?? 1 : o ? o[i] : 1} />)}</linearGradient>;
const RG = ({id, s, o, c = [0.5, 0.5, 0.5]}: A) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]}>{s.map((k: A, i: number) => <stop key={i} offset={Array.isArray(k) ? k[0] : i / (s.length - 1)} stopColor={Array.isArray(k) ? k[1] : k} stopOpacity={Array.isArray(k) ? k[2] ?? 1 : o ? o[i] : 1} />)}</radialGradient>;
const R = ({f, o, ...p}: A) => <rect x={0} y={0} width={W} height={H} fill={f} opacity={o} {...p} />;
const Vig = ({c = '#000', o = 0.5}: A) => <><RG id="vig" s={[[0.45, c, 0], [1, c, 1]]} c={[0.5, 0.5, 0.75]} /><R f="url(#vig)" o={o} /></>;
const speckD = (seed: number, n: number, r0 = 0.6, r1 = 2, b = [0, 0, W, H]) => { const r = mulberry32(seed); return arr(n, () => { const x = b[0] + r() * b[2], y = b[1] + r() * b[3], s = r0 + r() * (r1 - r0); return `M${x.toFixed(1)} ${y.toFixed(1)}h${s.toFixed(1)}v${s.toFixed(1)}h${(-s).toFixed(1)}z`; }).join(''); };
const ell = (x: number, y: number, a: number, b: number, r = 0) => { const c = Math.cos(r) * a, s = Math.sin(r) * a, d = (r * 180) / Math.PI; return `M${(x - c).toFixed(1)} ${(y - s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x + c).toFixed(1)} ${(y + s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x - c).toFixed(1)} ${(y - s).toFixed(1)}Z`; };
/** Lubang bola pickleball (n = 40 luar, 26 dalam dewan) pada sfera yang diputar a (menegak) dan b (mendatar). */
const holesD = (x: number, y: number, r: number, a = 0, b = 0, n = 40, hr = 0.115) => arr(n, (i: number) => {
  const v = 1 - (2 * (i + 0.5)) / n, q = Math.sqrt(1 - v * v), th = i * 2.399963 + a, X = q * Math.cos(th), Z0 = q * Math.sin(th), Y = v * Math.cos(b) - Z0 * Math.sin(b), Z = v * Math.sin(b) + Z0 * Math.cos(b);
  return Z < 0.08 ? '' : ell(x + X * r * 0.985, y + Y * r * 0.985, Math.max(0.1, r * hr * Z), r * hr, Math.atan2(Y, X));
}).join('');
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

export const P0368RetroGrid = () => {
  const t = useT(), HY = 640, P = cam({eye: [0, 5, 0], at: [0, 5 - 0.0001, 100], f: 900, cy: HY}), z0 = (t * 44 * 1) % 44, CX = 960, CY = 430, R0 = 270;
  return <S bg="#14062e"><defs><LG id="sk" s={['#0d0424', '#3a0f5e', '#a8246e', '#ff6a5c']} /><LG id="sn" s={['#fff06a', '#ffb03c', '#ff3f8a']} /><LG id="gd" s={['#3a0a5a', '#14062e']} /><RG id="gl" s={['#ff8ab0', '#ff4f9a']} o={[0.55, 0]} /></defs><rect width={W} height={HY + 2} fill="url(#sk)" /><path d={speckD(368, 190, 1.5, 3.4, [0, 0, W, 420])} fill="#fff" opacity={0.6 + 0.25 * wave(t, 2)} /><ellipse cx={CX} cy={CY} rx={700} ry={470} fill="url(#gl)" />
    <clipPath id="sc"><circle cx={CX} cy={CY} r={R0} /></clipPath><g clipPath="url(#sc)"><circle cx={CX} cy={CY} r={R0} fill="url(#sn)" /><path d={holesD(CX, CY, R0, t * TAU, 0.25, 34, 0.12)} fill="#a8246e" opacity={0.85} />{arr(7, (i: number) => { const q = fr(i / 7 + t), y = CY + 20 + q * 260; return <rect key={i} x={CX - R0} y={y} width={R0 * 2} height={3 + q * 24} fill="#7a1a68" />; })}</g>
    <path d={`M0 ${HY}L110 540L210 590L330 480L440 600L520 560L640 ${HY}ZM1920 ${HY}L1800 520L1690 600L1560 470L1450 590L1380 560L1280 ${HY}Z`} fill="#1d0838" /><path d={`M0 ${HY}L110 540L210 590L330 480L440 600L520 560L640 ${HY}M1920 ${HY}L1800 520L1690 600L1560 470L1450 590L1380 560L1280 ${HY}M330 480L300 ${HY}M330 480L400 ${HY}M1560 470L1600 ${HY}M1560 470L1490 ${HY}M110 540L90 ${HY}M1800 520L1830 ${HY}M110 540L170 ${HY}M1690 600L1720 ${HY}`} stroke="#3fe0ff" strokeWidth={4} fill="none" strokeLinejoin="round" /><rect y={HY} width={W} height={H - HY} fill="url(#gd)" />
    <path d={pg(P, [[-10, 0, 3], [10, 0, 3], [10, 0, 900], [-10, 0, 900]])} fill="#ff3f9a" opacity={0.16} /><g stroke="#ff4fc0" fill="none">{arr(31, (i: number) => { const x = -75 + i * 5, a = P(x, 0, 2.6), b = P(x, 0, 2000); return <path key={i} d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`} strokeWidth={3} opacity={0.7} />; })}{arr(40, (i: number) => { const z = 2.6 + i * 5.5 - (z0 % 5.5), a = P(0, 0, Math.max(2.5, z)); return a[1] < 1090 ? <path key={i} d={`M0 ${a[1]}H1920`} strokeWidth={Math.min(6, 1 + 20 / z)} opacity={cl(1.1 - i / 42)} /> : null; })}</g>
    {arr(6, (c: number) => { const o = c * 44 - z0, ln = (z: number) => { const Z = o + z; if (Z < 2.6) return null; const a = P(-10, 0, Z), b = P(10, 0, Z); return <path key={`${c}${z}`} d={`M${a[0]} ${a[1]}H${b[0]}`} stroke="#eaffff" strokeWidth={Math.min(14, 60 / Z + 1)} opacity={cl(1.2 - Z / 220)} />; }; const cz = (a: number, b: number) => { const A1 = Math.max(2.6, o + a), B1 = o + b; if (B1 <= 2.7) return null; const p = P(0, 0, A1), q = P(0, 0, B1); return <path key={`z${c}${a}`} d={`M${p[0] - p[2] * 0.1} ${p[1]}L${q[0] - q[2] * 0.1} ${q[1]}L${q[0] + q[2] * 0.1} ${q[1]}L${p[0] + p[2] * 0.1} ${p[1]}Z`} fill="#eaffff" opacity={cl(1.2 - A1 / 220)} />; }; return <g key={c}>{[0, 15, 29].map(ln)}{cz(0, 15)}{cz(29, 44)}</g>; })}{[-10, 10].map((x) => { const a = P(x, 0, 2.6), b = P(x, 0, 2000); return <g key={x}><path d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`} stroke="#3fe0ff" strokeWidth={22} opacity={0.18} /><path d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`} stroke="#eaffff" strokeWidth={6} /></g>; })}
    <path d={`M0 ${HY}H1920`} stroke="#fff" strokeWidth={4} opacity={0.9} /><rect y={HY - 20} width={W} height={40} fill="#ff7ab8" opacity={0.22} /><path d={arr(135, (i: number) => `M0 ${i * 8}H1920`).join('')} stroke="#0d0424" strokeWidth={2} opacity={0.22} /><Vig c="#08021a" o={0.5} /></S>;
};
