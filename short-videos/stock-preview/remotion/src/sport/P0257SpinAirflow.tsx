import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mix = (p: string, q: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(p.slice(i, i + 2), 16) * (1 - cl(k)) + parseInt(q.slice(i, i + 2), 16) * cl(k)).toString(16).padStart(2, '0')).join('');
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const LG = ({id, s, x = 0, y = 1, u, o}: A) => <linearGradient id={id} x1={0} y1={0} x2={x} y2={y} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {})}>{s.map((c: A, i: number) => <stop key={i} offset={Array.isArray(c) ? c[0] : i / (s.length - 1)} stopColor={Array.isArray(c) ? c[1] : c} stopOpacity={Array.isArray(c) ? c[2] ?? 1 : o ? o[i] : 1} />)}</linearGradient>;
const RG = ({id, s, o, c = [0.5, 0.5, 0.5]}: A) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]}>{s.map((k: A, i: number) => <stop key={i} offset={Array.isArray(k) ? k[0] : i / (s.length - 1)} stopColor={Array.isArray(k) ? k[1] : k} stopOpacity={Array.isArray(k) ? k[2] ?? 1 : o ? o[i] : 1} />)}</radialGradient>;
const R = ({f, o, ...p}: A) => <rect x={0} y={0} width={W} height={H} fill={f} opacity={o} {...p} />;
const Vig = ({c = '#000', o = 0.5}: A) => <><RG id="vig" s={[[0.45, c, 0], [1, c, 1]]} c={[0.5, 0.5, 0.75]} /><R f="url(#vig)" o={o} /></>;
const ell = (x: number, y: number, a: number, b: number, r = 0) => { const c = Math.cos(r) * a, s = Math.sin(r) * a, d = (r * 180) / Math.PI; return `M${(x - c).toFixed(1)} ${(y - s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x + c).toFixed(1)} ${(y + s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x - c).toFixed(1)} ${(y - s).toFixed(1)}Z`; };
/** Lubang bola pickleball (n = 40 luar, 26 dalam dewan) pada sfera yang diputar a (menegak) dan b (mendatar). */
const holesD = (x: number, y: number, r: number, a = 0, b = 0, n = 40, hr = 0.115) => arr(n, (i: number) => {
  const v = 1 - (2 * (i + 0.5)) / n, q = Math.sqrt(1 - v * v), th = i * 2.399963 + a, X = q * Math.cos(th), Z0 = q * Math.sin(th), Y = v * Math.cos(b) - Z0 * Math.sin(b), Z = v * Math.sin(b) + Z0 * Math.cos(b);
  return Z < 0.08 ? '' : ell(x + X * r * 0.985, y + Y * r * 0.985, Math.max(0.1, r * hr * Z), r * hr, Math.atan2(Y, X));
}).join('');
/** Kanvas 2D resolusi 4K, dilukis semula setiap frame. */
const Cv = ({draw}: A) => { const r = React.useRef<A>(null); React.useLayoutEffect(() => { const g = r.current.getContext('2d', {willReadFrequently: true}); g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); draw(g); }); return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />; };
/** Bola berlubang pada kanvas. */
const cball = (g: A, x: number, y: number, r: number, c = '#d9f03a', a = 0, b = 0, n = 40, hole?: A) => { const q = g.createRadialGradient(x - r * 0.3, y - r * 0.4, r * 0.05, x, y, r * 1.05); q.addColorStop(0, mix(c, '#ffffff', 0.7)); q.addColorStop(0.45, c); q.addColorStop(1, mix(c, '#1a1408', 0.5)); g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.fillStyle = hole ?? mix(c, '#1c1a08', 0.7); g.fill(new Path2D(holesD(x, y, r, a, b, n))); };

const LN = (() => { const o: A = [], R0 = 190; for (let j = 0; j < 44; j++) { let x = -1000, y = -520 + j * 24.2; const p: A = []; for (let i = 0; i < 260 && x < 1100; i++) { const r2 = Math.max(x * x + y * y, R0 * R0 * 1.01), a2 = R0 * R0; let vx = 1 - (a2 * (x * x - y * y)) / (r2 * r2), vy = (-2 * a2 * x * y) / (r2 * r2); const g = 0.95 * R0; vx += (g * y) / r2 * -1 * -1 * -1; vy += (g * x) / r2; if (x > 40) { const w = Math.exp(-(((y + x * -0.16) / (110 + x * 0.14)) ** 2)) * Math.min(1, (x - 40) / 200); vx *= 1 - 0.45 * w; vy += 0.3 * w * Math.sin(x / 62 + j * 1.7); } const v = Math.hypot(vx, vy), st = 9; x += (vx / Math.max(v, 0.2)) * st; y += (vy / Math.max(v, 0.2)) * st; if (Math.hypot(x, y) < R0 * 1.03) { const k = (R0 * 1.03) / Math.hypot(x, y); x *= k; y *= k; } p.push([x, y, v]); } o.push(p); } return o; })();
export const P0257SpinAirflow = () => {
  const t = useT(), C = ['#1e6bff', '#21c7ff', '#7dffd0', '#ffe14a', '#ff6a3c'];
  return <><S bg="#050b18"><defs><LG id="bg" s={['#071226', '#0b1e3c', '#060d1c']} /></defs><R f="url(#bg)" /><path d={arr(33, (i: number) => `M${i * 60} 0V1080`).join('') + arr(19, (i: number) => `M0 ${i * 60}H1920`).join('')} stroke="#1a3a66" strokeWidth={1} opacity={0.5} /></S>
    <Cv draw={(g: A) => { g.translate(1000, 560); g.lineCap = 'round'; LN.forEach((p: A, j: number) => { const sh = (j * 0.377) % 1; for (let i = 2; i < p.length - 2; i += 2) { const v = p[i][2], ci = cl((v - 0.35) / 1.7) * 3.99, c = mix(C[Math.floor(ci)], C[Math.floor(ci) + 1], ci % 1), w = 0.5 + 0.5 * Math.sin(TAU * (i / 26 - t * 10 + sh)), e = Math.min(1, i / 14, (p.length - i) / 14); g.globalAlpha = (0.16 + 0.84 * w ** 3) * e; g.strokeStyle = c; g.lineWidth = 2 + 2.4 * w; g.beginPath(); g.moveTo(p[i - 2][0], p[i - 2][1]); g.lineTo(p[i][0], p[i][1]); g.stroke(); } }); g.globalAlpha = 1; cball(g, 0, 0, 184, '#f2e43a', -t * TAU * 3, 0.35); }} />
    <S bg="transparent"><path d={`M${1000 - 250} 560A250 250 0 0 1 1000 310`} stroke="#fff" strokeWidth={6} fill="none" strokeDasharray="14 12" strokeDashoffset={-t * 26 * 12} opacity={0.75} /><path d="M1000 292L1026 310L1000 328Z" fill="#fff" opacity={0.9} /><g transform="translate(150 930)">{C.map((c, i) => <rect key={i} x={i * 64} width={60} height={12} rx={6} fill={c} />)}</g><Vig c="#01040a" o={0.5} /></S></>;
};
