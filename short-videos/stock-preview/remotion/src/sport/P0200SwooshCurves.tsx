import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Empat belas reben kanvas mengalir dengan fasa bulat; zarah dan bola berlekuk meluncur sepanjang lengkung utama. */
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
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
const SW = (x: number, k: number, t: number) => { const s = x / W; return 980 - 860 * Math.max(0, s) ** 1.9 + k * (34 + 46 * s) - 200 + 60 * Math.sin(TAU * (s * 1.1 - t) + k * 0.33) + 26 * Math.sin(TAU * (s * 2.3 - 2 * t) + k * 0.6) * (1 - 0.4 * s); };

export const P0200SwooshCurves: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#053b2c'}}>
      <Cv d={(c) => {
        const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#04281f'); g.addColorStop(0.5, '#0a5a42'); g.addColorStop(1, '#03241c'); c.fillStyle = g; c.fillRect(0, 0, W, H); const q = c.createRadialGradient(1450, 330, 50, 1450, 330, 1000); q.addColorStop(0, 'rgba(180,255,90,0.28)'); q.addColorStop(1, 'rgba(180,255,90,0)'); c.fillStyle = q; c.fillRect(0, 0, W, H);
        for (let k = 13; k >= 0; k--) { const b = k - 4, th = 30 + 36 * (0.5 + 0.5 * Math.sin(k * 1.3 + TAU * t)); c.beginPath(); for (let x = -20; x <= W + 20; x += 20) c.lineTo(x, SW(x, b, t)); for (let x = W + 20; x >= -20; x -= 20) c.lineTo(x, SW(x, b, t) + th * (0.25 + 1.5 * (Math.max(0, x) / W))); c.closePath(); const r = c.createLinearGradient(0, 0, W, 0), C = [['#0f7a56', '#8fe04a'], ['#0a5a44', '#2fc48a'], ['#c9f55a', '#ffffff'], ['#12966a', '#d6ff7a'], ['#06382b', '#1fa878']][k % 5]; r.addColorStop(0, `${C[0]}22`); r.addColorStop(0.35, `${C[0]}dd`); r.addColorStop(1, C[1]); c.globalAlpha = 0.86; c.shadowColor = 'rgba(0,20,14,0.5)'; c.fillStyle = r; c.fill(); c.globalAlpha = 0.7; c.strokeStyle = 'rgba(255,255,255,0.5)'; c.lineWidth = 2; c.beginPath(); for (let x = -20; x <= W + 20; x += 20) c.lineTo(x, SW(x, b, t) + 1); c.stroke(); } c.globalAlpha = 1; c.lineCap = 'round';
        for (let i = 0; i < 46; i++) { const r = mulberry32(i + 4), u = fr(r() + t * (1 + (i % 3))), k = -5 + r() * 13, x = u * (W + 300) - 150, l = 60 + r() * 120; c.strokeStyle = i % 3 ? 'rgba(232,255,160,0.75)' : 'rgba(255,255,255,0.9)'; c.globalAlpha = Math.sin(Math.PI * u) * 0.8; c.lineWidth = 1.5 + r() * 3.5; c.beginPath(); for (let j = 0; j <= 6; j++) c.lineTo(x - l + (l * j) / 6, SW(x - l + (l * j) / 6, k, t) - 4); c.stroke(); } c.globalAlpha = 1;
      }} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        {(() => { const u = fr(t + 0.5), x = -160 + u * 2240, y = SW(x, -4.9, t) - 30, s = 40 + 34 * u; return <g>{A(16, (i) => { const X = x - (i + 1) * 26, Y = SW(X, -4.9, t) - 30; return <circle key={i} cx={X} cy={Y} r={s * (0.9 - i * 0.045)} fill="#d6ff7a" opacity={0.15 * (1 - i / 16)} />; })}<Ball x={x} y={y} r={s} a={u * TAU * 4} dir={-0.5} n={130} /></g>; })()}
      </svg>
    </AbsoluteFill>
  );
};
