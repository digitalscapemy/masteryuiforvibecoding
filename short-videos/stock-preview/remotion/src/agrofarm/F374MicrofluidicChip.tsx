import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cip mikrofluidik kaca atas meja cahaya: titis berwarna bergerak dalam saluran berliku, bergabung dan sampai ke kebuk ujian. */
type P = [number, number];
/** poligaris dengan bucu bulat, disampel sekata */
const route = (p: P[], rad = 34) => {
  const o: P[] = [p[0]];
  for (let i = 1; i < p.length - 1; i++) { const [a, b, c] = [p[i - 1], p[i], p[i + 1]], la = Math.hypot(a[0] - b[0], a[1] - b[1]), lc = Math.hypot(c[0] - b[0], c[1] - b[1]), r = Math.min(rad, la / 2, lc / 2), s: P = [b[0] + ((a[0] - b[0]) / la) * r, b[1] + ((a[1] - b[1]) / la) * r], e: P = [b[0] + ((c[0] - b[0]) / lc) * r, b[1] + ((c[1] - b[1]) / lc) * r]; for (let k = 0; k <= 8; k++) { const u = k / 8; o.push([(1 - u) ** 2 * s[0] + 2 * u * (1 - u) * b[0] + u * u * e[0], (1 - u) ** 2 * s[1] + 2 * u * (1 - u) * b[1] + u * u * e[1]]); } }
  o.push(p[p.length - 1]);
  const L = [0]; for (let i = 1; i < o.length; i++) L.push(L[i - 1] + Math.hypot(o[i][0] - o[i - 1][0], o[i][1] - o[i - 1][1]));
  const T = L[L.length - 1];
  return {d: 'M' + o.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L'), len: T, at: (u: number): [number, number, number] => { const s = Math.max(0, Math.min(1, u)) * T; let i = 1; while (i < L.length - 1 && L[i] < s) i++; const f = (s - L[i - 1]) / (L[i] - L[i - 1] || 1), a = o[i - 1], b = o[i]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI]; }};
};
const serp = (x0: number, y0: number, x1: number, y1: number, n: number, out: number): P[] => { const p: P[] = []; for (let i = 0; i < n; i++) { const x = x0 + ((x1 - x0) * i) / (n - 1); i % 2 ? p.push([x, y1], [x, y0]) : p.push([x, y0], [x, y1]); } p.push([out, p[p.length - 1][1]]); return p; };
const A = route([[110, 130], [190, 130], [290, 300], [330, 300]]), B = route([[110, 300], [330, 300]]), C = route([[110, 470], [190, 470], [290, 300], [330, 300]]);
const M = route([[330, 300], [380, 300], ...serp(410, 150, 690, 450, 8, 710), [730, 300]], 26);
const END = M.at(1);
const OUTS = [130, 243, 357, 470].map((y) => route([[END[0], END[1]], [765, END[1]], [812, y < 300 ? 186 : 414], [848, y < 300 ? 186 : 414], [890, y], [960, y]], 24));
const COL = ['#1fa2e0', '#e6379a', '#f7b500'];
const DROP: React.FC<{q: [number, number, number]; c: string; s: number; w?: number}> = ({q, c, s, w = 17}) => <g transform={`translate(${q[0]} ${q[1]}) rotate(${q[2]}) scale(${s})`}><ellipse rx={w} ry={10.5} fill={c} /><ellipse cx={-w * 0.25} cy={-4} rx={w * 0.5} ry={3} fill="#fff" opacity={0.75} /></g>;
const r0 = mulberry32(374), SP = Array.from({length: 40}, () => ({x: r0() * W, y: r0() * H, r: 20 + r0() * 90, p: r0()}));

export const F374MicrofluidicChip: React.FC = () => {
  const t = useT();
  const ch = (d: string, k: number) => <g key={k}><path d={d} stroke="#5f97b4" strokeWidth={34} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.55} /><path d={d} stroke="#eefaff" strokeWidth={27} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={d} stroke="#bfe2f1" strokeWidth={27} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.55} /></g>;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f7fcff" /><stop offset="0.55" stopColor="#d3e7f3" /><stop offset="1" stopColor="#9dbfd6" /></linearGradient>
        <radialGradient id="bk"><stop offset="0" stopColor="#fff" stopOpacity="0.6" /><stop offset="0.85" stopColor="#fff" stopOpacity="0.32" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        <linearGradient id="gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" stopOpacity="0.8" /><stop offset="0.4" stopColor="#dff2fb" stopOpacity="0.45" /><stop offset="1" stopColor="#a7cfe4" stopOpacity="0.55" /></linearGradient>
        <linearGradient id="sw" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="0.5" stopColor="#fff" stopOpacity="0.65" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
        <clipPath id="cp"><rect width={1060} height={600} rx={36} /></clipPath>
        <filter id="b" x="-0.2" y="-0.3" width="1.4" height="1.6"><feGaussianBlur stdDeviation={12} /></filter>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {SP.map((s, i) => <circle key={i} cx={s.x} cy={s.y + wave(t, 1, s.p) * 14} r={s.r} fill="url(#bk)" opacity={0.55} />)}
      <g transform="matrix(1.12 -0.2 0.42 0.98 60 350)">
        <rect x={34} y={48} width={1060} height={600} rx={36} fill="#2b5f80" opacity={0.42} filter="url(#b)" />
        {/* tebal kaca */}
        <rect x={7} y={26} width={1060} height={600} rx={36} fill="#7fb4ce" /><rect x={3} y={13} width={1060} height={600} rx={36} fill="#c9e6f2" />
        <rect width={1060} height={600} rx={36} fill="#e9f6fc" /><rect width={1060} height={600} rx={36} fill="url(#gl)" stroke="#fff" strokeWidth={5} />
        {Array.from({length: 23}, (_, i) => <path key={i} d={`M${46 + i * 44} 566V${i % 5 ? 578 : 586}`} stroke="#4f8aa8" strokeWidth={3} opacity={0.7} />)}
        {/* elektrod di bawah saluran */}
        {[0, 1, 2, 3].map((k) => <g key={k} opacity={0.75}><path d={`M${452 + k * 76} 540V486`} stroke="#d9a441" strokeWidth={9} /><rect x={440 + k * 76} y={462} width={24} height={24} rx={4} fill="#e9bf5f" opacity={0.5 + 0.5 * wave(t, 3, k * 0.25)} /></g>)}<path d="M440 540H700" stroke="#d9a441" strokeWidth={9} />
        {[A.d, B.d, C.d, M.d, ...OUTS.map((o) => o.d)].map(ch)}
        {/* titis dari tiga masukan */}
        {[A, B, C].map((r, i) => { const n = Math.round(r.len / 46); return Array.from({length: n}, (_, k) => { const u = ((k + t * 12) / n) % 1; return <DROP key={`${i}${k}`} q={r.at(u)} c={COL[i]} s={Math.min(1, u * 12, (1 - u) * 14)} />; }); })}
        {/* campuran dalam liku: warna bercampur jadi hijau */}
        {(() => { const n = Math.round(M.len / 54); return Array.from({length: n}, (_, k) => { const u = ((k + t * 18) / n) % 1, q = M.at(u), m = Math.min(1, u * 1.5), s = Math.min(1, u * 40, (1 - u) * 40), c0 = COL[(((k - 0) % 3) + 3) % 3]; return <g key={k}><DROP q={q} c="#38b36b" s={s} w={21} /><g opacity={1 - m}><DROP q={q} c={n % 3 === 0 ? c0 : '#7a6fd0'} s={s} w={21} /></g></g>; }); })()}
        {OUTS.map((r, i) => { const n = Math.round(r.len / 60); return Array.from({length: n}, (_, k) => { const u = ((k + t * 6) / n) % 1; return <DROP key={`${i}${k}`} q={r.at(u)} c="#38b36b" s={Math.min(1, u * 14, (1 - u) * 14)} w={19} />; }); })}
        {/* telaga masuk + kebuk ujian */}
        {[130, 300, 470].map((y, i) => <g key={y} transform={`translate(110 ${y})`}><circle r={46} fill="#5f97b4" opacity={0.6} cx={3} cy={5} /><circle r={43} fill="#f4fcff" /><circle r={35} fill={COL[i]} /><circle r={20 + ((t * 2 + i / 3) % 1) * 15} fill="none" stroke="#fff" strokeWidth={3} opacity={1 - ((t * 2 + i / 3) % 1)} /><ellipse cx={-10} cy={-13} rx={12} ry={7} fill="#fff" opacity={0.8} /></g>)}
        {[130, 243, 357, 470].map((y, i) => { const f = 0.5 - 0.5 * Math.cos(TAU * (t - i * 0.25)); return <g key={y} transform={`translate(972 ${y})`}><circle r={49} fill="#5f97b4" opacity={0.55} cx={3} cy={5} /><circle r={46} fill="#f4fcff" /><circle r={38} fill="#dff5e4" /><circle r={38 * (0.3 + 0.7 * f)} fill="#38b36b" opacity={0.45 + 0.55 * f} /><g transform={`scale(${0.75 + 0.25 * f})`}><path d="M0 22V-4M0 6C-17 6 -22 -8 -20 -16C-6 -16 0 -8 0 6ZM0 -2C1 -16 10 -22 20 -20C21 -8 13 -1 0 -2Z" fill="#fff" stroke="#fff" strokeWidth={3} strokeLinejoin="round" /></g><ellipse cx={-14} cy={-22} rx={13} ry={6} fill="#fff" opacity={0.7} /></g>; })}
        <g clipPath="url(#cp)"><g transform={`translate(${-500 + t * 1900} 0) skewX(-24)`}><rect width={220} height={600} fill="url(#sw)" /></g></g>
        <path d="M30 14H1030" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.9} />
      </g>
    </svg>
  );
};
