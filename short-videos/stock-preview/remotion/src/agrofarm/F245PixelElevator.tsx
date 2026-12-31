import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Pixel art 320x180: lori menuang bijirin ke lubang terima, lif mengisi silo waktu senja. */
const C = {k: '#1a1130', n: '#2f1f54', p: '#5a2f78', m: '#a0407e', r: '#e25a5a', o: '#ff9a4a', y: '#ffd45c', c: '#fff2c0', s: '#5b6e9c', l: '#9fb6d9', w: '#eaf2ff', g: '#2f6b5a', G: '#58a05c', b: '#6b3f34', d: '#3f2430', t: '#38a3b8'};
const SKYC = [C.n, C.p, C.m, C.r, C.o, C.y];
const BAY = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];

export const F245PixelElevator: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const o = document.createElement('canvas'); o.width = 320; o.height = 180; const g = o.getContext('2d')!;
    const R = (x: number, y: number, w: number, h: number, c: string) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
    // langit bergaris dither
    for (let y = 0; y < 130; y++) { const v = y / 130 * 5, i = Math.floor(v), f = v - i; R(0, y, 320, 1, SKYC[i]); g.fillStyle = SKYC[Math.min(5, i + 1)]; for (let x = 0; x < 320; x++) if (BAY[y % 4][x % 4] / 16 < f) g.fillRect(x, y, 1, 1); }
    { const r = mulberry32(3); for (let i = 0; i < 46; i++) { const x = r() * 320, y = r() * 46, on = Math.sin(TAU * (t * (1 + (i % 3)) + r())) > -0.3; if (on) R(x, y, 1, 1, C.c); } }
    // matahari
    for (let y = -20; y <= 20; y++) { const w = Math.floor(Math.sqrt(400 - y * y)); if (y > 4 && (y - Math.floor(t * 12)) % 4 === 0) continue; R(76 - w, 104 + y, w * 2, 1, y < -6 ? C.c : C.y); }
    // awan berlapis, bergerak tepat 320
    const cloud = (x: number, y: number, s: number, c: string, c2: string) => { for (const k of [-320, 0]) { const X = x + k; R(X + 4 * s, y, 14 * s, 3, c); R(X, y + 3, 26 * s, 3, c); R(X - 5 * s, y + 6, 38 * s, 2, c2); } };
    const s1 = Math.floor(t * 320) % 320; cloud((20 + s1) % 320, 26, 1.2, C.m, C.p); cloud((150 + s1) % 320, 44, 1, C.r, C.m); cloud((250 + s1) % 320, 16, 0.9, C.m, C.p); cloud((90 + s1) % 320, 62, 0.8, C.o, C.r);
    // bukit + ladang jauh
    for (let x = 0; x < 320; x++) { const a = 116 - Math.round(7 * Math.sin(x / 34) + 4 * Math.sin(x / 13 + 1)); R(x, a, 1, 150 - a, C.p); const b = 126 - Math.round(4 * Math.sin(x / 26 + 2)); R(x, b, 1, 60, C.b); }
    for (let i = 0; i < 5; i++) for (let x = 0; x < 320; x++) { const w = Math.sin(x / 5 + i * 2 + TAU * t * 2) > 0.2; if ((x + i) % 2 === 0) R(x, 130 + i * 3 - (w ? 1 : 0), 1, 3, i % 2 ? C.o : C.y); }
    // kincir angin kecil jauh
    R(136, 94, 1, 30, C.k); R(140, 94, 1, 30, C.k); R(138, 92, 1, 32, C.k); { const q = Math.floor(t * 48) % 2; if (q) { R(135, 87, 7, 1, C.w); R(138, 84, 1, 7, C.w); } else { for (let i = -2; i <= 2; i++) { R(138 + i, 87 + i, 1, 1, C.w); R(138 + i, 87 - i, 1, 1, C.w); } } }
    // tanah
    R(0, 146, 320, 34, C.d); R(0, 146, 320, 1, C.o); R(0, 147, 320, 2, C.b); { const r = mulberry32(8); for (let i = 0; i < 90; i++) R(r() * 320, 151 + r() * 28, 1 + r() * 3, 1, i % 2 ? C.b : C.k); }
    // silo keluli
    const silo = (x: number, y: number, w: number, k: number) => { R(x, y, w, 146 - y, C.s); R(x + 2, y, Math.floor(w * 0.3), 146 - y, C.l); R(x + 3, y, 3, 146 - y, C.w); R(x + Math.floor(w * 0.78), y, Math.ceil(w * 0.22), 146 - y, C.n); for (let j = y + 7; j < 146; j += 7) R(x, j, w, 1, C.n); for (let j = 0; j < 9; j++) R(x + Math.round(j * w / 18), y - 1 - j, w - Math.round(j * w / 9), 1, j < 2 ? C.n : j % 3 ? C.r : C.m);
      // tingkap paras bijirin
      const lv = 18 + Math.round(12 * (0.5 - 0.5 * Math.cos(TAU * (t + k)))), wx = x + Math.floor(w / 2) - 2; R(wx - 1, y + 12, 7, 46, C.k); R(wx, y + 13, 5, 44, C.n); R(wx, y + 57 - lv, 5, lv, C.y); R(wx, y + 57 - lv, 5, 1, C.c); for (let j = 0; j < lv; j += 3) R(wx + (j % 2) * 3, y + 56 - j, 1, 1, C.o); };
    silo(232, 74, 38, 0); silo(276, 74, 38, 0.33);
    // menara lif
    R(196, 28, 24, 118, C.k); R(197, 29, 22, 117, C.b); R(197, 29, 5, 117, C.r); R(214, 29, 5, 117, C.d); R(192, 22, 32, 8, C.k); R(193, 23, 30, 6, C.m); R(196, 14, 24, 9, C.k); R(197, 15, 22, 8, C.b); R(202, 6, 12, 9, C.k); R(203, 7, 10, 7, C.r); R(204, 40, 8, 98, C.k);
    for (let i = 0; i < 9; i++) { const y = 138 - ((i * 11 + Math.floor(t * 11 * 24)) % 99); if (y > 41) { R(205, y - 1, 6, 5, C.l); R(206, y - 2, 4, 2, C.y); } }
    R(206, 9, 3, 3, Math.floor(t * 20) % 2 ? C.r : C.c); for (const y of [50, 74, 98, 122]) { R(198, y, 4, 5, C.y); R(198, y, 4, 1, C.c); }
    // cerobong ke silo
    for (let i = 0; i < 38; i++) { const x = 220 + i, y = 32 + Math.floor(i * 0.86); R(x, y, 2, 4, C.k); R(x, y + 1, 2, 2, (i + Math.floor(t * 300)) % 5 < 2 ? C.y : C.s); }
    for (let i = 0; i < 74; i++) { const x = 221 + i, y = 27 + Math.floor(i * 0.5); R(x, y, 2, 4, C.k); R(x, y + 1, 2, 2, (i * 4 + 5 * 74 - Math.floor(t * 5 * 60)) % 5 < 2 ? C.y : C.s); }
    // bangsal terima
    R(150, 96, 48, 4, C.k); R(148, 98, 52, 3, C.m); R(152, 100, 3, 46, C.k); R(193, 100, 3, 46, C.k); for (let i = 0; i < 12; i++) R(150 + i * 4, 97, 2, 1, C.r); const lampOn = 0.5 + 0.5 * Math.sin(TAU * t * 3) > 0.06; R(173, 101, 4, 2, lampOn ? C.c : C.y);
    if (lampOn) { g.globalAlpha = 0.16; for (let i = 0; i < 40; i++) R(175 - i * 0.4, 103 + i, i * 0.8, 1, C.c); g.globalAlpha = 1; }
    R(162, 146, 30, 6, C.k); for (let i = 0; i < 8; i++) R(163 + i * 4, 146, 2, 1, C.l);
    // lori: masuk posisi tetap, katil naik turun sekali
    const c = 0.5 - 0.5 * Math.cos(TAU * t), up = Math.max(0, Math.min(1, (c - 0.18) / 0.5)), e = up * up * (3 - 2 * up), ang = e * 0.62, px = 152, py = 134, ca = Math.cos(ang), sa = Math.sin(ang);
    const X0 = 86;
    R(X0 - 2, 134, 70, 3, C.k);
    // katil berputar: lukis piksel demi piksel
    for (let u = -56; u <= 2; u++) for (let v = -21; v <= 0; v++) { const x = px + u * ca - v * sa, y = py + v * ca + u * sa * 1; const b = u === -56 || u === 2 || v === 0 || v === -21; const rib = u % 9 === 0; g.fillStyle = b ? C.k : v < -16 ? C.o : rib ? C.m : v > -4 ? C.d : C.r; g.fillRect(Math.round(x), Math.round(y), 1, 1); g.fillRect(Math.round(x + 0.5), Math.round(y), 1, 1); }
    // bijirin atas katil berkurang
    const load = 1 - e * 0.75; for (let u = -52; u <= -2; u++) { const h = Math.round((5 + 3 * Math.sin((u + 52) / 50 * Math.PI)) * load); for (let q = 0; q < h; q++) { const v = -21 - q, x = px + u * ca - v * sa, y = py + v * ca + u * sa; g.fillStyle = (u * 7 + q * 3) % 5 === 0 ? C.c : (u + q) % 3 ? C.y : C.o; g.fillRect(Math.round(x), Math.round(y), 1, 1); g.fillRect(Math.round(x + 0.5), Math.round(y), 1, 1); } }
    // hidraulik
    if (e > 0.02) { const hx = px - 34 * ca, hy = py - 34 * sa; for (let i = 0; i <= 14; i++) R(118 + (hx - 118) * i / 14, 134 + (hy - 134) * i / 14, 2, 2, i < 7 ? C.s : C.w); }
    // kabin menghala kiri
    R(66, 112, 20, 25, C.k); R(67, 113, 18, 23, C.t); R(67, 113, 18, 2, C.w); R(69, 117, 9, 8, C.k); R(70, 118, 7, 6, C.y); R(70, 118, 3, 3, C.c); R(80, 117, 4, 18, C.s); R(62, 126, 6, 11, C.k); R(63, 127, 5, 9, C.t); R(62, 130, 2, 3, C.c); R(84, 104, 2, 9, C.l); R(60, 135, 10, 2, C.l);
    for (let i = 0; i < 3; i++) { const u = (t * 4 + i / 3) % 1; if (u < 0.85) R(84 + u * 8, 102 - u * 24, 2 + u * 4, 2 + u * 3, u < 0.4 ? C.l : C.s); }
    g.globalAlpha = 0.2; for (let i = 0; i < 40; i++) R(62 - i, 131 - i * 0.12, 1, 2 + i * 0.36, C.c); g.globalAlpha = 1;
    for (const x of [72, 112, 128]) { R(x - 6, 138, 13, 9, C.k); R(x - 5, 137, 11, 11, C.k); R(x - 3, 139, 7, 7, C.s); R(x - 1, 141, 3, 3, C.w); }
    // curahan bijirin
    if (e > 0.12) { const n = Math.round(130 * Math.min(1, (e - 0.12) * 2)); for (let i = 0; i < n; i++) { const r = mulberry32(i + 50), u = (t * (9 + (i % 3)) + r()) % 1; R(154 + r() * 6 + u * 16, 118 + 4 * r() + u * u * 27 + (1 - e) * 8, 1, 1 + Math.round(r()), [C.y, C.o, C.c][i % 3]); } for (let i = 0; i < 16; i++) { const r = mulberry32(i + 400), u = (t * 7 + r()) % 1; R(170 + (r() - 0.5) * 44 * u, 145 - 12 * Math.sin(Math.PI * u) * r(), 1, 1, C.c); } }
    // pokok + pagar depan
    for (const [x, h] of [[18, 40], [34, 30], [6, 26]]) { R(x, 148 - h * 0.4, 3, h * 0.4, C.k); for (let i = 0; i < 5; i++) { const sw = Math.round(Math.sin(TAU * (t + x / 50)) * (i * 0.25)); R(x + 1 - (9 - i * 1.6) + sw, 148 - h * 0.4 - i * h * 0.15 - 3, (9 - i * 1.6) * 2, h * 0.17 + 1, i % 2 ? C.g : C.n); R(x + 1 - (9 - i * 1.6) + sw, 148 - h * 0.4 - i * h * 0.15 - 3, 4, 1, C.G); } }
    for (let i = 0; i < 160; i++) { const r = mulberry32(i + 900), x = i * 2, h = 5 + r() * 11, sw = Math.round(Math.sin(TAU * (t * 2 - x / 60)) * 1.4); R(x, 180 - h * 0.6, 1, h * 0.6, C.k); R(x + sw, 180 - h, 1, h * 0.5, C.k); R(x + sw, 179 - h, 1, 2, i % 3 ? C.b : C.o); }
    // burung
    for (let i = 0; i < 5; i++) { const x = (40 + i * 11 + t * 320) % 320, y = 34 + (i % 3) * 5 + Math.round(Math.sin(TAU * (t * 2 + i * 0.2)) * 2), f = Math.floor(t * 60 + i) % 2; R(x, y, 1, 1, C.k); R(x - 2, y - (f ? 1 : -1) + 0, 2, 1, C.k); R(x + 1, y - (f ? 1 : -1), 2, 1, C.k); }
    const d = ref.current!.getContext('2d')!; d.imageSmoothingEnabled = false; d.drawImage(o, 0, 0, W * 2, H * 2);
  }, [t]);
  return <AbsoluteFill style={{background: C.n}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
