// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const mx = (a: number, b: number, k: number) => a + (b - a) * k;

/** lorong rak menuju cahaya | kamera maju antara rak, lampu kelip | dewan data | perspektif | canvas perspektif | biru, putih | tengah */
export const U0573ColdAisle: React.FC = () => {
  const t = (useT() + 0.3) % 1;
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0);
    const X = 960, Y = 500, bx = 430, top = -520, bot = 330, dz = 0.62, z0 = 0.3, N = 15, mv = fr(t * 3), P = (x, y, z) => [X + x / z, Y + y / z]; const g0 = c.createRadialGradient(X, Y, 10, X, Y, 1100); [[0, '#ffffff'], [0.06, '#d9f1ff'], [0.2, '#3f8fd0'], [0.5, '#0c2b4f'], [1, '#04101f']].forEach(([o, v]) => g0.addColorStop(o, v)); c.fillStyle = g0; c.fillRect(0, 0, W, H);
    const quad = (p, f, al = 1) => { c.globalAlpha = al; c.fillStyle = f; c.beginPath(); p.forEach((v, i) => i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1])); c.fill(); c.globalAlpha = 1; };
    const fogc = (z, a, b) => { const u = Math.min(1, Math.max(0, (z - 1) / 7.5)), w = (i) => Math.round(a[i] + (b[i] - a[i]) * u); return `rgb(${w(0)},${w(1)},${w(2)})`; };
    for (let k = N; k >= 0; k--) { const a = Math.max(0.2, z0 + dz * (k - mv)), b = z0 + dz * (k + 1 - mv) ; if (b < 0.22) continue; const far = Math.min(1, Math.max(0, (N - k + mv) / 2)), id = ((k + 0) % 5 + 5) % 5;
     quad([P(-bx, bot, a), P(bx, bot, a), P(bx, bot, b), P(-bx, bot, b)], fogc(b, [12, 34, 62], [190, 228, 252]), far); quad([P(-bx, bot, b * 0.985), P(bx, bot, b * 0.985), P(bx, bot, b), P(-bx, bot, b)], '#bfe6ff', 0.25 * far); quad([P(-bx, top, a), P(bx, top, a), P(bx, top, b), P(-bx, top, b)], fogc(b, [8, 22, 42], [170, 215, 246]), far); const m = (a + b) / 2, l0 = mx(a, b, 0.18), l1 = mx(a, b, 0.82); quad([P(-120, top, l0), P(120, top, l0), P(120, top, l1), P(-120, top, l1)], '#eefaff', far); quad([P(-100, bot, l0), P(100, bot, l0), P(100, bot, l1), P(-100, bot, l1)], '#8fd0ff', 0.3 * far);
     [-1, 1].forEach((s) => { quad([P(s * bx, top, a), P(s * bx, bot, a), P(s * bx, bot, b), P(s * bx, top, b)], fogc(b, [16, 28, 48], [160, 208, 242]), far); const r0 = mx(a, b, 0.07), r1 = mx(a, b, 0.93); quad([P(s * bx, top + 40, r0), P(s * bx, bot - 20, r0), P(s * bx, bot - 20, r1), P(s * bx, top + 40, r1)], fogc(b, [6, 13, 26], [120, 180, 226]), far); for (let j = 0; j < 15; j++) { const y0 = top + 56 + j * 51, y1 = y0 + 38; quad([P(s * bx, y0, mx(a, b, 0.12)), P(s * bx, y1, mx(a, b, 0.12)), P(s * bx, y1, mx(a, b, 0.88)), P(s * bx, y0, mx(a, b, 0.88))], fogc(b, [30, 48, 76], [150, 202, 240]), far); if (b < 7) for (let n = 0; n < 4; n++) { const u0 = 0.56 + n * 0.08, on = 0.25 + 0.75 * Math.max(0, wave(t, 2 + ((j * 3 + n) % 4), (j * 7 + n * 5 + (s > 0 ? 3 : 0)) * 0.137)); quad([P(s * bx, y0 + 12, mx(a, b, u0)), P(s * bx, y0 + 26, mx(a, b, u0)), P(s * bx, y0 + 26, mx(a, b, u0 + 0.045)), P(s * bx, y0 + 12, mx(a, b, u0 + 0.045))], (j + n) % 7 === 0 ? '#ffc46a' : n % 2 ? '#8ff5d0' : '#6fd0ff', on * far); } quad([P(s * bx, y0 + 14, mx(a, b, 0.18)), P(s * bx, y0 + 24, mx(a, b, 0.18)), P(s * bx, y0 + 24, mx(a, b, 0.5)), P(s * bx, y0 + 14, mx(a, b, 0.5))], fogc(b, [14, 24, 42], [140, 195, 236]), far); } }); }
    const g1 = c.createRadialGradient(X, Y, 0, X, Y, 420); g1.addColorStop(0, 'rgba(255,255,255,0.95)'); g1.addColorStop(0.2, 'rgba(214,240,255,0.55)'); g1.addColorStop(1, 'rgba(120,190,240,0)'); c.fillStyle = g1; c.fillRect(0, 0, W, H);
  });
  return (
    <AbsoluteFill style={{background: '#04101f'}}>
      <canvas ref={ref} width={3840} height={2160} style={{position: 'absolute', width: W, height: H}} />
    </AbsoluteFill>
  );
};
