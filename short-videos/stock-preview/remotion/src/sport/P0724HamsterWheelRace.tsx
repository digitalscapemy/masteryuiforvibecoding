import React from 'react';
import {TAU, useT} from '../lib';
import {Cv, fr, seq} from './P0601StartCorral';

const U = 8;
/** Tiga hamster pixel dalam roda berlumba; bar kemajuan berlari. */
export const P0724HamsterWheelRace: React.FC = () => { const f = Math.floor(useT() * 120) / 120; return <Cv draw={(c) => {
  const R = (x: number, y: number, w: number, h: number, q: string) => { c.fillStyle = q; c.fillRect(Math.round(x) * U, Math.round(y) * U, Math.round(w) * U, Math.round(h) * U); };
  R(0, 0, 240, 135, '#ffe6c4'); for (let y = 0; y < 92; y += 8) for (let x = (y / 8) % 2 ? 4 : 0; x < 240; x += 8) R(x + 3, y + 3, 2, 2, '#ffd6a6');
  // tingkap & rak
  R(14, 10, 42, 30, '#fff'); R(16, 12, 38, 26, '#8fd6f2'); R(34, 12, 2, 26, '#fff'); R(16, 24, 38, 2, '#fff'); const cl = Math.floor(f * 38); R(16 + (cl % 38), 16, 8, 3, '#fff'); R(18 + ((cl + 20) % 34), 30, 6, 2, '#fff'); R(12, 40, 46, 3, '#c98a5c');
  R(178, 26, 50, 3, '#c98a5c'); R(182, 16, 6, 10, '#ff8f8f'); R(189, 13, 5, 13, '#8fb8ff'); R(195, 17, 7, 9, '#9be0a0'); R(206, 18, 10, 8, '#ffcf5c'); R(209, 15, 4, 3, '#ffcf5c'); R(219, 20, 6, 6, '#c9a0ff');
  // lantai
  R(0, 92, 240, 43, '#e8a877'); for (let i = 0; i < 6; i++) { R(0, 92 + i * 8, 240, 1, '#d18f60'); for (let x = (i * 23) % 40; x < 240; x += 40) R(x, 92 + i * 8, 1, 8, '#d18f60'); }
  const CO = [['#ff7f9f', '#ffd1dc'], ['#4fb8e8', '#cfeefc'], ['#7fd069', '#d9f5cf']], FUR = [['#e8a05a', '#fff0d9', '#c47a3a'], ['#b9b4c4', '#ffffff', '#8f8a9e'], ['#8a5f48', '#f5dcc0', '#664230']];
  [44, 120, 196].forEach((cx, k) => {
    const cy = 74, rad = 27, sp = [6, 8, 7][k], a0 = f * sp, [cA, cB] = CO[k];
    R(cx - 24, 104, 48, 4, '#8a5a40'); R(cx - 24, 104, 48, 1, '#b57f5c'); for (let i = 0; i < 28; i++) { R(cx - 3 - i * 0.55, 76 + i, 3, 1, '#9a6b50'); R(cx + 1 + i * 0.55, 76 + i, 3, 1, '#9a6b50'); }
    // roda: cincin luar + palang
    for (let i = 0; i < 180; i++) { const a = (i / 180) * TAU, seg = Math.floor(fr(i / 180 - a0 / 1) * 24) % 2; R(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad, 2, 2, seg ? cA : cB); R(cx + Math.cos(a) * (rad - 3), cy + Math.sin(a) * (rad - 3), 1, 1, '#fff'); }
    for (let i = 0; i < 6; i++) { const a = (i / 6 + a0) * TAU; for (let d = 2; d < rad - 2; d += 1) if (d % 2) R(cx + Math.cos(a) * d, cy + Math.sin(a) * d, 1, 1, cA); }
    R(cx - 1, cy - 1, 3, 3, '#ffcf5c');
    // hamster berlari di dasar roda
    const q = Math.floor(f * 120 / 4 * 1 + k) % 4, hop = q % 2, hx = cx - 9, hy = cy + 9 - hop, [A, B, D] = FUR[k];
    const lg = [[2, 12], [5, 10], [3, 13], [6, 11]][q]; R(hx + lg[0], hy + 11, 3, 4 - hop, D); R(hx + lg[1], hy + 11, 3, 3 + hop, D);
    R(hx + 1, hy + 2, 15, 9, A); R(hx, hy + 4, 1, 5, A); R(hx + 3, hy + 1, 10, 1, A); R(hx + 3, hy + 9, 11, 2, B); R(hx - 1, hy + 5, 1, 2, '#ffb3b3');
    R(hx + 12, hy - 3, 9, 10, A); R(hx + 11, hy - 1, 1, 7, A); R(hx + 21, hy, 1, 5, A); R(hx + 16, hy + 2, 6, 5, B); R(hx + 12, hy - 6, 3, 3, D); R(hx + 13, hy - 5, 1, 2, '#ffb3b3'); R(hx + 17, hy - 5, 3, 2, D); R(hx + 18, hy - 1, 2, 2, '#2a1a1a'); R(hx + 18, hy - 1, 1, 1, '#fff'); R(hx + 22, hy + 2, 1, 1, '#ff7f8f'); R(hx + 16, hy + 4, 2, 1, '#ffb3b3'); R(hx + 12, hy - 4, 10, 2, cA); R(hx + 9, hy - 3 + hop, 3, 1, cA); R(hx + 8, hy - 1 + hop, 3, 1, cA);
    for (let i = 0; i < 3; i++) { const u = fr(f * 12 + i / 3 + k * 0.2); R(hx - 4 - u * 9, hy + 9 - u * 6, u < 0.5 ? 2 : 1, 1, '#fff'); }
    // bar kemajuan di atas roda
    const bx = cx - 24, p = fr(f * 1 * [1, 2, 1][k] + k * 0.31), n = Math.floor(p * 22); R(bx, 38, 48, 5, '#6b4a5c'); R(bx + 1, 39, 46, 3, '#fff3dc'); for (let i = 0; i < 23; i++) if (i <= n) R(bx + 1 + i * 2, 39, 2, 3, i % 2 ? cA : cB === '#ffd1dc' ? '#ff9db5' : cA);
    R(bx + 49, 36, 1, 8, '#6b4a5c'); R(bx + 50, 36, 4, 3, Math.floor(f * 16) % 2 ? '#ffcf5c' : '#ff8f4f'); R(bx + 50, 37, 3, 1, '#fff');
    for (let i = 0; i < 3; i++) R(cx - 9 + i * 8, 108 + 0, 3, 3, '#6b4a5c'); for (let i = 0; i < 3; i++) R(cx - 9 + i * 8, 108, 3, 2, Math.floor(f * 12 + i + k) % 3 === 0 ? '#ffe98a' : cA);
  });
  // biji bunga matahari + mangkuk
  R(74, 118, 18, 7, '#ff8f4f'); R(72, 116, 22, 3, '#ffb27a'); seq(6, (i) => { R(75 + i * 3, 114 - (i % 2), 2, 3, '#5a4a52'); R(75 + i * 3, 114 - (i % 2), 1, 2, '#fff'); return 0; }); seq(5, (i) => { R(150 + i * 9, 120 + (i % 3) * 3, 2, 3, '#5a4a52'); R(150 + i * 9, 120 + (i % 3) * 3, 1, 2, '#fff'); return 0; });
}} />; };
