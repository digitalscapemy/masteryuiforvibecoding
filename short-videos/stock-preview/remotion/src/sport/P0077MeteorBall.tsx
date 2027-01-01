import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Bola berapi kekal di bingkai: lidah api zarah kanvas mengalir ke belakang, bunga api, langit dan grandstand bergerak. */
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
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
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); c.save(); d(c); c.restore(); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />; };
/** Kain bendera berkibar: tiang di x=0, lebar w (negatif = kiri), tinggi h; tri = panji segi tiga. */
const flagD = (w: number, h: number, t: number, k = 2, am = 10, tri = false, ph = 0) => { const P: string[] = [], Q: string[] = []; for (let i = 0; i <= 14; i++) { const u = i / 14, y = am * Math.pow(u, 0.8) * Math.sin(TAU * (k * t - u * 1.15 + ph)), x = w * (u - 0.03 * u * Math.cos(TAU * (k * t - u + ph))); P.push(`${x.toFixed(1)} ${(y + (tri ? u * h * 0.5 : 0)).toFixed(1)}`); Q.unshift(`${x.toFixed(1)} ${(y * 0.9 + h - (tri ? u * h * 0.5 : 0)).toFixed(1)}`); } return `M${P.join('L')}L${Q.join('L')}Z`; };
const FP = (() => { const r = mulberry32(50); return A(420, () => [r(), (r() - 0.5) * 2, 1 + Math.floor(r() * 3), r(), r()]); })();

export const P0077MeteorBall: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#0a0612'}}>
      <Cv d={(c) => {
        const X = 1280, Y = 430, A0 = Math.PI + 0.36, ca = Math.cos(A0 - Math.PI - 0.72 + 0), dx = -Math.cos(0.36), dy = Math.sin(0.36); void ca; const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#07040f'); g.addColorStop(0.7, '#2a0f2c'); g.addColorStop(1, '#5a1f2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
        const r = mulberry32(8); c.lineCap = 'round'; for (let i = 0; i < 90; i++) { const k = fr(r() + t * (2 + (i % 2))), x = lp(2100, -200, k), y = r() * 900 - 200 + k * 420, l = 20 + r() * 60; c.strokeStyle = `rgba(255,230,210,${0.15 + r() * 0.35})`; c.lineWidth = 1 + r() * 2; c.beginPath(); c.moveTo(x, y); c.lineTo(x + l, y - l * 0.18); c.stroke(); }
        const gl = c.createRadialGradient(X - 80, Y + 30, 40, X - 120, Y + 50, 760); gl.addColorStop(0, 'rgba(255,130,40,0.6)'); gl.addColorStop(1, 'rgba(255,60,20,0)'); c.fillStyle = gl; c.fillRect(0, 0, W, H);
        const P = (k: number, s: number, w: number): [number, number] => { const L = 1250 * k, n = s * w; return [X + dx * L - dy * n, Y + dy * L + dx * n]; };
        for (const [lay, W0, c0] of [[0, 235, '200,36,18'], [1, 185, '255,104,20'], [2, 128, '255,190,50'], [3, 70, '255,246,190']] as [number, number, string][]) { const len = [1, 0.8, 0.58, 0.36][lay]; c.fillStyle = `rgba(${c0},${[0.5, 0.62, 0.75, 0.9][lay]})`; c.beginPath(); const N = 40, up: [number, number][] = [], lo: [number, number][] = []; for (let i = 0; i <= N; i++) { const k = i / N, env = W0 * Math.pow(1 - k, 0.8) * (0.86 + 0.14 * Math.sin(i * 0.6)), f = (q: number) => 46 * k * Math.sin(TAU * (4 * t - k * 2.1 + q)) + 26 * k * Math.sin(TAU * (7 * t - k * 4 + q * 2)); up.push(P(k * len - 0.02, 1, env + f(lay * 0.2))); lo.push(P(k * len - 0.02, -1, env - f(lay * 0.2 + 0.4))); } up.forEach((v, i) => (i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))); lo.reverse().forEach((v) => c.lineTo(v[0], v[1])); c.fill(); const a = Math.atan2(-dy, -dx); c.beginPath(); c.arc(X, Y, W0 * 0.99, a - Math.PI / 2, a + Math.PI / 2); c.fill(); }
        for (const [p, s, sp, z, q] of FP) { const k = fr(p + t * sp), [x, y] = P(0.08 + k * 1.05, s, 150 * (0.5 + k * 1.3)), R = (4 + z * 14) * (1 - k); c.fillStyle = k < 0.3 ? `rgba(255,240,170,${1 - k})` : k < 0.6 ? `rgba(255,150,40,${1 - k})` : `rgba(200,60,30,${1 - k})`; c.beginPath(); c.arc(x + 20 * Math.sin(k * 14 + q * 9), y - 90 * k * q, R * (k < 0.04 ? k * 25 : 1), 0, TAU); c.fill(); }
      }} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="fb" cx={0.62} cy={0.36} r={0.8} c={['#fffbe6', '#ffe0a0', '#e8792f', '#6a1a12']} /><RG id="h" c={['#ffcf6bcc', '#ff8a2a00']} /></defs><circle cx={1280} cy={430} r={128} fill="url(#fb)" /><path d={dimples(128, -t * TAU * 5, -0.36, 190)} transform="translate(1283 433)" fill="#fff6d0" opacity={0.5} /><path d={dimples(128, -t * TAU * 5, -0.36, 190)} transform="translate(1280 430)" fill="#8a2a14" opacity={0.45} />
        <g transform={`translate(${-fr(t) * 480} 0)`}>{A(6, (b) => <g key={b} transform={`translate(${b * 480} 0)`}><path d="M20 1000L60 850H440L470 1000Z" fill="#1a0a18" />{A(7, (i) => <path key={i} d={`M${56 - i * 5} ${868 + i * 20}H${442 + i * 4}`} stroke="#ff9a4a" strokeWidth={4} opacity={0.3 + i * 0.03} />)}<path d="M60 850V760M440 850V760" stroke="#1a0a18" strokeWidth={9} /><path d={flagD(66, 34, t, 2, 6, true)} transform="translate(62 762)" fill="#e8592f" /><path d={flagD(66, 34, t, 2, 6, true)} transform="translate(442 762)" fill="#ffb03a" /></g>)}</g><path d="M0 985H1920V1080H0Z" fill="#12060f" /><path d="M0 985H1920" stroke="#ff8a3a" strokeWidth={4} opacity={0.5} />
      </svg>
    </AbsoluteFill>
  );
};
