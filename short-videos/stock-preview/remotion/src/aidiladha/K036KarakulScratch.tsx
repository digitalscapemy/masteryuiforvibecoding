import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Scratchboard: potret Karakul di ribut salji; ribuan goresan putih membentuk bulu keriting, nafas berwap. */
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
type Sc = {x: number; y: number; a: number; l: number; w: number; b: number; p: number; curl: number};
const NECK: Pt[] = [[330, 1160], [360, 900], [400, 700], [470, 520], [600, 420], [760, 440], [860, 560], [900, 720], [980, 900], [1080, 1160]];
const HEAD: Pt[] = [[600, 300], [700, 236], [810, 262], [930, 370], [1050, 500], [1120, 600], [1110, 670], [1030, 700], [900, 680], [780, 640], [660, 580], [580, 470]];
const EAR: Pt[] = [[640, 370], [560, 400], [490, 520], [450, 680], [476, 760], [530, 740], [590, 610], [650, 470]];
const inside = (P: Pt[], x: number, y: number) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [a, b] = P[i], [d, e] = P[j]; if (b > y !== e > y && x < ((d - a) * (y - b)) / (e - b) + a) c = !c; } return c; };
const make = () => {
  const r = mulberry32(14), o: Sc[] = [];
  for (let n = 0; n < 60000 && o.length < 5200; n++) {
    const x = 320 + r() * 820, y = 220 + r() * 900, h = inside(HEAD, x, y), e = inside(EAR, x, y), k = inside(NECK, x, y); if (!h && !k && !e) continue;
    const L = h && !e ? 0.3 + 0.7 * Math.max(0, 1 - (y - (250 + (x - 640) * 0.62)) / 250) : e ? 0.35 + 0.65 * Math.max(0, 1 - Math.abs(x - 500 - (760 - y) * 0.2) / 90) : 0.2 + 0.8 * Math.max(0, 1 - Math.abs(x - 470 - (y - 500) * 0.06) / 420);
    if (r() > L * 0.9 + 0.12) continue;
    o.push({x, y, a: h && !e ? 0.82 + (r() - 0.5) * 0.4 : e ? 1.85 + (r() - 0.5) * 0.4 : 1.5 + (r() - 0.5) * 0.7, l: h && !e ? 13 + r() * 16 : 20 + r() * 20, w: 0.9 + r() * 1.9, b: L * (0.6 + r() * 0.4), p: r(), curl: h || e ? 0 : 1});
  }
  return o;
};
const SNOW = (() => { const r = mulberry32(41); return Array.from({length: 330}, () => ({x: r(), p: r(), z: r(), k: 1 + Math.floor(r() * 3)})); })();
export const K036KarakulScratch: React.FC = () => {
  const t = useT(), S = React.useRef<Sc[]>([]), nod = wave(t, 1) * 0.012;
  const draw = (c: CanvasRenderingContext2D) => {
    if (!S.current.length) S.current = make();
    c.fillStyle = '#0a0c10'; c.fillRect(0, 0, W, H); c.lineCap = 'round';
    const g = c.createRadialGradient(1500, 300, 20, 1500, 300, 900); g.addColorStop(0, 'rgba(150,200,235,.32)'); g.addColorStop(1, 'rgba(150,200,235,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    const r = mulberry32(6);
    // langit: goresan condong; gunung
    for (let i = 0; i < 620; i++) { const x = ((r() + t * (1 + (i % 2))) % 1) * 2200 - 100, y = r() * 760, l = 20 + r() * 60; c.strokeStyle = `rgba(160,200,225,${0.06 + r() * 0.16})`; c.lineWidth = 1 + r(); c.beginPath(); c.moveTo(x, y); c.lineTo(x + l, y + l * 0.24); c.stroke(); }
    const mt = (x: number) => 700 - 190 * Math.exp(-(((x - 1560) / 190) ** 2)) - 130 * Math.exp(-(((x - 1250) / 150) ** 2)) - 120 * Math.exp(-(((x - 1840) / 130) ** 2)) - 90 * Math.exp(-(((x - 160) / 170) ** 2)) + 10 * Math.sin(x / 23);
    c.fillStyle = '#0a0c10'; c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 12) c.lineTo(x, mt(x)); c.lineTo(W, H); c.fill();
    for (let i = 0; i < 1500; i++) { const x = r() * W, y0 = mt(x), d = r() * r() * 240, sl = mt(x + 8) - mt(x - 8); if (sl < 2 && r() > 0.25) continue; c.strokeStyle = `rgba(225,240,250,${(0.75 - d / 340) * (sl > 0 ? 0.9 : 0.35)})`; c.lineWidth = 0.9 + r() * 1.5; c.beginPath(); c.moveTo(x, y0 + d); c.lineTo(x + 9 + r() * 10, y0 + d + 16 + r() * 16); c.stroke(); }
    c.fillStyle = '#0a0c10'; c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 20) c.lineTo(x, 850 + 26 * Math.sin(x / 210) + 12 * Math.sin(x / 70)); c.lineTo(W, H); c.fill();
    for (let i = 0; i < 1300; i++) { const x = r() * W, b = 850 + 26 * Math.sin(x / 210) + 12 * Math.sin(x / 70), d = r() * 230, l = 14 + r() * 44; c.strokeStyle = `rgba(232,244,252,${0.75 - d / 330})`; c.lineWidth = 1 + r() * 1.7; c.beginPath(); c.moveTo(x, b + d); c.quadraticCurveTo(x + l / 2, b + d - 5, x + l, b + d + 2); c.stroke(); }
    // siluet & goresan bulu
    c.save(); c.translate(620, 760); c.rotate(nod); c.translate(-620, -760);
    c.fillStyle = '#07080b'; for (const P of [NECK, HEAD]) { const q = new Path2D(curve(P)); c.fill(q); c.lineWidth = 2.4; c.strokeStyle = 'rgba(215,235,247,.55)'; if (P === HEAD) c.stroke(q); }
    const paint = (ear: boolean) => { for (const s of S.current) { const isE = inside(EAR, s.x, s.y); if (isE !== ear) continue; const wv = wave(t, 2, -s.x / 700 + s.p * 0.08), a = s.a + wv * (s.curl ? 0.26 : isE ? 0.12 : 0.05), sh = 0.8 + 0.2 * wave(t, 2, -s.y / 500); c.strokeStyle = `rgba(${s.b > 0.75 ? '255,255,255' : '205,228,242'},${Math.min(1, (0.35 + s.b * 0.7) * sh)})`; c.lineWidth = s.w; c.beginPath(); if (s.curl) { c.arc(s.x, s.y, s.l * 0.42, a, a + 3.6); } else { c.moveTo(s.x, s.y); c.quadraticCurveTo(s.x + Math.cos(a - 0.25) * s.l * 0.5, s.y + Math.sin(a - 0.25) * s.l * 0.5, s.x + Math.cos(a) * s.l, s.y + Math.sin(a) * s.l); } c.stroke(); } };
    paint(false);
    const fr = mulberry32(88); for (let i = 0; i < 420; i++) { const u = fr() * 2 - 1, v = fr(), x = 690 + u * 130 - v * 46, y = 300 - (1 - u * u) * 58 + v * 90, a = fr() * TAU + wave(t, 2, -x / 700) * 0.4; if (v > 0.5 && u > 0.3) continue; c.strokeStyle = `rgba(255,255,255,${0.45 + fr() * 0.55})`; c.lineWidth = 1 + fr() * 1.8; c.beginPath(); c.arc(x, y, 6 + fr() * 9, a, a + 4); c.stroke(); }
    // mata, hidung, mulut
    c.fillStyle = '#07080b'; c.beginPath(); c.ellipse(800, 410, 52, 36, 0.45, 0, TAU); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 5; c.beginPath(); c.ellipse(800, 410, 44, 28, 0.45, 0, TAU); c.stroke(); c.fillStyle = '#9fd4f0'; c.beginPath(); c.ellipse(802, 412, 24, 20, 0.45, 0, TAU); c.fill(); c.fillStyle = '#07080b'; c.beginPath(); c.ellipse(804, 413, 15, 8, 0.45, 0, TAU); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(792, 402, 6, 0, TAU); c.fill();
    c.fillStyle = '#07080b'; c.beginPath(); c.ellipse(1080, 622, 40, 58, -0.5, 0, TAU); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 7; c.beginPath(); c.moveTo(1054, 592); c.quadraticCurveTo(1088, 562, 1100, 606); c.stroke(); for (let i = 0; i < 9; i++) { c.lineWidth = 1.6; c.beginPath(); c.moveTo(1040 + i * 8, 640 + (i % 3) * 8); c.lineTo(1048 + i * 8, 646 + (i % 3) * 8); c.stroke(); } c.lineWidth = 4; c.beginPath(); c.moveTo(1108, 640); c.quadraticCurveTo(1020, 650, 950, 630); c.stroke();
    c.fillStyle = '#07080b'; const e = new Path2D(curve(EAR)); c.fill(e); c.strokeStyle = '#eef7fc'; c.lineWidth = 2.4; c.stroke(e); paint(true);
    c.restore();
    // nafas berwap
    for (let i = 0; i < 190; i++) { const u = (t * 3 + i / 190) % 1, q = mulberry32(i + 200), dx = u * (300 + q() * 160), dy = (q() - 0.5) * (30 + u * 190) + u * 20, a = q() * TAU + u * 3, l = 10 + u * 26, puff = 0.5 + 0.5 * wave(t, 3, -u * 0.8 + 0.1); c.strokeStyle = `rgba(215,236,248,${Math.sin(Math.PI * Math.min(1, u * 1.02)) * 0.62 * puff})`; c.lineWidth = 1.7; c.beginPath(); c.arc(1124 + dx, 620 + dy, l * 0.5, a, a + 2.6); c.stroke(); }
    for (const s of SNOW) { const u = (t * s.k + s.p) % 1, y = -30 + u * 1140, x = ((s.x * 2100 + u * 260 + Math.sin(u * TAU * 2 + s.p * 9) * 24) % 2100) - 90, q = 1.4 + s.z * s.z * 6.5; c.fillStyle = `rgba(255,255,255,${0.5 + s.z * 0.5})`; c.beginPath(); c.arc(x, y, q, 0, TAU); c.fill(); }
  };
  return <AbsoluteFill style={{background: '#0a0c10'}}><Cv draw={draw} /></AbsoluteFill>;
};
