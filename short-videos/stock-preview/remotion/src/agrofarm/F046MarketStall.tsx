import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pixel art 320x180: gerai sayur berpetak warna, awning berkibar, kucing menggoyang ekor, burung merpati, lampu dan belon. */
const PW = 320, PH = 180, S = 12;
type Ctx = CanvasRenderingContext2D;
const VEG: {n: string; a: string; b: string; c: string; k: number}[] = [
  {n: 'tomato', a: '#e8402f', b: '#a81f2a', c: '#ff8f6a', k: 0}, {n: 'terung', a: '#6b3a8f', b: '#3f1f5f', c: '#a86fc9', k: 1}, {n: 'jagung', a: '#ffc93a', b: '#d98a1c', c: '#fff0a0', k: 1}, {n: 'kubis', a: '#7fc85a', b: '#3f8f4a', c: '#d0f09a', k: 2}, {n: 'lobak', a: '#ff8a2f', b: '#c9551c', c: '#ffc07a', k: 3},
  {n: 'limau', a: '#b9d93a', b: '#6f9a2a', c: '#f0ff9a', k: 0}, {n: 'bawang', a: '#c85a8a', b: '#8a2f5f', c: '#f0a8c4', k: 0}, {n: 'cili', a: '#d92a2a', b: '#8f1522', c: '#ff7a5a', k: 3}, {n: 'labu', a: '#f2872a', b: '#b5501c', c: '#ffc46a', k: 2}, {n: 'brokoli', a: '#3f9a55', b: '#1f5f42', c: '#86d47a', k: 2}];

export const F046MarketStall: React.FC = () => {
  const t = (useT() + 0.0137) % 1, ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current?.getContext('2d') as Ctx; if (!c) return; c.setTransform(S, 0, 0, S, 0, 0);
    const R = (x: number, y: number, w: number, h: number, f: string) => { c.fillStyle = f; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
    const disc = (x: number, y: number, r: number, f: string) => { for (let j = -r; j <= r; j++) { const w = Math.floor(Math.sqrt(r * r - j * j + r * 0.6)); R(x - w, y + j, 2 * w + 1, 1, f); } };
    // langit berjalur + dither
    ['#4a5fb0', '#5f7cc4', '#7fa3d8', '#a8cbe6', '#d3e6e0', '#ffe6b8', '#ffcf94'].forEach((f, i) => { R(0, i * 16, PW, 17, f); if (i) for (let x = (i % 2); x < PW; x += 2) R(x, i * 16 - 1, 1, 1, f); });
    // awan, gerak satu lebar penuh setiap loop
    [[20, 14, 34], [130, 26, 26], [230, 10, 40]].forEach(([x, y, w]) => { for (const o of [0, PW + 60]) { const xx = ((x + (PW + 60) * t) % (PW + 60)) - 60 + o * 0; R(xx, y, w, 5, '#fff'); R(xx + 5, y - 3, w - 14, 3, '#fff'); R(xx + 10, y - 5, w * 0.35, 2, '#fff'); R(xx + 1, y + 4, w - 2, 2, '#c4d8ee'); void o; } });
    // bandar belakang
    const r = mulberry32(46); for (let i = 0; i < 17; i++) { const x = i * 20 - 6, h = 28 + r() * 34, w = 15 + r() * 8, f = ['#b98aa0', '#a87a96', '#c99aa4'][i % 3]; R(x, 118 - h, w, h, f); R(x + w - 3, 118 - h, 3, h, '#8f6488'); R(x - 1, 118 - h - 2, w + 2, 2, '#6f4a70'); for (let a = 0; a < 3; a++) for (let b = 0; b < h / 9 - 1; b++) R(x + 2 + a * 5, 118 - h + 4 + b * 9, 2, 4, (Math.floor(r() * 9) + Math.floor(t * 4)) % 5 === 0 ? '#ffe28a' : '#7a5580'); }
    // tali lampu dan bendera
    for (let x = 0; x < PW; x++) { const y = 42 + 7 * Math.sin((x / 80) * Math.PI) ** 2 + 0.9 * wave(t, 1, x / 320); R(x, y, 1, 1, '#3f2f4f'); if (x % 12 === 6) { const on = Math.sin(TAU * (3 * t + x * 0.031)) > 0; R(x - 1, y + 1, 3, 3, on ? '#fff3a0' : '#e8a03a'); R(x, y + 4, 1, 1, on ? '#ffd24a' : '#a86a2a'); } }
    // jalan batu
    R(0, 118, PW, 62, '#8a7f98'); for (let j = 0; j < 8; j++) for (let i = -1; i < 24; i++) { const x = i * 15 + (j % 2) * 7, y = 120 + j * 8; R(x, y, 13, 6, (i * 7 + j * 3) % 5 ? '#a196ae' : '#b4a9bc'); R(x, y, 13, 1, '#c9bfd0'); }
    // gerai
    const X = 34, WD = 206; R(X + 6, 150, WD, 20, '#5f5570'); R(X + 4, 76, 4, 88, '#6b4028'); R(X + WD - 8, 76, 4, 88, '#6b4028'); R(X + 4, 76, 1, 88, '#a86f42'); R(X + WD - 8, 76, 1, 88, '#a86f42');
    R(X + 8, 78, WD - 16, 36, '#4a2f3f'); for (let i = 0; i < 9; i++) R(X + 8 + i * 21, 78, 1, 36, '#38212f');
    // penimbang gantung
    { const sx = X + 58, sw = wave(t, 2) * 2; R(sx, 78, 1, 6, '#d0d0dc'); disc(sx, 89, 5, '#e8e8f0'); disc(sx, 89, 3, '#fff'); const a = -1.57 + 0.9 * wave(t, 2, 0.2); for (let q = 0; q < 4; q++) R(sx + q * Math.cos(a), 89 + q * Math.sin(a), 1, 1, '#d9402f'); R(sx - 5 + sw * 0.4, 95, 1, 7, '#b8b8c8'); R(sx + 5 + sw * 0.4, 95, 1, 7, '#b8b8c8'); R(sx - 8 + sw, 102, 17, 2, '#d0d0dc'); R(sx - 6 + sw, 104, 13, 1, '#9a9ab0'); disc(sx - 2 + sw, 99, 2, '#e8402f'); disc(sx + 3 + sw, 99, 2, '#e8402f'); }
    // bawang dan pisang gantung
    for (let i = 0; i < 4; i++) { const bx = X + 100 + i * 22, sw = Math.round(1.4 * wave(t, 2, i * 0.2)); R(bx, 78, 1, 5, '#c9b07a'); if (i % 2) { for (let q = 0; q < 5; q++) { R(bx - 4 + q * 2 + sw, 84 + Math.abs(q - 2) * -1 + 2, 2, 9, q % 2 ? '#ffd23a' : '#f0b02a'); R(bx - 4 + q * 2 + sw, 94 - Math.abs(q - 2), 2, 1, '#6b4a1c'); } R(bx - 3 + sw, 82, 7, 2, '#8a9a3a'); } else for (let q = 0; q < 4; q++) { disc(bx + (q % 2 ? 2 : -2) + sw, 86 + q * 5, 2, '#f3e6e0'); R(bx + (q % 2 ? 2 : -2) + sw - 1, 85 + q * 5, 1, 2, '#fff'); R(bx + (q % 2 ? 2 : -2) + sw, 83 + q * 5, 1, 1, '#b59a7a'); } }
    // kotak sayur 2 tingkat
    VEG.forEach((v, i) => { const row = Math.floor(i / 5), bx = X + 4 + (i % 5) * 40, by = 112 + row * 25, bump = Math.round(1.3 * Math.max(0, Math.sin(TAU * (2 * t - i / 10)))); R(bx, by + 5, 38, 19, '#a8693a'); R(bx, by + 5, 38, 2, '#d99a5c'); R(bx, by + 12, 38, 1, '#7a4526'); R(bx, by + 18, 38, 1, '#7a4526'); R(bx, by + 5, 2, 19, '#c98a50'); R(bx + 36, by + 5, 2, 19, '#7a4526'); R(bx + 2, by - 1, 34, 6, '#3a2230');
      for (let q = 1; q >= 0; q--) for (let k = 0; k < (v.k === 2 ? 4 : 6); k++) { const st = v.k === 2 ? 9 : 6, x = bx + 4 + k * st + (q ? st / 2 : 0), y = by + 2 - q * 4 - (k % 2 === Math.floor(t * 4) % 2 ? bump : 0); if (x > bx + 34) continue; if (v.k === 0) { disc(x, y, 3, v.b); disc(x, y - 1, 2, v.a); R(x - 1, y - 2, 1, 1, v.c); R(x, y - 4, 1, 1, '#3f8f4a'); } else if (v.k === 1) { R(x - 1, y - 5, 4, 8, v.b); R(x - 1, y - 5, 3, 7, v.a); R(x - 1, y - 4, 1, 4, v.c); R(x - 1, y - 7, 3, 2, '#5fae4a'); } else if (v.k === 2) { disc(x, y - 1, 4, v.b); disc(x, y - 2, 3, v.a); R(x - 2, y - 4, 2, 1, v.c); R(x + 1, y - 2, 1, 2, v.b); } else { R(x, y - 5, 3, 8, v.b); R(x, y - 5, 2, 7, v.a); R(x, y - 4, 1, 2, v.c); R(x - 1, y - 8, 1, 3, '#5fae4a'); R(x + 1, y - 9, 1, 4, '#7fc85a'); R(x + 3, y - 7, 1, 2, '#3f8f4a'); } } });
    // awning berkibar
    for (let i = 0; i < 18; i++) { const f = i % 2 ? '#fff4e0' : '#e2463c', d = i % 2 ? '#d9c4b4' : '#a82a34', x = X - 6 + i * 12, top = 52; for (let y = 0; y < 20; y++) R(x + (y < 4 ? 0 : 0), top + y, 12, 1, y < 2 ? (i % 2 ? '#fff' : '#ff7a62') : f); const w = Math.round(2.4 * wave(t, 3, -i * 0.09)); for (let k = 0; k < 12; k++) { const w2 = Math.round(2.4 * wave(t, 3, -(i + k / 12) * 0.09)), hh = 7 + w2 + (k === 0 || k === 11 ? -2 : k === 1 || k === 10 ? -1 : 0); R(x + k, top + 20, 1, hh, d); R(x + k, top + 20, 1, Math.max(1, hh - 3), f); } void w; }
    R(X - 7, 50, 218, 2, '#6b4028'); R(X - 7, 71, 218, 1, '#7a1f2a');
    // kucing di atas kotak
    { const kx = 262, ky = 140; R(kx - 10, ky + 10, 36, 18, '#b5763f'); R(kx - 10, ky + 10, 36, 2, '#e0a868'); R(kx - 10, ky + 18, 36, 1, '#7a4526'); R(kx + 25, ky + 10, 1, 18, '#7a4526'); const tail = Math.round(3 * wave(t, 3)); R(kx - 2, ky - 2, 15, 12, '#f0a040'); R(kx + 1, ky - 2, 2, 5, '#c9702a'); R(kx + 6, ky - 2, 2, 4, '#c9702a'); R(kx + 8, ky - 10, 12, 10, '#f0a040'); R(kx + 8, ky - 13, 3, 3, '#f0a040'); R(kx + 17, ky - 13, 3, 3, '#f0a040'); R(kx + 9, ky - 12, 1, 1, '#ff9a9a'); R(kx + 18, ky - 12, 1, 1, '#ff9a9a'); const bl = t % 0.5 > 0.46; R(kx + 11, ky - 6, 2, bl ? 1 : 2, '#2f1f2a'); R(kx + 16, ky - 6, 2, bl ? 1 : 2, '#2f1f2a'); R(kx + 14, ky - 4, 1, 1, '#e86a6a'); R(kx + 13, ky - 3, 3, 1, '#ffd9a8'); R(kx + 9, ky + 6, 3, 4, '#fff0dc'); R(kx + 14, ky + 6, 3, 4, '#fff0dc'); for (let q = 0; q < 9; q++) R(kx - 3 - q * 0.6 + (q > 3 ? tail * (q - 3) / 5 : 0), ky + 7 - q * 1.6, 2, 2, q > 6 ? '#fff0dc' : q % 3 ? '#f0a040' : '#c9702a'); }
    // merpati mematuk
    [[60, 170, 0], [84, 174, 0.5], [205, 172, 0.25]].forEach(([x, y, p]) => { const pk = Math.sin(TAU * (4 * t + p)) > 0.3 ? 1 : 0, dx = Math.round(5 * wave(t, 1, p)); R(x + dx - 4, y - 4, 8, 4, '#8f94b8'); R(x + dx - 6, y - 4, 2, 2, '#6b6f94'); R(x + dx - 2, y - 3, 5, 2, '#b4b9d8'); R(x + dx + 3, y - 7 + pk * 5, 3, 4, '#5f8f8a'); R(x + dx + 6, y - 6 + pk * 6, 2, 1, '#f0a040'); R(x + dx + 4, y - 6 + pk * 5, 1, 1, '#fff'); R(x + dx - 1, y, 1, 2, '#e86a4a'); R(x + dx + 2, y, 1, 2, '#e86a4a'); });
    // pasu bunga + belon kanan
    { const sx = 296; R(sx - 6, 158, 13, 12, '#c96a45'); R(sx - 7, 156, 15, 3, '#e08a5f'); for (let q = 0; q < 7; q++) { const fx = sx - 6 + q * 2, fy = 150 - ((q * 5) % 7) + Math.round(wave(t, 2, q * 0.14)); R(fx, fy, 1, 156 - fy, '#3f8f4a'); disc(fx, fy - 1, 1, ['#ff7a9a', '#ffd24a', '#c98aff'][q % 3]); R(fx, fy - 1, 1, 1, '#fff'); } }
    [[286, 78, '#ff6a6a', 0], [297, 70, '#ffd24a', 0.3], [307, 80, '#6ac4ff', 0.6]].forEach(([x, y, f, p]) => { const dx = Math.round(3 * wave(t, 1, p as number)), dy = Math.round(2.5 * wave(t, 2, p as number)); for (let q = 0; q < 70; q++) R((x as number) + dx * (1 - q / 70) + ((296 - (x as number)) * q) / 70, (y as number) + dy + 8 + q, 1, 1, '#5f5570'); disc((x as number) + dx, (y as number) + dy, 7, f as string); disc((x as number) + dx, (y as number) + dy + 2, 6, f as string); R((x as number) + dx - 4, (y as number) + dy - 4, 2, 3, '#fff'); });
  }, [t]);
  return <AbsoluteFill style={{background: '#4a5fb0'}}><canvas ref={ref} width={PW * S} height={PH * S} style={{width: W, height: H, imageRendering: 'pixelated'}} /></AbsoluteFill>;
};
