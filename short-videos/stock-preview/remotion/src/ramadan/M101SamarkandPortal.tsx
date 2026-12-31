import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

/** Portal pishtaq Samarkand: ribuan petak jubin terbalik ikut gelombang serong, dari corak kobalt ke corak firus dan balik. */
const S = 14, X0 = 880, Y0 = 118, NU = 61, NV = 60, CU = 30;
const R = mulberry32(9), JIT = Array.from({length: 9000}, () => R());
const A = {bg: '#17398f', a: '#22a7b5', w: '#f3ead2', g: '#e0a63c', d: '#0f2561'};
const B = {bg: '#0f7f8e', a: '#1c3f9c', w: '#fbf3dc', g: '#f0c35a', d: '#0a4c63'};
const archHalf = (v: number) => { // separuh lebar gerbang (petak) pada baris v
  if (v < 15) return -1;
  const k = (v - 15) / 17;
  return k >= 1 ? 17 : 17 * Math.pow(Math.sin((k * Math.PI) / 2), 0.72);
};
const star = (x: number, y: number, p: number) => {
  const a = Math.abs((((x % p) + p) % p) - p / 2 + 0.5), b = Math.abs((((y % p) + p) % p) - p / 2 + 0.5);
  if (a + b < 0.9) return 2;
  if (Math.max(a, b) <= 1.6 || a + b <= 2.6) return 1;
  return Math.max(a, b) >= p / 2 - 0.6 && (a < 1 || b < 1) ? 3 : 0;
};
const tile = (u: number, v: number, c: typeof A): string => {
  const du = Math.abs(u - CU), e = Math.min(CU - du, v);
  if (e < 1) return c.d;
  if (e < 2) return c.w;
  if (e < 10) { const s = star(du + 4, v + 2, 8); return s === 2 ? c.g : s === 1 ? c.a : s === 3 ? c.w : c.bg; }
  if (e < 11) return c.g;
  if (e < 12) return c.w;
  const h = archHalf(v);
  if (du < h + 1.2 && v > 14) return c.w;
  if (du < h + 2.4 && v > 13) return c.a;
  const x = du - 9.5, y = v - 17, r = Math.hypot(x, y), th = Math.atan2(y, x); // sulur spandrel
  if (r < 1.2) return c.g;
  const sp = Math.sin(r * 1.15 - th * 2);
  if (sp > 0.55) return c.a;
  if (sp < -0.86) return c.w;
  return (Math.floor(du * 3 + v * 5) % 11 === 0) ? c.g : c.bg;
};
const minaret = (u: number, v: number, c: typeof A) => {
  const k = (u + v) % 6, q = (u - v + 600) % 6;
  if (v % 20 < 2) return c.w;
  return k === 0 || q === 0 ? c.w : (k === 3 && q === 3) ? c.g : v % 40 < 20 ? c.bg : c.a;
};
const flipT = (t: number, d: number) => { const p = (((t - d) % 1) + 1) % 1, s = (x: number) => { const k = Math.min(1, Math.max(0, x)); return k * k * (3 - 2 * k); }; return s(p / 0.09) - s((p - 0.5) / 0.09); };

const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.setTransform(2, 0, 0, 2, 0, 0);
  let g = c.createLinearGradient(0, 0, 0, 900);
  g.addColorStop(0, '#2b5f8c'); g.addColorStop(0.5, '#8fb6b8'); g.addColorStop(0.85, '#f3d3a2'); g.addColorStop(1, '#f7b987');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  g = c.createRadialGradient(180, 820, 20, 180, 820, 900); g.addColorStop(0, 'rgba(255,240,200,.85)'); g.addColorStop(1, 'rgba(255,220,160,0)');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  // kota jauh
  const dome = (x: number, y: number, r: number, col: string) => { c.fillStyle = col; c.fillRect(x - r * 0.86, y - r * 0.1, r * 1.72, r * 0.8); c.beginPath(); c.moveTo(x - r * 0.86, y); c.bezierCurveTo(x - r * 1.25, y - r * 0.9, x - r * 0.3, y - r * 1.25, x, y - r * 1.75); c.bezierCurveTo(x + r * 0.3, y - r * 1.25, x + r * 1.25, y - r * 0.9, x + r * 0.86, y); c.fill(); };
  c.fillStyle = '#d9b490'; c.fillRect(0, 838, 900, 70); dome(150, 806, 38, '#c9ab94'); dome(330, 812, 30, '#c9ab94'); c.fillRect(60, 730, 16, 150); c.fillRect(236, 700, 18, 180);
  c.fillStyle = '#b58d72'; c.fillRect(420, 806, 460, 100); dome(560, 770, 54, '#6fa3a3'); c.fillStyle = '#b58d72'; c.fillRect(690, 640, 26, 250); c.fillStyle = '#6fa3a3'; c.fillRect(686, 628, 34, 16); dome(790, 800, 34, '#7fa9a4');
  // lantai
  g = c.createLinearGradient(0, 880, 0, H); g.addColorStop(0, '#e2b98a'); g.addColorStop(1, '#8d6249'); c.fillStyle = g; c.fillRect(0, 890, W, 190);
  c.strokeStyle = 'rgba(90,55,40,.28)'; c.lineWidth = 1.6; c.beginPath();
  for (let i = -30; i < 50; i++) { c.moveTo(700 + i * 40, 890); c.lineTo(700 + i * 190, H); }
  for (let i = 0; i < 9; i++) { const y = 890 + i * i * 2.6 + i * 3; c.moveTo(0, y); c.lineTo(W, y); } c.stroke();
  // bayang bangunan ke kanan depan
  g = c.createLinearGradient(0, 940, 0, H); g.addColorStop(0, 'rgba(40,22,40,.6)'); g.addColorStop(1, 'rgba(40,22,40,.08)'); c.fillStyle = g;
  c.beginPath(); c.moveTo(800, 958); c.lineTo(1830, 958); c.lineTo(1920, 1000); c.lineTo(1920, 1080); c.lineTo(1040, 1080); c.fill();
  // sayap sisi
  for (const [x, w] of [[1770, 150], [742, 60]]) { c.fillStyle = '#c4946a'; c.fillRect(x, 560, w, 400); c.fillStyle = 'rgba(80,40,40,.25)'; for (let y = 566; y < 955; y += 12) c.fillRect(x, y, w, 2); }
  c.fillStyle = '#5b3a3f'; for (const y of [610, 790]) { c.beginPath(); c.moveTo(1800, y + 130); c.lineTo(1800, y + 40); c.quadraticCurveTo(1805, y + 10, 1846, y - 8); c.quadraticCurveTo(1888, y + 10, 1892, y + 40); c.lineTo(1892, y + 130); c.fill(); }
  // badan + lekuk iwan
  c.fillStyle = '#e8dcc0'; c.fillRect(X0 - 4, Y0 - 4, NU * S + 8, NV * S + 8);
  const cx = X0 + (CU + 0.5) * S;
  const arch = (k: number, dy: number) => { c.beginPath(); c.moveTo(cx - 17.5 * S * k, Y0 + NV * S); for (let v = 32; v >= 15; v -= 0.5) c.lineTo(cx - (archHalf(v) + 0.5) * S * k, Y0 + v * S + dy); for (let v = 15; v <= 32; v += 0.5) c.lineTo(cx + (archHalf(v) + 0.5) * S * k, Y0 + v * S + dy); c.lineTo(cx + 17.5 * S * k, Y0 + NV * S); c.closePath(); };
  c.save(); arch(1, 0); c.clip();
  g = c.createLinearGradient(cx - 250, 0, cx + 250, 0); g.addColorStop(0, '#14264f'); g.addColorStop(0.6, '#2f5f86'); g.addColorStop(1, '#7ba6a6'); c.fillStyle = g; c.fillRect(X0, Y0, 900, 900);
  for (let r = 0; r < 7; r++) for (let i = -8; i <= 8; i++) { // muqarnas
    const y = Y0 + 17 * S + r * 34, w = 32 + r * 3, x = cx + (i + (r % 2 ? 0.5 : 0)) * w;
    c.fillStyle = `hsl(${200 + (i + r) % 3 * 8} 45% ${26 + r * 3 + i * 1.8}%)`; c.beginPath(); c.moveTo(x - w / 2, y); c.quadraticCurveTo(x - w * 0.4, y + 30, x, y + 44); c.quadraticCurveTo(x + w * 0.4, y + 30, x + w / 2, y); c.fill(); c.strokeStyle = 'rgba(240,220,170,.55)'; c.lineWidth = 1.5; c.stroke();
  }
  c.fillStyle = '#274d78'; c.fillRect(cx - 160, Y0 + 32.5 * S, 320, 420); c.strokeStyle = '#e2b45a'; c.lineWidth = 4; c.strokeRect(cx - 150, Y0 + 33.3 * S, 300, 420);
  const lamp = c.createLinearGradient(0, Y0 + 40 * S, 0, Y0 + 60 * S); lamp.addColorStop(0, '#ffd98a'); lamp.addColorStop(1, '#b4541f');
  c.fillStyle = lamp; c.beginPath(); c.moveTo(cx - 86, 960); c.lineTo(cx - 86, 730); c.quadraticCurveTo(cx - 80, 670, cx, 632); c.quadraticCurveTo(cx + 80, 670, cx + 86, 730); c.lineTo(cx + 86, 960); c.fill(); c.strokeStyle = '#f3ead2'; c.lineWidth = 7; c.stroke();
  c.fillStyle = '#4a2616'; c.fillRect(cx - 78, 742, 74, 220); c.fillRect(cx + 4, 742, 74, 220); c.strokeStyle = '#c98b43'; c.lineWidth = 2; for (const q of [-70, 12]) for (let i = 0; i < 3; i++) { c.strokeRect(cx + q, 752 + i * 68, 58, 58); c.beginPath(); c.moveTo(cx + q + 29, 756 + i * 68); c.lineTo(cx + q + 54, 781 + i * 68); c.lineTo(cx + q + 29, 806 + i * 68); c.lineTo(cx + q + 4, 781 + i * 68); c.closePath(); c.stroke(); }
  g = c.createLinearGradient(cx - 250, 0, cx + 60, 0); g.addColorStop(0, 'rgba(8,10,34,.7)'); g.addColorStop(1, 'rgba(8,10,34,0)'); c.fillStyle = g; c.fillRect(X0, Y0, 900, 900);
  c.restore();
  // petak
  const put = (x: number, y: number, f: number, ca: string, cb: string, j: number, sh: number) => {
    const k = Math.cos(f * Math.PI), w = Math.max(0.6, Math.abs(k) * (S - 1.6)), mid = 1 - Math.abs(k);
    c.fillStyle = k > 0 ? ca : cb; c.fillRect(x + (S - w) / 2, y + 0.8, w, S - 1.6);
    c.fillStyle = `rgba(255,255,255,${0.05 + j * 0.13 + mid * 0.55})`; c.fillRect(x + (S - w) / 2, y + 0.8, w, 2.4 + mid * 8);
    c.fillStyle = `rgba(12,8,40,${sh + j * 0.1})`; c.fillRect(x + (S - w) / 2, y + 0.8, w, S - 1.6);
  };
  for (let v = 0; v < NV; v++) for (let u = 0; u < NU; u++) {
    if (Math.abs(u - CU) <= archHalf(v) - 0.2) continue;
    const j = JIT[v * NU + u];
    put(X0 + u * S, Y0 + v * S, flipT(t, 0.02 + (u + v) / 330 + j * 0.02), tile(u, v, A), tile(u, v, B), j, 0.02 + (u / NU) * 0.16);
  }
  for (const [mx, off] of [[X0 - 74, 0], [X0 + NU * S + 4, 66]]) {
    c.fillStyle = '#e8dcc0'; c.fillRect(mx - 2, 60, 5 * S + 4, 900);
    for (let v = 0; v < 64; v++) for (let u = 0; u < 5; u++) { const j = JIT[(v * 7 + u * 131 + off) % 9000]; put(mx + u * S, 62 + v * S, flipT(t, 0.02 + (u + v + off - 6) / 330 + j * 0.02), minaret(u, v, A), minaret(u, v, B), j, 0.02); }
    g = c.createLinearGradient(mx, 0, mx + 70, 0); g.addColorStop(0, 'rgba(20,10,40,.28)'); g.addColorStop(0.3, 'rgba(255,240,200,.28)'); g.addColorStop(1, 'rgba(15,8,45,.6)'); c.fillStyle = g; c.fillRect(mx - 2, 60, 74, 900);
    c.fillStyle = '#f0e2bf'; c.fillRect(mx - 10, 50, 90, 12); c.fillStyle = '#17398f'; c.fillRect(mx - 5, 34, 80, 16); c.fillStyle = '#e0a63c'; c.fillRect(mx - 10, 28, 90, 7);
  }
  c.fillStyle = '#b8875f'; c.fillRect(780, 956, 1000, 10); c.fillStyle = '#dcb58a'; c.fillRect(770, 964, 1030, 12); c.fillStyle = '#9b6d50'; c.fillRect(760, 974, 1050, 8);
  g = c.createLinearGradient(700, 0, 1900, 300); g.addColorStop(0, 'rgba(255,222,150,.20)'); g.addColorStop(0.5, 'rgba(255,222,150,0)'); g.addColorStop(1, 'rgba(20,10,60,.22)'); c.fillStyle = g; c.fillRect(X0 - 4, Y0 - 4, NU * S + 8, 842);
};
export const M101SamarkandPortal: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => draw(ref.current!.getContext('2d')!, t), [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
