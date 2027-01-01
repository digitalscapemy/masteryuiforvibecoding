import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W} from '../lib';

/** Latihan putt jam: dua belas bola keliling cawan bergolek masuk bergilir lalu muncul semula dengan skala. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; c: string[]; o?: number[]; x?: number; y?: number; u?: number[]}> = ({id, c, o, x = 0, y = 1, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: x, y2: y})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; o?: number[]; cx?: number; cy?: number; r?: number; u?: number[]}> = ({id, c, o, cx = 0.5, cy = 0.5, r = 0.5, u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx, cy, r})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</radialGradient>;
/** Lekuk bola golf: titik Fibonacci pada sfera, diputar `a` (radian) ikut arah gerak `dir`, sebagai satu path. */
const dimples = (r: number, a: number, dir = 0, n = 0, tilt = 0.4) => {
  const N = n || (r > 150 ? 300 : r > 45 ? 190 : 90), s = r * (1.72 / Math.sqrt(N)), ca = Math.cos(a), sa = Math.sin(a), cd = Math.cos(dir), sd = Math.sin(dir), f = (v: number) => v.toFixed(r > 60 ? 1 : 2);
  let d = '';
  for (let i = 0; i < N; i++) {
    const y0 = 1 - (2 * (i + 0.5)) / N, q = Math.sqrt(1 - y0 * y0), g = i * 2.399963 + tilt, x0 = q * Math.cos(g), z0 = q * Math.sin(g);
    const u = x0 * ca + z0 * sa, z = -x0 * sa + z0 * ca; if (z < 0.12) continue;
    const x = (u * cd - y0 * sd) * r * 0.985, y = (u * sd + y0 * cd) * r * 0.985, R = s * 0.94, e = R * z, h = Math.hypot(x, y) || 1, ux = x / h, uy = y / h;
    d += `M${f(x - uy * R)} ${f(y + ux * R)}A${f(e)} ${f(R)} ${((Math.atan2(uy, ux) * 180) / Math.PI).toFixed(0)} 1 0 ${f(x + uy * R)} ${f(y - ux * R)}A${f(e)} ${f(R)} ${((Math.atan2(uy, ux) * 180) / Math.PI).toFixed(0)} 1 0 ${f(x - uy * R)} ${f(y + ux * R)}Z`;
  }
  return d;
};
const Ball: React.FC<{x: number; y: number; r: number; a?: number; dir?: number; id?: string; c?: string[]; dk?: string; lt?: string; n?: number; op?: number}> = ({x, y, r, a = 0, dir = 0, id = 'gb', c = ['#ffffff', '#eef2f4', '#b9c4cc', '#7e8c98'], dk = '#5d6d7c', lt = '#ffffff', n, op = 0.34}) => { const d = dimples(r, a, dir, n), o = r * 0.018; return <g transform={`translate(${x.toFixed(2)} ${y.toFixed(2)})`}><radialGradient id={id} cx={0.36} cy={0.3} r={0.78}>{c.map((k, i) => <stop key={i} offset={[0, 0.42, 0.8, 1][i] ?? 1} stopColor={k} />)}</radialGradient><circle r={r} fill={`url(#${id})`} /><path d={d} fill={lt} opacity={op * 1.7} transform={`translate(${o} ${o * 1.2})`} /><path d={d} fill={dk} opacity={op} /></g>; };
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); c.save(); d(c); c.restore(); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />; };
const CX = 1180, CY = 540, R0 = 400;

export const P0019PuttingClock: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#58b15c'}}>
      <Cv d={(c) => {
        const g = c.createRadialGradient(CX - 200, CY - 200, 80, CX, CY, 1300); g.addColorStop(0, '#86d877'); g.addColorStop(0.5, '#5dbb5f'); g.addColorStop(1, '#2f8a4b'); c.fillStyle = g; c.fillRect(0, 0, W, H);
        c.save(); c.translate(W / 2, H / 2); c.rotate(-0.42); for (let i = -14; i < 14; i++) { c.fillStyle = i % 2 ? 'rgba(255,255,255,0.055)' : 'rgba(0,60,20,0.05)'; c.fillRect(i * 110, -1400, 110, 2800); } c.restore();
        const r = mulberry32(9); c.lineWidth = 1.5; for (let i = 0; i < 3800; i++) { const x = r() * W, y = r() * H, l = 5 + r() * 8; c.strokeStyle = r() > 0.5 ? 'rgba(210,255,170,0.22)' : 'rgba(10,80,40,0.2)'; c.beginPath(); c.moveTo(x, y); c.lineTo(x + l * 0.4, y - l); c.stroke(); }
        c.strokeStyle = 'rgba(255,255,255,0.4)'; c.lineWidth = 4; c.setLineDash([14, 20]); c.lineDashOffset = -t * 34 * 8; c.beginPath(); c.arc(CX, CY, R0, 0, TAU); c.stroke(); c.setLineDash([]);
      }} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="h" c={['#06180d', '#0d2c18', '#1b4c2b']} /><LG id="rm" x={1} c={['#ffffff', '#c9d6cf']} /></defs>
        {A(12, (i) => { const a = (i / 12) * TAU - Math.PI / 2, u = fr(t - i / 12), e = ss(0, 0.13, u), on = u < 0.14, k = e; return <g key={i}><path d={`M${CX + Math.cos(a) * 400} ${CY + Math.sin(a) * 400}L${CX + Math.cos(a) * lp(400, 48, on ? e : 1)} ${CY + Math.sin(a) * lp(400, 48, on ? e : 1)}`} stroke="#eaffd8" strokeWidth={9} strokeLinecap="round" opacity={(on ? 1 : 1 - ss(0.14, 0.4, u)) * 0.55} /><path d={`M${CX + Math.cos(a) * 446} ${CY + Math.sin(a) * 446}L${CX + Math.cos(a) * 478} ${CY + Math.sin(a) * 478}`} stroke="#ffffff" strokeWidth={i % 3 ? 7 : 14} strokeLinecap="round" opacity={0.85 * (k > 0 ? 1 : 1)} /></g>; })}
        <circle cx={CX + 3} cy={CY + 4} r={62} fill="#2c7a41" /><circle cx={CX} cy={CY} r={56} fill="url(#rm)" /><circle cx={CX} cy={CY} r={49} fill="url(#h)" /><path d={`M${CX - 44} ${CY + 14}A49 49 0 0 0 ${CX + 44} ${CY + 14}A56 40 0 0 1 ${CX - 44} ${CY + 14}Z`} fill="#dfe9e2" opacity={0.5} />
        {A(12, (i) => { const u = fr(t - i / 12), q = pulse(u, 0.15, 0.03); return <circle key={i} cx={CX} cy={CY} r={60 + fr(u - 0.13) * 400} fill="none" stroke="#fffbd0" strokeWidth={9} opacity={q * 0.8} />; })}
        {A(12, (i) => { const a = (i / 12) * TAU - Math.PI / 2, u = fr(t - i / 12), e = ss(0, 0.13, u), sc = u < 0.13 ? 1 : u < 0.16 ? 1 - ss(0.13, 0.16, u) : ss(0.42, 0.52, u), rr = u < 0.3 ? lp(R0, 10, e) : R0, x = CX + Math.cos(a) * rr, y = CY + Math.sin(a) * rr; return sc > 0.01 && <g key={i} transform={`translate(${x} ${y}) scale(${sc * (u > 0.13 && u < 0.3 ? 0.85 : 1)})`}>{!(u > 0.12 && u < 0.3) && <ellipse cx={13} cy={16} rx={36} ry={34} fill="#14552c" opacity={0.42} />}<Ball x={0} y={0} r={36} a={-e * 10} dir={a} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
