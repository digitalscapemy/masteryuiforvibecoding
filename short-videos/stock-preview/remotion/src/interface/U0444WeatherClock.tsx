// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;

const PX = 12;

/** jam cuaca meja piksel | matahari, awan, hujan, salji bertukar | meja | depan | pixel | langit, kuning | kanan */
export const U0444WeatherClock: React.FC = () => {
  const t = useT();
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0);
    const R = (x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x * PX, y * PX, w * PX, h * PX); }, F = Math.floor(t * 80 + 1e-6);
    R(0, 0, 160, 70, '#8fd3ee'); for (let i = 0; i < 20; i++) R(i * 8, 0, 4, 70, '#86cbe7'); R(0, 68, 160, 2, '#f7e3b5'); R(0, 70, 160, 20, '#c98b52'); R(0, 70, 160, 1, '#e0a76c'); for (let i = 0; i < 12; i++) R((i * 29) % 156, 73 + (i * 7) % 15, 10, 1, '#b17641');
    const ox = 18, oy = 20; R(ox + 2, oy + 48, 66, 3, '#9a6433'); R(ox, oy, 66, 48, '#fff5df'); R(ox + 1, oy - 1, 64, 1, '#fff5df'); R(ox + 1, oy + 48, 64, 1, '#e3cfa6'); R(ox + 63, oy + 1, 3, 47, '#e3cfa6'); R(ox + 6, oy + 49, 8, 2, '#5a3a22'); R(ox + 52, oy + 49, 8, 2, '#5a3a22'); R(ox + 20, oy - 5, 4, 4, '#ff7b5b'); R(ox + 42, oy - 5, 4, 4, '#ffd23c');
    const q = fr(t) * 4, n = Math.floor(q + 1e-6), f = q - n, sx = ox + 4, sy = oy + 4, sw = 56, shh = 40; R(sx - 1, sy - 1, sw + 2, shh + 2, '#3a4560');
    c.save(); c.beginPath(); c.rect(sx * PX, sy * PX, sw * PX, shh * PX); c.clip();
    const bg = ['#4aa8ff', '#7fa8c9', '#40587f', '#5d6f9e'], off = Math.round(cl((f - 0.83) / 0.14) * sw);
    const scn = (k, X) => { R(X, sy, sw, shh, bg[k]); R(X, sy + 33, sw, 7, ['#62c462', '#55a86a', '#3f7f63', '#eef4ff'][k]); R(X + 6, sy + 30, 10, 3, ['#62c462', '#55a86a', '#3f7f63', '#eef4ff'][k]); R(X + 42, sy + 24, 8, 9, '#ff9a6b'); for (let i = 0; i < 5; i++) R(X + 41 + i, sy + 23 - i, 10 - 2 * i, 1, k === 3 ? '#fff' : '#c8442f'); R(X + 45, sy + 28, 3, 5, '#7a3b22');
      const cl2 = (x, y, a) => { R(x + 4, y, 8, 2, a); R(x + 2, y + 2, 14, 2, a); R(x, y + 4, 20, 5, a); };
      if (k === 0) { const s = F % 8 < 4 ? 0 : 1; R(X + 16, sy + 8, 12, 12, '#ffd23c'); R(X + 18, sy + 6, 8, 16, '#ffd23c'); R(X + 14, sy + 10, 16, 8, '#ffd23c'); [[21, 2 - s], [21, 24 + s], [9 - s, 13], [33 + s, 13]].forEach(([x, y], i) => R(X + x, sy + y, i < 2 ? 2 : 3, i < 2 ? 3 : 2, '#fff0a0')); [[13 - s, 5 - s], [30 + s, 5 - s], [13 - s, 21 + s], [30 + s, 21 + s]].forEach(([x, y]) => R(X + x, sy + y, 2, 2, '#fff0a0')); }
      if (k === 1) { R(X + 26, sy + 4, 10, 10, '#ffd23c'); const d = Math.floor((F % 20) / 5) % 2; cl2(X + 6 + d, sy + 8, '#fff'); cl2(X + 30 - d, sy + 13, '#dfe9f5'); }
      if (k > 1) { cl2(X + 6, sy + 3, k === 2 ? '#8fa0bd' : '#fff'); cl2(X + 26, sy + 5, k === 2 ? '#7486a8' : '#dfe6f5'); for (let i = 0; i < 16; i++) { const y = (i * 7 + F * (k === 2 ? 2 : 1)) % 20, x = (i * 11) % 52 + (k === 3 ? (y >> 2) % 2 : 0); if (y + 13 < 33) R(X + 2 + x, sy + 13 + y, k === 2 ? 1 : 2, 2, k === 2 ? '#8fe0ff' : '#fff'); } } };
    scn(n % 4, sx - off); if (off) scn((n + 1) % 4, sx - off + sw); c.restore();
    for (let i = 0; i < 4; i++) R(ox + 24 + i * 5, oy + 45, 3, 2, i === (f > 0.93 ? n + 1 : n) % 4 ? '#ff7b5b' : '#cbb78f');
    R(ox + 76, oy + 36, 14, 15, '#e2574c'); R(ox + 78, oy + 51, 10, 1, '#a53a33'); R(ox + 76, oy + 36, 14, 2, '#ff8577'); const sw2 = [0, 1, 1, 0][Math.floor(F / 10) % 4]; R(ox + 82, oy + 22, 2, 14, '#3f8f4f'); R(ox + 76 + sw2, oy + 24, 6, 3, '#55b365'); R(ox + 84 + sw2, oy + 20, 6, 3, '#55b365'); R(ox + 78 + sw2, oy + 16, 4, 4, '#6fcf7c'); R(ox + 80 + sw2, oy + 14, 6, 6, '#ff8fc0'); R(ox + 82 + sw2, oy + 16, 2, 2, '#ffd23c');
  });
  return (
    <AbsoluteFill style={{background: '#7cc6e8'}}>
      <canvas ref={ref} width={3840} height={2160} style={{position: 'absolute', width: W, height: H}} />
    </AbsoluteFill>
  );
};
