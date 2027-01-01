import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Sapuan cat minyak tebal pada kanvas: bukit Tuscany, cypress, ladang anggur, bayang awan dan belon panas. */
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); c.save(); d(c); c.restore(); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />; };
const hill = (k: number, x: number) => [610, 690, 800, 930][k] + [34, 46, 40, 30][k] * Math.sin(x / [300, 380, 460, 520][k] + k * 1.7) + 14 * Math.sin(x / 130 + k);
const fairX = (y: number) => 1010 + 210 * Math.sin((y - 640) / 105), fairW = (y: number) => 22 + (y - 640) * 0.42;
type S = [number, number, number, number, number, string, number];
const ST: S[] = (() => { const r = mulberry32(77), o: S[] = [], pk = (c: string[]) => c[Math.floor(r() * c.length)];
  for (let y = 0; y < 620; y += 15) for (let x = -20; x < W; x += 52) { const v = y / 620; o.push([x + r() * 40, y + r() * 14, 60 + r() * 50, 15, 0.1 * Math.sin(x / 200 + y / 90), pk(v < 0.3 ? ['#5b93b8', '#6da3c2', '#7fb0c8', '#5187b0'] : v < 0.65 ? ['#9dc0c6', '#bccfc4', '#d8d6b8', '#a8c6c8'] : ['#f3d79c', '#f6c987', '#efdfb4', '#f2b877']), 0]); }
  for (let k = 0; k < 4; k++) for (let i = 0; i < [700, 900, 1100, 1200][k]; i++) { const x = r() * W, b = hill(k, x), y = b + r() * 190, d = (hill(k, x + 20) - b) / 20, f = Math.abs(x - fairX(y)) < fairW(y) && y > 648; const row = Math.floor((x * 0.9 + y * (k % 2 ? 1.3 : -1.1)) / (26 + k * 9)) % 2; o.push([x, y, 34 + k * 10 + r() * 20, 9 + k * 2.5, Math.atan(d), f ? pk(['#8fbf52', '#a8cf62', '#79ab48', '#b9da74']) : k === 1 || k === 3 ? (row ? pk(['#5f7d34', '#6f8c3a', '#547030']) : pk(['#c9a24c', '#d9b45c', '#b98d40'])) : pk([['#a9a862', '#c2b86a', '#8f9a58', '#d3c27a'], [], ['#d8b04e', '#c89a3e', '#e6c668', '#a98a3a']][k] || []), 1]); }
  return o; })();
const CY = A(17, (i) => { const r = mulberry32(i + 5), k = [0, 0, 0, 0, 1, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3][i], x = [210, 250, 1290, 1330, 360, 410, 460, 1500, 1560, 120, 180, 1690, 1760, 280, 370, 1590, 1840][i]; return {x, y: hill(k, x) + 14, h: [90, 150, 220, 330][k] * (0.85 + r() * 0.3), r: i}; });

export const P0032CypressHills: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#d9b25e'}}>
      <Cv d={(c) => {
        const br = (x: number, y: number, l: number, w: number, a: number, col: string) => { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = col; c.beginPath(); c.ellipse(0, 0, l / 2, w / 2, 0, 0, TAU); c.fill(); c.fillStyle = 'rgba(255,250,220,0.2)'; c.fillRect(-l * 0.36, -w * 0.3, l * 0.7, 1.8); c.fillStyle = 'rgba(40,30,10,0.14)'; c.fillRect(-l * 0.34, w * 0.2, l * 0.66, 1.8); c.restore(); };
        c.fillStyle = '#e8cf95'; c.fillRect(0, 0, W, H); let m = 0;
        for (const [x, y, l, w, a, col, g] of ST) { if (g && !m) { m = 1; c.fillStyle = '#b79a4c'; c.beginPath(); c.moveTo(0, H); for (let q = 0; q <= W; q += 30) c.lineTo(q, hill(0, q) + 6); c.lineTo(W, H); c.fill(); const s = c.createRadialGradient(420, 470, 10, 420, 470, 210); s.addColorStop(0, 'rgba(255,246,210,1)'); s.addColorStop(0.35, 'rgba(255,236,170,0.8)'); s.addColorStop(1, 'rgba(255,220,140,0)'); c.fillStyle = s; c.fillRect(200, 250, 440, 330); } br(x, y, l, w, a + (g ? 0 : 0.04 * Math.sin(TAU * (t + x / 700))), col); }
        for (const p of [0, 0.5]) { const x = fr(t + p) * 2900 - 490; const g = c.createRadialGradient(0, 0, 10, 0, 0, 1); void g; c.fillStyle = 'rgba(46,62,40,0.055)'; for (let i = 0; i < 9; i++) { c.beginPath(); c.ellipse(x, 830, 470 - i * 38, 120 - i * 10, -0.08, 0, TAU); c.fill(); } }
        { const x = 1400, y = hill(0, 1400) - 4; c.fillStyle = '#e0a676'; c.fillRect(x - 60, y - 54, 120, 60); c.fillStyle = '#c98a5e'; c.fillRect(x + 20, y - 54, 40, 60); c.fillStyle = '#e9b98c'; c.fillRect(x - 96, y - 92, 44, 98); c.fillStyle = '#a8492e'; c.beginPath(); c.moveTo(x - 66, y - 52); c.lineTo(x - 40, y - 76); c.lineTo(x + 44, y - 76); c.lineTo(x + 70, y - 52); c.fill(); c.beginPath(); c.moveTo(x - 104, y - 90); c.lineTo(x - 74, y - 116); c.lineTo(x - 44, y - 90); c.fill(); c.fillStyle = '#5b3a2c'; for (const q of [-40, -10, 32]) c.fillRect(x + q, y - 38, 13, 20); c.fillRect(x - 81, y - 74, 12, 18); }
        for (const q of CY) { const r = mulberry32(q.r * 7 + 1), n = Math.round(q.h * 0.75), sw = 0.02 * Math.sin(TAU * (t + q.r * 0.13)); c.fillStyle = 'rgba(40,50,20,0.28)'; c.beginPath(); c.ellipse(q.x + q.h * 0.35, q.y + 4, q.h * 0.4, q.h * 0.035, 0.03, 0, TAU); c.fill(); for (let i = 0; i < n; i++) { const u = r(), w = q.h * 0.135 * Math.pow(Math.sin(Math.PI * Math.min(1, 0.1 + 0.9 * (1 - u) * 0.94 + 0.02)), 0.7), x = (r() - 0.5) * 2 * w, yy = -u * q.h; br(q.x + x + sw * -yy, q.y + yy, q.h * 0.13, q.h * 0.035 + 2, 1.5 + x * 0.012, x < -w * 0.2 ? ['#5f8040', '#789850', '#4c7038'][i % 3] : ['#2c4a2a', '#38582f', '#24402a'][i % 3]); } }
        { const x = fairX(672), y = 674; c.fillStyle = '#c9e48a'; c.beginPath(); c.ellipse(x, y, 62, 11, 0, 0, TAU); c.fill(); c.strokeStyle = '#fffbe8'; c.lineWidth = 6; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - 128); c.stroke(); for (let i = 0; i < 9; i++) for (let j = 0; j < 4; j++) { const u = i / 8; br(x + 6 + u * 66, y - 120 + j * 11 + 7 * u * Math.sin(TAU * (2 * t - u)), 17, 13, 0.2 * Math.cos(TAU * (2 * t - u)), ['#c9372a', '#dd4f35', '#b02a24'][(i + j) % 3]); } }
        { const x = fr(t + 0.3) * 2300 - 190, y = 250 + 26 * Math.sin(TAU * t); for (let i = 0; i < 11; i++) { const a = (i / 10 - 0.5) * 2; c.fillStyle = ['#d9532f', '#f2c14e', '#2f7f86'][i % 3]; c.beginPath(); c.moveTo(x + a * 12, y + 104); c.bezierCurveTo(x + a * 92, y + 50, x + a * 100, y - 90, x, y - 92); c.bezierCurveTo(x + (a + 0.2) * 100, y - 90, x + (a + 0.2) * 92, y + 50, x + (a + 0.2) * 12, y + 104); c.fill(); } for (let i = 0; i < 24; i++) br(x - 46 + (i * 17) % 60, y - 60 + ((i * 29) % 110), 26, 7, 1.2, 'rgba(255,246,214,0.2)'); c.strokeStyle = '#5b3a2c'; c.lineWidth = 2.5; for (const q of [-12, 12]) { c.beginPath(); c.moveTo(x + q, y + 104); c.lineTo(x + q * 0.9, y + 134); c.stroke(); } c.fillStyle = '#8a5a34'; c.fillRect(x - 14, y + 132, 28, 22); }
      }} />
    </AbsoluteFill>
  );
};
