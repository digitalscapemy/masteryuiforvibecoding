import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Ribuan butir pasir memancut (kanvas), bola naik dari bunker; pasir mendap semula untuk gelung licin. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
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
const GR = (() => { const r = mulberry32(14); return A(6500, () => { const a = -Math.PI / 2 + 0.22 + (r() - 0.5) * 1.75 * (0.4 + r() * 0.6), v = 260 + Math.pow(r(), 1.6) * 900; return [a, v, 2.4 + r() * 5.2, r(), r() * 0.06, r()]; }); })();

export const P0053BunkerBlast: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.2), e = (1 - Math.exp(-2 * u)) / (1 - Math.exp(-2)), x = 772 + 900 * e, y = 905 - 1080 * e + 380 * e * e, o = 1 - ss(0.72, 0.84, u);
  return (
    <AbsoluteFill style={{background: '#2f6fae'}}>
      <Cv d={(c) => {
        const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#173f73'); g.addColorStop(0.6, '#5f9fd0'); g.addColorStop(1, '#bfe0ea'); c.fillStyle = g; c.fillRect(0, 0, W, H); const s = c.createRadialGradient(1500, 180, 30, 1500, 180, 800); s.addColorStop(0, 'rgba(255,246,214,0.85)'); s.addColorStop(1, 'rgba(255,246,214,0)'); c.fillStyle = s; c.fillRect(0, 0, W, H);
        c.fillStyle = '#2f7d4f'; c.beginPath(); c.moveTo(0, 760); c.bezierCurveTo(400, 690, 760, 740, 960, 760); c.bezierCurveTo(1160, 780, 1600, 680, 1920, 730); c.lineTo(W, H); c.lineTo(0, H); c.fill(); c.fillStyle = '#4fa35f'; c.beginPath(); c.moveTo(0, 790); c.bezierCurveTo(400, 720, 760, 780, 960, 800); c.bezierCurveTo(1160, 820, 1600, 720, 1920, 770); c.lineTo(W, H); c.lineTo(0, H); c.fill();
        const sd = c.createLinearGradient(0, 820, 0, H); sd.addColorStop(0, '#f6e0ae'); sd.addColorStop(1, '#cfa564'); c.fillStyle = '#8a6a3c'; c.beginPath(); c.ellipse(900, 1000, 900, 196, 0, 0, TAU); c.fill(); c.fillStyle = sd; c.beginPath(); c.ellipse(900, 1020, 880, 190, 0, 0, TAU); c.fill(); const r = mulberry32(4); for (let i = 0; i < 1400; i++) { const a = r() * TAU, q = Math.sqrt(r()); c.fillStyle = r() > 0.5 ? 'rgba(255,248,220,0.7)' : 'rgba(150,110,60,0.5)'; c.fillRect(900 + Math.cos(a) * 860 * q, 1020 + Math.sin(a) * 180 * q, 3, 2.4); }
        const u = fr(t + 0.2), X = 760, Y = 930; c.fillStyle = 'rgba(130,92,44,0.6)'; const cr = ss(0, 0.06, u) * (1 - ss(0.85, 1, u)); c.beginPath(); c.ellipse(X, Y + 6, 170 * cr, 34 * cr, 0, 0, TAU); c.fill();
        for (let k = 0; k < 9; k++) { const v = cl(u / 0.75), a = -Math.PI / 2 + 0.2 + (k - 4) * 0.2, d = (300 + (k % 3) * 120) * Math.pow(v, 0.55), x = X + Math.cos(a) * d, y = Y + Math.sin(a) * d * (1 - 0.55 * v), R = 60 + 190 * v, al = 0.34 * ss(0, 0.06, u) * (1 - ss(0.35, 0.85, u)); if (al < 0.01) continue; const f = c.createRadialGradient(x, y, 4, x, y, R); f.addColorStop(0, `rgba(245,224,176,${al})`); f.addColorStop(1, 'rgba(245,224,176,0)'); c.fillStyle = f; c.fillRect(x - R, y - R, 2 * R, 2 * R); }
        for (const [a, v, z, k, d, q] of GR) { const T = Math.max(0, u - d) * 1.55; if (T <= 0) continue; const dr = (1 - Math.exp(-1.5 * T)) / 1.5, x = X + Math.cos(a) * v * dr * 1.25 + (q - 0.5) * 60, y = Y + Math.sin(a) * v * dr * 1.55 + 640 * T * T; if (y > 940 + q * 130) continue; c.fillStyle = k > 0.7 ? '#fff6da' : k > 0.35 ? '#f0d193' : '#b98c4c'; c.globalAlpha = Math.min(1, T * 14); const sz = z * (1 + 0.5 * k); c.fillRect(x, y, sz, sz * (1 + Math.min(1.6, v / 700) * (1 - cl(T * 1.4)))); } c.globalAlpha = 1;
      }} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        {u < 0.86 ? <g opacity={o}><Ball x={x} y={y} r={62} a={-u * 26} dir={-0.5} c={['#ffffff', '#fbf3e2', '#cfc3a6', '#7f8f9c']} /></g> : <g transform={`translate(0 ${(1 - ss(0.86, 1, u)) * 90})`} opacity={ss(0.86, 0.95, u)}><Ball x={772} y={905} r={62} a={0} c={['#ffffff', '#fbf3e2', '#cfc3a6', '#7f8f9c']} /></g>}
        <path d="M600 956Q680 938 772 950Q860 938 930 960Q860 990 770 988Q660 990 600 956Z" fill="#f0d49a" opacity={1 - ss(0, 0.04, u) * (1 - ss(0.84, 0.94, u))} />
      </svg>
    </AbsoluteFill>
  );
};
