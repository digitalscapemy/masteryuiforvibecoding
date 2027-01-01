import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; d(c); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />; };
/** Udara minimal: penabur bergerak menegak, jalur putih jatuh, hijau merebak di belakang, warna balik merah berkala. */
const r = mulberry32(29), NB = 7, BW = 190, GR = R(900, () => ({b: Math.floor(r() * NB), x: r() * BW, y: r() * H, s: 6 + r() * 12, p: r()})), SP = R(420, () => [r() * 1500, r() * H, 1 + r() * 3.4, r()]);
export const G0679LimeStripes: React.FC = () => {
  const t = useT();
  // setiap jalur: fasa tersendiri; pemandu pada jalur ganjil dari atas, genap dari bawah
  return <Cv d={(c) => {
    c.fillStyle = '#b5402a'; c.fillRect(0, 0, W, H); for (const s of SP) { c.fillStyle = s[3] > 0.5 ? 'rgba(90,20,10,.4)' : 'rgba(240,140,100,.35)'; c.beginPath(); c.arc(s[0], s[1], s[2], 0, TAU); c.fill(); }
    c.strokeStyle = 'rgba(100,26,14,.35)'; c.lineWidth = 3; for (let i = 0; i < 1400; i += 19) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i, H); c.stroke(); }
    const HD = (b: number) => { const u = fr(t - b / NB + 0.001); return u; };
    const white = (b: number, y: number) => { const u = HD(b), q = b % 2 ? 1 - y / H : y / H, tm = u - q * 0.14; return tm; }; // masa sejak kapur jatuh
    for (let b = 0; b < NB; b++) { const x0 = b * BW; for (let j = 0; j < 90; j++) { const y = (j / 90) * H, tm = white(b, y + 6); if (tm <= 0) continue; const w = ss(0, 0.02, tm) * (1 - ss(0.2, 0.55, tm)), g = ss(0.22, 0.55, tm) * (1 - ss(0.8 - (b % 2 ? 1 - y / H : y / H) * 0.0, 0.86, tm)); if (g > 0) { c.fillStyle = `rgba(78,148,62,${0.92 * g})`; c.fillRect(x0 + 5, y, BW - 10, 12); } if (w > 0) { c.fillStyle = `rgba(252,246,236,${0.92 * w})`; c.fillRect(x0 + 5 + 2 * Math.sin(j * 1.3), y, BW - 10, 12); } } }
    for (const q of GR) { const tm = white(q.b, q.y), g = ss(0.25 + q.p * 0.2, 0.6, tm) * (1 - ss(0.8, 0.86, tm)); if (g <= 0.02) continue; const x = q.b * BW + q.x, s = q.s * g, w = 2 * wave(t, 3, q.y / 500 + q.p * 0.2); c.fillStyle = q.p > 0.5 ? '#9fd866' : '#2f7a3a'; c.beginPath(); c.moveTo(x - 3, q.y); c.lineTo(x - s * 0.6 + w, q.y - s); c.lineTo(x, q.y - s * 0.4); c.lineTo(x + w, q.y - s * 1.5); c.lineTo(x + 2, q.y - s * 0.4); c.lineTo(x + s * 0.6 + w, q.y - s); c.lineTo(x + 3, q.y); c.fill(); }
    // penabur
    for (let b = 0; b < NB; b++) { const u = HD(b); if (u > 0.2) continue; const k = (u - 0.0) / 0.14, d = b % 2 ? -1 : 1, y = d > 0 ? -40 + (H + 0) * k : H + 40 - H * k, x = b * BW + BW / 2; if (y < -150 || y > H + 150) continue; c.save(); c.translate(x, y); c.scale(1, d); c.fillStyle = 'rgba(40,8,4,.35)'; c.fillRect(-28, -30, 74, 150); for (let i = 0; i < 46; i++) { const v = fr(t * 40 + i * 0.381), a = -Math.PI / 2 + ((i % 23) / 22 - 0.5) * 2.7; c.fillStyle = 'rgba(255,250,242,.9)'; c.globalAlpha = 1 - v; c.beginPath(); c.arc(Math.cos(a) * (20 + 80 * v), -36 + Math.sin(a) * (14 + 50 * v), 7 * (1 - v * 0.5), 0, TAU); c.fill(); } c.globalAlpha = 1; c.fillStyle = '#1c1c22'; for (const [a, e] of [[-46, 6], [34, 6], [-46, 76], [34, 76]]) c.fillRect(a, e, 12, 34); c.fillStyle = '#f2b632'; c.fillRect(-36, -28, 72, 92); c.fillStyle = '#fffaf0'; c.fillRect(-27, -19, 54, 74); c.fillStyle = '#d99a18'; c.fillRect(-32, 68, 64, 46); c.fillStyle = '#2c4a5a'; c.fillRect(-25, 92, 50, 15); c.restore(); }
    // ruang kanan
    c.fillStyle = '#f7ecdd'; c.fillRect(NB * BW, 0, W - NB * BW, H); c.fillStyle = '#b5402a'; c.fillRect(NB * BW, 0, 14, H);
    // skala titik: merah ke hijau mengikut masa
    for (let i = 0; i < 7; i++) { const k = i / 6, on = pulse(t, (i + 0.5) / 7, 0.1); c.fillStyle = `hsl(${mix(8, 110, k)},52%,${mix(44, 46, k)}%)`; c.beginPath(); c.arc(1430 + i * 72, 960, 20 + 9 * on, 0, TAU); c.fill(); }
  }} />;
};
