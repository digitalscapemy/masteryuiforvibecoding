import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT} from '../lib';

const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** barisan buku turun naik seperti equaliser; buku melonjak. Teknik: bauhaus. */
const CL = ['#d62f25', '#f4c20f', '#1f4fa3', '#17171a', '#f6f0e1'];
const BG = (c: any) => { fill(c, '#f1e7cf'); circ(c, 1560, 260, 170, '#d62f25'); c.fillStyle = '#1f4fa3'; c.fillRect(1640, 0, 110, 260); poly(c, [[130, 120], [430, 120], [130, 420]], '#f4c20f'); c.fillStyle = '#17171a'; c.fillRect(0, 150, 60, 10); for (let i = 0; i < 5; i++) arc(c, 760, 110, 40 + i * 28, 0, Math.PI, '#17171a', 7); c.fillStyle = '#17171a'; c.fillRect(0, 930, W, 26); c.fillStyle = '#e2d3ae'; c.fillRect(0, 956, W, 130); };
const DR = (c: any, t: number) => {
  let x = 90, i = 0; const r = mulberry32(13); while (x < 1800) { const w = 54 + r() * 62, b = 250 + r() * 120, k = (r() * 5) | 0, st = (r() * 5) | 0, m = 1 + ((r() * 3) | 0), ph = r(), e = Math.sin(((x - 90) / 1710) * Math.PI), a = (0.5 + 0.5 * Math.sin(TAU * (m * 2 * t + ph))) * (0.55 + 0.45 * Math.sin(TAU * (t - x / 1900))), h = b + 230 * e * Math.max(0, a), y = 930 - h, f = CL[k], g = CL[(k + 1 + st) % 5 === k ? (k + 2) % 5 : (k + 1 + st) % 5], g2 = k === 4 ? '#17171a' : '#f6f0e1';
    c.fillStyle = f; c.fillRect(x, y, w - 6, h); if (st === 0) { c.fillStyle = g; c.fillRect(x, y + 40, w - 6, 60); c.fillRect(x, 930 - 70, w - 6, 24); } else if (st === 1) { circ(c, x + w / 2 - 3, y + 70, w * 0.32, g); c.fillStyle = g2; for (let q = 0; q < 3; q++) c.fillRect(x + 12, 930 - 100 + q * 22, w - 30, 9); } else if (st === 2) { poly(c, [[x, y + 30], [x + w - 6, y + 30], [x, y + 30 + w * 1.4]], g); c.fillStyle = g2; c.fillRect(x + w / 2 - 8, y + 190, 10, h - 260); } else if (st === 3) { c.fillStyle = g; c.fillRect(x, y, (w - 6) / 2, h); circ(c, x + w / 2 - 3, 930 - 80, w * 0.24, g2); } else { for (let q = 0; q < 6; q++) { c.fillStyle = g2; c.fillRect(x + 10, y + 34 + q * 26, w - 26, 10); } }
    const pk = b + 230 * e + 26; c.fillStyle = '#17171a'; c.fillRect(x + 4, 930 - pk * 0.5 - h * 0.5 - 26, w - 14, 9); x += w; i++; }
};
export const Z0435BookEqualizer: React.FC = () => <Scene bg={BG} draw={DR} />;
