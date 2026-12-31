import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Hologram: projektor bulat memancar kon cahaya, bulir gandum titik cahaya berputar, cincin data naik. */
type D = {r: number; y: number; a: number; c: number; s: number};
const PTS: D[] = (() => {
  const r = mulberry32(383), o: D[] = [];
  // bulir: 13 aras x 4 lajur biji berbentuk titisan
  for (let j = 0; j < 13; j++) for (let k = 0; k < 4; k++) { const a0 = (k / 4) * TAU + (j % 2) * (TAU / 8), y0 = 330 + j * 31, out = 40 - Math.abs(j - 5) * 1.7; for (let n = 0; n < 46; n++) { const u = Math.acos(1 - 2 * r()), v = r() * TAU, w = 15 * (1 - Math.abs(j - 5) * 0.03), lx = Math.sin(u) * Math.cos(v) * w, lz = Math.sin(u) * Math.sin(v) * w * 0.8, ly = Math.cos(u) * 27, px = out + lx * 0.8 + ly * 0.32, x = Math.cos(a0) * px - Math.sin(a0) * lz, z = Math.sin(a0) * px + Math.cos(a0) * lz; o.push({r: Math.hypot(x, z), y: y0 + ly, a: Math.atan2(z, x), c: 0, s: 1.3 + r() * 1.2}); } for (let n = 0; n < 15; n++) { const u = n / 15; o.push({r: out + 14 + u * 62, y: y0 + 26 + u * 150, a: a0 + 0.05 * u, c: 1, s: 1.8 - u * 0.8}); } }
  for (let n = 0; n < 200; n++) { const u = r(); o.push({r: 7, y: -10 + u * 330, a: r() * TAU, c: 2, s: 2.2}); }
  for (const [y, a, len, up] of [[70, 0.4, 230, 190], [140, 2.7, 250, 170], [215, 4.5, 190, 150]]) for (let n = 0; n < 520; n++) { const u = r(), w = 34 * Math.sin(Math.PI * Math.min(1, u * 0.95 + 0.05)) ** 0.8 * (r() > 0.45 ? (r() > 0.5 ? 1 : -1) : (r() - 0.5) * 2), R = u * len; o.push({r: Math.hypot(R, w), y: y + up * 1.9 * u - up * 1.9 * u * u + 10 * u, a: a + Math.atan2(w, R + 8), c: 2, s: 1.5 + r()}); }
  return o;
})();
const r1 = mulberry32(84), MOTE = Array.from({length: 90}, () => ({a: r1() * TAU, p: r1(), k: 1 + Math.floor(r1() * 2), q: r1()}));

export const F383HoloWheat: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d')!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalCompositeOperation = 'source-over';
    const X = 700, Y = 900, bg = c.createRadialGradient(X, 520, 60, X, 560, 1350); bg.addColorStop(0, '#1b2a6b'); bg.addColorStop(0.45, '#0c1238'); bg.addColorStop(1, '#040514'); c.fillStyle = bg; c.fillRect(0, 0, W, H);
    // lantai grid memudar + dinding panel
    c.strokeStyle = 'rgba(120,130,255,0.14)'; c.lineWidth = 2; for (let i = -14; i <= 26; i++) { c.beginPath(); c.moveTo(X + i * 60, 838); c.lineTo(X + i * 230, H + 60); c.stroke(); } for (let j = 0; j < 9; j++) { const y = 838 + (j / 8) ** 2 * 250; c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
    for (let i = 0; i < 8; i++) { const x = 1160 + i * 110, g = c.createLinearGradient(0, 160, 0, 838); g.addColorStop(0, 'rgba(110,120,255,0)'); g.addColorStop(1, `rgba(110,120,255,${0.07 + 0.03 * wave(t, 1, i * 0.13)})`); c.fillStyle = g; c.fillRect(x, 160 + (i % 3) * 60, 84, 678); }
    const el = (y: number, rx: number, ry: number) => { c.beginPath(); c.ellipse(X, y, rx, ry, 0, 0, TAU); };
    // tapak projektor
    const base = (y: number, rx: number, ry: number, h: number, a: string, b: string) => { const g = c.createLinearGradient(X - rx, 0, X + rx, 0); g.addColorStop(0, b); g.addColorStop(0.35, a); g.addColorStop(1, b); c.fillStyle = g; c.beginPath(); c.ellipse(X, y, rx, ry, 0, 0, Math.PI); c.lineTo(X - rx, y - h); c.ellipse(X, y - h, rx, ry, 0, Math.PI, 0, true); c.closePath(); c.fill(); el(y - h, rx, ry); c.fillStyle = '#1b2250'; c.fill(); c.strokeStyle = 'rgba(150,170,255,0.7)'; c.lineWidth = 3; c.stroke(); };
    c.fillStyle = 'rgba(0,0,0,0.5)'; el(985, 380, 78); c.fill();
    base(968, 330, 66, 38, '#46508f', '#141a3e'); base(928, 262, 52, 30, '#5a66b0', '#1a2150');
    for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI, on = Math.max(0, wave(t, 2, -i / 12)); c.fillStyle = `rgba(110,240,255,${0.25 + 0.75 * on})`; c.beginPath(); c.ellipse(X + Math.cos(a) * 326, 950 + Math.sin(a) * 65, 6, 4.4, 0, 0, TAU); c.fill(); }
    c.globalCompositeOperation = 'lighter';
    // kon cahaya
    const cone = c.createLinearGradient(0, 900, 0, 60); cone.addColorStop(0, 'rgba(90,220,255,0.5)'); cone.addColorStop(0.35, 'rgba(90,150,255,0.16)'); cone.addColorStop(1, 'rgba(120,90,255,0)'); c.fillStyle = cone; c.beginPath(); c.moveTo(X - 120, 898); c.lineTo(X - 420, 60); c.lineTo(X + 420, 60); c.lineTo(X + 120, 898); c.ellipse(X, 898, 120, 24, 0, 0, Math.PI); c.fill();
    for (let i = 0; i < 14; i++) { const a = (i / 14) * TAU + t * TAU / 7 * 2, x = Math.cos(a), z = Math.sin(a); const g = c.createLinearGradient(0, 898, 0, 100); g.addColorStop(0, `rgba(150,240,255,${0.16 + 0.1 * z})`); g.addColorStop(1, 'rgba(150,240,255,0)'); c.strokeStyle = g; c.lineWidth = 10; c.beginPath(); c.moveTo(X + x * 116, 898 + z * 23); c.lineTo(X + x * 400, 90 + z * 20); c.stroke(); }
    const lens = c.createRadialGradient(X, 898, 4, X, 898, 150); lens.addColorStop(0, 'rgba(235,255,255,0.95)'); lens.addColorStop(0.35, 'rgba(110,230,255,0.6)'); lens.addColorStop(1, 'rgba(60,120,255,0)'); c.save(); c.translate(X, 898); c.scale(1, 0.24); c.translate(-X, -898); c.fillStyle = lens; el(898, 170, 170); c.fill(); c.restore();
    // cincin data naik
    for (let i = 0; i < 5; i++) { const u = (t * 2 + i / 5) % 1, y = 860 - u * 720, rx = 150 + u * 210, o = Math.sin(Math.PI * u) * 0.85; c.strokeStyle = `rgba(150,130,255,${o})`; c.lineWidth = 3; el(y, rx, rx * 0.17); c.stroke(); c.lineWidth = 9; c.setLineDash([rx * 0.11, rx * 0.2]); c.lineDashOffset = -t * rx * 0.31 * 12 * (i % 2 ? 1 : -1); el(y, rx - 16, (rx - 16) * 0.17); c.strokeStyle = `rgba(110,240,255,${o * 0.6})`; c.stroke(); c.setLineDash([]); }
    // gandum
    const rot = t * TAU, SC = 0.92, y0 = 838; const CO = ['255,176,58', '255,214,120', '90,255,190'];
    const scan = ((t * 2) % 1) * 900 - 60;
    for (const p of PTS) { const a = p.a + rot, z = Math.sin(a) * p.r, k = 1200 / (1200 + z), x = X + Math.cos(a) * p.r * SC * k * 1.25, gl = Math.exp(-(((p.y - scan) / 26) ** 2)), jit = 0, y = y0 - p.y * SC + z * 0.13 + jit, o = Math.max(0.2, 0.62 - z / 170) * (0.8 + 0.2 * wave(t, 6, p.y / 90)) * (p.c === 0 ? 0.66 : 0.9); c.fillStyle = `rgba(${gl > 0.4 ? '255,255,255' : CO[p.c]},${Math.min(1, o + gl * 0.6)})`; const s = p.s * k * (1 + gl * 0.6); c.fillRect(x - s, y - s, s * 2, s * 2); }
    const au = c.createRadialGradient(X, 370, 10, X, 370, 330); au.addColorStop(0, 'rgba(255,190,90,0.26)'); au.addColorStop(1, 'rgba(255,150,60,0)'); c.fillStyle = au; c.fillRect(X - 340, 30, 680, 680);
    for (const m of MOTE) { const u = (t * m.k + m.p) % 1, rad = (110 + u * 260) * (0.4 + m.q * 0.6), a = m.a + t * TAU; c.fillStyle = `rgba(170,240,255,${Math.sin(Math.PI * u) * 0.85})`; const s = 1.6 + m.q * 2.4; c.fillRect(X + Math.cos(a) * rad - s, 880 - u * 780 + Math.sin(a) * rad * 0.16 - s, s * 2, s * 2); }
    // garis imbas hologram
    c.globalCompositeOperation = 'source-over'; c.fillStyle = 'rgba(4,6,24,0.2)'; for (let y = 40 - 6 + ((t * 40) % 1) * 6; y < 880; y += 6) c.fillRect(X - 440, y, 880, 2);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
