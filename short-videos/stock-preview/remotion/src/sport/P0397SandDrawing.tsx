import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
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
/** Kanvas 2D resolusi 4K, dilukis semula setiap frame. */
const Cv = ({draw}: A) => { const r = React.useRef<A>(null); React.useLayoutEffect(() => { const g = r.current.getContext('2d', {willReadFrequently: true}); g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); draw(g); }); return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />; };
/** Senarai titik 2D → path. */
const pl = (p: A, z = false) => 'M' + p.map((q: A) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');

export const P0397SandDrawing = () => {
  const t = useT(), CX = 1260, CY = 540, n = 9, Rm = 500, r0 = 76, sp = (v: number, da = 0) => { const a = v * n * TAU + da, r = r0 + (Rm - r0) * v; return [CX + Math.cos(a) * r, CY + Math.sin(a) * r]; }, q = (1 - Math.cos(TAU * t)) / 2, vb = Math.sqrt(lerp(0.02, 0.9, q)), B = sp(vb), al = vb * n * TAU, roll = ((r0 + (Rm - r0) * vb * 0.5) * al) / 60;
  return <><Cv draw={(g: A) => { const gr = g.createLinearGradient(0, 0, W, H); gr.addColorStop(0, '#f2d6a4'); gr.addColorStop(1, '#dcb478'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.lineCap = 'round'; g.lineJoin = 'round'; const ln = (f: A, m: number, wd: number, dx: number, dy: number, c: string) => { g.strokeStyle = c; g.lineWidth = wd; g.beginPath(); for (let i = 0; i <= m; i++) { const p = f(i / m); i ? g.lineTo(p[0] + dx, p[1] + dy) : g.moveTo(p[0] + dx, p[1] + dy); } g.stroke(); }; for (let k = 0; k < 26; k++) { const y = -40 + k * 47, f = (v: number) => { const x = v * 760 - 10, d = Math.max(0, 1 - (800 - x) / 520); return [x, y + (y - CY) * 0.12 * d * d + 9 * Math.sin(x / 130 + k * 0.1)]; }; ln(f, 50, 13, 3, 4, 'rgba(255,246,218,.6)'); ln(f, 50, 11, 0, 0, 'rgba(150,100,48,.38)'); } const F = (v: number) => sp(v); ln(F, 1500, 30, 5, 6, 'rgba(255,248,224,.75)'); ln(F, 1500, 27, 0, 0, 'rgba(168,116,60,.5)'); ln(F, 1500, 13, -4, -5, 'rgba(110,68,28,.34)'); g.strokeStyle = 'rgba(150,100,48,.4)'; g.lineWidth = 20; g.beginPath(); g.arc(CX, CY, Rm + 30, 0, TAU); g.stroke(); const r = mulberry32(3); for (let i = 0; i < 5200; i++) { const x = r() * W, y = r() * H, s = 0.8 + r() * 1.9; g.fillStyle = r() > 0.5 ? 'rgba(255,250,232,.6)' : 'rgba(130,84,40,.36)'; g.fillRect(x, y, s, s); } for (let i = 0; i < 90; i++) { const x = r() * W, y = r() * H, k = Math.max(0, Math.sin(TAU * (t * 2 + r()))) ** 5; g.fillStyle = `rgba(255,255,255,${k})`; g.beginPath(); g.arc(x, y, 2.6, 0, TAU); g.fill(); } }} />
    <S bg="transparent"><defs><RG id="sh" s={['#4a2a10', '#4a2a10']} o={[0.55, 0]} /><LG id="lt" s={['#fff4d0', '#fff4d0', '#7a4a20']} o={[0.3, 0, 0.3]} x={1} y={1} /></defs>
      <g transform="translate(240 860) rotate(-24)"><ellipse cx={14} cy={20} rx={96} ry={72} fill="url(#sh)" /><path d="M0 56C-30 50 -92 10 -84 -34C-76 -72 -36 -82 0 -82C36 -82 76 -72 84 -34C92 10 30 50 0 56Z" fill="#ffd9c4" /><path d="M0 54L-70 -46M0 54L-44 -70M0 54L-16 -80M0 54L16 -80M0 54L44 -70M0 54L70 -46" stroke="#e8a48a" strokeWidth={6} strokeLinecap="round" /><path d="M-20 50H20L30 68H-30Z" fill="#f2b89c" /></g><g transform="translate(430 960) rotate(14) scale(.8)"><ellipse cx={10} cy={14} rx={80} ry={74} fill="url(#sh)" /><path d={pl(arr(10, (i: number) => { const a = (i / 10) * TAU - Math.PI / 2, r = i % 2 ? 34 : 84; return [Math.cos(a) * r, Math.sin(a) * r]; }), true)} fill="#ff9a6a" stroke="#ff9a6a" strokeWidth={22} strokeLinejoin="round" />{arr(5, (i: number) => <path key={i} d="M0 -14V-66" stroke="#ffd0a8" strokeWidth={8} strokeDasharray="1 14" strokeLinecap="round" transform={`rotate(${i * 72})`} />)}</g>
      <ellipse cx={B[0] + 26} cy={B[1] + 32} rx={84} ry={74} fill="url(#sh)" /><Ball x={B[0]} y={B[1] - 8} r={62} c="#e6f04a" a={roll} b={0.5} n={26} />
      <R f="url(#lt)" />{arr(4, (i: number) => { const s = 3 * wave(t, 1, i * 0.1) + 2 * wave(t, 2, i * 0.2); return <path key={i} d="M0 0C260 40 520 160 760 420C560 260 300 150 0 60Z" fill="#5b3414" opacity={0.13} transform={`translate(-60 -60) rotate(${-14 + i * 17 + s})`} />; })}</S></>;
};
