import React, {useEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pixel art: pulau pelabuhan; kapal kontena masuk, berhenti di dermaga, kren memunggah, kapal belayar pergi. */
const PX = 8, GW = W / PX, GH = H / PX;
const P = {sky0: '#7fd3f0', sky1: '#a6e3f2', sky2: '#d6f2ee', sea0: '#1f7fb8', sea1: '#2b98cc', sea2: '#6fd0e6', deep: '#16609a', sand: '#f0cf8a', sand2: '#d3a55c', gr: '#5cae52', gr2: '#3f8a47', rk: '#7f7a78', con: '#b9c2c8', con2: '#8d989f', dk: '#22304a', or: '#ef7d32', rd: '#d1433a', yl: '#f7c843', wh: '#fff7e6', nv: '#2f4b7c'};
const ez = (x: number) => { const c = Math.min(1, Math.max(0, x)); return c * c * (3 - 2 * c); };
export const W481PixelTradeIsland: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current; if (!cv) return; const c = cv.getContext('2d', {willReadFrequently: true}); if (!c) return; c.setTransform(1, 0, 0, 1, 0, 0); c.imageSmoothingEnabled = false; const K = cv.width / GW; c.scale(K, K);
    const R = (x: number, y: number, w: number, h: number, col: string) => { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); }, r = mulberry32(4), F = Math.floor(t * 80);
    R(0, 0, GW, 30, P.sky0); R(0, 30, GW, 24, P.sky1); R(0, 54, GW, 24, P.sky2); for (let x = 0; x < GW; x += 2) { R(x, 30, 1, 1, P.sky0); R(x + 1, 54, 1, 1, P.sky1); }
    const sun = [198, 22]; for (let y = -10; y <= 10; y++) { const w = Math.floor(Math.sqrt(110 - y * y)); R(sun[0] - w, sun[1] + y, w * 2, 1, y < -4 ? '#fff3b8' : P.yl); }
    const cloud = (x: number, y: number, s: number) => { const q = ((x + Math.floor(t * (GW + 60) * s)) % (GW + 60)) - 40; R(q + 4, y + 4, 26, 5, P.wh); R(q, y + 6, 36, 4, P.wh); R(q + 9, y, 12, 5, P.wh); R(q + 2, y + 9, 32, 1, '#c3e6ee'); }; cloud(20, 12, 1); cloud(120, 26, 1); cloud(200, 8, 1); cloud(70, 38, 1);
    // laut
    R(0, 78, GW, GH - 78, P.sea1); for (let y = 80; y < GH; y += 4) { const off = Math.round((y % 8 ? 7 : -9) * wave(t, 1, y * 0.03)); for (let x = -20; x < GW + 20; x += 20) { const k = r(), px = (((x + k * 16 + off) % 260) + 260) % 260 - 8; R(px, y + (k > 0.5 ? 1 : 0), 4 + k * 7, 1, k > 0.66 ? P.sea2 : P.sea0); } } R(0, 78, GW, 1, P.sea2);
    // pulau kanan
    for (let y = 0; y < 30; y++) { const x0 = 150 - Math.floor(y * 1.1) + (y % 5 === 0 ? 1 : 0); R(x0, 74 + y, GW - x0, 1, y < 5 ? P.gr : y < 9 ? P.gr2 : y < 20 ? P.sand : P.sand2); } R(116, 104, GW - 116, 2, P.wh); R(116 + (Math.floor(F / 10) % 2), 106, GW - 116, 1, P.sea2);
    // gunung + pokok
    for (let y = 0; y < 34; y++) { const w = Math.floor(y * 0.86); R(222 - w, 42 + y, w * 2, 1, y < 7 ? P.wh : y % 6 === 0 ? '#6c8f74' : '#7ca383'); R(222, 42 + y, w, 1, y < 7 ? '#cfe3e6' : '#5a8264'); }
    const palm = (x: number, y: number, p: number) => { const s = Math.round(wave(t, 2, p)); for (let i = 0; i < 14; i++) R(x + Math.floor(i / 6), y - i, 2, 1, i % 3 ? '#a8703a' : '#7c4d26'); R(x - 7 + s, y - 16, 8, 2, P.gr2); R(x + 3 + s, y - 16, 9, 2, P.gr); R(x - 9 + s, y - 14, 4, 2, P.gr2); R(x + 9 + s, y - 14, 4, 2, P.gr); R(x - 2 + s, y - 19, 7, 3, P.gr); R(x + s, y - 14, 2, 2, P.or); }; palm(168, 86, 0.1); palm(232, 88, 0.6);
    // gudang + rumah api
    R(182, 64, 26, 18, P.wh); R(180, 60, 30, 4, P.rd); R(184, 57, 22, 3, '#a83029'); R(189, 70, 12, 12, P.nv); for (let i = 0; i < 4; i++) R(189, 71 + i * 3, 12, 1, '#4b6ba3'); R(212, 52, 8, 30, P.wh); R(212, 58, 8, 4, P.rd); R(212, 68, 8, 4, P.rd); R(210, 46, 12, 6, P.dk); const bl = Math.floor(t * 20) % 4 < 2; R(213, 47, 6, 4, bl ? P.yl : '#8d7a3a'); R(211, 43, 10, 3, P.rd);
    // dermaga
    R(96, 96, 78, 6, P.con); R(96, 102, 78, 3, P.con2); for (let x = 98; x < 172; x += 10) { R(x, 105, 4, 12, P.con2); R(x, 105, 1, 12, P.con); }
    // tindanan kontena di dermaga
    const CC = [P.or, P.nv, P.yl, P.rd, '#3fa08c']; for (let i = 0; i < 5; i++) for (let j = 0; j < 2 + (i % 2); j++) { const x = 140 + i * 11, y = 90 - j * 6; R(x, y, 10, 6, CC[(i * 2 + j) % 5]); R(x + 2, y + 1, 1, 4, 'rgba(0,0,0,.25)'); R(x + 5, y + 1, 1, 4, 'rgba(0,0,0,.25)'); R(x, y, 10, 1, 'rgba(255,255,255,.35)'); }
    // kapal: masuk 0-.25, berhenti, keluar .7-1
    const inn = ez(t / 0.24), out = ez((t - 0.7) / 0.3), sx = Math.round(-100 + 118 * inn - 122 * out), sy = 104 + Math.round(wave(t, 4) * 0.9), un = Math.floor(Math.max(0, Math.min(3, (t - 0.3) / 0.12)));
    const L = [[0, P.rd], [1, P.yl], [2, '#3fa08c'], [3, P.or]] as const; L.forEach(([i, col]) => { for (let j = 0; j < 3; j++) { const gone = i === 3 && j >= 3 - un; if (gone) continue; const x = sx + 26 + i * 12, y = sy - 8 - j * 6; R(x, y, 11, 6, j === 1 ? CC[(i + 2) % 5] : j === 2 ? CC[(i + 4) % 5] : col); R(x + 3, y + 1, 1, 4, 'rgba(0,0,0,.25)'); R(x + 7, y + 1, 1, 4, 'rgba(0,0,0,.25)'); R(x, y, 11, 1, 'rgba(255,255,255,.35)'); } });
    R(sx + 4, sy - 26, 18, 24, P.wh); R(sx + 2, sy - 28, 22, 3, P.or); for (let i = 0; i < 3; i++) R(sx + 7, sy - 23 + i * 6, 12, 3, P.nv); R(sx + 8, sy - 36, 7, 8, P.rd); R(sx + 8, sy - 34, 7, 2, P.wh); if (t < 0.26 || t > 0.68) for (let i = 0; i < 3; i++) { const u = (t * 6 + i / 3) % 1; R(sx + 10 - u * 14, sy - 39 - u * 12, 3 + u * 4, 3 + u * 3, u < 0.5 ? '#8fa2ad' : '#b9cdd4'); }
    R(sx, sy - 2, 82, 4, P.or); R(sx + 1, sy + 2, 79, 6, P.dk); R(sx + 3, sy + 8, 74, 4, '#8c2b2b'); R(sx + 78, sy - 5, 6, 3, P.or); for (let i = 0; i < 6; i++) R(sx + 12 + i * 11, sy + 4, 2, 2, P.sea2); R(sx - 2, sy + 12, 86, 1, P.wh); const mv = t < 0.24 || t > 0.72; if (mv) { R(sx + (out > 0 ? 82 : -14), sy + 10, 14, 2, P.wh); R(sx + (out > 0 ? 90 : -20), sy + 13, 10, 1, P.sea2); }
    // kren
    const cu = (t - 0.3) / 0.12, ci = Math.floor(cu), cf = cu - ci, act = cu > 0 && cu < 3, ph = act ? (cf < 0.5 ? ez(cf / 0.5) : 1 - ez((cf - 0.5) / 0.5)) : 0, hx = 82 + 38 * ph - (1 - 0) * 0, dn = act ? (cf < 0.12 ? 1 - cf / 0.12 : cf > 0.42 && cf < 0.58 ? 1 - Math.abs(cf - 0.5) / 0.08 : cf > 0.9 ? (cf - 0.9) / 0.1 : 0) : 0, hy = 56 + dn * 16;
    R(108, 40, 4, 56, P.yl); R(130, 40, 4, 56, P.yl); R(108, 40, 1, 56, '#c98f1e'); R(133, 40, 1, 56, '#c98f1e'); R(108, 66, 26, 3, P.yl); for (let i = 0; i < 8; i++) R(112 + i * 2, 69 + i * 3, 2, 2, '#c98f1e'); R(62, 38, 90, 5, P.yl); R(62, 42, 90, 1, '#c98f1e'); for (let x = 64; x < 150; x += 6) R(x, 39, 2, 2, '#c98f1e'); R(118, 26, 4, 12, P.yl); for (let i = 0; i < 12; i++) { R(118 - i * 4, 26 + i, 3, 1, P.dk); R(121 + i * 2.4, 26 + i, 2, 1, P.dk); } R(112, 44, 10, 8, P.wh); R(113, 45, 5, 4, P.nv);
    R(hx - 4, 43, 9, 3, P.dk); R(hx, 46, 1, hy - 46, P.dk); R(hx - 5, hy, 11, 2, P.dk); if (act && cf > 0.02 && cf < 0.52) { R(hx - 5, hy + 2, 11, 6, CC[(3 + ci) % 5]); R(hx - 5, hy + 2, 11, 1, 'rgba(255,255,255,.35)'); }
    // camar
    [[60, 20, 0], [76, 26, 0.3], [150, 16, 0.6]].forEach(([x, y, p]) => { const q = x + Math.round(8 * wave(t, 1, p)), w = Math.floor((t + p) * 24) % 2; R(q - 3, y + (w ? 0 : 2), 3, 1, P.dk); R(q, y + 1, 1, 1, P.dk); R(q + 1, y + (w ? 0 : 2), 3, 1, P.dk); }); void TAU;
  }, [t]);
  return <AbsoluteFill style={{background: P.sea1}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, imageRendering: 'pixelated'}} /></AbsoluteFill>;
};
