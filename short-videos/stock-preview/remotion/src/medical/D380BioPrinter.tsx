import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Wireframe (canvas): pencetak bio melukis perancah berbentuk hati lapis demi lapis, muncung mengikut laluan; hasil berputar lembut. */
const NL = 26, NP = 74, CX = 700, BY = 850;
const SM = (u: number) => { const c = Math.max(0, Math.min(1, u)); return c * c * (3 - 2 * c); };
// hati ringkas: kontur setiap lapisan
const LAY = Array.from({length: NL}, (_, l) => { const h = l / (NL - 1), R = h < 0.12 ? 40 + h * 700 : 124 + 96 * Math.sin((h - 0.12) * 1.85), top = Math.max(0, (h - 0.74) / 0.26); return Array.from({length: NP + 1}, (_, i) => { const a = (i / NP) * TAU, c = Math.cos(a), s = Math.sin(a), sp = top > 0 ? 1 - top * 0.8 * Math.abs(c) ** -0.0 * (1 - Math.abs(c)) * 1.15 : 1; return [c * R * (1 - top * 0.22) * 1.08, h * 410, s * R * 0.78 * Math.max(0.12, sp) * (1 - top * 0.3)]; }); });

export const D380BioPrinter: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.globalAlpha = 1; g.lineCap = 'round'; g.lineJoin = 'round';
    const b = g.createRadialGradient(CX, 560, 40, CX, 560, 1300); b.addColorStop(0, '#f3fff6'); b.addColorStop(0.5, '#cfeedd'); b.addColorStop(1, '#86bfa8'); g.fillStyle = b; g.fillRect(0, 0, W, H);
    const T = (t + 0.62) % 1, pr = Math.min(1, T / 0.84) * NL * NP, fade = 1 - SM((T - 0.9) / 0.1), rot = 0.5 * Math.sin(TAU * t), cr = Math.cos(rot), sr = Math.sin(rot);
    const P = (p: number[]) => { const x = p[0] * cr + p[2] * sr, z = -p[0] * sr + p[2] * cr; return [CX + x * 1.12, BY - p[1] * 1.12 + z * 0.34, z]; };
    const ln = (a: number[], c: number[], col: string, w: number, o = 1) => { g.globalAlpha = o; g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(c[0], c[1]); g.stroke(); };
    // rangka pencetak
    const X = 470, Yt = 790, D = 250, V = (x: number, y: number, z: number) => [CX + x + z * 0.35, BY + 40 - y - z * 0.3], G = '#1f6a52';
    [[-X, -D], [X, -D], [-X, D], [X, D]].forEach(([x, z]) => ln(V(x, -20, z), V(x, Yt, z), G, 5, z > 0 ? 0.35 : 0.85)); for (const y of [-20, Yt]) { ln(V(-X, y, -D), V(X, y, -D), G, 6, 0.85); ln(V(-X, y, D), V(X, y, D), G, 5, 0.35); ln(V(-X, y, -D), V(-X, y, D), G, 5, 0.6); ln(V(X, y, -D), V(X, y, D), G, 5, 0.6); }
    // platform bergrid
    g.globalAlpha = 0.5; g.fillStyle = '#fff'; g.beginPath(); [[-300, -200], [300, -200], [300, 200], [-300, 200]].forEach(([x, z], i) => { const q = V(x, 26, z); if (i) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); }); g.closePath(); g.fill(); for (let i = 0; i <= 12; i++) { ln(V(-300 + i * 50, 26, -200), V(-300 + i * 50, 26, 200), '#2f9a78', 1.8, 0.5); if (i <= 8) ln(V(-300, 26, -200 + i * 50), V(300, 26, -200 + i * 50), '#2f9a78', 1.8, 0.5); }
    // perancah
    let head = P(LAY[0][0]); const cl = Math.min(NL - 1, Math.floor(pr / NP));
    for (const back of [true, false]) for (let l = 0; l <= cl; l++) { const m = Math.min(NP, pr - l * NP); for (let i = 0; i < m; i++) { const a = P(LAY[l][i]), c = P(LAY[l][i + 1]); if ((a[2] > 0) === back) { if (i + 1 >= m) head = c; continue; } const nw = Math.max(0, 1 - (pr - l * NP - i) / 60), d = back ? 0.35 : 1; ln(a, c, nw > 0 ? `rgb(${200 + 55 * nw},${60 + 130 * nw},${70 + 60 * nw})` : l % 2 ? '#c93a52' : '#e0586c', 3.4 + 5 * nw, d * fade); if (l > 0 && (i + l * 2) % 6 === 0) ln(P(LAY[l - 1][i]), a, '#a82a44', 2.2, d * 0.7 * fade); if (i + 1 >= m) head = c; } }
    // garis bimbingan bentuk penuh
    for (let l = 2; l < NL; l += 4) for (let i = 0; i < NP; i += 2) ln(P(LAY[l][i]), P(LAY[l][i + 1]), '#2f9a78', 1.5, 0.3);
    // kepala cetak: pulang ke mula bila pudar
    const back = SM((T - 0.86) / 0.13), h0 = P(LAY[0][0]), hx = head[0] + (h0[0] - head[0]) * back, hy = head[1] + (h0[1] - head[1]) * back - 120 * Math.sin(Math.PI * back), gy = V(0, Yt - 90, 0)[1];
    ln([CX - X - 6, gy], [CX + X + 6, gy], G, 12, 0.9); ln([CX - X - 6, gy + 26], [CX + X + 6, gy + 26], G, 5, 0.7); g.globalAlpha = 1; g.fillStyle = '#eafff3'; g.strokeStyle = G; g.lineWidth = 5; g.beginPath(); g.roundRect(hx - 62, gy - 26, 124, 78, 14); g.fill(); g.stroke();
    ln([hx, gy + 52], [hx, hy - 128], G, 15, 0.9); g.beginPath(); g.roundRect(hx - 25, hy - 172, 50, 112, 8); g.fillStyle = '#fff'; g.globalAlpha = 0.9; g.fill(); g.stroke(); g.fillStyle = '#e0586c'; const fl = 78 * (1 - 0.8 * Math.min(1, T / 0.84)) + 78 * 0.8 * back; g.fillRect(hx - 19, hy - 66 - fl, 38, fl); g.beginPath(); g.moveTo(hx - 25, hy - 60); g.lineTo(hx + 25, hy - 60); g.lineTo(hx + 5, hy - 10); g.lineTo(hx - 5, hy - 10); g.closePath(); g.fillStyle = '#9fd8c0'; g.fill(); g.stroke();
    if (T < 0.84) { const q = g.createRadialGradient(hx, hy, 0, hx, hy, 40); q.addColorStop(0, 'rgba(255,190,120,.95)'); q.addColorStop(1, 'rgba(255,190,120,0)'); g.fillStyle = q; g.fillRect(hx - 40, hy - 40, 80, 80); }
    // panel kecil kemajuan di kanan
    for (let i = 0; i < 26; i++) { g.globalAlpha = i / 26 < (pr / (NL * NP)) * fade ? 0.95 : 0.2; g.fillStyle = '#c93a52'; g.fillRect(1310, 850 - i * 15, 70 - (i % 5 ? 26 : 0), 8); }
    g.globalAlpha = 1; void wave;
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
