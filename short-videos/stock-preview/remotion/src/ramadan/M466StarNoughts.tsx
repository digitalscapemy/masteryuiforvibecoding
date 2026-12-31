import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Permainan tiga sebaris gaya kapur: sabit lawan bintang dilukis satu demi satu, garis menang, kemudian dipadam. */
type Pt = [number, number];
const GX = 640, GY = 530, C = 236;
const sm = (x: number) => { const q = Math.min(1, Math.max(0, x)); return q * q * (3 - 2 * q); };
const jit = (p: Pt[], seed: number, a = 2.6): Pt[] => { const r = mulberry32(seed); let x = 0, y = 0; return p.map(([u, v]) => { x = x * 0.8 + (r() - 0.5) * a; y = y * 0.8 + (r() - 0.5) * a; return [u + x, v + y]; }); };
const seg = (a: Pt, b: Pt, n = 26): Pt[] => Array.from({length: n + 1}, (_, i) => [a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n]);
const star = (cx: number, cy: number, R: number): Pt[] => { const v: Pt[] = Array.from({length: 11}, (_, i) => { const a = -Math.PI / 2 + (i / 10) * TAU, k = i % 2 ? R * 0.44 : R; return [cx + Math.cos(a) * k, cy + Math.sin(a) * k]; }); return v.slice(0, -1).flatMap((p, i) => seg(p, v[i + 1], 6)); };
const moon = (cx: number, cy: number, R: number): Pt[] => { const o: Pt[] = []; for (let i = 0; i <= 46; i++) { const a = -0.95 - (i / 46) * (TAU - 1.75); o.push([cx + Math.cos(a) * R, cy + Math.sin(a) * R]); } const e = o[46], s = o[0], kx = cx + R * 0.36, ky = cy - R * 0.12, a0 = Math.atan2(e[1] - ky, e[0] - kx), a1 = Math.atan2(s[1] - ky, s[0] - kx), r0 = Math.hypot(e[0] - kx, e[1] - ky), r1 = Math.hypot(s[0] - kx, s[1] - ky); let d = a1 - a0; while (d < 0) d += TAU; for (let i = 1; i <= 34; i++) { const q = i / 34, rr = r0 + (r1 - r0) * q, a = a0 + d * q; o.push([kx + Math.cos(a) * rr, ky + Math.sin(a) * rr]); } return o; };
const cell = (i: number): Pt => [GX + ((i % 3) - 1) * C, GY + (Math.floor(i / 3) - 1) * C];
type L = {p: Pt[]; t0: number; d: number; c: string; w: number};
const G: L[] = [[[GX - C / 2, GY - C * 1.5], [GX - C / 2, GY + C * 1.5]], [[GX + C / 2, GY - C * 1.5], [GX + C / 2, GY + C * 1.5]], [[GX - C * 1.5, GY - C / 2], [GX + C * 1.5, GY - C / 2]], [[GX - C * 1.5, GY + C / 2], [GX + C * 1.5, GY + C / 2]]].map(([a, b], i) => ({p: jit(seg(a as Pt, b as Pt, 40), i + 3, 4), t0: 0.02 + i * 0.03, d: 0.03, c: '#f4f7f0', w: 11}));
const MK: L[] = [4, 0, 8, 3, 6, 5, 2].map((c, i) => ({p: i % 2 ? jit(moon(...cell(c), 78), i + 20) : jit(star(...cell(c), 88), i + 20), t0: 0.15 + i * 0.065, d: 0.048, c: i % 2 ? '#8fdcff' : '#ffe27a', w: 11}));
const WIN: L = {p: jit(seg([cell(6)[0] - 118, cell(6)[1] + 118], [cell(2)[0] + 118, cell(2)[1] - 118], 40), 77, 4), t0: 0.63, d: 0.035, c: '#ff9fb0', w: 17};
const ALL = [...G, ...MK, WIN];
const D = (p: Pt[], q: number) => { const n = q * (p.length - 1), k = Math.floor(n), f = n - k, o = p.slice(0, k + 1); if (k < p.length - 1) o.push([p[k][0] + (p[k + 1][0] - p[k][0]) * f, p[k][1] + (p[k + 1][1] - p[k][1]) * f]); return 'M' + o.map((v) => `${v[0].toFixed(1)} ${v[1].toFixed(1)}`).join('L'); };
const at = (p: Pt[], q: number): Pt => { const n = Math.min(1, Math.max(0, q)) * (p.length - 1), k = Math.min(p.length - 2, Math.floor(n)), f = n - k; return [p[k][0] + (p[k + 1][0] - p[k][0]) * f, p[k][1] + (p[k + 1][1] - p[k][1]) * f]; };
const DUST = (() => { const r = mulberry32(90), g = ['', '']; for (let i = 0; i < 5200; i++) g[i % 2] += `M${(r() * W).toFixed(0)} ${(r() * 980).toFixed(0)}h${(1 + r() * 2.5).toFixed(1)}`; return g; })();
const SM = (() => { const r = mulberry32(12); return Array.from({length: 22}, () => ({x: r() * W, y: r() * 940, a: -30 + r() * 60, w: 200 + r() * 400, h: 30 + r() * 70})); })();
const E0 = 0.76, E1 = 0.955;

export const M466StarNoughts: React.FC = () => {
  const t = (useT() + 0.6) % 1, er = (t - E0) / (E1 - E0), on = er > 0 && er < 1;
  // pemadam berzigzag dari kiri ke kanan
  const ez = (q: number): Pt => { const n = 7, u = q * n, k = Math.floor(u), f = sm(u - k), x = GX - C * 1.75 + ((k + f) / n) * C * 3.5; return [x, k % 2 ? GY + C * 1.72 - f * C * 3.44 : GY - C * 1.72 + f * C * 3.44]; };
  const path = on ? Array.from({length: Math.floor(er * 150) + 1}, (_, i) => ez(i / 150)).concat([ez(er)]) : [];
  // kapur: di hujung goresan aktif, atau bergerak antara dua goresan
  let ch: Pt = [1330, 868], lift = 1; for (let i = 0; i < ALL.length; i++) { const l = ALL[i], q = (t - l.t0) / l.d; if (q >= 0 && q <= 1) { ch = at(l.p, q); lift = 0; break; } const nx = ALL[i + 1], end = l.t0 + l.d, nt = nx ? nx.t0 : 0.72; if (t > end && t < nt) { const e = sm((t - end) / (nt - end)), a = l.p[l.p.length - 1], b: Pt = nx ? nx.p[0] : [1330, 868]; ch = [a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e]; lift = Math.sin(Math.PI * e) + (nx ? 0 : e); break; } } if (t < ALL[0].t0) { const e = sm(t / ALL[0].t0), b = ALL[0].p[0]; ch = [1330 + (b[0] - 1330) * e, 868 + (b[1] - 868) * e]; lift = 1 - e; }
  const win = sm((t - 0.665) / 0.02) * (1 - sm((t - 0.76) / 0.03)), sit = t > 0.72 || t < 0.002, ep: Pt = on ? ez(er) : er >= 1 ? (() => { const e = sm((t - E1) / 0.04), a = ez(0.9999); return [a[0] + (1560 - a[0]) * e, a[1] + (884 - a[1]) * e]; })() : (() => { const e = sm((t - E0 + 0.04) / 0.04), a = ez(0); return [1560 + (a[0] - 1560) * e, 884 + (a[1] - 884) * e]; })();
  return (
    <AbsoluteFill style={{background: '#1f4a3c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bd" cx=".35" cy=".3" r="1"><stop offset="0" stopColor="#35705a" /><stop offset=".6" stopColor="#22503f" /><stop offset="1" stopColor="#12332a" /></radialGradient><linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d99c62" /><stop offset="1" stopColor="#8a5128" /></linearGradient>
          <mask id="er" maskUnits="userSpaceOnUse" x={0} y={0} width={W} height={H}><rect width={W} height={H} fill="#fff" />{on && <path d={D(path, 1)} stroke="#000" strokeWidth={196} strokeLinecap="round" strokeLinejoin="round" fill="none" />}</mask>
          <pattern id="gn" width={97} height={89} patternUnits="userSpaceOnUse"><path d={(() => { const r = mulberry32(4); return Array.from({length: 210}, () => `M${(r() * 97).toFixed(1)} ${(r() * 89).toFixed(1)}h${(0.8 + r() * 2).toFixed(1)}`).join(''); })()} stroke="#22503f" strokeWidth={1.7} /></pattern></defs>
        <rect width={W} height={H} fill="url(#bd)" />{SM.map((s, i) => <ellipse key={i} cx={s.x} cy={s.y} rx={s.w} ry={s.h} transform={`rotate(${s.a} ${s.x} ${s.y})`} fill="#dff0e4" opacity={0.035} />)}<path d={DUST[0]} stroke="#e6f3ea" strokeWidth={1.4} opacity={0.12} /><path d={DUST[1]} stroke="#0c241d" strokeWidth={1.6} opacity={0.22} />
        {/* lakaran tetap di sisi */}
        <g stroke="#e9f3ea" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.34}><path d="M1660 300V210C1660 150 1720 140 1750 90C1780 140 1840 150 1840 210V300ZM1622 300V150L1636 110L1650 150V300M1850 300V150L1864 110L1878 150V300M1600 302H1896" /><path d={`M1750 90V66`} /><circle cx={1750} cy={56} r={7} /></g>
        {er < 1 && <g mask="url(#er)"><g fill="none" strokeLinecap="round" strokeLinejoin="round">{ALL.map((l, i) => { const q = (t - l.t0) / l.d; if (q <= 0) return null; const d = D(l.p, Math.min(1, q)), hot = i > 3 && i < 11 && [0, 4, 6].includes(i - 4) ? win : 0; return <g key={i} opacity={0.95}><path d={d} stroke={l.c} strokeWidth={l.w * (3 + hot * 2)} opacity={0.06 + 0.12 * hot} /><path d={d} stroke={l.c} strokeWidth={l.w} opacity={0.9} /><path d={d} stroke="#fff" strokeWidth={l.w * 0.34} opacity={0.5} transform="translate(-1.5 -1.5)" /></g>; })}</g><rect x={GX - 460} y={GY - 460} width={920} height={920} fill="url(#gn)" /></g>}
        {on && <path d={D(path, 1)} stroke="#e6f3ea" strokeWidth={190} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={0.045 * (1 - sm((er - 0.75) / 0.25))} />}
        {win > 0 && Array.from({length: 16}, (_, i) => { const a = (i / 16) * TAU, q = sm((t - 0.665) / 0.09), d = 380 + 90 * q; return <path key={i} d={`M${GX + Math.cos(a) * d} ${GY + Math.sin(a) * d}l${Math.cos(a) * 42} ${Math.sin(a) * 42}`} stroke={i % 2 ? '#ffe27a' : '#ff9fb0'} strokeWidth={9} strokeLinecap="round" opacity={win * 0.9} />; })}
        {/* rak */}
        <rect y={924} width={W} height={34} fill="url(#wd)" /><rect y={924} width={W} height={6} fill="#ffdfae" /><rect y={958} width={W} height={122} fill="#efe3cc" /><rect y={958} width={W} height={26} fill="#7a5a38" opacity={0.25} />
        {[['#ffe27a', 1130], ['#8fdcff', 1190], ['#ff9fb0', 1250]].map(([c, x]) => <g key={x}><rect x={+x - 26} y={908} width={56} height={17} rx={8} fill={c as string} /><rect x={+x - 20} y={911} width={40} height={4} rx={2} fill="#fff" opacity={0.6} /></g>)}
        <g transform={`translate(${ep[0]} ${ep[1]}) rotate(${on ? 8 * wave(t, 20) - 70 : 0})`}><rect x={-92} y={-34} width={196} height={78} rx={12} fill="#0c241d" opacity={0.3} /><rect x={-98} y={8} width={196} height={32} rx={8} fill="#e9e6dc" /><rect x={-98} y={-40} width={196} height={54} rx={12} fill="#c8593c" /><rect x={-86} y={-32} width={172} height={9} rx={4} fill="#ffb39a" opacity={0.8} /></g>
        {on && Array.from({length: 12}, (_, i) => { const u = (t * 40 + i / 12) % 1; return <circle key={i} cx={ep[0] + 70 * Math.sin(i * 2.4) } cy={ep[1] + 40 + u * 130} r={5 * (1 - u) + 1} fill="#f4f7f0" opacity={0.5 * (1 - u)} />; })}
        <g transform={`translate(${ch[0]} ${ch[1] - lift * 20}) rotate(${sit ? 62 : 34})`}><rect x={-11} y={-112} width={22} height={112} rx={8} fill="#fdfdf6" /><rect x={3} y={-112} width={8} height={112} rx={4} fill="#c9cfc4" /><rect x={-11} y={-112} width={22} height={46} rx={6} fill="#4a94c8" /></g>
      </svg>
    </AbsoluteFill>
  );
};
