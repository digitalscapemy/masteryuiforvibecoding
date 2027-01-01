import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Garis pasir zen dilukis sikat mengelilingi dua batu; alur berlorek timbul (kanvas), dilicinkan semula perlahan. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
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
/** Lengkung Catmull-Rom melalui titik. */
const spl = (p: number[][], closed = false) => { const n = p.length, g = (i: number) => (closed ? p[((i % n) + n) % n] : p[cl(i, 0, n - 1)]); let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (closed ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return closed ? d + 'Z' : d; };
/** Bentuk organik tertutup di sekitar (x,y). */
const blob = (s: number, x: number, y: number, rx: number, ry: number, n = 9, j = 0.25) => { const r = mulberry32(s); return spl(A(n, (i) => { const a = (i / n) * TAU, k = 1 - j / 2 + r() * j; return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; }), true); };
/** n helai rumput dari garis y, satu path. */
const blades = (s: number, n: number, x0: number, x1: number, y: number, h: number, t: number, am = 8, w = 4, dy = 0) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) { const x = x0 + r() * (x1 - x0), g = h * (0.5 + r() * 0.7), yy = y + r() * dy, l = (r() - 0.5) * g * 0.5 + am * Math.sin(TAU * (2 * t - x / 900 + r() * 0.3)); d += `M${(x - w).toFixed(1)} ${yy.toFixed(1)}Q${(x - w * 0.4 + l * 0.25).toFixed(1)} ${(yy - g * 0.6).toFixed(1)} ${(x + l).toFixed(1)} ${(yy - g).toFixed(1)}Q${(x + w * 0.7 + l * 0.3).toFixed(1)} ${(yy - g * 0.5).toFixed(1)} ${(x + w).toFixed(1)} ${yy.toFixed(1)}Z`; } return d; };
const ST = [[1330, 430, 110, 0.0, 0.5], [620, 690, 78, 0.5, 0.36]];

export const P0111ZenBunker: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.2), s = u < 0.5 ? 0 : 1, [sx, sy, sr, t0, du] = ST[s], v = cl((u - t0) / du), a = -2.2 + TAU * v, lift = 1 - Math.min(1, v * 14, 1) + (v >= 1 ? 1 : 0), next = ST[1 - s], k2 = v >= 1 ? ss(0, 1, (u - t0 - du) / (0.5 - du)) : 0, px = lp(sx, next[0], k2), py = lp(sy, next[1], k2), pr = lp(sr, next[2], k2), rx = px + Math.cos(a) * (pr + 92), ry = py + Math.sin(a) * (pr + 92);
  return (
    <AbsoluteFill style={{background: '#ecdcb8'}}>
      <Cv d={(c) => {
        const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#f7ebcd'); g.addColorStop(1, '#dcc797'); c.fillStyle = g; c.fillRect(0, 0, W, H); const r = mulberry32(4); for (let i = 0; i < 5200; i++) { c.fillStyle = r() > 0.5 ? 'rgba(255,252,236,0.55)' : 'rgba(140,110,60,0.25)'; c.fillRect(r() * W, r() * H, 2.4, 2.4); } c.lineCap = 'round';
        const gr = (f: () => void, a: number) => { c.save(); c.globalAlpha = a; c.lineWidth = 15; c.strokeStyle = 'rgba(150,118,66,0.5)'; f(); c.translate(-4, -5); c.lineWidth = 7; c.strokeStyle = 'rgba(112,84,42,0.5)'; f(); c.translate(9, 11); c.lineWidth = 6; c.strokeStyle = 'rgba(255,252,236,0.95)'; f(); c.restore(); };
        for (let j = 0; j < 46; j++) { const y0 = -60 + j * 26; gr(() => { c.beginPath(); let on = false; for (let x = -20; x <= W + 20; x += 14) { const y = y0 + 26 * Math.sin(x / 260 + 0.4); const blk = ST.some(([a, b, q]) => Math.hypot(x - a, y - b) < q + 176); if (blk) on = false; else if (on) c.lineTo(x, y); else { c.moveTo(x, y); on = true; } } c.stroke(); }, 0.55); }
        const u = fr(t + 0.2); ST.forEach(([a, b, q, t0, du]) => { const v = cl((fr(u - t0)) / du), fade = 1 - ss(0.78, 0.98, fr(u - t0)); for (let k = 0; k < 6; k++) { const R = q + 24 + k * 27; gr(() => { c.beginPath(); c.arc(a, b, R, -2.2, -2.2 + TAU * Math.max(0.001, v) * 1); c.stroke(); }, fade * 0.95); } });
      }} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <path d="M-20 -20H1940V60Q1500 20 1100 66T300 50T-20 90Z" fill="#3f8f4c" /><path d="M-20 -20H1940V40Q1500 0 1100 46T300 30T-20 70Z" fill="#6cbf62" /><path d={blades(3, 200, -10, 1930, 62, 40, t, 5, 4, 20)} fill="#5aae55" />
        {ST.map(([x, y, r], i) => <g key={i}><path d={blob(i + 4, x + 16, y + 20, r * 1.04, r * 0.98, 9, 0.2)} fill="#8a6c3c" opacity={0.4} /><path d={blob(i + 4, x, y, r, r * 0.92, 9, 0.2)} fill="#6f7a7c" /><path d={blob(i + 4, x - r * 0.1, y - r * 0.12, r * 0.78, r * 0.68, 9, 0.2)} fill="#8f9b9c" /><path d={blob(i + 9, x - r * 0.25, y - r * 0.3, r * 0.4, r * 0.28, 8, 0.25)} fill="#b9c4c2" opacity={0.8} />{A(14, (k) => <circle key={k} cx={x + Math.cos(k * 2.4) * r * 0.7 * Math.sqrt(k / 14)} cy={y + Math.sin(k * 2.4) * r * 0.65 * Math.sqrt(k / 14)} r={2 + (k % 3)} fill="#4f5a5c" opacity={0.5} />)}</g>)}
        <g transform={`translate(${rx} ${ry - 26 * lift}) rotate(${(a * 180) / Math.PI})`}><g transform={`translate(${14 + 16 * lift} ${20 + 18 * lift})`} opacity={0.28}><path d="M-88 -12H88V12H-88Z" fill="#5a4220" /><path d="M80 -9H900V9H80Z" fill="#5a4220" /></g><path d="M80 -9H900V9H80Z" fill="#c98f4f" /><path d="M80 -9H900V-2H80Z" fill="#e9b878" /><path d="M-92 -15H92Q100 -15 100 -6V6Q100 15 92 15H-92Q-100 15 -100 6V-6Q-100 -15 -92 -15Z" fill="#a86f38" /><path d="M-92 -15H92Q100 -15 100 -6H-100Q-100 -15 -92 -15Z" fill="#cf9a5c" />{A(7, (i) => <circle key={i} cx={-81 + i * 27} cy={0} r={6} fill="#5f3c1c" />)}</g><Ball x={1660} y={880} r={40} a={0.5} c={['#ffffff', '#fdf8ea', '#d9c9a4', '#9a8458']} dk="#a08a5c" />
      </svg>
    </AbsoluteFill>
  );
};
