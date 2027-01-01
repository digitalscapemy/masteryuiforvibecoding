import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (p: string, q: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(p.slice(i, i + 2), 16) * (1 - cl(k)) + parseInt(q.slice(i, i + 2), 16) * cl(k)).toString(16).padStart(2, '0')).join('');
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const LG = ({id, s, x = 0, y = 1, u, o}: A) => <linearGradient id={id} x1={0} y1={0} x2={x} y2={y} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {})}>{s.map((c: A, i: number) => <stop key={i} offset={Array.isArray(c) ? c[0] : i / (s.length - 1)} stopColor={Array.isArray(c) ? c[1] : c} stopOpacity={Array.isArray(c) ? c[2] ?? 1 : o ? o[i] : 1} />)}</linearGradient>;
const RG = ({id, s, o, c = [0.5, 0.5, 0.5]}: A) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]}>{s.map((k: A, i: number) => <stop key={i} offset={Array.isArray(k) ? k[0] : i / (s.length - 1)} stopColor={Array.isArray(k) ? k[1] : k} stopOpacity={Array.isArray(k) ? k[2] ?? 1 : o ? o[i] : 1} />)}</radialGradient>;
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

export const P0279SkippingBall = () => {
  const t = useT(), HP = [0, 0.3, 0.54, 0.73, 0.88, 1], X = [-220, 480, 1040, 1480, 1800, 2120], Hh = [250, 190, 140, 96, 60], q = fr(t + 0.34), i = Math.min(4, HP.findIndex((h, k) => q < HP[k + 1])), u = (q - HP[i]) / (HP[i + 1] - HP[i]), GY = (x: number) => 770 - (x - 400) * 0.035, x = lerp(X[i], X[i + 1], u), h = 4 * Hh[i] * u * (1 - u), y = GY(x) - h - 26;
  return <S bg="#f8cdb0"><defs><LG id="sk" s={['#7f9fc8', '#e9bcc0', '#ffd9b0', '#fff0d2']} /><LG id="wt" s={['#ffe6c4', '#e3b3b4', '#7d9ac4', '#4a6ba3']} /></defs><rect width={W} height={600} fill="url(#sk)" /><circle cx={1330} cy={560} r={92} fill="#fffaf0" /><circle cx={1330} cy={560} r={150} fill="#fff6e0" opacity={0.4} /><path d="M0 600V540Q200 470 420 530T880 520Q1080 490 1240 560L1300 600ZM1400 600Q1560 510 1740 540T1920 500V600Z" fill="#8f8fb5" /><path d="M0 600V572Q260 530 520 572T900 600ZM1560 600Q1720 556 1920 572V600Z" fill="#6f76a3" />
    <rect y={600} width={W} height={480} fill="url(#wt)" /><path d="M0 600V660Q200 730 420 670T880 680Q1080 710 1240 640L1300 600Z" fill="#8f8fb5" opacity={0.3} />{arr(16, (k: number) => <rect key={k} x={1330 - (70 + k * 7) * (0.6 + 0.4 * Math.sin(k * 2.1)) + wave(t, 1, k * 0.13) * 14} y={612 + k * 25} width={(140 + k * 14) * (0.6 + 0.4 * Math.sin(k * 2.1))} height={6 + k * 0.5} rx={4} fill="#fffaf0" opacity={0.75 - k * 0.04} />)}
    {[1, 2, 3, 4].map((k) => { const a = fr(q - HP[k]) , cx = X[k], cy = GY(X[k]) + 8; return <g key={k}>{[0, 1, 2, 3].map((j) => { const b = (a - j * 0.05) / 0.62; return b > 0 && b < 1 ? <ellipse key={j} cx={cx} cy={cy} rx={b * 430} ry={b * 74} fill="none" stroke={j % 2 ? '#fff4e2' : '#3f5f99'} strokeWidth={7 * (1 - b) + 1} opacity={(1 - b) * 0.65} /> : null; })}{a < 0.07 && arr(9, (m: number) => { const r = mulberry32(k * 9 + m), v = a / 0.07, dx = (r() - 0.3) * 190, hh = 50 + r() * 90; return <circle key={m} cx={cx + dx * v} cy={cy - 4 * hh * v * (1 - v)} r={3 + r() * 5} fill="#fffaf0" opacity={1 - v * 0.6} />; })}</g>; })}
    <ellipse cx={x} cy={GY(x) + 8} rx={26} ry={5} fill="#2c4778" opacity={0.3} /><Ball x={x} y={GY(x) + 14 + h * 0.8 + 26} r={28} c="#e8dc6a" a={t * 40} b={0.4} o={0.28} /><Ball x={x} y={y} r={29} c="#f6ec4a" a={t * 40} b={0.4} />{arr(8, (j: number) => <circle key={j} cx={x - (j + 1) * 26} cy={y + (u - 0.5) * -(j + 1) * 3.2 * (Hh[i] / 60)} r={3.5} fill="#fff" opacity={0.6 - j * 0.07} />)}
    {arr(3, (k: number) => { const X0 = fr(t + k / 3) * 2200 - 140, yy = 210 + k * 60 + 10 * wave(t, 2, k * 0.3), f = 12 * wave(t, 10, k * 0.3); return <path key={k} d={`M${X0 - 34} ${yy - f}Q${X0 - 12} ${yy - 12} ${X0} ${yy}Q${X0 + 12} ${yy - 12} ${X0 + 34} ${yy - f}`} stroke="#5b6490" strokeWidth={5} fill="none" strokeLinecap="round" />; })}</S>;
};
