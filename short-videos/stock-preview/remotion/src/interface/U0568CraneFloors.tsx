// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT} from '../lib';


/** bangunan pusat data dibina kren | tingkat bertambah, kren berputar | tapak bina | depan | pixel | langit, jingga | kiri */
export const U0568CraneFloors: React.FC = () => {
  const t = (useT() + 0.5) % 1;
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0);
    const Q = 10, R = (x, y, w, h, f) => { c.fillStyle = f; c.fillRect(Math.round(x) * Q, Math.round(y) * Q, Math.round(w) * Q, Math.round(h) * Q); }, F = Math.floor(t * 120 + 1e-6);
    R(0, 0, 192, 108, '#6fc3f0'); R(0, 30, 192, 30, '#8ad0f5'); R(0, 56, 192, 36, '#a9e0fa'); [[20, 12], [90, 22], [150, 8]].forEach(([x, y], i) => { const X = ((x + F * 1.6) % 240) - 30; R(X, y, 22, 5, '#fff'); R(X + 4, y - 3, 12, 3, '#fff'); R(X + 8, y - 5, 6, 2, '#fff'); R(X + 2, y + 5, 18, 1, '#d3eefc'); });
    for (let i = 0; i < 9; i++) { const h = [14, 22, 10, 26, 18, 12, 20, 15, 24][i]; R(i * 22 - 4, 92 - h, 18, h, '#8fbfe0'); for (let j = 0; j < h / 5 - 1; j++) for (let k = 0; k < 3; k++) R(i * 22 + k * 5, 94 - h + j * 5, 2, 2, '#a9e0fa'); }
    R(0, 92, 192, 16, '#b9814a'); R(0, 92, 192, 2, '#d9a566'); for (let i = 0; i < 20; i++) R((i * 37) % 190, 96 + (i * 5) % 11, 4, 1, '#9a6636');
    const N = 6, fh = 11, bx = 118, bw = 52, q = F / 120 * 8, n = Math.min(N, Math.floor(q)), f = q - Math.floor(q), fl = (x, y, k) => { R(x, y, bw, fh, '#e9edf2'); R(x, y, bw, 1, '#fff'); R(x, y + fh - 1, bw, 1, '#a9b4c2'); for (let i = 0; i < 8; i++) { R(x + 3 + i * 6, y + 3, 4, 5, i % 3 === k % 3 ? '#ff9a3d' : '#3f5f8f'); R(x + 3 + i * 6, y + 3, 4, 1, i % 3 === k % 3 ? '#ffd08a' : '#6f8fc0'); } };
    const gone = q >= 7.4 ? Math.round((q - 7.4) / 0.6 * 80) : 0; const done = q < N ? n : N; R(bx - 3, 90, bw + 6, 2, '#7d8794');
    const cx0 = 92, arm = 12; let hx5 = bx + bw / 2, hy = 20, car = -1; if (q < N) { const top = 90 - n * fh - fh, e1 = Math.min(1, f / 0.5), e2 = Math.max(0, Math.min(1, (f - 0.5) / 0.35)); hx5 = Math.round(34 + (bx + bw / 2 - 34) * (e1 * e1 * (3 - 2 * e1))); hy = Math.round(16 + (top - 6 - 16) * e2); if (f < 0.87) car = n; else hy = Math.round(top - 6 + (16 - top + 6) * ((f - 0.87) / 0.13)); if (f < 0.06) hx5 = 34; } else { const g2 = Math.min(1, (q - N) / 1.2); hx5 = Math.round(bx + bw / 2 + (34 - bx - bw / 2) * g2); hy = 16; }
    for (let k = 0; k < done; k++) fl(bx, 90 - (k + 1) * fh + (gone ? gone : 0), k);
    if (done === N && !gone) { R(bx + 8, 90 - N * fh - 4, 10, 4, '#a9b4c2'); R(bx + 26, 90 - N * fh - 4, 10, 4, '#a9b4c2'); R(bx + 44, 90 - N * fh - 10, 1, 10, '#5f6a78'); R(bx + 43, 90 - N * fh - 11, 3, 2, (F >> 2) % 2 ? '#ff4d4d' : '#ffd0d0'); }
    if (gone) { R(bx - 6, 92, bw + 12, 16, '#b9814a'); R(bx - 6, 92, bw + 12, 2, '#d9a566'); }
    for (let y = arm; y < 92; y += 4) { R(cx0, y, 1, 4, '#e8742a'); R(cx0 + 6, y, 1, 4, '#e8742a'); R(cx0 + (y / 4) % 2 * 3 + 1, y + 1, 3, 1, '#e8742a'); } R(cx0 - 4, 88, 15, 4, '#7d8794'); R(20, arm - 2, 158, 1, '#e8742a'); R(20, arm + 1, 158, 1, '#e8742a'); for (let i = 0; i < 40; i++) R(20 + i * 4 + (i % 2), arm - 1 + (i % 2), 2, 1, '#e8742a'); R(cx0 + 1, arm - 8, 5, 6, '#e8742a'); R(cx0 - 2, arm + 3, 7, 7, '#ffb057'); R(cx0 - 1, arm + 4, 4, 3, '#3f5f8f'); R(172, arm + 2, 8, 6, '#7d8794'); R(hx5 - 2, arm + 2, 5, 2, '#3a3f4a'); R(hx5, arm + 4, 1, Math.max(1, hy - arm - 3), '#3a3f4a');
    if (car >= 0) { for (let i = 0; i < 5; i++) { R(hx5 - i * 5 - 1, hy + 1 + i, 2, 1, '#3a3f4a'); R(hx5 + i * 5, hy + 1 + i, 2, 1, '#3a3f4a'); } fl(hx5 - bw / 2, hy + 6, car); } else { R(hx5 - 1, hy + 1, 3, 2, '#3a3f4a'); }
    R(6, 82, 30, 8, '#3f5f8f'); R(36, 84, 9, 6, '#ff9a3d'); R(40, 85, 4, 3, '#a9e0fa'); R(10, 89, 4, 4, '#1f2430'); R(26, 89, 4, 4, '#1f2430'); R(38, 89, 4, 4, '#1f2430'); R(60, 86, 3, 6, '#ff7a2a'); R(59, 91, 5, 1, '#ff7a2a'); R(60, 88, 3, 1, '#fff'); R(70, 86, 3, 6, '#ff7a2a'); R(69, 91, 5, 1, '#ff7a2a'); R(70, 88, 3, 1, '#fff');
  });
  return (
    <AbsoluteFill style={{background: '#6fc3f0'}}>
      <canvas ref={ref} width={3840} height={2160} style={{position: 'absolute', width: W, height: H}} />
    </AbsoluteFill>
  );
};
