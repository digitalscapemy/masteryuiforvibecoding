import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (p: string, q: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(p.slice(i, i + 2), 16) * (1 - cl(k)) + parseInt(q.slice(i, i + 2), 16) * cl(k)).toString(16).padStart(2, '0')).join('');
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const LG = ({id, s, x = 0, y = 1, u, o}: A) => <linearGradient id={id} x1={0} y1={0} x2={x} y2={y} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {})}>{s.map((c: A, i: number) => <stop key={i} offset={Array.isArray(c) ? c[0] : i / (s.length - 1)} stopColor={Array.isArray(c) ? c[1] : c} stopOpacity={Array.isArray(c) ? c[2] ?? 1 : o ? o[i] : 1} />)}</linearGradient>;
const RG = ({id, s, o, c = [0.5, 0.5, 0.5]}: A) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]}>{s.map((k: A, i: number) => <stop key={i} offset={Array.isArray(k) ? k[0] : i / (s.length - 1)} stopColor={Array.isArray(k) ? k[1] : k} stopOpacity={Array.isArray(k) ? k[2] ?? 1 : o ? o[i] : 1} />)}</radialGradient>;
const R = ({f, o, ...p}: A) => <rect x={0} y={0} width={W} height={H} fill={f} opacity={o} {...p} />;
const speckD = (seed: number, n: number, r0 = 0.6, r1 = 2, b = [0, 0, W, H]) => { const r = mulberry32(seed); return arr(n, () => { const x = b[0] + r() * b[2], y = b[1] + r() * b[3], s = r0 + r() * (r1 - r0); return `M${x.toFixed(1)} ${y.toFixed(1)}h${s.toFixed(1)}v${s.toFixed(1)}h${(-s).toFixed(1)}z`; }).join(''); };
const ell = (x: number, y: number, a: number, b: number, r = 0) => { const c = Math.cos(r) * a, s = Math.sin(r) * a, d = (r * 180) / Math.PI; return `M${(x - c).toFixed(1)} ${(y - s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x + c).toFixed(1)} ${(y + s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x - c).toFixed(1)} ${(y - s).toFixed(1)}Z`; };
/** Lubang bola pickleball (n = 40 luar, 26 dalam dewan) pada sfera yang diputar a (menegak) dan b (mendatar). */
const holesD = (x: number, y: number, r: number, a = 0, b = 0, n = 40, hr = 0.115) => arr(n, (i: number) => {
  const v = 1 - (2 * (i + 0.5)) / n, q = Math.sqrt(1 - v * v), th = i * 2.399963 + a, X = q * Math.cos(th), Z0 = q * Math.sin(th), Y = v * Math.cos(b) - Z0 * Math.sin(b), Z = v * Math.sin(b) + Z0 * Math.cos(b);
  return Z < 0.08 ? '' : ell(x + X * r * 0.985, y + Y * r * 0.985, Math.max(0.1, r * hr * Z), r * hr, Math.atan2(Y, X));
}).join('');
const Ball = ({x = 0, y = 0, r = 40, c = '#d9f03a', a = 0, b = 0, n = 40, hole, flat, line, o}: A) => { const id = 'bl' + c.slice(1), d = holesD(x, y, r, a, b, n); return (
  <g opacity={o}>{!flat && <RG id={id} s={[mix(c, '#ffffff', 0.75), mix(c, '#ffffff', 0.15), c, mix(c, '#1a1408', 0.45)]} c={[0.36, 0.3, 0.75]} />}
    <circle cx={x} cy={y} r={r} fill={flat ? c : `url(#${id})`} stroke={line} strokeWidth={line ? r * 0.07 : 0} />
    {!flat && <path d={d} fill={mix(c, '#ffffff', 0.55)} transform={`translate(${r * 0.014} ${r * 0.02})`} />}
    <path d={d} fill={hole ?? mix(c, '#1c1a08', 0.72)} /></g>); };
/** Senarai titik 2D → path. */
const pl = (p: A, z = false) => 'M' + p.map((q: A) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');

const wash = (sd: number, c: string, n: number, y0: number, y1: number, o: number) => { const r = mulberry32(sd); return arr(n, (i: number) => <ellipse key={`${sd}${i}`} cx={r() * W} cy={y0 + r() * (y1 - y0)} rx={130 + r() * 340} ry={24 + r() * 60} fill={c} opacity={o * (0.4 + r() * 0.6)} />); };
export const P0271WindsockDrift = () => {
  const t = useT(), n = 7, L = 620, sp = arr(29, (i: number) => { const q = i / 28, a = 0.16 + 0.3 * q + (0.2 * Math.sin(TAU * (t * 3 - q * 0.9)) + 0.09 * Math.sin(TAU * (t * 5 - q * 1.4))) * q; return a; }), pts: A = [[0, 0]]; sp.forEach((a: number, i: number) => { const p = pts[i]; pts.push([p[0] + Math.cos(a) * (L / 29), p[1] + Math.sin(a) * (L / 29)]); });
  const ed = (i: number, s: number) => { const q = i / 29, a = sp[Math.min(28, i)], w = lerp(92, 44, q) * (1 + 0.06 * Math.sin(TAU * (t * 4 - q * 1.3))); return [1180 + pts[i][0] * 1 - Math.sin(a) * w * s, 300 + pts[i][1] + Math.cos(a) * w * s]; };
  const u = fr(t * 2 + 0.2), dr = u * u * 330, bx = 240 + u * 760 + dr * 0.6, by = 860 - 4 * 520 * u * (1 - u) + dr * 0.1;
  return <S bg="#dfe8ea"><defs><LG id="sk" s={['#8fa9b8', '#c9d8dc', '#eee6d6']} /><LG id="se" s={['#5f8fa0', '#3f7284']} /><LG id="sd" s={['#00000000', '#7a2c10']} o={[0, 0.45]} /></defs><R f="url(#sk)" />{wash(1, '#ffffff', 12, 40, 480, 0.35)}{wash(2, '#6f8a9c', 9, 30, 330, 0.18)}
    {arr(4, (i: number) => <path key={i} d="M-220 20Q-200 -40 -120 -36Q-90 -100 -10 -80Q60 -120 110 -60Q190 -70 210 0Q240 30 180 34H-200Z" fill="#fff" opacity={0.5} transform={`translate(${fr(t + i * 0.25) * 2600 - 340} ${120 + (i % 3) * 90}) scale(${0.8 + (i % 2) * 0.5})`} />)}
    <rect y={600} width={W} height={200} fill="url(#se)" /><path d={arr(40, (i: number) => { const x = fr(i * 0.137 + t * 1) * 2100 - 90, y = 615 + ((i * 37) % 160), w = 24 + (y - 600) * 0.2; return `M${x} ${y}q${w / 2} ${-w * 0.35} ${w} 0t${w} 0`; }).join('')} stroke="#f4fbfa" strokeWidth={4} fill="none" opacity={0.7} strokeLinecap="round" /><path d="M0 780Q480 740 960 775T1920 760V1080H0Z" fill="#d8c69a" />{wash(4, '#b99a64', 9, 800, 1060, 0.14)}
    <path d={arr(70, (i: number) => { const x = (i * 131) % 1920, y = 800 + ((i * 53) % 40), b = 26 + 10 * wave(t, 3, -x / 900); return `M${x} ${y}q${b * 0.4} -30 ${b * 1.6} -46M${x + 8} ${y}q${b * 0.5} -22 ${b * 1.9} -32`; }).join('')} stroke="#7d8f5a" strokeWidth={4} fill="none" strokeLinecap="round" />
    <path d="M140 1060L380 850H1240L1420 1060Z" fill="#3f8f8a" opacity={0.95} /><path d="M248 1028L424 866H1196L1330 1028Z" fill="#4a7fb0" /><path d="M640 866H930L966 1028H596Z" fill="#e59a5c" /><path d="M248 1028L424 866H1196L1330 1028ZM640 866L596 1028M930 866L966 1028M340 943H620M948 943H1260" stroke="#fffaf0" strokeWidth={6} fill="none" /><path d="M778 1046V960M784 866V800" stroke="#3b4a50" strokeWidth={9} /><path d="M774 962L781 800H787L782 1046H774Z" fill="#3b4a50" opacity={0.5} /><path d="M772 956L780 796L788 796L784 956Z" fill="#fffaf0" />
    <path d="M1168 220H1184V1080H1160Z" fill="#f4f1e8" /><path d="M1176 220H1184V1080H1174Z" fill="#9fb0b4" /><circle cx={1176} cy={212} r={13} fill="#e2703a" />
    {arr(n, (k: number) => { const a = Math.round((k / n) * 29), b = Math.round(((k + 1) / n) * 29), I = arr(b - a + 1, (i: number) => a + i); return <g key={k}><path d={pl([...I.map((i: number) => ed(i, -1)), ...I.slice().reverse().map((i: number) => ed(i, 1))], true)} fill={k % 2 ? '#fdf6ea' : '#f0743a'} /><path d={pl([...I.map((i: number) => ed(i, 0.25)), ...I.slice().reverse().map((i: number) => ed(i, 1))], true)} fill="#6b2a12" opacity={0.16} /><path d={pl([...I.map((i: number) => ed(i, -0.9)), ...I.slice().reverse().map((i: number) => ed(i, -0.55))], true)} fill="#fff" opacity={0.3} /></g>; })}<ellipse cx={1180} cy={300} rx={22} ry={92} fill="#8a3a1c" stroke="#d8dfe0" strokeWidth={7} transform="rotate(8 1180 300)" />
    {arr(9, (i: number) => { const q = fr(t * 2 + i * 0.111), y = 170 + i * 66, a = Math.sin(Math.PI * q); return <path key={i} d={`M${q * 2400 - 400} ${y}q110 ${-26 * a} 220 0q60 20 92 -8q10 -26 -14 -28`} stroke="#fff" strokeWidth={5} fill="none" opacity={a * 0.65} strokeLinecap="round" />; })}
    {arr(12, (j: number) => { const v = u - (j + 1) * 0.022; return v > 0 ? <circle key={j} cx={240 + v * 760 + v * v * 198} cy={860 - 2080 * v * (1 - v) + v * v * 33} r={5} fill="#3b5a66" opacity={0.5 - j * 0.04} /> : null; })}<Ball x={bx} y={by} r={34} c="#f2e24a" a={t * 30} b={0.4} o={Math.min(1, u * 14, (1 - u) * 14)} /><path d={speckD(71, 1500, 1, 2.8)} fill="#50606a" opacity={0.1} /></S>;
};
