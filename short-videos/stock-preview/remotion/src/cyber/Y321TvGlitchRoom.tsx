import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Pixel art: ruang tamu malam, TV pintar bertukar daripada landskap ke glitch merah, cahaya bilik ikut berubah. */
const PX = 8, GW = W / PX, GH = H / PX;
const hash = (a: number, b: number, c: number) => mulberry32((a * 7349 + b * 9151 + c * 101) | 0)();

export const Y321TvGlitchRoom: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2 * PX, 0, 0, 2 * PX, 0, 0);
    const R = (x: number, y: number, w: number, h: number, f: string) => { c.fillStyle = f; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
    const step = Math.floor(t * 60), g = t < 0.32 ? 0 : t < 0.42 ? (t - 0.32) / 0.1 : t < 0.8 ? 1 : t < 0.88 ? 1 - (t - 0.8) / 0.08 : 0, flick = 0.8 + 0.2 * Math.sin(TAU * t * 11);
    // dinding: jalur dither
    const cols = ['#1d1440', '#231a4d', '#2a1f5a', '#312567', '#392c74']; for (let i = 0; i < 5; i++) R(0, i * 19, GW, 20, cols[i]);
    for (let y = 0; y < 96; y += 2) for (let x = (y / 2) % 2 ? 2 : 0; x < GW; x += 4) if (y % 19 > 13) { c.fillStyle = cols[Math.min(4, Math.floor(y / 19) + 1)]; c.fillRect(x, y, 2, 1); }
    // lantai
    R(0, 96, GW, 39, '#4a2d52'); for (let y = 0; y < 5; y++) { R(0, 96 + y * 8, GW, 1, '#371f45'); for (let x = 0; x < 9; x++) R(x * 30 + (y % 2) * 15, 97 + y * 8, 1, 7, '#371f45'); } R(0, 94, GW, 3, '#5c4a8c');
    // cahaya TV pada dinding/lantai (berlapis)
    const gl = g > 0.5 ? [255, 40, 80] : [70, 220, 220]; for (let i = 0; i < 6; i++) { c.fillStyle = `rgba(${gl.join(',')},${0.055 * flick})`; const w = 78 + i * 12, h = 54 + i * 9; c.fillRect(120 - w / 2 - 6, 58 - h / 2, w + 12, h); }
    for (let i = 0; i < 9; i++) { c.fillStyle = `rgba(${gl.join(',')},${0.13 * flick * (1 - i / 9)})`; c.fillRect(78 - i * 5, 98 + i * 4, 84 + i * 10, 4); }
    // tingkap dengan bulan & bandar
    R(14, 24, 42, 46, '#7a5a9c'); R(16, 26, 38, 42, '#0f1a4a'); for (let i = 0; i < 12; i++) if (Math.sin(TAU * (t * 2 + i * 0.3)) > -0.4) R(18 + (i * 13) % 34, 28 + (i * 7) % 20, 1, 1, '#cfe6ff'); R(42, 30, 6, 6, '#ffeebb'); R(41, 31, 8, 4, '#ffeebb');
    for (let i = 0; i < 6; i++) { const h = 8 + (i * 5) % 13; R(16 + i * 6.4, 68 - h, 6, h, '#1d2f6e'); for (let k = 0; k < h / 4 - 1; k++) if (hash(i, k, Math.floor(t * 6) % 6) > 0.45) R(18 + i * 6.4, 70 - h + k * 4, 1, 1, '#ffd166'); }
    R(34, 26, 2, 42, '#7a5a9c'); R(16, 46, 38, 2, '#7a5a9c'); R(12, 70, 46, 3, '#8f6db3');
    // langsir
    for (const [x, s] of [[9, 1], [53, -1]]) { const m = Math.round(Math.sin(TAU * (t + (s > 0 ? 0 : 0.3)))); R(x, 20, 8, 54, '#2ba6a0'); R(x + 2, 20, 1, 54, '#1c7b80'); R(x + 5 + (m > 0 ? 1 : 0), 24, 1, 50, '#1c7b80'); R(x + 3, 20, 1, 54, '#55d3c6'); } R(6, 18, 58, 2, '#c98f4a');
    // rak dinding
    R(186, 36, 40, 2, '#a5673f'); R(186, 58, 40, 2, '#a5673f'); [['#ff6b6b', 9], ['#ffd166', 11], ['#4ecdc4', 8], ['#f7f0d8', 10], ['#9b7fe0', 12]].forEach(([k, h], i) => R(189 + i * 4, 36 - +h, 3, +h, k as string)); R(214, 28, 7, 8, '#e08e45'); R(215, 22 + (Math.sin(TAU * t * 2) > 0 ? 0 : 1), 2, 6, '#5bbf6a'); R(218, 24, 2, 4, '#3f9a55'); R(192, 48, 10, 10, '#f7f0d8'); R(194, 50, 6, 6, '#4e88d9'); R(208, 50, 4, 8, '#ff6b6b'); R(213, 53, 4, 5, '#ffd166');
    // konsol + TV
    R(72, 88, 96, 12, '#8d5638'); R(72, 88, 96, 2, '#c17c4c'); R(76, 92, 28, 6, '#6b3f2b'); R(108, 92, 24, 6, '#3a2238'); R(136, 92, 28, 6, '#6b3f2b'); R(89, 94, 3, 1, '#ffd166'); R(149, 94, 3, 1, '#ffd166'); R(112, 94, 14, 3, '#1a1230'); R(114, 95, 1, 1, step % 6 < 3 ? '#ff3355' : '#5a1530'); R(75, 100, 3, 5, '#5a3524'); R(162, 100, 3, 5, '#5a3524');
    R(112, 84, 16, 4, '#15101f'); R(80, 34, 80, 50, '#15101f'); R(80, 34, 80, 1, '#4d4468'); const SX = 83, SY = 37, SW = 74, SH = 43;
    // landskap biasa
    R(SX, SY, SW, SH, '#49c5d9'); R(SX, SY + 12, SW, 10, '#8fe3dc'); R(SX, SY + 20, SW, 6, '#ffe3a3'); R(SX + 50, SY + 8, 9, 9, '#fff2b8'); R(SX + 49, SY + 9, 11, 7, '#fff2b8');
    for (let x = 0; x < SW; x++) { const h1 = 9 + 5 * Math.sin((TAU * (x + t * SW)) / SW) + 3 * Math.sin((TAU * 3 * (x + t * SW)) / SW), h2 = 6 + 3 * Math.sin((TAU * 2 * (x + 2 * t * SW)) / SW + 1); R(SX + x, SY + SH - 8 - h1, 1, h1 + 8, '#3e8f8a'); R(SX + x, SY + SH - h2 - 3, 1, h2 + 3, '#2c6e5c'); }
    // glitch
    if (g > 0) for (let y = 0; y < SH; y++) for (let x = 0; x < SW; x += 2) { const q = hash(x >> 2, y >> 2, step), z = hash(x, y >> 1, step + 5); if (z < g) { const k = q < 0.42 ? '#ff2850' : q < 0.6 ? '#7a0c2e' : q < 0.72 ? '#160a24' : q < 0.84 ? '#ff7a3d' : q < 0.93 ? '#ff5bd0' : '#ffe8ee'; R(SX + x, SY + y, 2, 1, k); } }
    if (g >= 0.99) { const o = Math.sin(TAU * t * 9) > 0.6 ? 2 : 0; for (let i = 0; i < 13; i++) R(SX + 37 - i + o, SY + 7 + i * 2, i * 2 + 1, 2, '#fff4c9'); for (let i = 0; i < 10; i++) R(SX + 37 - i + o, SY + 11 + i * 2, i * 2 + 1, 2, '#d6143a'); R(SX + 36 + o, SY + 15, 3, 9, '#fff4c9'); R(SX + 36 + o, SY + 26, 3, 3, '#fff4c9'); }
    R(SX, SY + ((step * 1.6) % SH), SW, 1, 'rgba(255,255,255,0.35)');
    // lampu lantai
    R(176, 68, 2, 32, '#c98f4a'); R(171, 100, 12, 2, '#c98f4a'); R(170, 56, 14, 12, g > 0.5 ? (step % 4 < 2 ? '#ff7a6b' : '#8c3a55') : '#ffdf8e'); R(172, 54, 10, 2, g > 0.5 ? '#ff7a6b' : '#ffdf8e'); if (g < 0.5) { c.fillStyle = 'rgba(255,220,130,0.13)'; c.fillRect(162, 50, 30, 26); c.fillRect(158, 54, 38, 18); }
    // sofa belakang (dari belakang)
    R(70, 112, 100, 23, '#c2476b'); R(70, 110, 100, 3, '#e56a86'); R(62, 116, 10, 19, '#a63a5e'); R(168, 116, 10, 19, '#a63a5e'); R(62, 115, 10, 2, '#e56a86'); R(168, 115, 10, 2, '#e56a86'); R(119, 113, 2, 22, '#94304f'); R(80, 106, 14, 8, '#ffd166'); R(82, 108, 10, 4, '#e0ad3f');
    // kucing di atas sofa
    const cy = 100, cx = 142, tl = Math.round(2 * Math.sin(TAU * t * 2)); R(cx, cy, 10, 10, '#1a1230'); R(cx + 1, cy - 7, 8, 7, '#1a1230'); R(cx + 1, cy - 9, 2, 2, '#1a1230'); R(cx + 7, cy - 9, 2, 2, '#1a1230'); R(cx + 10, cy + 7, 5, 2, '#1a1230'); R(cx + 14 + (tl > 0 ? 1 : 0), cy + 2 + tl, 2, 6 - tl, '#1a1230');
    // tumbuhan besar kanan
    R(206, 100, 16, 16, '#e0b06b'); R(206, 100, 16, 2, '#f7d394'); for (let i = 0; i < 9; i++) { const a = -2.9 + i * 0.34, sw = 0.05 * Math.sin(TAU * (t + i * 0.1)); for (let k = 2; k < 30; k += 1) R(214 + Math.cos(a + sw) * k, 100 + Math.sin(a + sw) * k + (k * k) / 60, 3, 2, i % 2 ? '#3f9a6a' : '#2c7a5a'); }
  }, [t]);
  return <AbsoluteFill style={{background: '#1d1440'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
