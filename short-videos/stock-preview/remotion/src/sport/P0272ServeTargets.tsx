import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const ease = (k: number) => { const c = cl(k); return c * c * (3 - 2 * c); };
/** Naik licin 0→1 antara fasa a dan b. */
const win = (t: number, a: number, b: number) => ease((t - a) / (b - a));
const mix = (p: string, q: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(p.slice(i, i + 2), 16) * (1 - cl(k)) + parseInt(q.slice(i, i + 2), 16) * cl(k)).toString(16).padStart(2, '0')).join('');
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const LG = ({id, s, x = 0, y = 1, u, o}: A) => <linearGradient id={id} x1={0} y1={0} x2={x} y2={y} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {})}>{s.map((c: A, i: number) => <stop key={i} offset={Array.isArray(c) ? c[0] : i / (s.length - 1)} stopColor={Array.isArray(c) ? c[1] : c} stopOpacity={Array.isArray(c) ? c[2] ?? 1 : o ? o[i] : 1} />)}</linearGradient>;
const RG = ({id, s, o, c = [0.5, 0.5, 0.5]}: A) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]}>{s.map((k: A, i: number) => <stop key={i} offset={Array.isArray(k) ? k[0] : i / (s.length - 1)} stopColor={Array.isArray(k) ? k[1] : k} stopOpacity={Array.isArray(k) ? k[2] ?? 1 : o ? o[i] : 1} />)}</radialGradient>;
const R = ({f, o, ...p}: A) => <rect x={0} y={0} width={W} height={H} fill={f} opacity={o} {...p} />;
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
/** Loceng Gauss: 1 di x = 0, lebar w. */
const gs = (x: number, w: number) => Math.exp(-((x / w) ** 2));

export const P0272ServeTargets = () => {
  const t = useT(), X = [520, 820, 1120, 1420], C = ['#ff7f50', '#ffd15c', '#f2f5ea', '#ff9fb2'], HY = 590;
  return <S bg="#0f6b6b"><defs><LG id="bg" s={['#0d5d60', '#17807c']} /></defs><R f="url(#bg)" />{[['#1f938b', 330, 0], ['#2aa79a', 410, 0.3], ['#3bbda9', 490, 0.6]].map(([c, y, p]: A, i) => { const d = `M0 1080V${y}` + arr(13, (k: number) => `q80 ${-70 - ((k * 31 + i * 17) % 50)} 160 0`).join('') + 'V1080Z'; return <g key={i} transform={`translate(${wave(t, 1, p) * 14 - 40} 0) scale(1.05 1)`}><path d={d} fill="#063c40" opacity={0.28} transform="translate(0 -9)" /><path d={d} fill={c} /></g>; })}
    <path d="M150 560H1770L1920 1080H0Z" fill="#063c40" opacity={0.3} transform="translate(0 -8)" /><path d="M160 566H1760L1920 1080H0Z" fill="#ff8f5c" /><path d="M330 600H1590L1770 1080H150Z" fill="#21506f" /><path d="M330 600H1590L1597 617H323ZM330 600L150 1080H172L346 600ZM1590 600L1770 1080H1748L1574 600ZM951 617H969L976 860H944ZM238 850H1684L1692 872H230Z" fill="#fdf8ec" />
    {X.map((x, i) => { const ph = fr(t * 1 - i / 4 - 0.1), hit = ph < 0.5 ? 1 - Math.exp(-ph * 26) * Math.cos(ph * 44) : 1 - win(ph, 0.5, 0.62) - 0.12 * gs(ph - 0.56, 0.033), a = hit * 84 * (i % 2 ? 1 : -1), k = 0.92 + 0.06 * (i % 2), y = 720; return <g key={i}><ellipse cx={x} cy={y + 6} rx={92} ry={18} fill="#0c2c40" opacity={0.45} /><g transform={`translate(${x + (i % 2 ? 46 : -46) * hit} ${y}) rotate(${a}) scale(${k})`}><path d="M-84 0H84L70 -24H-70Z" fill="#0c2c40" opacity={0.35} transform="translate(8 7)" /><path d="M-56 -20L-15 -190Q0 -204 15 -190L56 -20Z" fill="#0c2c40" opacity={0.35} transform="translate(9 6)" /><path d="M-56 -20L-15 -190Q0 -204 15 -190L56 -20Z" fill={C[i]} /><path d="M-45 -66L-35 -108H35L45 -66ZM-27 -140L-20 -168H20L27 -140Z" fill={i === 2 ? '#ff7f50' : '#fdf8ec'} /><path d="M20 -186L56 -20H30L8 -190Z" fill="#0c2c40" opacity={0.12} /><path d="M-84 0H84L70 -24H-70Z" fill={mix(C[i], '#0c2c40', 0.18)} /></g>{ph < 0.16 && arr(8, (q: number) => { const r = 40 + ph * 900, b = (q / 8) * TAU; return <path key={q} d="M0 -16L5 -5L16 0L5 5L0 16L-5 5L-16 0L-5 -5Z" fill="#fff3b0" transform={`translate(${x + Math.cos(b) * r} ${y - 90 + Math.sin(b) * r * 0.8}) scale(${1.5 * (1 - ph / 0.16)})`} />; })}</g>; })}
    {X.map((x, i) => { const u = fr(t - i / 4 - 0.1 + 0.16) / 0.16, v = (u - 1) * 1.1; if (u < 1) { const r = lerp(120, 34, u); return <g key={i}><Ball x={lerp(960 + (i - 1.5) * 60, x, u)} y={lerp(1240, 640, u) - 4 * 190 * u * (1 - u)} r={r} flat c="#e4f53c" hole="#3d5a1a" a={u * 9 + i} b={u * 6} /></g>; } if (v < 1) { return <Ball key={i} x={x + (i % 2 ? -1 : 1) * v * 320} y={640 - 4 * 240 * v * (1 - v) * (1 - v * 0.3) + v * 60} r={34 * (1 - win(v, 0.8, 1))} flat c="#e4f53c" hole="#3d5a1a" a={v * 9 + i} b={v * 6} />; } return null; })}</S>;
};
