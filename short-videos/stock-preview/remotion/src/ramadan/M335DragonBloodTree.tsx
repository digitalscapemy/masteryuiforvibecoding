import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pokok darah naga Socotra: payung dahan bercabang digores atas papan hitam, daun jarum berkilau, kabus melintas. */
type S = {x0: number; y0: number; x1: number; y1: number; w: number; d: number; p: number};
let store: {seg: S[]; tip: {x: number; y: number; a: number; p: number}[]} | null = null;
const grow = () => { if (store) return store; const r = mulberry32(12), seg: S[] = [], tip: {x: number; y: number; a: number; p: number}[] = []; const go = (x: number, y: number, a: number, l: number, w: number, d: number) => { const x1 = x + l * Math.cos(a), y1 = y + l * Math.sin(a) * 0.86; seg.push({x0: x, y0: y, x1, y1, w, d, p: r()}); if (d === 6) { tip.push({x: x1, y: y1, a, p: r()}); return; } const s = 0.33 - d * 0.022, n = d < 2 ? 3 : 2; for (let i = 0; i < n; i++) { const o = n === 3 ? (i - 1) * s * 1.5 : (i - 0.5) * s * 2; go(x1, y1, a + o + (r() - 0.5) * 0.1, l * (0.76 + r() * 0.1), w * 0.66, d + 1); } }; for (const a of [-2.62, -2.2, -1.78, -1.36, -0.94, -0.52]) go(0, 0, a, 128, 34, 1); return (store = {seg, tip}); };
export const M335DragonBloodTree: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d')!, {seg, tip} = grow(); c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.fillStyle = '#0a1626'; c.fillRect(0, 0, W, H);
    const line = (x0: number, y0: number, x1: number, y1: number, w: number, s: string) => { c.lineWidth = w; c.strokeStyle = s; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
    // langit: goresan mendatar melengkung sekeliling sabit
    const r = mulberry32(3), MX = 420, MY = 270; for (let y = 24; y < 800; y += 11) for (let x = -40; x < W; x += 46 + r() * 34) { const l = 24 + r() * 40, d = Math.hypot(x - MX, y - MY), k = Math.max(0, 1 - y / 820) * 0.24 + Math.max(0, 1 - d / 560) * 0.5; if (d < 128) { r(); continue; } const sh = 4 * wave(t, 1, x / 900 + y / 700), a = Math.atan2(y - MY, x - MX) + Math.PI / 2, b = Math.max(0, 1 - d / 620), ax = Math.cos(a) * b + (1 - b), ay = Math.sin(a) * b; line(x + sh, y, x + sh + l * ax, y + l * ay + 0.6, 1.8, `rgba(126,176,206,${(0.1 + k) * (0.75 + 0.25 * wave(t, 1, d / 500))})`); }
    // sabit: goresan padat
    for (let i = 0; i < 150; i++) { const y = -108 + (i / 149) * 216, o = Math.sqrt(108 * 108 - y * y), q = 88 * 88 - (y + 30) ** 2, xl = -o, xr = q > 0 ? Math.min(o, 44 - Math.sqrt(q)) : o; if (xr > xl) { line(MX + xl, MY + y, MX + xr, MY + y + 0.8, 1.7, `rgba(255,226,160,${0.72 + 0.25 * Math.sin(i * 1.7)})`); if (q > 0 && 44 + Math.sqrt(q) < o) line(MX + 44 + Math.sqrt(q), MY + y, MX + o, MY + y + 0.8, 1.7, 'rgba(255,226,160,.85)'); } }
    for (let i = 0; i < 60; i++) { const x = r() * W, y = r() * 480, s = 3 + r() * 6, o = 0.45 + 0.5 * wave(t, 1 + (i % 3), r()); line(x - s, y, x + s, y, 1.8, `rgba(255,240,206,${Math.max(0.05, o)})`); line(x, y - s, x, y + s, 1.8, `rgba(255,240,206,${Math.max(0.05, o)})`); }
    // tanah tinggi berbatu: kontur goresan
    const hill = (y0: number, a: number, k: number, p: number, n: number, rgb: string, bg: string) => { const f = (x: number) => y0 - a * (0.5 + 0.5 * Math.sin(x / k + p)) - a * 0.25 * Math.sin(x / (k * 0.37) + p * 2); c.fillStyle = bg; c.beginPath(); c.moveTo(-10, H); for (let x = -10; x <= W + 10; x += 14) c.lineTo(x, f(x)); c.lineTo(W + 10, H); c.fill(); for (let i = 0; i < n; i++) { const x = r() * W, d = r() ** 1.5 * 190, l = 14 + r() * 38, y = f(x) + d, s = (f(x + 10) - f(x - 10)) / 20; line(x, y, x + l, y + l * s * 0.8 + 5, 1.8, `rgba(${rgb},${0.62 * (1 - d / 230)})`); } };
    hill(760, 110, 300, 0.4, 900, '120,170,200', '#0c1c30'); hill(850, 90, 220, 2.2, 1100, '190,170,130', '#0b1828');
    const mini = (x: number, y: number, s: number, ph: number) => { for (let i = 0; i < 90; i++) { const a = -Math.PI * (0.06 + 0.88 * (i / 89)), R = s * (96 + 10 * Math.sin(i * 2.1)), sw = wave(t, 1, ph) * 2 * s; line(x + sw * 0.5 + 0.3 * R * Math.cos(a), y - 66 * s + 0.2 * R * Math.sin(a), x + sw + R * Math.cos(a), y - 74 * s + 0.62 * R * Math.sin(a), 1.6, `rgba(214,196,140,${0.4 + 0.3 * Math.sin(i)})`); } for (let i = 0; i < 7; i++) line(x - 7 * s + i * 2.3 * s, y, x - 4 * s + i * 1.4 * s, y - 72 * s, 1.8, 'rgba(230,206,160,.8)'); };
    mini(150, 812, 0.8, 0.2); mini(560, 806, 0.6, 0.5); mini(760, 838, 0.95, 0.8); mini(1800, 800, 0.7, 0.4);
    hill(990, 70, 420, 5.0, 1700, '226,192,136', '#08121f');
    // pokok utama
    const TX = 1290, TY = 560, B = 960, br = 1 + 0.014 * wave(t, 1); const bend = (x: number, y: number, p: number): [number, number] => { const h = Math.max(0, -y) / 360; return [TX + x * br + wave(t, 1, p * 0.1) * 9 * h + wave(t, 2, x / 900) * 5 * h, TY + y * br + wave(t, 2, x / 700 + 0.2) * 5 * Math.abs(x) / 480]; };
    // isi gelap payung supaya timbul
    c.fillStyle = '#07101c'; c.beginPath(); c.ellipse(TX, TY + 30, 470, 440, 0, Math.PI, 0); c.fill(); c.beginPath(); c.moveTo(TX - 92, B + 20); c.quadraticCurveTo(TX - 44, 760, TX - 58, TY - 6); c.lineTo(TX + 58, TY - 6); c.quadraticCurveTo(TX + 48, 760, TX + 104, B + 20); c.fill();
    // batang: goresan membujur dengan cahaya kiri + getah merah
    const q = mulberry32(8); for (let i = 0; i < 620; i++) { const v = q() * 2 - 1, u = q(), y = TY - 4 + u * (B - TY), hw = 54 - 14 * Math.sin(u * Math.PI) + 46 * u ** 4, x = TX + v * hw + 4 * Math.sin(y / 40 + v * 3), l = 12 + q() * 34, li = Math.max(0.06, 0.95 - (v + 1) * 0.55 + (q() - 0.5) * 0.2); line(x, y, x + v * 4 + 2 * Math.sin(y / 30), y + l, 1.9, `rgba(248,222,170,${Math.min(1, li)})`); }
    for (const [dx, y0, sp] of [[-14, 640, 0], [20, 700, 0.37], [4, 790, 0.7]]) { const f = (t * 1 + sp) % 1, y1 = y0 + 130 * Math.min(1, f * 1.5), al = Math.min(1, f * 8) * Math.min(1, (1 - f) * 5); for (let k = -1; k <= 1; k++) line(TX + dx + k * 3, y0, TX + dx + k * 2 + 5, y1, 3.2, `rgba(226,52,44,${0.9 * al})`); c.fillStyle = `rgba(240,70,56,${al})`; c.beginPath(); c.arc(TX + dx + 5, y1 + 4, 7, 0, TAU); c.fill(); }
    for (const s of seg) { const [x0, y0] = bend(s.x0, s.y0, s.p), [x1, y1] = bend(s.x1, s.y1, s.p), dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy) || 1, n = Math.max(2, Math.round(s.w / 3)); line(x0, y0, x1, y1, s.w, '#0a1626'); for (let i = 0; i < n; i++) { const v = (i / (n - 1) - 0.5) * s.w * 0.86, nx = -dy / l, ny = dx / l, li = 0.95 - ((v * nx + s.w * 0.5) / s.w) * 0.6; line(x0 + nx * v, y0 + ny * v, x1 + nx * v * 0.7, y1 + ny * v * 0.7, 1.9, `rgba(248,218,160,${Math.max(0.2, li)})`); } }
    // jambak daun jarum
    for (const k of tip) { const [x, y] = bend(k.x, k.y, k.p), g = 0.55 + 0.45 * wave(t, 2, -k.x / 1000 + k.p * 0.12), m = mulberry32(Math.floor(k.p * 1e6)); for (let i = 0; i < 15; i++) { const a = k.a + (i / 14 - 0.5) * 2.5 + wave(t, 2, k.p) * 0.06, l = 34 + m() * 24, e = m(); line(x, y, x + l * Math.cos(a), y + l * Math.sin(a) * 0.9, 2, e > 0.4 ? `rgba(${120 + 90 * g},${186 + 40 * g},${130 + 20 * g},${0.55 + 0.4 * g})` : `rgba(248,226,160,${0.35 + 0.55 * g})`); } }
    // kabus goresan melintas
    for (let j = 0; j < 4; j++) { const u = (t + j / 4) % 1, X = -700 + u * 3300, Y = 760 + j * 48, m = mulberry32(60 + j), al = Math.sin(u * Math.PI) * 0.5; for (let i = 0; i < 90; i++) { const x = X + (m() + m() - 1) * 620, y = Y + (m() - 0.5) * 62 + 10 * Math.sin(x / 130); line(x, y, x + 50 + m() * 70, y + 1.5, 2, `rgba(196,220,232,${al * (0.4 + m() * 0.6)})`); } }
  });
  return <AbsoluteFill style={{background: '#0a1626'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
