import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bordir: tampalan perisai dijahit mengelilingi lubang kain, jarum dan benang merah bergerak jelujur demi jelujur. */
const X = 1230, Y = 540, R = mulberry32(275);
// garis luar tampalan perisai (sampel titik)
const key = [[0, -330], [130, -282], [270, -270], [286, -80], [236, 120], [120, 260], [0, 336], [-120, 260], [-236, 120], [-286, -80], [-270, -270], [-130, -282]];
const OUT = (() => { const o: number[][] = [], n = key.length; for (let i = 0; i < n; i++) { const p = [key[(i + n - 1) % n], key[i], key[(i + 1) % n], key[(i + 2) % n]]; for (let k = 0; k < 40; k++) { const u = k / 40; o.push([0, 1].map((d) => 0.5 * (2 * p[1][d] + (p[2][d] - p[0][d]) * u + (2 * p[0][d] - 5 * p[1][d] + 4 * p[2][d] - p[3][d]) * u * u + (3 * p[1][d] - p[0][d] - 3 * p[2][d] + p[3][d]) * u ** 3))); } } return o; })();
const LEN = (() => { const c = [0]; for (let i = 1; i <= OUT.length; i++) { const a = OUT[i - 1], b = OUT[i % OUT.length]; c.push(c[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1])); } return c; })();
const at = (s: number) => { const T = LEN[LEN.length - 1], L = ((s % T) + T) % T; let i = 0; while (LEN[i + 1] < L) i++; const a = OUT[i], b = OUT[(i + 1) % OUT.length], k = (L - LEN[i]) / (LEN[i + 1] - LEN[i]); return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, Math.atan2(b[1] - a[1], b[0] - a[0])]; };
const NS = 54, TOT = LEN[LEN.length - 1], ST = TOT / NS;
const dOut = 'M' + OUT.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';
const FIL = (() => { let d = ''; for (let y = -290; y < 320; y += 9) { const xs = OUT.filter((p) => Math.abs(p[1] - y) < 6).map((p) => p[0]); if (xs.length < 2) continue; const a = Math.min(...xs) * 0.86, b = Math.max(...xs) * 0.86; for (let x = a; x < b; x += 44) d += `M${(x + (R() - 0.5) * 8).toFixed(0)} ${(y * 0.86).toFixed(0)}L${Math.min(b, x + 40).toFixed(0)} ${(y * 0.86 - 5).toFixed(0)}`; } return d; })();
const FRAY = Array.from({length: 40}, (_, i) => { const a = (i / 40) * TAU; return {a, l: 24 + R() * 40, p: R()}; });
const FLOW = [[330, 230, 1], [560, 420, 0.8], [260, 660, 0.9], [600, 820, 1.1], [420, 960, 0.7], [140, 440, 0.7]];

export const Y275PatchQuilt: React.FC = () => {
  const t = (useT() + 0.55) % 1;
  // 0-.86 jahit penuh satu pusingan, .86-1 benang ditarik keluar (jahitan hilang berturutan)
  const sew = Math.min(1, t / 0.84) * NS, un = t > 0.88 ? (t - 0.88) / 0.12 : 0, i0 = Math.floor(sew), f = sew - i0;
  const s = sew * ST, [nx, ny, na] = at(s), up = Math.sin(Math.PI * f), lift = 1 - Math.min(1, un * 5) * 0, op = un ? Math.max(0, 1 - un * 5) : Math.min(1, t * 40);
  const NX = nx + Math.cos(na + Math.PI / 2) * (32 - 60 * f), NY = ny + Math.sin(na + Math.PI / 2) * (32 - 60 * f);
  return (
    <AbsoluteFill style={{background: '#efe3cb'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="wv" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#efe3cb" /><path d="M0 3H6M6 9H12" stroke="#fbf4e2" strokeWidth="4" /><path d="M3 6V12M9 0V6" stroke="#ddcdae" strokeWidth="4" /></pattern>
          <pattern id="bl" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="12" height="12" fill="#2f62ad" /><path d="M0 3H12M0 9H12" stroke="#4f86d0" strokeWidth="2.4" /><path d="M3 0V12" stroke="#1f4a8c" strokeWidth="2" /></pattern>
          <radialGradient id="vg" cx="0.55" cy="0.45" r="0.85"><stop offset="0.45" stopColor="#6b4e2c" stopOpacity="0" /><stop offset="1" stopColor="#6b4e2c" stopOpacity="0.42" /></radialGradient>
          <linearGradient id="nd" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#fbfdff" /><stop offset="0.5" stopColor="#a5b3c0" /><stop offset="1" stopColor="#66757f" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#wv)" />
        {[[120, 120], [1780, 960]].map(([x, y], i) => <path key={i} d={`M${x - 300} ${y + 60}C${x - 100} ${y - 40} ${x + 100} ${y + 120} ${x + 340} ${y}`} stroke="#b89c6c" strokeWidth={30} opacity={0.16} fill="none" />)}
        {/* sulaman hiasan kiri: motif litar bunga */}
        {FLOW.map(([x, y, q], i) => <g key={i} transform={`translate(${x} ${y}) scale(${q}) rotate(${i * 25 + 2 * wave(t, 1, i * 0.2)})`} opacity={0.9}>{[0, 60, 120, 180, 240, 300].map((a) => <g key={a} transform={`rotate(${a})`}><path d="M0 -16V-52" stroke={i % 2 ? '#c93d3a' : '#2f62ad'} strokeWidth={7} strokeDasharray="11 5" strokeLinecap="round" /><circle cy={-62} r={9} fill={i % 2 ? '#2f62ad' : '#c93d3a'} /></g>)}<circle r={13} fill="#e8b13f" /></g>)}
        <path d="M330 290C360 340 480 330 540 376M520 470C460 540 340 560 290 610M310 710C380 760 500 740 560 780" stroke="#4f8a5c" strokeWidth={7} strokeDasharray="17 8" fill="none" strokeLinecap="round" />
        {/* lubang dan kain koyak di bawah tampalan (kelihatan di tepi) */}
        <g transform={`translate(${X} ${Y})`}>
          <path d={dOut} transform="scale(1.12) translate(6 12)" fill="#6b4e2c" opacity={0.22} />{FRAY.map((q, i) => { const p = at((i / 40) * TOT), a = p[2] - Math.PI / 2; return <path key={i} d={`M${p[0]} ${p[1]}q${Math.cos(a) * q.l * 0.6 + 5 * wave(t, 2, q.p)} ${Math.sin(a) * q.l * 0.6} ${Math.cos(a) * q.l + 9 * wave(t, 2, q.p)} ${Math.sin(a) * q.l + 5 * wave(t, 1, q.p)}`} stroke={i % 3 ? '#fbf4e2' : '#cbb68c'} strokeWidth={3.6} fill="none" strokeLinecap="round" />; })}
          <g transform={`scale(${1 + 0.004 * wave(t, 2)})`}><path d={dOut} fill="#4a3418" opacity={0.4} transform="translate(9 14)" /><path d={dOut} fill="url(#bl)" /><path d={dOut} fill="none" stroke="#17386f" strokeWidth={9} /><path d={dOut} fill="none" stroke="#6b9be0" strokeWidth={3.4} transform="scale(0.985)" />
            <path d={FIL} stroke="#3f77c4" strokeWidth={6.5} opacity={0.72} strokeLinecap="round" /><path d={dOut} fill="none" stroke="#f3e2b4" strokeWidth={8} strokeDasharray="19 8" transform="scale(0.8)" />
            {/* tanda semak satin */}
            <g>{Array.from({length: 62}, (_, i) => { const u = i / 61, a = u < 0.34 ? [-112 + (u / 0.34) * 78, 6 + (u / 0.34) * 82] : [-34 + ((u - 0.34) / 0.66) * 166, 88 - ((u - 0.34) / 0.66) * 190], n = u < 0.34 ? [0.72, -0.69] : [0.76, 0.65]; return <path key={i} d={`M${a[0] - n[0] * 25} ${a[1] - n[1] * 25}L${a[0] + n[0] * 25} ${a[1] + n[1] * 25}`} stroke={i % 2 ? '#fffaf0' : '#efe2c6'} strokeWidth={6.6} strokeLinecap="round" />; })}</g></g>
          {/* jahitan merah tepi: serong melintasi tepi */}
          {Array.from({length: NS}, (_, i) => { const on = i < i0 ? 1 : i === i0 ? Math.max(0, (f - 0.5) * 2) : 0, off = un ? Math.min(1, Math.max(0, un * 1.35 - (i / NS) * 0.9) * 3) : 0, k = on * (1 - off); if (k <= 0.01) return <circle key={i} cx={at((i + 0.5) * ST)[0]} cy={at((i + 0.5) * ST)[1]} r={2.6} fill="#17386f" />; const [a, b, g] = at((i + 0.5) * ST), n = g + Math.PI / 2 + 0.36, L = 27; return <g key={i}><path d={`M${a + Math.cos(n) * L} ${b + Math.sin(n) * L}L${a + Math.cos(n) * L * (1 - 2 * k)} ${b + Math.sin(n) * L * (1 - 2 * k)}`} stroke="#7a1c1f" strokeWidth={11} strokeLinecap="round" transform="translate(2 4)" opacity={0.5} /><path d={`M${a + Math.cos(n) * L} ${b + Math.sin(n) * L}L${a + Math.cos(n) * L * (1 - 2 * k)} ${b + Math.sin(n) * L * (1 - 2 * k)}`} stroke="#d63b3a" strokeWidth={10} strokeLinecap="round" /><path d={`M${a + Math.cos(n) * L * 0.7} ${b + Math.sin(n) * L * 0.7 - 2}L${a + Math.cos(n) * L * (0.7 - 1.4 * k)} ${b + Math.sin(n) * L * (0.7 - 1.4 * k) - 2}`} stroke="#ff8a7c" strokeWidth={2.8} strokeLinecap="round" /></g>; })}
          {/* jarum + benang */}
          <g opacity={op}>{(() => { const g = 38, a = (g * Math.PI) / 180, l = 250, ex = NX + Math.cos(a) * l * lift, ey = NY + Math.sin(a) * l - up * 40; const p = at((i0 + (f > 0.5 ? 0.5 : -0.5)) * ST); return <g><path d={`M${p[0]} ${p[1]}C${p[0] + 40} ${p[1] + 150 + 30 * up} ${ex - 60} ${ey + 130} ${ex} ${ey}`} stroke="#7a1c1f" strokeWidth={7} fill="none" opacity={0.3} transform="translate(8 14)" /><path d={`M${p[0]} ${p[1]}C${p[0] + 40} ${p[1] + 150 + 30 * up} ${ex - 60} ${ey + 130} ${ex} ${ey}`} stroke="#d63b3a" strokeWidth={6.5} fill="none" strokeLinecap="round" /><g transform={`translate(${NX} ${NY - up * 40}) rotate(${g})`}><path d="M0 0L60 -7H262Q276 0 262 7H60Z" fill="#4a3418" opacity={0.3} transform="translate(10 22)" /><path d="M0 0L60 -7H262Q276 0 262 7H60Z" fill="url(#nd)" /><ellipse cx={248} rx={12} ry={3.4} fill="#4a3a2a" /><path d="M20 -1L240 -3" stroke="#fff" strokeWidth={1.8} opacity={0.8} /></g></g>; })()}</g>
        </g>
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
