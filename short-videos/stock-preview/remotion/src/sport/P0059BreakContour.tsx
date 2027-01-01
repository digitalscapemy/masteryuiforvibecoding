import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Peta haba green: kontur tertutup, anak panah mengalir turun cerun, bola mengikut laluan melengkung ke cawan. */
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
const ht = (x: number, y: number) => 1.1 * Math.exp(-(((x - 620) / 420) ** 2) - ((y - 330) / 300) ** 2) - 0.75 * Math.exp(-(((x - 1400) / 360) ** 2) - ((y - 720) / 280) ** 2) + 0.55 * Math.exp(-(((x - 1560) / 260) ** 2) - ((y - 240) / 220) ** 2) - 0.3 * Math.exp(-(((x - 420) / 300) ** 2) - ((y - 860) / 200) ** 2);
const inside = (x: number, y: number) => { const a = Math.atan2((y - 540) / 470, (x - 1000) / 800), m = Math.hypot((x - 1000) / 800, (y - 540) / 470); return m < 1 + 0.05 * Math.sin(a * 3 + 1) + 0.035 * Math.cos(a * 5); };
const RAMP = ['#1f4fb0', '#1f9fb8', '#2fbf7a', '#a6d84a', '#ffd23f', '#ff8a3a', '#e8403f'];
const grd = (x: number, y: number) => [(ht(x + 4, y) - ht(x - 4, y)) / 8, (ht(x, y + 4) - ht(x, y - 4)) / 8];
const FL = (() => { const r = mulberry32(5), o: number[][][] = []; while (o.length < 90) { let x = 250 + r() * 1500, y = 90 + r() * 900; if (!inside(x, y)) continue; const p = [[x, y]]; for (let i = 0; i < 46; i++) { const [a, b] = grd(x, y), m = Math.hypot(a, b); if (m < 0.0003) break; x -= (a / m) * 5; y -= (b / m) * 5; p.push([x, y]); } if (p.length > 20) o.push(p); } return o; })();
const PATH = A(60, (i) => { const u = i / 59, a = (1 - u) ** 2, b = 2 * u * (1 - u), c = u * u; return [a * 430 + b * 1010 + c * 1390, a * 700 + b * 190 + c * 640]; });
const CELL = (() => { const o: [number, number, string][] = []; for (let y = 50; y < 1040; y += 6) for (let x = 170; x < 1840; x += 6) if (inside(x, y)) { const v = cl((ht(x, y) + 0.85) / 2) * 6, k = Math.floor(v), m = v - k, h = (q: string) => [1, 3, 5].map((i) => parseInt(q.slice(i, i + 2), 16)), A0 = h(RAMP[k]), B0 = h(RAMP[Math.min(6, k + 1)]), lv = (ht(x, y) * 9) % 1; o.push([x, y, `rgb(${A0.map((z, i) => Math.round((z + (B0[i] - z) * m) * (Math.abs(lv) < 0.14 ? 0.8 : 1))).join()})`]); } return o; })();

export const P0059BreakContour: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.45), v = ss(0.05, 0.72, u), i = Math.min(58, Math.floor(v * 59)), f = v * 59 - i, bx = lp(PATH[i][0], PATH[i + 1][0], f), by = lp(PATH[i][1], PATH[i + 1][1], f), o = 1 - ss(0.72, 0.75, u), o2 = ss(0.9, 0.98, u), pd = 'M' + PATH.map((q) => q.map((z) => z.toFixed(1)).join(' ')).join('L');
  return (
    <AbsoluteFill style={{background: '#0f3d2c'}}>
      <Cv d={(c) => {
        c.fillStyle = '#123f2e'; c.fillRect(0, 0, W, H); for (let i = 0; i < 30; i++) { c.fillStyle = i % 2 ? '#15492f' : '#113a2a'; c.save(); c.translate(960, 540); c.rotate(-0.3); c.fillRect(-1400 + i * 95, -1000, 95, 2000); c.restore(); }
        c.beginPath(); for (let i = 0; i <= 120; i++) { const a = (i / 120) * TAU, m = 0.985 + 0.05 * Math.sin(a * 3 + 1) + 0.035 * Math.cos(a * 5); c.lineTo(1000 + Math.cos(a) * 800 * m, 540 + Math.sin(a) * 470 * m); } c.closePath(); c.strokeStyle = '#0b2c20'; c.lineWidth = 22; c.stroke(); c.clip(); c.save(); for (const [x, y, q] of CELL) { c.fillStyle = q; c.fillRect(x - 3, y - 3, 6.5, 6.5); } c.restore();
        c.lineCap = 'round'; c.lineJoin = 'round'; FL.forEach((p, i) => { const u = fr(t * 2 + i * 0.618), n = p.length, a = Math.floor(u * (n + 12)) - 12, b = Math.min(n - 1, a + 12), s = Math.max(0, a); if (b - s < 2) return; c.globalAlpha = Math.sin(Math.PI * u) * 0.85; c.strokeStyle = '#ffffff'; c.lineWidth = 4; c.beginPath(); for (let k = s; k <= b; k++) if (k === s) c.moveTo(p[k][0], p[k][1]); else c.lineTo(p[k][0], p[k][1]); c.stroke(); const d = Math.atan2(p[b][1] - p[b - 1][1], p[b][0] - p[b - 1][0]); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(p[b][0] + Math.cos(d) * 13, p[b][1] + Math.sin(d) * 13); c.lineTo(p[b][0] + Math.cos(d + 2.4) * 11, p[b][1] + Math.sin(d + 2.4) * 11); c.lineTo(p[b][0] + Math.cos(d - 2.4) * 11, p[b][1] + Math.sin(d - 2.4) * 11); c.fill(); }); c.globalAlpha = 1;
      }} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <path d={pd} stroke="#0b2c20" strokeWidth={20} fill="none" strokeLinecap="round" opacity={0.3} /><path d={pd} stroke="#fff" strokeWidth={7} fill="none" strokeDasharray="5 19" strokeLinecap="round" /><path d={'M' + PATH.slice(0, i + 1).map((q) => q.map((z) => z.toFixed(1)).join(' ')).join('L') + `L${bx} ${by}`} stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={1 - ss(0.8, 0.95, u)} />
        <circle cx={1390} cy={640} r={32} fill="#fff" /><circle cx={1390} cy={640} r={25} fill="#0b1f18" />{[0, 1].map((k) => { const q = fr(t * 2 + k / 2); return <circle key={k} cx={1390} cy={640} r={34 + q * 70} fill="none" stroke="#fff" strokeWidth={5 * (1 - q)} opacity={Math.sin(Math.PI * q)} />; })}<path d={flagD(84, 50, t, 2, 8)} transform="translate(1390 570)" fill="#fff" /><path d="M1390 640V568" stroke="#fff" strokeWidth={7} />
        <g opacity={o}><ellipse cx={bx + 9} cy={by + 12} rx={24} ry={22} fill="#0b2c20" opacity={0.4} /><Ball x={bx} y={by} r={24} a={v * 40} dir={Math.atan2(PATH[i + 1][1] - PATH[i][1], PATH[i + 1][0] - PATH[i][0])} /></g><g opacity={o2}><Ball x={430} y={700} r={24} a={0} /></g>
      </svg>
    </AbsoluteFill>
  );
};
