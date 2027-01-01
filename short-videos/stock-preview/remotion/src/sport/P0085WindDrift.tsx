import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Medan anak panah angin berputar lembut ikut gelombang; laluan sasaran lurus berbanding laluan sebenar melengkung. */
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
/** Lengkung Catmull-Rom melalui titik. */
const spl = (p: number[][], closed = false) => { const n = p.length, g = (i: number) => (closed ? p[((i % n) + n) % n] : p[cl(i, 0, n - 1)]); let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (closed ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return closed ? d + 'Z' : d; };
/** Bentuk organik tertutup di sekitar (x,y). */
const blob = (s: number, x: number, y: number, rx: number, ry: number, n = 9, j = 0.25) => { const r = mulberry32(s); return spl(A(n, (i) => { const a = (i / n) * TAU, k = 1 - j / 2 + r() * j; return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; }), true); };
const wd = (x: number, y: number, t: number): [number, number] => { const a = -0.55 + 0.55 * Math.sin(x / 420 + TAU * t) + 0.35 * Math.cos(y / 260 - TAU * t), s = 0.6 + 0.4 * Math.sin(x / 300 - y / 400 + TAU * 2 * t); return [a, s]; };
const Q = (k: number): [number, number] => [lp(330, 1560, k), lp(880, 250, k) - 260 * Math.sin(Math.PI * k) * (0.7 + 0.3 * k)];

export const P0085WindDrift: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.4), k = cl(u / 0.72), [bx, by] = Q(k), o = 1 - ss(0.78, 0.92, u), [wa, wsp] = wd(1640, 860, t);
  return (
    <AbsoluteFill style={{background: '#0a1c3a'}}>
      <Cv d={(c) => {
        const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#0f2f5c'); g.addColorStop(1, '#071428'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.lineCap = 'round'; c.lineJoin = 'round';
        for (let i = 0; i < 9; i++) { c.beginPath(); for (let x = 0; x <= W; x += 30) { const y = 80 + i * 120 + 60 * Math.sin(x / 330 + i * 0.8 + 0.3 * Math.sin(TAU * t)); if (x) c.lineTo(x, y); else c.moveTo(x, y); } c.strokeStyle = 'rgba(110,170,240,0.13)'; c.lineWidth = 2; c.stroke(); }
        for (let j = 0; j < 13; j++) for (let i = 0; i < 23; i++) { const x = i * 88 - 8 + (j % 2) * 44, y = j * 88 + 12, [a, s] = wd(x, y, t), L = 20 + 34 * s, dx = Math.cos(a) * L * 0.5, dy = Math.sin(a) * L * 0.5; c.strokeStyle = `rgb(${Math.round(60 + 120 * s)},${Math.round(150 + 90 * s)},255)`; c.globalAlpha = 0.3 + 0.6 * s; c.lineWidth = 3 + 2.4 * s; c.beginPath(); c.moveTo(x - dx, y - dy); c.lineTo(x + dx, y + dy); c.moveTo(x + dx - Math.cos(a - 0.6) * 13, y + dy - Math.sin(a - 0.6) * 13); c.lineTo(x + dx, y + dy); c.lineTo(x + dx - Math.cos(a + 0.6) * 13, y + dy - Math.sin(a + 0.6) * 13); c.stroke(); } c.globalAlpha = 1;
      }} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <ellipse cx={1560} cy={260} rx={190} ry={120} fill="#1c7a5c" /><ellipse cx={1560} cy={256} rx={156} ry={94} fill="#3fc48a" /><path d={blob(4, 1350, 380, 74, 46, 9, 0.3)} fill="#ffe3a0" /><path d={blob(8, 1780, 340, 60, 50, 9, 0.3)} fill="#ffe3a0" /><path d="M230 850L430 800L470 900L270 950Z" fill="#1c7a5c" /><path d="M262 860L416 822L440 890L288 928Z" fill="#3fc48a" /><path d="M330 880L1560 250" stroke="#ffffff" strokeWidth={5} strokeDasharray="20 18" opacity={0.55} />
        <g opacity={o}><path d={'M' + A(60, (i) => Q((i / 59) * k).map((v) => v.toFixed(1)).join(' ')).join('L')} stroke="#071428" strokeWidth={18} fill="none" strokeLinecap="round" opacity={0.5} /><path d={'M' + A(60, (i) => Q((i / 59) * k).map((v) => v.toFixed(1)).join(' ')).join('L')} stroke="#ffd23f" strokeWidth={9} fill="none" strokeLinecap="round" />{A(8, (i) => { const q = (i + 1) / 9; if (q > k) return null; const [x, y] = Q(q), lx = lp(330, 1560, q), ly = lp(880, 250, q); return <path key={i} d={`M${lx} ${ly}L${x} ${y}`} stroke="#ff8a5c" strokeWidth={4} strokeDasharray="6 8" opacity={0.8} />; })}</g>
        <circle cx={1560} cy={250} r={21} fill="#fff" /><circle cx={1560} cy={250} r={15} fill="#071428" /><path d="M1560 250V110" stroke="#fff" strokeWidth={8} /><path d={flagD(120, 68, t, 3, 14)} transform="translate(1562 112) rotate(-16)" fill="#ff5f5f" />{u < 0.78 ? <Ball x={bx} y={by} r={30} a={k * 40} dir={-0.5} /> : <g opacity={ss(0.9, 0.98, u)}><Ball x={330} y={880} r={30} /></g>}
        <g transform="translate(1690 850)"><circle r={130} fill="#0a1c3a" stroke="#6ea8f0" strokeWidth={6} /><circle r={104} fill="none" stroke="#6ea8f0" strokeWidth={2} />{A(24, (i) => <path key={i} d={`M0 -118V${i % 6 ? -108 : -94}`} stroke="#cfe4ff" strokeWidth={i % 6 ? 3 : 7} transform={`rotate(${i * 15})`} />)}<g transform={`rotate(${(wa * 180) / Math.PI + 90})`}><path d="M0 -82L26 40L0 20L-26 40Z" fill="#ffd23f" /><path d="M0 -82L26 40L0 20Z" fill="#e0a92a" /></g><circle r={11} fill="#fff" /><path d={`M-96 166H${-96 + 192 * (0.3 + 0.7 * wsp)}`} stroke="#5fd6ff" strokeWidth={15} strokeLinecap="round" /><path d="M-96 166H96" stroke="#5fd6ff" strokeWidth={15} strokeLinecap="round" opacity={0.2} /></g>
      </svg>
    </AbsoluteFill>
  );
};
