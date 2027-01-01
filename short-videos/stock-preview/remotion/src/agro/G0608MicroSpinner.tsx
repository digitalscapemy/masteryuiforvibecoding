import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; d(c); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />; };
/** Canvas: pemercik mikro berputar, titisan keluar berpilin dengan jejak, bokeh hijau. */
const r = mulberry32(77), CX = 1240, CY = 560;
const BK = R(46, () => ({x: r() * W, y: r() * H, s: 30 + r() * 120, c: ['#7fbf4a', '#2f7d4a', '#c9e07a', '#1f5f4a'][Math.floor(r() * 4)], p: r(), a: 0.05 + r() * 0.12}));
const D = R(620, (i) => ({a: i % 2, p: r(), v: 0.75 + r() * 0.5, e: r(), s: 1.6 + r() * 4.4}));
export const G0608MicroSpinner: React.FC = () => {
  const t = useT();
  return <Cv d={(c) => {
    const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#0a2018'); g.addColorStop(0.5, '#123a26'); g.addColorStop(1, '#071510'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    for (const b of BK) { const x = b.x + 20 * wave(t, 1, b.p), q = c.createRadialGradient(x, b.y, b.s * 0.1, x, b.y, b.s); q.addColorStop(0, b.c); q.addColorStop(0.85, b.c); q.addColorStop(1, b.c + '00'); c.globalAlpha = b.a * (0.8 + 0.2 * wave(t, 2, b.p)); c.fillStyle = q; c.beginPath(); c.arc(x, b.y, b.s, 0, TAU); c.fill(); }
    c.globalAlpha = 1; const gl = c.createRadialGradient(CX, CY, 10, CX, CY, 620); gl.addColorStop(0, 'rgba(205,245,210,.4)'); gl.addColorStop(1, 'rgba(120,200,140,0)'); c.fillStyle = gl; c.fillRect(0, 0, W, H);
    // tanah + mulsa
    c.fillStyle = '#0b1a10'; c.beginPath(); c.moveTo(0, 940); for (let x = 0; x <= W; x += 24) c.lineTo(x, 930 + 14 * Math.sin(x / 70) + 8 * Math.sin(x / 23)); c.lineTo(W, H); c.lineTo(0, H); c.fill();
    c.strokeStyle = '#2f6b35'; c.lineCap = 'round'; for (let i = 0; i < 90; i++) { const x = (i * 83) % W, h = 24 + ((i * 29) % 60), s = 6 * wave(t, 2, i * 0.07); c.lineWidth = 4; c.globalAlpha = 0.8; c.beginPath(); c.moveTo(x, 950); c.quadraticCurveTo(x + s, 950 - h * 0.6, x + s * 2 + ((i % 5) - 2) * 7, 950 - h); c.stroke(); }
    c.globalAlpha = 1;
    // tiang + badan
    const post = c.createLinearGradient(CX - 16, 0, CX + 16, 0); post.addColorStop(0, '#16261f'); post.addColorStop(0.35, '#7c9a8c'); post.addColorStop(1, '#101c17'); c.fillStyle = post; c.fillRect(CX - 11, CY + 62, 22, 420);
    const rot = t * 20; // pusingan rotor
    const pos = (d: typeof D[0], u: number) => { const an = TAU * (rot - u * 0.9 + d.a / 2 + d.e * 0.035), ra = 40 + 1010 * u * d.v, x = CX + Math.cos(an) * ra, z = Math.sin(an), y = CY - 26 + z * ra * 0.3 - 150 * u * d.v + 560 * u * u * (0.75 + 0.3 * d.e); return [x, y, z]; };
    const draw = (front: boolean) => { for (const d of D) { const u = fr(t * 6 + d.p), p = pos(d, u); if ((p[2] > 0) !== front) continue; const q = pos(d, Math.max(0, u - 0.012)), z = 1 + 0.45 * p[2]; c.globalAlpha = Math.min(1, u * 14) * (1 - u) ** 0.7; c.strokeStyle = d.e > 0.5 ? '#ffffff' : '#bfeedd'; c.lineWidth = d.s * z * 0.85; c.beginPath(); c.moveTo(q[0], q[1]); c.lineTo(p[0], p[1]); c.stroke(); if (d.s > 3.6) { c.fillStyle = '#fff'; c.beginPath(); c.arc(p[0], p[1], d.s * z, 0, TAU); c.fill(); } } c.globalAlpha = 1; };
    draw(false);
    const body = c.createLinearGradient(CX - 60, 0, CX + 60, 0); body.addColorStop(0, '#0f5f8a'); body.addColorStop(0.35, '#6fd0f4'); body.addColorStop(1, '#0b3f60');
    c.fillStyle = body; c.beginPath(); c.moveTo(CX - 30, CY + 70); c.lineTo(CX - 44, CY + 30); c.lineTo(CX + 44, CY + 30); c.lineTo(CX + 30, CY + 70); c.fill(); c.fillRect(CX - 26, CY + 66, 52, 26);
    c.strokeStyle = body; c.lineWidth = 12; c.beginPath(); c.moveTo(CX - 40, CY + 36); c.bezierCurveTo(CX - 92, CY + 10, CX - 86, CY - 76, CX - 16, CY - 88); c.moveTo(CX + 40, CY + 36); c.bezierCurveTo(CX + 92, CY + 10, CX + 86, CY - 76, CX + 16, CY - 88); c.stroke(); c.fillRect(CX - 24, CY - 102, 48, 24);
    // jet lurus + rotor kabur
    const jt = c.createLinearGradient(CX - 8, 0, CX + 8, 0); jt.addColorStop(0, 'rgba(200,240,255,.5)'); jt.addColorStop(0.5, '#fff'); jt.addColorStop(1, 'rgba(200,240,255,.5)'); c.fillStyle = jt; c.fillRect(CX - 6, CY - 26, 12, 58);
    for (let k = 0; k < 7; k++) { const a = TAU * (rot - k * 0.02), w = 74; c.globalAlpha = 0.95 - k * 0.13; c.strokeStyle = k ? '#ff9a4a' : '#ff7a2a'; c.lineWidth = 15 - k; c.beginPath(); c.moveTo(CX - Math.cos(a) * w, CY - 30 - Math.sin(a) * w * 0.3); c.quadraticCurveTo(CX - Math.cos(a + 0.5) * 26, CY - 38, CX, CY - 40); c.quadraticCurveTo(CX + Math.cos(a + 0.5) * 26, CY - 38, CX + Math.cos(a) * w, CY - 30 + Math.sin(a) * w * 0.3); c.stroke(); }
    c.globalAlpha = 1; c.fillStyle = '#ffd0a8'; c.beginPath(); c.ellipse(CX, CY - 46, 15, 8, 0, 0, TAU); c.fill(); c.fillStyle = '#ff7a2a'; c.fillRect(CX - 7, CY - 84, 14, 40);
    draw(true);
    const v = c.createLinearGradient(0, 0, 800, 0); v.addColorStop(0, 'rgba(4,14,9,.65)'); v.addColorStop(1, 'rgba(4,14,9,0)'); c.fillStyle = v; c.fillRect(0, 0, 800, H);
  }} />;
};
