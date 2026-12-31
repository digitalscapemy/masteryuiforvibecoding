import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Sulaman laici dalam gelang kayu: jarum menjahit, jahitan muncul satu demi satu lalu dibuka semula. Ruang teks kiri/kanan. */
type S = {a: [number, number]; b: [number, number]; c: string; w: number};
const CX = 1180, CY = 540, R = 440;
const ST: S[] = (() => {
  const r = mulberry32(3), o: S[] = [], pick = (c: string[]) => c[Math.floor(r() * c.length)];
  const line = (pts: number[][], c: string[], w: number) => { for (let i = 0; i < pts.length - 1; i++) { const [x, y] = pts[i], [u, v] = pts[i + 1], n = Math.max(1, Math.round(Math.hypot(u - x, v - y) / 15)); for (let k = 0; k < n; k++) for (const q of [-1, 0, 1]) o.push({a: [x + ((u - x) * k) / n + q * 3.4, y + ((v - y) * k) / n + q * 3], b: [x + ((u - x) * (k + 1.35)) / n + q * 3.4, y + ((v - y) * (k + 1.35)) / n + q * 3], c: pick(c), w}); } };
  const leaf = (x: number, y: number, a: number, L: number, B: number, c1: string[], c2: string[]) => { const ca = Math.cos(a), sa = Math.sin(a), p = (u: number, v: number): [number, number] => [x + ca * u - sa * v, y + sa * u + ca * v]; for (const sd of [-1, 1]) for (let u = 6; u < L; u += 5.2) { const h = Math.sin(Math.PI * Math.pow(u / L, 0.8)) * B; if (h < 3) continue; o.push({a: p(u - 10, 0), b: p(Math.min(L, u + h * 0.5), sd * h), c: pick(sd < 0 ? c1 : c2), w: 5.4}); } line([p(0, 0), p(L * 0.5, 0), p(L * 0.96, 0)], ['#e6efae', '#d2e08a'], 3.6); };
  const fruit = (x: number, y: number, q: number, pal: string[][]) => { for (let j = 0; j < 11; j++) { const d = q * (1 - j / 11), n = Math.max(3, Math.round((TAU * d) / 14)); for (let i = 0; i < n; i++) { const a = ((i + (j % 2) * 0.5) / n) * TAU, l = 15, sh = (Math.cos(a) * 0.55 + Math.sin(a) * 0.7) * (d / q), c = sh > 0.32 ? pal[2] : sh < -0.38 ? pal[0] : pal[1]; const m: [number, number] = [x + Math.cos(a) * d, y + Math.sin(a) * d * 1.04]; o.push({a: [m[0] + Math.cos(a) * l * 0.5, m[1] + Math.sin(a) * l * 0.5], b: [m[0] - Math.cos(a) * l * 0.7, m[1] - Math.sin(a) * l * 0.7], c: pick(c), w: 6.4}); } } };
  const RED = [['#ff9a94', '#ff8580'], ['#e8485a', '#dc3850', '#f05a62'], ['#a81c40', '#92163a']], PNK = [['#ffc2b0', '#ffab9c'], ['#f26d6b', '#e85a62'], ['#c03048', '#ac2844']];
  line([[900, 250], [1010, 232], [1130, 250], [1260, 300], [1390, 300], [1480, 270]], ['#8a5f3c', '#6f4a2e', '#a67a50'], 6.4);
  line([[1130, 250], [1120, 330], [1080, 410]], ['#7b8a48', '#8a5f3c'], 4.6); line([[1150, 255], [1170, 400], [1190, 520]], ['#7b8a48', '#8a5f3c'], 4.6); line([[1260, 300], [1280, 370], [1310, 420]], ['#7b8a48', '#8a5f3c'], 4.6); line([[1180, 440], [1110, 520], [1070, 600]], ['#7b8a48'], 4.6); line([[1190, 470], [1260, 560], [1300, 620]], ['#7b8a48'], 4.6);
  const G1 = ['#4d9a5c', '#5bab66', '#408a52'], G2 = ['#2b6b48', '#347a50', '#235c40'], G3 = ['#8fbf5c', '#a2cd68'], G4 = ['#5b9a4a', '#6aa852'];
  leaf(1010, 236, 2.62, 200, 48, G1, G2); leaf(1060, 240, 1.95, 190, 44, G3, G4); leaf(1330, 300, 0.75, 230, 52, G1, G2); leaf(1420, 296, -0.2, 160, 40, G3, G4); leaf(1210, 280, -1.05, 150, 42, G1, G2); leaf(1090, 246, -2.1, 120, 36, G3, G4);
  fruit(1060, 470, 82, PNK); fruit(1322, 480, 80, RED); fruit(1190, 580, 90, RED); fruit(1060, 676, 84, RED); fruit(1306, 690, 86, PNK); fruit(1182, 776, 82, PNK);
  // laici terkopek
  return o;
})();
const sm = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };

export const F125LycheeStitch: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d')!; g.setTransform(2, 0, 0, 2, 0, 0); g.lineCap = 'round';
    const bg = g.createLinearGradient(0, 0, W, H); bg.addColorStop(0, '#9fc3bd'); bg.addColorStop(1, '#6b9a98'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    const r = mulberry32(9); for (let i = 0; i < 260; i++) { g.strokeStyle = r() > 0.5 ? 'rgba(255,255,255,.07)' : 'rgba(20,60,60,.06)'; g.lineWidth = 2 + r() * 5; const y = r() * H, x = r() * W; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + 120, y + r() * 14, x + 260, y - r() * 14, x + 420, y + r() * 10); g.stroke(); }
    // bayang + linen
    const sh = g.createRadialGradient(CX + 26, CY + 40, R * 0.9, CX + 26, CY + 40, R * 1.22); sh.addColorStop(0, 'rgba(16,46,48,.55)'); sh.addColorStop(1, 'rgba(16,46,48,0)'); g.fillStyle = sh; g.beginPath(); g.arc(CX + 26, CY + 40, R * 1.22, 0, TAU); g.fill();
    g.save(); g.beginPath(); g.arc(CX, CY, R, 0, TAU); g.clip(); const ln = g.createRadialGradient(CX - 140, CY - 160, 40, CX, CY, R * 1.1); ln.addColorStop(0, '#fffaf0'); ln.addColorStop(1, '#e6d9c0'); g.fillStyle = ln; g.fillRect(CX - R, CY - R, 2 * R, 2 * R);
    for (let i = -R; i < R; i += 6) { g.strokeStyle = `rgba(150,126,90,${0.1 + ((i * 7) % 5 + 5) * 0.012})`; g.lineWidth = 1.6; g.beginPath(); g.moveTo(CX + i, CY - R); g.lineTo(CX + i, CY + R); g.moveTo(CX - R, CY + i); g.lineTo(CX + R, CY + i); g.stroke(); }
    // kemajuan: penuh di t=0, dibuka 0.12–0.45, dijahit semula 0.5–0.92
    const f = t < 0.48 ? 1 - sm((t - 0.1) / 0.36) : sm((t - 0.5) / 0.42), n = f * ST.length, M = Math.floor(n);
    g.fillStyle = 'rgba(150,120,80,.4)'; for (let i = M; i < ST.length; i += 3) { g.beginPath(); g.arc(ST[i].a[0], ST[i].a[1], 1.3, 0, TAU); g.fill(); }
    for (let i = 0; i <= M && i < ST.length; i++) {
      const s = ST[i], k = i < M ? 1 : n - M, bx = s.a[0] + (s.b[0] - s.a[0]) * k, by = s.a[1] + (s.b[1] - s.a[1]) * k;
      g.strokeStyle = 'rgba(70,40,24,.3)'; g.lineWidth = s.w; g.beginPath(); g.moveTo(s.a[0] + 1.5, s.a[1] + 2.4); g.lineTo(bx + 1.5, by + 2.4); g.stroke();
      g.strokeStyle = s.c; g.lineWidth = s.w * 0.94; g.beginPath(); g.moveTo(s.a[0], s.a[1]); g.lineTo(bx, by); g.stroke();
      g.strokeStyle = 'rgba(255,255,255,.34)'; g.lineWidth = s.w * 0.24; g.beginPath(); g.moveTo(s.a[0] - 1, s.a[1] - 1.2); g.lineTo(bx - 1, by - 1.2); g.stroke();
    }
    g.restore();
    // gelang kayu
    const ring = (rad: number, lw: number, c: string) => { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); g.arc(CX, CY, rad, 0, TAU); g.stroke(); };
    const wd = g.createLinearGradient(CX - R, CY - R, CX + R, CY + R); wd.addColorStop(0, '#f0cc94'); wd.addColorStop(0.5, '#cf9c5c'); wd.addColorStop(1, '#95622f'); ring(R + 12, 38, '#7d4f26'); g.strokeStyle = wd; g.lineWidth = 33; g.beginPath(); g.arc(CX, CY, R + 12, 0, TAU); g.stroke(); ring(R + 4, 2.4, 'rgba(90,50,20,.6)'); ring(R + 22, 3, 'rgba(255,240,206,.6)');
    g.fillStyle = '#b98a3c'; g.fillRect(CX - 34, CY - R - 54, 68, 30); g.fillStyle = '#e8c777'; g.fillRect(CX - 34, CY - R - 54, 68, 9); g.fillStyle = '#8a6428'; g.beginPath(); g.arc(CX + 48, CY - R - 40, 17, 0, TAU); g.fill(); g.fillStyle = '#e8c777'; g.beginPath(); g.arc(CX + 45, CY - R - 43, 11, 0, TAU); g.fill();
    // jarum + benang, purata bergerak supaya licin
    const at = (u: number) => { let x = 0, y = 0, c = 0; for (let k = -36; k <= 36; k += 4) { const s = ST[Math.max(0, Math.min(ST.length - 1, Math.round(u + k)))]; x += s.b[0]; y += s.b[1]; c++; } return [x / c, y / c]; };
    const [nx, ny] = at(n), dip = Math.abs(Math.sin(TAU * t * 12)) * 20 * Math.min(1, Math.min(f, 1 - f) * 12), px = nx + 6, py = ny - dip, ex = px + 128, ey = py - 118, hue = ST[Math.max(0, Math.min(ST.length - 1, M))].c;
    g.strokeStyle = 'rgba(40,30,20,.22)'; g.lineWidth = 7; g.beginPath(); g.moveTo(px + 14, py + 22 + dip); g.lineTo(ex + 30, ey + 40 + dip); g.stroke();
    g.strokeStyle = hue; g.lineWidth = 4.4; g.beginPath(); g.moveTo(ex - 6, ey + 6); g.bezierCurveTo(ex + 90, ey - 70 + wave(t, 2) * 16, ex + 170, ey + 60, ex + 190 + wave(t, 1) * 14, ey + 190); g.bezierCurveTo(ex + 200, ey + 300, 1640, 880 + wave(t, 1, 0.2) * 12, 1720, 900); g.stroke();
    const nd = g.createLinearGradient(px, py, px + 8, py + 8); nd.addColorStop(0, '#ffffff'); nd.addColorStop(1, '#7d8b92'); g.fillStyle = nd; g.beginPath(); g.moveTo(px, py); g.lineTo(ex - 4, ey - 6); g.quadraticCurveTo(ex + 10, ey - 12, ex + 5, ey + 4); g.closePath(); g.fill(); g.strokeStyle = '#5a666c'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(ex - 12, ey + 11); g.lineTo(ex, ey - 1); g.stroke();
    // gelendong benang
    [[1740, 880, '#e8485a', '#a81c40'], [170, 860, '#5bab66', '#2b6b48'], [300, 930, '#f7d58a', '#c79a48']].forEach(([x, y, c, d], j) => { const X = x as number, Y = y as number; g.fillStyle = 'rgba(16,46,48,.35)'; g.beginPath(); g.ellipse(X + 18, Y + 74, 76, 18, 0, 0, TAU); g.fill(); g.fillStyle = '#d8ab6c'; g.beginPath(); g.ellipse(X, Y + 62, 62, 17, 0, 0, TAU); g.fill(); g.fillStyle = d as string; g.fillRect(X - 46, Y - 46, 92, 106); for (let i = 0; i < 15; i++) { g.strokeStyle = i % 2 ? (c as string) : (d as string); g.lineWidth = 6; g.beginPath(); g.moveTo(X - 46, Y - 42 + i * 7); g.quadraticCurveTo(X, Y - 30 + i * 7 + wave(t, 1, j * 0.3), X + 46, Y - 42 + i * 7); g.stroke(); } g.fillStyle = '#e9c48a'; g.beginPath(); g.ellipse(X, Y - 50, 62, 17, 0, 0, TAU); g.fill(); g.fillStyle = '#8a5a2c'; g.beginPath(); g.ellipse(X, Y - 51, 15, 5, 0, 0, TAU); g.fill(); });
  }, [t]);
  return <AbsoluteFill style={{background: '#9fc3bd'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
