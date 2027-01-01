import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Embun berkilau atas green; bola meninggalkan jejak gelap melengkung ke cawan, embun pulih semula. */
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
/** Kain bendera berkibar: tiang di x=0, lebar w (negatif = kiri), tinggi h; tri = panji segi tiga. */
const flagD = (w: number, h: number, t: number, k = 2, am = 10, tri = false, ph = 0) => { const P: string[] = [], Q: string[] = []; for (let i = 0; i <= 14; i++) { const u = i / 14, y = am * Math.pow(u, 0.8) * Math.sin(TAU * (k * t - u * 1.15 + ph)), x = w * (u - 0.03 * u * Math.cos(TAU * (k * t - u + ph))); P.push(`${x.toFixed(1)} ${(y + (tri ? u * h * 0.5 : 0)).toFixed(1)}`); Q.unshift(`${x.toFixed(1)} ${(y * 0.9 + h - (tri ? u * h * 0.5 : 0)).toFixed(1)}`); } return `M${P.join('L')}L${Q.join('L')}Z`; };
const Q = (k: number): [number, number] => [lp(-120, 1430, k), 860 - 560 * k + 190 * Math.sin(k * 3.3) - 60 * k * k];
const DEW = (() => { const r = mulberry32(10), o: number[][] = []; for (let i = 0; i < 5200; i++) { const x = r() * W, y = r() * H; let m = 9e9, mk = 0; for (let j = 0; j <= 60; j++) { const [a, b] = Q(j / 60), d = Math.hypot(a - x, b - y); if (d < m) { m = d; mk = j / 60; } } o.push([x, y, 1.6 + r() * r() * 7, r(), m, mk]); } return o; })();

export const P0073DewTrail: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.45), v = ss(0.02, 0.62, u), [bx, by] = Q(v), [b2, b3] = Q(Math.min(1, v + 0.01)), [hx, hy] = Q(1), o = 1 - ss(0.61, 0.64, u), sc = 1 - 0.3 * ss(0.6, 0.64, u);
  return (
    <AbsoluteFill style={{background: '#6f9f86'}}>
      <Cv d={(c) => {
        const u = fr(t + 0.45), v = ss(0.02, 0.62, u), g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#b9dcc0'); g.addColorStop(0.5, '#7fb58e'); g.addColorStop(1, '#4f8a6c'); c.fillStyle = g; c.fillRect(0, 0, W, H); const s = c.createRadialGradient(260, 60, 20, 260, 60, 1300); s.addColorStop(0, 'rgba(255,246,206,0.75)'); s.addColorStop(1, 'rgba(255,246,206,0)'); c.fillStyle = s; c.fillRect(0, 0, W, H);
        const heal = ss(0.8, 0.99, u); c.lineCap = 'round'; c.lineJoin = 'round'; const n = Math.floor(v * 80); if (n > 1) for (const [w, a] of [[62, 0.35], [46, 0.55]]) { c.beginPath(); for (let i = 0; i <= n; i++) { const [x, y] = Q((i / n) * v); if (i) c.lineTo(x, y); else c.moveTo(x, y); } c.strokeStyle = `rgba(38,110,62,${a * (1 - heal)})`; c.lineWidth = w; c.stroke(); }
        const r = mulberry32(3); c.lineWidth = 1.6; for (let i = 0; i < 2600; i++) { const x = r() * W, y = r() * H, l = 7 + r() * 9; c.strokeStyle = r() > 0.5 ? 'rgba(235,255,232,0.25)' : 'rgba(28,86,54,0.22)'; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 3, y - l); c.stroke(); }
        for (const [x, y, z, p, d, k] of DEW) { let o = 1; if (d < 30 && k <= v) o = heal; if (Math.hypot(x - 1430, y - 430) < 50 || o <= 0.02) continue; const tw = Math.max(0, Math.sin(TAU * ((1 + Math.floor(p * 3)) * t + p * 7))), R = z * o; c.fillStyle = 'rgba(30,80,60,0.22)'; c.beginPath(); c.arc(x + R * 0.35, y + R * 0.4, R, 0, TAU); c.fill(); c.fillStyle = `rgba(240,255,250,${0.42 + 0.3 * tw})`; c.beginPath(); c.arc(x, y, R, 0, TAU); c.fill(); if (z > 3) { c.fillStyle = '#fff'; c.beginPath(); c.arc(x - R * 0.35, y - R * 0.35, R * 0.3, 0, TAU); c.fill(); } if (tw > 0.93 && z > 4.5) { const L = z * 3.4 * (tw - 0.93) * 14; c.strokeStyle = 'rgba(255,255,255,0.95)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x - L, y); c.lineTo(x + L, y); c.moveTo(x, y - L); c.lineTo(x, y + L); c.stroke(); } }
      }} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <circle cx={hx} cy={hy} r={52} fill="#e9f5ec" /><circle cx={hx} cy={hy} r={45} fill="#12301f" /><path d={`M${hx - 41} ${hy + 14}A45 45 0 0 0 ${hx + 41} ${hy + 14}A50 36 0 0 1 ${hx - 41} ${hy + 14}Z`} fill="#6f8f7e" /><path d={`M${hx} ${hy}L${hx + 250} ${hy + 190}`} stroke="#1f5a3c" strokeWidth={15} strokeLinecap="round" opacity={0.3} /><path d={flagD(170, 96, t, 2, 14)} transform={`translate(${hx + 246} ${hy + 110}) skewX(24)`} fill="#1f5a3c" opacity={0.25} /><path d={`M${hx} ${hy}L${hx - 36} ${hy - 108}`} stroke="#fff" strokeWidth={13} strokeLinecap="round" /><path d={flagD(150, 84, t, 2, 14)} transform={`translate(${hx - 36} ${hy - 152})`} fill="#f0553f" />
        {o > 0 && <g opacity={o}><ellipse cx={bx + 24} cy={by + 26} rx={42 * sc} ry={38 * sc} fill="#1f5a3c" opacity={0.45} /><Ball x={bx} y={by} r={42 * sc} a={v * 44} dir={Math.atan2(b3 - by, b2 - bx)} c={['#ffffff', '#fbf9ea', '#bccfc0', '#6a8a78']} /></g>}
      </svg>
    </AbsoluteFill>
  );
};
