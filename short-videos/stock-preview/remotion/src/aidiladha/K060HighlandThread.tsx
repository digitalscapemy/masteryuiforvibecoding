import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Lembu Highland dari depan disulam ribuan benang karat: juntaian dahi beralun seperti angin menyelak kain. */
type Pt = [number, number];
const f1 = (n: number) => n.toFixed(1);
/** Lengkung licin (Catmull-Rom) melalui titik. */
const curve = (p: Pt[], closed = true) => {
  const n = p.length, g = (i: number) => (closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
    d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`;
  }
  return closed ? d + 'Z' : d;
};
/** Tiub berlainan tebal sepanjang titik (kaki, leher, tanduk, ekor). */
const tube = (p: Pt[], w: number[]) => {
  const l: Pt[] = [], r: Pt[] = [];
  p.forEach(([x, y], i) => {
    const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], q = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const nx = (-(b[1] - a[1]) / q) * w[i] / 2, ny = ((b[0] - a[0]) / q) * w[i] / 2;
    l.push([x + nx, y + ny]); r.unshift([x - nx, y - ny]);
  });
  return curve([...l, ...r]);
};
/** Canvas deterministik: dilukis semula setiap frame, resolusi q kali ganda untuk 4K. */
const Cv: React.FC<{draw: (c: CanvasRenderingContext2D) => void; w?: number; h?: number; q?: number; style?: React.CSSProperties}> = ({draw, w = W, h = H, q = 2, style}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(q, 0, 0, q, 0, 0); c.clearRect(0, 0, w, h); draw(c); });
  return <canvas ref={ref} width={w * q} height={h * q} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, ...style}} />;
};
const X = 700;
type Th = {x: number; y: number; n: number; a: number; l: number; w: number; h: number; s: number; L: number; p: number; z: number; cv: number};
const mk = () => {
  const r = mulberry32(31), o: Th[] = []; const add = (x: number, y: number, a: number, l: number, z: number, L: number, w = 3, cv = 0) => o.push({x, y, n: 5, a: a + (r() - 0.5) * 0.24, l: l * (0.75 + r() * 0.5), w: w * (0.6 + r() * 0.8), h: 16 + r() * 12, s: 58 + r() * 22, L: L + r() * 20, p: r() * 0.16, z, cv: cv + (r() - 0.5) * 0.12});
  for (let i = 0; i < 1500; i++) { const u = r() * 2 - 1, v = r(); add(X + u * (250 + v * 330), 560 + v * 500 - (1 - u * u) * 110, Math.PI / 2 + u * 0.5, 150 + r() * 70, 0, 22 + (1 - Math.abs(u)) * 8 + (1 - v) * 10, 4); } // badan
  for (const s of [-1, 1]) for (let i = 0; i < 260; i++) { const u = r(); add(X + s * (170 + u * 190), 372 + u * 20 + (r() - 0.5) * 46, Math.PI / 2 - s * (0.35 - u * 0.2), 110 + r() * 90, 1, 32 + u * 10, 3.2); } // telinga
  for (let i = 0; i < 900; i++) { const u = r() * 2 - 1, v = r(), w = 150 - v * 46; add(X + u * w, 330 + v * 310, Math.PI / 2 + u * 0.34, 60 + r() * 34, 2, 34 + (1 - Math.abs(u)) * 14, 3); } // muka
  for (let i = 0; i < 1000; i++) { const u = r() * 2 - 1, v = r(); add(X + u * 142, 262 - (1 - u * u) * 46 + v * 74, Math.PI / 2 + u * 0.42, 250 + (1 - Math.abs(u)) * 120 + r() * 40, 3, 38 + v * 6 + (1 - Math.abs(u)) * 12, 3.6, u * 0.05); } // jambul
  return o;
};
export const K060HighlandThread: React.FC = () => {
  const t = useT(), T = React.useRef<Th[]>([]);
  const draw = (c: CanvasRenderingContext2D) => {
    if (!T.current.length) T.current = mk(); c.lineCap = 'round';
    const layer = (z: number) => T.current.forEach((q) => { if (q.z !== z) return; const g = [0.05, 0.1, 0.03, 0.11][z], st = q.l / q.n; let x = q.x, y = q.y, a = q.a; c.beginPath(); c.moveTo(x, y); for (let i = 1; i <= q.n; i++) { a += (wave(t, 2, -q.x / 1300 - i * 0.07 + q.p) * g + wave(t, 1, -q.x / 1900 + 0.2) * g * 0.6 + q.cv) * (i / q.n); const nx = x + Math.cos(a) * st, ny = y + Math.sin(a) * st; c.quadraticCurveTo(x + Math.cos(a - 0.08) * st * 0.55, y + Math.sin(a - 0.08) * st * 0.55, nx, ny); x = nx; y = ny; } const sh = Math.max(0, wave(t, 1, -(q.x + q.y * 0.4) / 1500)) ** 6 * 13; c.strokeStyle = 'rgba(30,12,4,.22)'; c.lineWidth = q.w + 1.6; c.stroke(); c.strokeStyle = `hsl(${q.h} ${q.s}% ${q.L + sh}%)`; c.lineWidth = q.w; c.stroke(); });
    const horn = (s: number) => { const P = Array.from({length: 26}, (_, i): Pt => { const u = i / 25; return [X + s * (120 + u * 420), 300 - Math.sin(u * 1.25) * 40 - Math.max(0, u - 0.45) ** 1.7 * 520]; }); for (let k = -15; k <= 15; k++) { const v = k / 15; c.beginPath(); P.forEach((p, i) => { const u = i / 25, w = 40 * (1 - u * 0.93), n = P[Math.min(25, i + 1)], m = P[Math.max(0, i - 1)], q = Math.hypot(n[0] - m[0], n[1] - m[1]), nx = -(n[1] - m[1]) / q, ny = (n[0] - m[0]) / q; const xx = p[0] + nx * w * v, yy = p[1] + ny * w * v; if (i) c.lineTo(xx, yy); else c.moveTo(xx, yy); }); const L = 80 - Math.abs(v + 0.4 * s * -1) * 30 + Math.max(0, wave(t, 1, k / 40)) ** 6 * 12; c.strokeStyle = `hsl(38 42% ${L}%)`; c.lineWidth = 3.4; c.stroke(); } c.strokeStyle = '#3a2a20'; for (let k = -5; k <= 5; k++) { c.lineWidth = 3; c.beginPath(); for (let i = 19; i < 26; i++) { const u = i / 25, p = P[i], n = P[Math.min(25, i + 1)], m = P[i - 1], q = Math.hypot(n[0] - m[0], n[1] - m[1]), w = 40 * (1 - u * 0.93) * (k / 5); const xx = p[0] - ((n[1] - m[1]) / q) * w, yy = p[1] + ((n[0] - m[0]) / q) * w; if (i > 19) c.lineTo(xx, yy); else c.moveTo(xx, yy); } c.stroke(); } };
    c.save(); c.shadowColor = 'transparent'; layer(0); horn(-1); horn(1); layer(1);
    c.fillStyle = '#7a3a18'; c.beginPath(); c.moveTo(X - 150, 330); c.quadraticCurveTo(X - 130, 620, X - 92, 720); c.lineTo(X + 92, 720); c.quadraticCurveTo(X + 130, 620, X + 150, 330); c.fill(); layer(2);
    // muncung satin
    for (let k = 0; k < 46; k++) { const v = k / 45, y = 690 + v * 120, w = 104 * Math.sin(Math.PI * (0.2 + v * 0.68)) ** 0.6; c.strokeStyle = `hsl(14 ${40 + v * 6}% ${72 - v * 26 + 5 * wave(t, 1, v * 0.3)}%)`; c.lineWidth = 4; c.beginPath(); c.moveTo(X - w, y); c.quadraticCurveTo(X, y + 13, X + w, y); c.stroke(); }
    for (const s of [-1, 1]) { for (let k = 0; k < 7; k++) { c.strokeStyle = '#3a1810'; c.lineWidth = 4; c.beginPath(); c.arc(X + s * 50, 734, 5 + k * 2.6, s > 0 ? -2.6 : -0.9, s > 0 ? 0.6 : 3.7); c.stroke(); } }
    c.lineWidth = 6; c.strokeStyle = '#5a2418'; c.beginPath(); c.moveTo(X - 62, 782); c.quadraticCurveTo(X, 804, X + 62, 782); c.stroke();
    for (const s of [-1, 1]) { c.fillStyle = '#170a06'; c.beginPath(); c.arc(X + s * 104, 502, 19, 0, TAU); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(X + s * 104 - 6, 495, 5.5, 0, TAU); c.fill(); }
    layer(3); c.restore();
  };
  const nd = wave(t, 1) * 26;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><pattern id="ln" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="#8fa3b0" /><path d="M0 3.5H14M0 10.5H14" stroke="#a3b6c2" strokeWidth={4} /><path d="M3.5 0V14M10.5 0V14" stroke="#7a909e" strokeWidth={2.4} opacity={0.7} /></pattern><linearGradient id="lt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".34" /><stop offset=".55" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#1c2a34" stopOpacity=".5" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#ln)" /><rect width={W} height={H} fill="url(#lt)" />
        {Array.from({length: 17}, (_, i) => { const x = 1290 + i * 37, y = 900 + ((i * 53) % 130); return <g key={i} transform={`translate(${x} ${y}) rotate(${wave(t, 2, i * 0.13) * 6})`}><path d="M0 34V-14" stroke="#4f6b3a" strokeWidth={5} strokeLinecap="round" />{[-34, -17, 0, 17, 34].map((a) => <path key={a} transform={`translate(0 -14) rotate(${a})`} d="M0 0V-26" stroke={i % 3 ? '#8a5aa8' : '#c98fd6'} strokeWidth={6} strokeLinecap="round" />)}<path d="M0 16l-16 -12M0 22l15 -11" stroke="#6b8a4a" strokeWidth={5} strokeLinecap="round" /></g>; })}
      </svg>
      <Cv draw={draw} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <path d={`M${X + 120} 330C${X + 420} ${260 + nd} ${X + 640} ${620 - nd} ${1500} ${430 + nd * 0.5}`} stroke="#1c2a34" strokeWidth={8} fill="none" opacity={0.2} transform="translate(8 14)" /><path d={`M${X + 120} 330C${X + 420} ${260 + nd} ${X + 640} ${620 - nd} ${1500} ${430 + nd * 0.5}`} stroke="#c9602c" strokeWidth={6.5} fill="none" strokeLinecap="round" />
        <g transform={`translate(1500 ${430 + nd * 0.5}) rotate(${-18 + nd * 0.3})`}><path d="M-22 16L240 14L-20 24Z" fill="#1c2a34" opacity={0.25} /><path d="M-26 -6C20 -10 150 -5 250 0C150 5 20 10 -26 6C-34 4 -34 -4 -26 -6Z" fill="#eef3f5" stroke="#8b9ca6" strokeWidth={1.8} /><path d="M-16 0H24" stroke="#5a6b76" strokeWidth={5} strokeLinecap="round" /></g>
      </svg>
    </AbsoluteFill>
  );
};
