import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const fr = (x: number) => ((x % 1) + 1) % 1;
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

const PT = (() => { const r = mulberry32(83); return arr(1100, () => [r(), (r() + r() + r() - 1.5) / 1.5, r(), 1 + Math.floor(r() * 3), r()]); })();
export const P0283CometServe = () => {
  const t = useT(), HX = 1400, HY = 330 + 14 * wave(t, 2), an = -0.24;
  return <><S bg="#050a1e"><defs><LG id="bg" s={['#040818', '#0b1a48', '#1d3c86', '#4f78b8']} /><RG id="gw" s={['#ffffff', '#8fd0ff', '#2f7cff']} o={[0.8, 0.35, 0]} /></defs><R f="url(#bg)" />{arr(90, (i: number) => { const r0 = mulberry32(i + 1), y = r0() * 760, k = 1 + Math.floor(r0() * 2), x = 1980 - fr(r0() + t * k) * 2060, L = 30 + 60 * k; return <path key={i} d={`M${x} ${y}l${L} ${L * 0.245 * -1 * -1}`} stroke="#cfe2ff" strokeWidth={1.4 + r0() * 1.6} opacity={0.25 + 0.3 * r0()} strokeLinecap="round" />; })}</S>
    <Cv draw={(g: A) => { g.globalCompositeOperation = 'lighter'; g.translate(HX, HY); g.rotate(an); for (const p of PT) { const q = fr(p[0] + t * p[3] * 2), d = q ** 0.9, w = 26 + 190 * d, x = -d * 1750 * (0.55 + 0.45 * p[4]), y = p[1] * w + 20 * Math.sin(TAU * (q * 2 + p[2])) * d, a = (1 - q) ** 1.4 * Math.min(1, q * 12), s = (1 - q * 0.6) * (2.4 + 6.5 * p[2]); g.globalAlpha = a * 0.85; g.fillStyle = mix(q < 0.25 ? '#fff6c0' : '#5fb4ff', q < 0.25 ? '#5fb4ff' : '#4a3ad0', q < 0.25 ? q * 4 : (q - 0.25) * 1.33); g.beginPath(); g.ellipse(x, y, s * 2.4, s * 0.8, 0, 0, TAU); g.fill(); } g.globalAlpha = 1; const L = g.createLinearGradient(0, 0, -1100, 0); L.addColorStop(0, 'rgba(190,230,255,.75)'); L.addColorStop(0.3, 'rgba(70,140,255,.28)'); L.addColorStop(1, 'rgba(60,60,220,0)'); g.fillStyle = L; g.beginPath(); g.moveTo(20, -72); g.quadraticCurveTo(-300, -66 + 10 * wave(t, 5), -1200, -12); g.lineTo(-1200, 12); g.quadraticCurveTo(-300, 66 + 10 * wave(t, 5, 0.3), 20, 72); g.fill(); g.globalCompositeOperation = 'source-over'; }} />
    <S bg="transparent"><circle cx={HX} cy={HY} r={230} fill="url(#gw)" /><Ball x={HX} y={HY} r={80} c="#ffe94a" a={-t * TAU * 6} b={0.5} /><path d={`M${HX + 30} ${HY - 92}A98 98 0 0 1 ${HX + 92} ${HY + 34}`} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.85} />
      <path d="M-20 1080V930Q200 850 480 842H1440Q1720 850 1940 930V1080Z" fill="#060d26" />{arr(5, (k: number) => <path key={k} d={`M${120 - k * 24} ${1060 - k * 36}Q480 ${900 - k * 12} 960 ${900 - k * 12}T${1800 + k * 24} ${1060 - k * 36}`} stroke="#2b4a8c" strokeWidth={7} strokeDasharray="7 9" fill="none" />)}{[240, 620, 1300, 1680].map((x, i) => <g key={i}><path d={`M${x - 6} 900V${690 + (i % 3 ? 0 : 40)}H${x + 6}V900Z`} fill="#060d26" /><rect x={x - 58} y={650 + (i % 3 ? 0 : 40)} width={116} height={44} rx={6} fill="#060d26" />{arr(8, (k: number) => <circle key={k} cx={x - 42 + (k % 4) * 28} cy={662 + Math.floor(k / 4) * 20 + (i % 3 ? 0 : 40)} r={8} fill="#eaf4ff" />)}<ellipse cx={x} cy={672 + (i % 3 ? 0 : 40)} rx={150} ry={80} fill="url(#gw)" opacity={0.35} /></g>)}</S></>;
};
