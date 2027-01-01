import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; d(c); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />; };
/** Canvas mozek batu: dinding dua lengkung hati; aras pasang turun naik membasahi batu; buih merayap. */
const r = mulberry32(42); const WALL: [number, number, number, number, number][] = []; const ln = (f: (u: number) => number[], n: number) => { for (let i = 0; i < n; i++) { const u = i / n, p = f(u), q = f(u + 0.002), l = Math.hypot(q[0] - p[0], q[1] - p[1]), nx = -(q[1] - p[1]) / l, ny = (q[0] - p[0]) / l; for (let k = -2; k <= 2; k++) WALL.push([p[0] + nx * k * 15 + (r() - 0.5) * 7, p[1] + ny * k * 15 + (r() - 0.5) * 7, 8 + r() * 7, r(), Math.abs(k)]); } };
ln((u) => { const a = Math.PI + 0.16 + u * (TAU - 0.5); return [720 + 19.5 * 16 * Math.sin(a) ** 3, 390 - 19.5 * (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a))]; }, 250); ln((u) => [770 - 420 * u * u - 60 * u, 740 + 360 * u - 60 * Math.sin(u * 3.14)], 70);
const TS = R(5200, () => { const x = r() * W, y = r() * H; return [x, y, 9 + r() * 8, r(), Math.sin(x / 190 + y / 260) * 0.3 + Math.sin(x / 90 - y / 150) * 0.16 + r() * 0.25]; });
export const G0742StoneTidalWeir: React.FC = () => {
  const t = useT();
  const td = 0.5 - 0.5 * Math.cos(TAU * t);
  return <Cv d={(c) => {
    c.fillStyle = '#0d6f7c'; c.fillRect(0, 0, W, H);
    for (const s of TS) { const d = Math.hypot((s[0] - 720) / 600, (s[1] - 400) / 420), dp = Math.min(1, Math.max(0, d * 0.8 - 0.35 + s[4])) , w = 0.5 + 0.5 * Math.sin(TAU * (d * 2.2 - 3 * t + s[3] * 0.15) + s[4] * 5), e = dp + 0.16 * td; const A = e < 0.35 ? [mix(226, 110, e / 0.35), mix(214, 216, e / 0.35), mix(164, 200, e / 0.35)] : [mix(110, 10, (e - 0.35) / 0.8), mix(216, 96, (e - 0.35) / 0.8), mix(200, 132, (e - 0.35) / 0.8)]; const k = 0.86 + 0.16 * s[3] + 0.16 * w * (e > 0.2 ? 1 : 0.3); c.fillStyle = `rgb(${A.map((v) => Math.max(0, Math.min(255, Math.round(v * k)))).join(',')})`; c.beginPath(); c.ellipse(s[0], s[1], s[2], s[2] * 0.76, s[3] * 6.28, 0, TAU); c.fill(); if (w > 0.93 && e > 0.4) { c.fillStyle = 'rgba(240,255,250,.75)'; c.beginPath(); c.ellipse(s[0], s[1], s[2] * 0.8, s[2] * 0.5, s[3] * 6.28, 0, TAU); c.fill(); } }
    for (const s of WALL) { c.fillStyle = 'rgba(4,40,50,.5)'; c.beginPath(); c.arc(s[0] + 7, s[1] + 9, s[2] + 3, 0, TAU); c.fill(); }
    for (const s of WALL) { const f = 0.5 + 0.5 * Math.sin(TAU * (4 * t + s[3])); if (s[4] === 2) { c.fillStyle = `rgba(245,255,252,${0.25 + 0.5 * f * td})`; c.beginPath(); c.arc(s[0], s[1], s[2] + 6 + 3 * f, 0, TAU); c.fill(); } }
    for (const s of WALL) { const wet = Math.max(0, Math.min(1, td * 1.6 - (2 - s[4]) * 0.35)), l = mix(64 + 62 * s[3], 30 + 30 * s[3], wet); c.fillStyle = `rgb(${Math.round(l)},${Math.round(l * 1.02 + wet * 16)},${Math.round(l * 1.08 + wet * 24)})`; c.beginPath(); for (let k = 0; k < 7; k++) { const a = k * 0.898 + s[3] * 9, q = s[2] * (0.86 + 0.2 * Math.sin(k * 3.1 + s[3] * 20)); k ? c.lineTo(s[0] + Math.cos(a) * q, s[1] + Math.sin(a) * q) : c.moveTo(s[0] + Math.cos(a) * q, s[1] + Math.sin(a) * q); } c.closePath(); c.fill(); c.fillStyle = `rgba(255,255,255,${0.12 + 0.3 * wet * f0(s[3], t)})`; c.beginPath(); c.arc(s[0] - s[2] * 0.3, s[1] - s[2] * 0.3, s[2] * 0.33, 0, TAU); c.fill(); }
    for (let i = 0; i < 26; i++) { const b = i % 2, cx = b ? 860 : 580, a = TAU * ((b ? 1 : -1) * t + i / 26), q = 50 + (i % 5) * 17, x = cx + Math.cos(a) * q, y = 320 + Math.sin(a) * q * 0.9, h = Math.atan2(Math.cos(a) * 0.9 * (b ? 1 : -1), -Math.sin(a) * (b ? 1 : -1)); c.save(); c.translate(x, y); c.rotate(h); c.fillStyle = 'rgba(0,70,80,.35)'; c.beginPath(); c.ellipse(6, 12, 15, 5, 0, 0, TAU); c.fill(); c.fillStyle = i % 3 ? '#ff9a4a' : '#fff3d6'; c.beginPath(); c.ellipse(0, 0, 16, 6, 0, 0, TAU); c.fill(); c.beginPath(); c.moveTo(-12, 0); c.lineTo(-25, -7 + 5 * Math.sin(TAU * (12 * t + i * 0.3))); c.lineTo(-25, 7 + 5 * Math.sin(TAU * (12 * t + i * 0.3))); c.fill(); c.restore(); }
  }} />;
};
const f0 = (p: number, t: number) => 0.5 + 0.5 * Math.sin(TAU * (3 * t + p));
