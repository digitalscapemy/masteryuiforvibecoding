// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

const Cv = ({draw, k = 2}) => { const r = useRef(null), t = useT(); useLayoutEffect(() => { const g = r.current.getContext('2d', {willReadFrequently: true}); g.setTransform(k, 0, 0, k, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; draw(g, t); }); return <canvas ref={r} width={W * k} height={H * k} style={{position: 'absolute', width: W, height: H}} />; };
const PX = 8, GW = 240, GH = 135, HS = [[0, 46, 38, '#e8785a', '#b84d38'], [56, 40, 50, '#f2c85b', '#c99433'], [106, 54, 34, '#7fb8d8', '#4f86ad'], [170, 38, 46, '#d98fb3', '#a8607f'], [218, 48, 40, '#8fc98a', '#5a965c'], [276, 34, 56, '#e8785a', '#b84d38']], PW = 320;
const buf = {};
const draw = (g, t) => {
  g.imageSmoothingEnabled = false; const R = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(Math.round(x) * PX, Math.round(y) * PX, w * PX, h * PX); };
  const T = t, sc = Math.floor(t * PW * 2 + 0.001);
  for (let i = 0; i < 12; i++) R(0, i * 8, GW, 8, ['#6fc3ee', '#7ccaf0', '#89d1f2', '#96d8f4', '#a3dff6', '#b0e5f7', '#bdeaf7', '#caeff6', '#d7f3f3', '#e2f5ee', '#ecf6e6', '#f4f6dc'][i]);
  R(196, 12, 14, 14, '#fff3b0'); R(199, 9, 8, 20, '#fff3b0'); R(193, 15, 20, 8, '#fff3b0');
  for (let i = 0; i < 4; i++) { const x = (((i * 80 - Math.round(T * 320)) % 320) + 320) % 320 - 40, y = [14, 30, 8, 24][i]; R(x, y + 4, 30, 6, '#fff'); R(x + 5, y, 16, 5, '#fff'); R(x + 9, y - 3, 8, 4, '#fff'); R(x + 2, y + 9, 26, 2, '#cfe6f2'); }
  for (let i = 0; i < 9; i++) { const x = (((i * 40 - Math.round(sc / 2)) % 360) + 360) % 360 - 50, h = [26, 20][i % 1 ? 1 : 0]; for (let k = 0; k < 13; k++) R(x + k * 2 - 2, 84 - h + Math.abs(k - 7) * 2, 3, h - Math.abs(k - 7) * 2 + 4, '#9ccf9a'); }
  R(0, 84, GW, 20, '#9ccf9a'); R(0, 99, GW, 5, '#84bd86');
  // rumah
  for (const q of [0, 1]) for (const [hx, w, h, c, d] of HS) { const x = hx + q * PW - (sc % PW); if (x > GW || x + w < 0) continue; const y = 104 - h; R(x, y, w, h, c); R(x + w - 5, y, 5, h, d); for (let k = 0; k < 9; k++) R(x - 3 + k * 2, y - k * 1 - 1, w + 6 - k * 4, 1, k % 3 ? '#7a3b3b' : '#934a45'); R(x + 7, y - 15, 5, 10, '#8f6a5a'); for (let a = 0; a < Math.floor((w - 8) / 12); a++) for (let b = 0; b < Math.floor((h - 20) / 13); b++) { R(x + 5 + a * 12, y + 5 + b * 13, 8, 8, '#fff'); R(x + 6 + a * 12, y + 6 + b * 13, 6, 6, (a + b + hx) % 3 ? '#4a6f8f' : '#ffe38a'); R(x + 9 + a * 12, y + 5 + b * 13, 1, 8, '#fff'); } R(x + Math.floor(w / 2) - 4, 92, 9, 12, '#5f4034'); R(x + Math.floor(w / 2) + 2, 98, 1, 1, '#ffd84a'); R(x + w + 2, 95, 2, 9, '#6b6f78'); R(x + w, 91, 7, 5, '#d63a3a'); R(x + w + 1, 92, 4, 1, '#fff'); const fl = ((x + w - 105 + 400) % 400) < 400 && x + w < 108 && x + w > 20; if (fl) R(x + w + 6, 87, 1, 5, '#ffd84a'), R(x + w + 6, 87, 3, 2, '#ffd84a'); }
  R(0, 104, GW, 5, '#c9c2b4'); for (let i = 0; i < 26; i++) R((((i * 10 - sc) % 260) + 260) % 260 - 10, 104, 1, 5, '#a8a092'); R(0, 109, GW, 26, '#565b6b'); R(0, 109, GW, 1, '#3d414e'); for (let i = 0; i < 9; i++) R((((i * 32 - sc * 1) % 288) + 288) % 288 - 20, 121, 16, 2, '#f4f0d8');
  // troli robot
  const fr = Math.floor(t * 120) % 4, bo = fr < 2 ? 0 : 1, X = 96, Y = 88 + bo; R(X - 14, 127, 54, 2, '#3d414e');
  const wh = (cx, cy, rr) => { for (let y = -rr; y <= rr; y++) { const w = Math.floor(Math.sqrt(rr * rr - y * y)); R(cx - w, cy + y, w * 2 + 1, 1, '#22252e'); } for (let y = -rr + 2; y <= rr - 2; y++) { const w = Math.floor(Math.sqrt((rr - 2) ** 2 - y * y)); R(cx - w, cy + y, w * 2 + 1, 1, '#9aa2b0'); } if (fr % 2) { R(cx - rr + 2, cy, rr * 2 - 3, 1, '#22252e'); R(cx, cy - rr + 2, 1, rr * 2 - 3, '#22252e'); } else for (let k = -rr + 3; k < rr - 2; k++) { R(cx + k, cy + k, 1, 1, '#22252e'); R(cx + k, cy - k, 1, 1, '#22252e'); } R(cx - 1, cy - 1, 3, 3, '#d63a3a'); };
  wh(X - 6, 120, 7); R(X - 16, Y + 14, 28, 12, '#2f6fd0'); R(X - 16, Y + 14, 28, 2, '#6aa2f0'); R(X - 16, Y + 24, 28, 2, '#1d4a94'); R(X - 12, Y + 18, 10, 6, '#fff'); R(X - 11, Y + 19, 3, 2, '#d63a3a'); R(X - 7, Y + 21, 4, 1, '#9aa2b0'); for (let i = 0; i < 4; i++) { R(X - 14 + i * 6, Y + 8 + (i % 2) * 2, 5, 7, ['#fff', '#f2c85b', '#fff', '#ffb0a0'][i]); } R(X + 10, Y + 22, 24, 3, '#22252e'); R(X + 30, Y + 8, 2, 16, '#22252e'); R(X + 24, Y + 8, 9, 2, '#22252e'); wh(X + 33, 120, 7); wh(X + 9, 121, 6);
  R(X + 6, Y + 2, 16, 18, '#e9edf2'); R(X + 20, Y + 2, 2, 18, '#b5bfcc'); R(X + 9, Y + 7, 6, 5, '#2f6fd0'); R(X + 10, Y + 8, 2, 2, fr % 2 ? '#8dff9a' : '#ffe38a'); R(X + 3, Y - 16, 23, 17, '#e9edf2'); R(X + 24, Y - 16, 2, 17, '#b5bfcc'); R(X + 6, Y - 12, 18, 9, '#22303f'); const bl = Math.floor(t * 120) % 40 === 0; R(X + 11, Y - 10, 3, bl ? 1 : 5, '#7de8ff'); R(X + 18, Y - 10, 3, bl ? 1 : 5, '#7de8ff'); R(X + 2, Y - 21, 25, 6, '#2f6fd0'); R(X + 2, Y - 16, 29, 2, '#1d4a94'); R(X + 12, Y - 20, 5, 3, '#ffd84a'); R(X + 18, Y + 6, 10, 3, '#b5bfcc');
  // surat dilempar ke peti
  const N = 6, u = (t * N * 2) % 1; for (let k = 0; k < 2; k++) { const v = (u + k * 0.5) % 1; if (v < 0.62) { const q = v / 0.62, x = X + 4 - q * 52, y = Y + 4 - 46 * q * (1 - q) * 1.6 + 4 * q; R(x, y, 7, 5, '#fff'); R(x, y, 7, 1, '#9aa2b0'); R(x + 3, y + 2, 1, 1, '#d63a3a'); } }
  for (let i = 0; i < 3; i++) { const v = (T * 30 + i / 3) % 1; R(X - 20 - v * 22, 122 - v * 6, 3 - Math.floor(v * 2), 3 - Math.floor(v * 2), '#9a9fae'); }
};
/** Robot posmen beroda tiga menghantar surat di pekan kecil, pixel art. */
export const Z0283PostTrike: React.FC = () => {
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
