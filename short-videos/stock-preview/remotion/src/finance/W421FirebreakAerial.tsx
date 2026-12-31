import React, {useEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Udara menegak: api hutan menjilat dan berhenti di jalur pemisah; hutan hijau di sebelah kanan selamat. */
type Tr = {x: number; y: number; r: number; k: number; p: number};
const edge = (y: number) => 900 + 70 * Math.sin(y / 210) + 34 * Math.sin(y / 88 + 1);
const TREES: Tr[] = (() => { const r = mulberry32(17), o: Tr[] = []; for (let y = -20; y < H + 40; y += 38) for (let x = -20; x < W + 40; x += 42) { const X = x + r() * 30 - 15, Y = y + r() * 28 - 14, e = edge(Y); if (X > e - 26 && X < e + 170) continue; o.push({x: X, y: Y, r: 22 + r() * 15, k: r(), p: r()}); } return o; })();
const FL = (() => { const r = mulberry32(5); return Array.from({length: 300}, () => { const y = r() * 1120 - 20; return {y, d: r() ** 1.6 * 400, p: r(), s: 16 + r() * 34, k: r() > 0.5 ? 5 : 4}; }); })();
const SM = (() => { const r = mulberry32(6); return Array.from({length: 44}, () => ({y: r() * 1100, p: r(), s: 60 + r() * 110, d: r() * 300})); })();
const star = (c: CanvasRenderingContext2D, x: number, y: number, r: number, n: number, a: number, k = 0.72) => { c.beginPath(); for (let i = 0; i < n * 2; i++) { const q = i % 2 ? r * k : r, b = a + (i / (n * 2)) * TAU; c.lineTo(x + Math.cos(b) * q, y + Math.sin(b) * q); } c.closePath(); };
export const W421FirebreakAerial: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current; if (!cv) return; const c = cv.getContext('2d', {willReadFrequently: true}); if (!c) return;
    const S = cv.width / W; c.setTransform(S, 0, 0, S, 0, 0);
    const g = c.createLinearGradient(0, 0, W, 0); g.addColorStop(0, '#1b1412'); g.addColorStop(0.4, '#3b1d12'); g.addColorStop(0.5, '#3c4a26'); g.addColorStop(1, '#1f4a30'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    // jalur tanah
    c.beginPath(); for (let y = -10; y <= H + 10; y += 20) c.lineTo(edge(y) - 14, y); for (let y = H + 10; y >= -10; y -= 20) c.lineTo(edge(y) + 156, y); c.closePath(); c.fillStyle = '#b98a58'; c.fill();
    c.lineWidth = 3; for (let i = 0; i < 7; i++) { c.beginPath(); for (let y = -10; y <= H + 10; y += 20) c.lineTo(edge(y) + 8 + i * 21 + Math.sin(y / 30 + i) * 2, y); c.strokeStyle = i % 2 ? '#9a6d42' : '#d5aa76'; c.globalAlpha = 0.65; c.stroke(); } c.globalAlpha = 1;
    // pokok
    for (const q of TREES) {
      const e = edge(q.y), burnt = q.x < e, near = burnt ? (e - q.x) / 420 : 9, x = q.x + (burnt ? 0 : wave(t, 2, q.p) * 1.6), rot = q.p * 6;
      c.fillStyle = 'rgba(8,14,10,.42)'; star(c, x + 9, q.y + 11, q.r, 8, rot); c.fill();
      if (burnt) { c.fillStyle = near < 1 ? (q.k > 0.5 ? '#5a2513' : '#41180f') : q.k > 0.5 ? '#2b2322' : '#1d1817'; star(c, x, q.y, q.r * 0.82, 7, rot, 0.45); c.fill(); if (near < 1.3 && q.k > 0.35) { const h = 0.5 + 0.5 * wave(t, 3, q.p); c.fillStyle = `rgba(255,${100 + 70 * h},30,${0.25 + 0.45 * h})`; star(c, x, q.y, q.r * 0.42, 6, rot, 0.5); c.fill(); } }
      else { const gl = Math.max(0, 1 - (q.x - e - 170) / 260); c.fillStyle = ['#1f5b36', '#2a6d3d', '#357c42', '#1a4d33'][Math.floor(q.k * 4)]; star(c, x, q.y, q.r, 9, rot, 0.76); c.fill(); c.fillStyle = `rgb(${70 + 120 * gl},${140 + 10 * gl},${78 - 20 * gl})`; star(c, x - 4, q.y - 4, q.r * 0.66, 9, rot + 0.3, 0.74); c.fill(); c.fillStyle = `rgb(${120 + 125 * gl},${180},${98})`; star(c, x - 6, q.y - 6, q.r * 0.3, 7, rot, 0.7); c.fill(); }
    }
    // cahaya api
    const gl = c.createLinearGradient(460, 0, 1130, 0); const f = 0.85 + 0.15 * wave(t, 5); gl.addColorStop(0, 'rgba(255,90,10,0)'); gl.addColorStop(0.6, `rgba(255,120,20,${0.5 * f})`); gl.addColorStop(0.75, `rgba(255,150,40,${0.3 * f})`); gl.addColorStop(1, 'rgba(255,150,40,0)'); c.fillStyle = gl; c.fillRect(460, 0, 670, H);
    // lidah api
    for (const [cl, sc] of [['#d9330f', 1.25], ['#ff7a1a', 0.95], ['#ffd34a', 0.55], ['#fff6c8', 0.25]] as const) { c.fillStyle = cl; for (const q of FL) { const u = (t * q.k + q.p) % 1, e = edge(q.y) - 26 - q.d * 0.62, L = q.s * sc * (1.3 + 1.6 * Math.sin(Math.PI * u)), x = e - 20 + u * 34, y = q.y - u * 14, w = q.s * 0.5 * sc * Math.sin(Math.PI * Math.min(1, u * 1.1 + 0.08)); if (w < 0.6) continue; c.beginPath(); c.moveTo(x - w, y); c.quadraticCurveTo(x - w * 0.5, y - w * 1.5, x + L * 0.5, y - w * 0.3 + wave(t, q.k, q.p) * 5); c.lineTo(Math.min(x + L, edge(q.y) + 16), y + wave(t, q.k, q.p + 0.3) * 8); c.quadraticCurveTo(x + L * 0.2, y + w * 0.9, x - w * 0.2, y + w); c.closePath(); c.fill(); } }
    // asap ke kiri
    for (const s of SM) { const u = (t + s.p) % 1, x = edge(s.y) - 120 - s.d - u * 520, y = s.y + wave(t, 1, s.p) * 30, r = s.s * (0.6 + u * 1.2), a = 0.34 * Math.sin(Math.PI * u); const q = c.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${96 - 40 * u},${76 - 24 * u},70,${a})`); q.addColorStop(1, 'rgba(70,60,60,0)'); c.fillStyle = q; c.fillRect(x - r, y - r, r * 2, r * 2); }
    // percikan
    for (let i = 0; i < 60; i++) { const u = (t * 2 + i * 0.137) % 1, y = (i * 173) % 1080, x = edge(y) - 40 - ((i * 53) % 260) + u * 90 * (i % 3 === 0 ? 1.3 : -1.6); c.fillStyle = `rgba(255,220,120,${Math.sin(Math.PI * u)})`; c.beginPath(); c.arc(x, y + 24 * wave(t, 2, i * 0.1), 2 + (i % 3), 0, TAU); c.fill(); }
    // jentolak kuning kecil pada jalur
    const dy = 540 + 170 * wave(t, 1), e = edge(dy) + 72, an = Math.atan2(20, edge(dy + 10) - edge(dy - 10)), dir = Math.cos(TAU * t) >= 0 ? 0 : 0; c.save(); c.translate(e, dy); c.rotate(an + dir); c.fillStyle = 'rgba(40,20,10,.4)'; c.fillRect(-34, -20, 84, 54); c.fillStyle = '#2b2622'; c.fillRect(-36, -30, 70, 13); c.fillRect(-36, 17, 70, 13); c.fillStyle = '#efb21d'; c.fillRect(-32, -19, 62, 38); c.fillStyle = '#c98a10'; c.fillRect(-32, -19, 26, 38); c.fillStyle = '#263b46'; c.fillRect(-20, -12, 26, 24); c.fillStyle = '#ffd766'; c.fillRect(40, -36, 12, 72); c.fillStyle = '#c98a10'; c.fillRect(28, -14, 14, 6); c.fillRect(28, 8, 14, 6); c.restore();
  }, [t]);
  return <AbsoluteFill style={{background: '#1f3a2a'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
