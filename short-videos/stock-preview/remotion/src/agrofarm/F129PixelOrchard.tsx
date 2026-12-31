import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Pixel art 320×180: epal gugur dari pokok ke bakul beroda yang bergerak menangkapnya; awan berarak. Ruang teks langit. */
const PW = 320, PH = 180, GY = 146;
const DROP = [{x: 206, y: 74, c: 0.12}, {x: 252, y: 86, c: 0.3}, {x: 178, y: 92, c: 0.5}, {x: 232, y: 66, c: 0.7}, {x: 272, y: 94, c: 0.9}]; // c = masa tangkap
const FALL = 0.085;
const ease = (u: number) => { const v = Math.max(0, Math.min(1, u)); return v * v * (3 - 2 * v); };
const cart = (t: number) => { for (let i = 0; i < DROP.length; i++) { const a = DROP[i], b = DROP[(i + 1) % DROP.length], te = b.c + (i === DROP.length - 1 ? 1 : 0); for (const q of [t, t + 1]) if (q >= a.c && q < te) return a.x + (b.x - a.x) * ease((q - a.c - 0.03) / (te - a.c - 0.06)); } return DROP[0].x; };
const LEAVES = (() => { const r = mulberry32(6), o: number[][] = []; const C = [[226, 62, 44], [186, 78, 32], [266, 80, 34], [206, 48, 28], [250, 50, 28], [226, 88, 40]]; for (let i = 0; i < 1500; i++) { const c = C[Math.floor(r() * C.length)], a = r() * TAU, d = Math.sqrt(r()) * c[2]; o.push([c[0] + Math.cos(a) * d, c[1] + Math.sin(a) * d * 0.78, r(), r()]); } return o.sort((a, b) => a[2] - b[2]); })();
const FIX = [[196, 58], [216, 82], [244, 74], [262, 64], [188, 80], [226, 50], [280, 82], [208, 96], [240, 98], [170, 80]];

export const F129PixelOrchard: React.FC = () => {
  const t0 = useT(), ref = useRef<HTMLCanvasElement>(null), t = Math.floor(t0 * 150 + 1e-6) / 150; // 15 fps gaya retro
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d')!; g.setTransform(1, 0, 0, 1, 0, 0);
    const px = (x: number, y: number, w: number, h: number, c: string) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, h); };
    const disc = (x: number, y: number, r: number, c: string, sq = 1) => { for (let j = -r; j <= r; j++) { const w = Math.floor(Math.sqrt(r * r - j * j) + 0.4); px(x - w, y + Math.round(j * sq), w * 2 + 1, 1, c); } };
    ['#5bb6e8', '#6fc3ee', '#86d0f2', '#a0dcf4', '#bde7f4', '#d8f0ee', '#f2f2d8'].forEach((c, i) => { px(0, i * 18, PW, 20, c); if (i) for (let x = 0; x < PW; x += 2) px(x + (i % 2), i * 18 - 1, 1, 1, c); });
    disc(40, 34, 13, '#fff3b0'); disc(40, 34, 10, '#ffe066'); const s = t * TAU; for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU + s / 8, k = 18 + (Math.floor(t * 20) % 2); px(40 + Math.cos(a) * k, 34 + Math.sin(a) * k, 2, 2, '#ffe066'); }
    // awan: tepat satu lebar setiap loop
    [[20, 22, 1], [130, 40, 0], [230, 16, 1]].forEach(([x, y, b]) => { for (const o of [-PW - 60, 0]) { const X = ((x + t * (PW + 60)) % (PW + 60)) + o; [[0, 6, 40, 6], [6, 2, 26, 5], [12, -2, 14, 5]].forEach(([a, c, w, h]) => px(X + a, y + c, w + b * 6, h, '#ffffff')); px(X, y + 11, 40 + b * 6, 2, '#c9e4f2'); } });
    // bukit
    for (let x = 0; x < PW; x++) { const a = 104 + Math.round(Math.sin(x / 30) * 8 + Math.sin(x / 13) * 2), b = 120 + Math.round(Math.sin(x / 42 + 2) * 7); px(x, a, 1, 60, '#8fd0a8'); px(x, a, 1, 1, '#b4e4bc'); px(x, b, 1, 60, '#5cb573'); px(x, b, 1, 1, '#86d08c'); }
    for (let i = 0; i < 9; i++) { const x = 8 + i * 17, y = 117 + Math.round(Math.sin((x) / 42 + 2) * 7) + 6; px(x, y, 2, 5, '#7a4e32'); disc(x, y - 3, 4, '#3a9458'); px(x - 2, y - 5, 2, 2, '#76c878'); px(x + 2, y - 2, 1, 1, '#e8453c'); }
    // rumah
    px(28, 122, 38, 24, '#f4e4c0'); px(28, 142, 38, 4, '#c9a878'); for (let j = 0; j < 12; j++) px(24 + j, 122 - j, 46 - j * 2, 1, j % 3 ? '#d8503c' : '#a8362e'); px(42, 130, 9, 16, '#8a5a38'); px(49, 138, 1, 1, '#ffe066'); px(32, 128, 7, 7, '#7cc6e8'); px(55, 128, 7, 7, '#7cc6e8'); px(35, 128, 1, 7, '#fff'); px(58, 128, 1, 7, '#fff'); px(56, 106, 5, 10, '#a8583c');
    for (let i = 0; i < 6; i++) { const u = (i / 6 + t * 3) % 1; disc(59 + Math.sin(u * 5 + i) * 3 + u * 7, 103 - u * 32, 1 + Math.round(u * 2), u > 0.75 ? '#e2eef2' : '#ffffff'); }
    // tanah
    px(0, GY, PW, 40, '#4fa04c'); px(0, GY, PW, 2, '#8fd860'); px(0, GY + 14, PW, 22, '#8a5a38'); px(0, GY + 14, PW, 2, '#5f3a28'); const r = mulberry32(3); for (let i = 0; i < 90; i++) px(r() * PW, GY + 18 + r() * 14, 2 + Math.floor(r() * 3), 1, r() > 0.5 ? '#a8724a' : '#6b4430'); for (let i = 0; i < 90; i++) { const x = Math.floor(r() * PW), h = 2 + Math.floor(r() * 3), k = Math.round(Math.sin(TAU * (2 * t - x / 110)) * 0.8); px(x, GY - h, 1, h, '#4fa04c'); px(x + k, GY - h - 1, 1, 1, '#8fd860'); }
    for (let i = 0; i < 14; i++) { const x = Math.floor(r() * PW), y = GY + 5 + Math.floor(r() * 6), c = ['#fff', '#ffd84a', '#ff9ac0'][i % 3]; px(x - 1, y, 3, 1, c); px(x, y - 1, 1, 3, c); px(x, y, 1, 1, '#f08a2c'); }
    for (let i = 0; i < 9; i++) { px(86 + i * 9, GY - 12, 3, 13, '#e8d2a4'); px(86 + i * 9, GY - 13, 3, 1, '#fff3d0'); } px(82, GY - 9, 84, 2, '#d0b078'); px(82, GY - 4, 84, 2, '#d0b078');
    // pokok
    px(170, GY - 1, 112, 5, '#36803e'); for (let y = 84; y < GY + 2; y++) { const w = 7 + Math.round(Math.max(0, y - 132) * 0.5 + Math.max(0, 100 - y) * 0.15); px(226 - w, y, w * 2, 1, '#7a4a30'); px(226 - w, y, 3, 1, '#a86e44'); px(226 + w - 3, y, 3, 1, '#5a3424'); if (y % 7 === 0) px(224, y, 4, 1, '#5a3424'); }
    LEAVES.forEach((l) => { const sw = Math.sin(TAU * (t + l[0] / 200)) * 1.4 + Math.sin(TAU * (2 * t + l[1] / 60)) * 0.7, d = (l[0] - 226) * 0.01 + (l[1] - 66) * 0.018 + (l[3] - 0.5) * 0.7, c = l[2] < 0.25 ? '#1f6640' : d > 0.35 ? '#2c8048' : d > -0.15 ? '#46a350' : d > -0.6 ? '#6cc458' : '#a4e06c'; px(l[0] + sw, l[1], 4, 3, c); });
    const apple = (x: number, y: number, k = 1) => { const X = Math.round(x), Y = Math.round(y); if (k < 0.35) { px(X, Y, 2, 2, '#c83a34'); return; } if (k < 0.75) { px(X - 1, Y - 1, 4, 4, '#e8453c'); px(X - 1, Y - 1, 1, 1, '#ffb0a0'); return; } px(X - 2, Y - 3, 6, 6, '#e8453c'); px(X - 3, Y - 2, 8, 4, '#e8453c'); px(X + 3, Y - 1, 2, 3, '#a8242c'); px(X - 1, Y + 2, 5, 1, '#a8242c'); px(X - 2, Y - 2, 2, 2, '#ffb0a0'); px(X + 1, Y - 5, 1, 2, '#5a3424'); px(X + 2, Y - 5, 2, 1, '#8fd860'); };
    FIX.forEach(([x, y]) => apple(x + Math.sin(TAU * (t + x / 200)) * 1.4, y));
    const by = GY + 1;
    DROP.forEach((d) => { const u = ((((t - (d.c - FALL)) % 1) + 1) % 1); if (u < FALL) { const k = u / FALL; apple(d.x, d.y + (by - 16 - d.y) * k * k); if (k > 0.25) { px(d.x - 2, d.y + (by - 16 - d.y) * k * k - 9, 1, 4, '#ffffff'); px(d.x + 3, d.y + (by - 16 - d.y) * k * k - 8, 1, 3, '#ffffff'); } } else { const gr = (u - FALL - 0.12) / 0.6; if (gr > 0) apple(d.x + Math.sin(TAU * (t + d.x / 200)) * 1.4, d.y, Math.min(1, gr)); if (u < FALL + 0.07) { const q = (u - FALL) / 0.07; [[-1, -1], [1, -1], [-1.6, -0.3], [1.6, -0.3], [0, -1.4]].forEach(([a, b]) => px(cart(t) + a * (5 + q * 8), by - 17 + b * (3 + q * 8) + q * q * 4, 2, 2, '#ffe066')); } } });
    // bakul beroda
    const cx = Math.round(cart(t)), hit = DROP.some((d) => { const u = (((t - d.c) % 1) + 1) % 1; return u < 0.02; }) ? 1 : 0, w = Math.round((cx / 5) % 2), y = by - 14 + hit;
    [[-9, 0], [-4, -2], [1, -1], [6, -2], [10, 0], [-6, -4], [4, -4]].forEach(([a, b]) => { px(cx + a - 2, y + b - 2, 5, 5, '#e8453c'); px(cx + a - 2, y + b - 2, 2, 1, '#ffb0a0'); px(cx + a + 1, y + b + 1, 2, 2, '#a8242c'); });
    for (let j = 0; j < 10; j++) for (let x = -14 + Math.floor(j / 4); x < 15 - Math.floor(j / 4); x++) px(cx + x, y + 1 + j, 1, 1, (Math.floor((x + 20) / 3) + Math.floor(j / 2)) % 2 ? '#d89a4c' : '#a86e34'); px(cx - 15, y, 31, 2, '#f0c070'); px(cx - 12, y + 11, 25, 1, '#6b4430');
    [-8, 8].forEach((a) => { disc(cx + a, by + 1, 3, '#4a3030'); px(cx + a + (w ? 1 : -1), by + (w ? 0 : 1), 1, 1, '#f0c070'); px(cx + a, by + 1, 1, 1, '#d89a4c'); });
    // ayam kecil mematuk
    const pk = Math.sin(TAU * 4 * t) > 0.2 ? 1 : 0; px(110, GY + 2, 9, 6, '#fff'); px(108, GY + 1, 3, 3, '#e2e2e2'); px(117, GY - 2 + pk * 5, 4, 5, '#fff'); px(118, GY - 4 + pk * 5, 2, 2, '#e8453c'); px(121, GY + pk * 5, 2, 1, '#f0a030'); px(119, GY - 1 + pk * 5, 1, 1, '#222'); px(112, GY + 8, 1, 3, '#f0a030'); px(115, GY + 8, 1, 3, '#f0a030');
  }, [t]);
  return <AbsoluteFill style={{background: '#86d0f2'}}><canvas ref={ref} width={PW} height={PH} style={{width: W, height: H, imageRendering: 'pixelated'}} /></AbsoluteFill>;
};
