import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W} from '../lib';

/** 2028 dicat pada aspal lebuh raya: garisan putus meluncur ke arah kamera. */
type Pt = [number, number];
/** Rangka digit dalam kotak w x h (asal kiri atas). n = kepetakan, top = bahagian atas angka 8. */
const dig = (d: string, w: number, h: number, n = 2, top = 0.46): Pt[][] => {
  const se = (cx: number, cy: number, a: number, b: number, k: number, a0: number, a1: number): Pt[] => Array.from({length: k + 1}, (_, i) => {
    const q = a0 + ((a1 - a0) * i) / k, c = Math.cos(q), s = Math.sin(q);
    return [cx + a * Math.sign(c) * Math.abs(c) ** (2 / n), cy + b * Math.sign(s) * Math.abs(s) ** (2 / n)] as Pt;
  });
  const P = Math.PI;
  const sb = (l: Pt[]): Pt[] => [...l, l[1], l[2]];
  if (d === '0') return [sb(se(w / 2, h / 2, w / 2, h / 2, 64, -P / 2, 1.5 * P))];
  if (d === '8') { const a = (h * top) / 2, b = (h - 2 * a) / 2; return [sb(se(w / 2, a, w * 0.43, a, 44, P / 2, 2.5 * P)), sb(se(w / 2, 2 * a + b, w / 2, b, 52, -P / 2, 1.5 * P))]; }
  const b = Math.min(w / 2, h * 0.3), arc = se(w / 2, b, w / 2, b, 34, -P * 0.97, P * (n > 3 ? 0.1 : 0.17)), e = arc[arc.length - 1];
  const di: Pt[] = Array.from({length: 14}, (_, i) => { const q = (i + 1) / 14, m = 1 - q; return [m * m * e[0] + 2 * m * q * (e[0] - w * 0.1) + q * q * 0, m * m * e[1] + 2 * m * q * (e[1] + h * 0.16) + q * q * h] as Pt; });
  return [[...arc, ...di, ...Array.from({length: 8}, (_, i) => [((i + 1) / 8) * w, h] as Pt)]];
};
/** 2028 berpusat di x, atas di y: satu senarai garis setiap digit. */
const yr = (x: number, y: number, w: number, h: number, gap: number, n = 2, top = 0.46): Pt[][][] =>
  ['2', '0', '2', '8'].map((d, i) => dig(d, w, h, n, top).map((l) => l.map((p) => [p[0] + x - (4 * w + 3 * gap) / 2 + i * (w + gap), p[1] + y] as Pt)));
/** Titik sama jarak sepanjang garis: [x, y, sudut]. */
const along = (l: Pt[], step: number, off = 0): [number, number, number][] => {
  const o: [number, number, number][] = []; let need = off;
  for (let i = 1; i < l.length; i++) {
    const [ax, ay] = l[i - 1], [bx, by] = l[i], L = Math.hypot(bx - ax, by - ay), a = Math.atan2(by - ay, bx - ax);
    while (need <= L) { o.push([ax + ((bx - ax) * need) / (L || 1), ay + ((by - ay) * need) / (L || 1), a]); need += step; }
    need -= L;
  }
  return o;
};
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const RG: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number; u?: boolean}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5, u}) => {
  const l = stp(s);
  return <radialGradient id={id} cx={cx} cy={cy} r={r} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</radialGradient>;
};
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const md = (a: number, b = 1) => ((a % b) + b) % b;
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };
const Y = yr(0, -170, 150, 340, 62, 2.3);

export const N0801RoadDigits: React.FC = () => {
  const t = useT();
/* Jalan: z ke skrin. Ufuk y=470. */
const pr = (x: number, z: number) => { const s = 300 / z; return [960 + x * s, 470 + 190 * s, s]; };
const quad = (x0: number, x1: number, z0: number, z1: number) => { const a = pr(x0, z0), b = pr(x1, z0), c = pr(x1, z1), d = pr(x0, z1); return `${a[0]},${a[1]} ${b[0]},${b[1]} ${c[0]},${c[1]} ${d[0]},${d[1]}`; };
const num = (dz: number) => Y.map((g, i) => g.map((l, j) => { const P = along(l, 9), o = 21, q: string[] = [], r: string[] = []; P.forEach((p) => { const f = (e: number) => { const X = (p[0] - Math.sin(p[2]) * e) * 0.52, V = (p[1] + Math.cos(p[2]) * e), z = dz - V * 0.62; return z > 62 ? pr(X, z) : null; }; const a = f(o), b = f(-o); if (a && b) { q.push(`${a[0].toFixed(1)} ${a[1].toFixed(1)}`); r.unshift(`${b[0].toFixed(1)} ${b[1].toFixed(1)}`); } }); return q.length > 2 && <path key={`${i}${j}`} d={`M${q.join('L')}L${r.join('L')}Z`} fill="#f7f0e0" />; }));
const u = md(t * 2 + 0.7), dz = 1760 - 1820 * u;
  return (
    <AbsoluteFill style={{background: '#2a2350'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="s" s="#2a2350 #6a3f7e:0.45 #e8735f:0.8 #ffc27a" /><LG id="g" s="#5a3f5e #2a1f3a" /><LG id="r" s="#5b4a66 #2b2536:0.5 #1d1926" /><RG id="o" s="#fff6d8 #ffd98a@0.9:0.18 #ff9a5a@0.3:0.5 #ff9a5a@0" /></defs>
<rect {...R(W, 480)} fill="url(#s)" />{rnd(4, 70).map((s, i) => <circle key={i} cx={s[0] * W} cy={s[1] * 260} r={1 + s[2] * 1.6} fill="#fff" opacity={0.2 + 0.6 * pulse(t, s[3], 0.1)} />)}<circle cx={960} cy={462} r={430} fill="url(#o)" />{[0, 1, 2].map((i) => <path key={i} d={`M${md(i * 0.37 + t) * 2500 - 400} ${150 + i * 74}h${240 + i * 90}a9 9 0 0 1 0 18h${-240 - i * 90}a9 9 0 0 1 0 -18z`} fill="#ffb59a" opacity={0.5} />)}
<path d="M0 430L140 380L300 420L480 340L640 410L800 440L960 446L1120 440L1300 390L1460 420L1640 350L1800 400L1920 370V480H0Z" fill="#4a2f5e" /><path d="M0 452L260 430L620 455L960 462L1320 455L1700 436L1920 450V480H0Z" fill="#35234a" /><rect y={470} width={W} height={610} fill="url(#g)" />
{rep(26, (i) => { const z = 60 + md(i / 26 - t * 2) * 1900, a = pr(0, z), h = a[2] * 3; return <rect key={i} y={a[1]} width={W} height={Math.max(1, h)} fill="#fff" opacity={0.045} />; })}
<polygon points={quad(-330, 330, 90, 8000)} fill="url(#r)" /><polygon points={quad(-306, -294, 90, 8000)} fill="#f2c14e" /><polygon points={quad(294, 306, 90, 8000)} fill="#f2c14e" />
{rep(14, (i) => { const z0 = (i - md(t * 14)) * 260 + 100, a = Math.max(92, z0), b = z0 + 130; return b > 95 && Math.abs(z0 - dz) > 320 && <polygon key={i} points={quad(-6, 6, a, b)} fill="#f7f0e0" opacity={0.95} />; })}
<g opacity={ss(0, 0.12, u)}>{num(dz)}</g>
{rep(16, (i) => { const z = 110 + md(i / 16 - t * 2) * 1900; return [-420, 420].map((x) => { const p = pr(x, z), s = p[2]; return <g key={`${i}${x}`} transform={`translate(${p[0]} ${p[1]}) scale(${s})`} opacity={ss(2000, 1700, z)}><rect x={-4} y={-58} width={8} height={58} fill="#f7f0e0" /><rect x={-5} y={-50} width={10} height={13} fill="#ff6a4a" /></g>; }); })}
      </svg>
    </AbsoluteFill>
  );
};
