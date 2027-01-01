// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
/** Lengkung licin melalui titik (Catmull-Rom). */
const sm = (P: number[][], z = false) => { const n = P.length, g = (i: number) => (z ? P[(i + n) % n] : P[Math.max(0, Math.min(n - 1, i))]); let d = `M${P[0][0].toFixed(1)} ${P[0][1].toFixed(1)}`; for (let i = 0; i < (z ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return d + (z ? 'Z' : ''); };
const X = 1240, PF = (n, s) => rg(n, (i) => [hs(i + s, 1), hs(i + s, 2), hs(i + s, 3), hs(i + s, 4), i % 2 ? 1 : -1]);
const A = PF(54, 10), B = PF(36, 200), BL = sm(rg(26, (i) => { const a = i / 26 * TAU, q = 1 + 0.1 * Math.sin(a * 3 + 1) + 0.06 * Math.sin(a * 7); return [q * 620 * Math.cos(a), q * 400 * Math.sin(a)]; }), true);
/** kelalang sejuk melimpahkan kabus: kabus tumpah di meja. */
export const Z0886NitrogenFlask: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><RG id="pp" u={[1000, 480, 1300]} s={[[0, '#fdfcf8'], [1, '#e9eef0']]} /><RG id="wb" s={[[0, '#a9d3ec', 0.55], [0.7, '#8fbfe2', 0.35], [0.95, '#6fa5d2', 0.4], [1, '#6fa5d2', 0]]} /><RG id="m" s={[[0, '#ffffff', 0.95], [0.55, '#f4fafe', 0.6], [1, '#dcebf6', 0]]} /><RG id="m2" s={[[0, '#dbeaf6', 0.9], [0.6, '#bcd6ea', 0.4], [1, '#a9c9e4', 0]]} /><LG id="lq" s={[[0, '#9ad8f0', 0.9], [1, '#2f7fc0', 0.95]]} /><LG id="tb" s={[[0, '#9fb6c8', 0.75], [1, '#c9d8e2', 0.15]]} /></defs>
        <rect width={W} height={H} fill="url(#pp)" /><path d={BL} transform={`translate(${X} 480)`} fill="url(#wb)" opacity={0.75} /><path d={BL} transform={`translate(${X - 60} 520) rotate(50) scale(0.8)`} fill="#8fd0e2" opacity={0.16} />{rg(30, (i) => <circle key={i} cx={X + (hs(i, 7) - 0.5) * 1500} cy={480 + (hs(i, 8) - 0.5) * 900} r={3 + 11 * hs(i, 9)} fill="#6fa5d2" opacity={0.22} />)}
        <path d="M0 872Q400 850 800 868T1500 862T1920 870V1080H0Z" fill="url(#tb)" /><path d="M0 872Q400 850 800 868T1500 862T1920 870" stroke="#5f7f9a" strokeWidth={5} fill="none" opacity={0.6} /><ellipse cx={X} cy={900} rx={300} ry={26} fill="#4b6c8a" opacity={0.3} />
        {/* kelalang */}<path d={`M${X - 58} 330V520L${X - 226} 830Q${X - 250} 892 ${X - 180} 896H${X + 180}Q${X + 250} 892 ${X + 226} 830L${X + 58} 520V330Z`} fill="#eaf5fb" opacity={0.75} /><path d={`M${X - 148} 690Q${X - 60} ${674 + 8 * wave(t, 2)} ${X} 690T${X + 148} 690L${X + 216} 832Q${X + 236} 884 ${X + 178} 886H${X - 178}Q${X - 236} 884 ${X - 216} 832Z`} fill="url(#lq)" /><path d={`M${X - 148} 690Q${X - 60} ${674 + 8 * wave(t, 2)} ${X} 690T${X + 148} 690`} stroke="#fff" strokeWidth={9} fill="none" opacity={0.8} />{rg(16, (i) => { const k = fr(t * 2 + hs(i, 31)); return <circle key={i} cx={X + (hs(i, 32) - 0.5) * 300 * (1 - 0.35 * k)} cy={868 - 168 * k} r={(5 + 11 * hs(i, 33)) * (0.5 + 0.5 * k)} fill="#fff" fillOpacity={0.35} stroke="#fff" strokeWidth={2.5} opacity={Math.sin(Math.PI * k)} />; })}
        <path d={`M${X - 58} 330V520L${X - 226} 830Q${X - 250} 892 ${X - 180} 896H${X + 180}Q${X + 250} 892 ${X + 226} 830L${X + 58} 520V330`} fill="none" stroke="#3f6c92" strokeWidth={7} strokeLinejoin="round" opacity={0.85} /><path d={`M${X - 78} 322h156v22h-156Z`} fill="#cfe4f0" stroke="#3f6c92" strokeWidth={6} /><path d={`M${X - 196} 806L${X - 58} 556`} stroke="#fff" strokeWidth={17} strokeLinecap="round" opacity={0.75} />
        {/* kabus melimpah */}{A.map(([p, q, s, z, d], i) => { const u = fr(t * 2 + p), k1 = ss(0, 0.16, u), fall = ss(0.1, 0.52, u), out = ss(0.4, 1, u), x = X + d * (20 + 60 * k1 + 180 * fall * (0.7 + 0.5 * s) + (300 + 520 * q) * out), y = 322 - 46 * Math.sin(Math.PI * cl(u / 0.3)) + (560 + 24 * z) * fall - 20 * out, R = (42 + 46 * z) * (0.55 + 0.55 * fall + 0.9 * out); return <ellipse key={i} cx={x} cy={y} rx={R * (1 + 0.5 * out)} ry={R * (1 - 0.3 * out)} fill={i % 3 ? 'url(#m)' : 'url(#m2)'} opacity={Math.min(1, u * 10) * (1 - ss(0.72, 1, u)) * 0.9} />; })}
        {B.map(([p, q, s, z], i) => { const x = X + (fr(p + t * (i % 2 ? 1 : -1)) - 0.5) * 1700, e = 1 - Math.abs(x - X) / 850; return <ellipse key={`b${i}`} cx={x} cy={900 + q * 46 + 8 * wave(t, 1, s)} rx={130 + 90 * z} ry={34 + 22 * s} fill={i % 3 ? 'url(#m)' : 'url(#m2)'} opacity={0.85 * ss(0, 0.5, e)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
