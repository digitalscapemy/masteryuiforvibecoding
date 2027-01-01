import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const kf = (t: number, k: number[][]) => { const x = fr(t); let i = k.length - 1; for (let j = 0; j < k.length; j++) if (x >= k[j][0]) i = j; if (x < k[0][0]) i = k.length - 1; const a = k[i], b = k[(i + 1) % k.length], s = fr(b[0] - a[0]) || 1, u = fr(x - a[0]) / s; return a[1] + (b[1] - a[1]) * u * u * (3 - 2 * u); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** istana kasar menjadi halus lapisan demi lapisan; piksel mengecil dan membesar. Teknik: pixel art. */
const scn = (x: number, y: number) => { // warna adegan istana pada koordinat 0..1
  const r = Math.hypot(x - 0.74, (y - 0.24) * 0.56); let k = y < 0.62 ? mix('#4a3a7a', '#ffc09a', ss(0, 0.62, y)) : '#ffc09a'; if (r < 0.075) k = '#fff0c0'; else if (r < 0.1) k = mix(k, '#fff0c0', 0.35); for (const [a, b, w] of [[0.2, 0.18, 0.12], [0.5, 0.12, 0.09], [0.88, 0.36, 0.1]]) if (Math.abs(y - b - 0.012 * Math.sin(x * 50)) < 0.022 && Math.abs(x - a) < w) k = '#ffd8c0'; const h1 = 0.6 + 0.05 * Math.sin(x * 9 + 1), h2 = 0.7 + 0.06 * Math.sin(x * 6 + 4) - 0.12 * Math.exp(-(((x - 0.4) / 0.2) ** 2)), h3 = 0.86 + 0.03 * Math.sin(x * 11); if (y > h1) k = '#7a6aa8'; if (y > h2) k = y < h2 + 0.02 ? '#5fc0a8' : '#2f8a80'; const T = (cx: number, w: number, top: number, roof: number, c1: string) => { if (Math.abs(x - cx) < w && y > top && y < 0.7) k = x < cx - w * 0.2 ? c1 : mix(c1, '#4a2a5a', 0.32); if (y > top - roof && y <= top && Math.abs(x - cx) < ((y - top + roof) / roof) * w * 1.35) k = x < cx ? '#e8605a' : '#b03a5a'; }; if (Math.abs(x - 0.4) < 0.13 && y > 0.45 && y < 0.7) { const m = Math.floor((x + 1) / 0.02) % 2; if (y > 0.47 || m) k = x < 0.36 ? '#f4e0d0' : '#d8b8b8'; } T(0.27, 0.032, 0.38, 0.13, '#f8ead8'); T(0.53, 0.032, 0.38, 0.13, '#f8ead8'); T(0.4, 0.042, 0.28, 0.17, '#fff2e0'); T(0.335, 0.022, 0.42, 0.1, '#f8ead8'); T(0.465, 0.022, 0.42, 0.1, '#f8ead8'); if (Math.abs(x - 0.4) < 0.022 && y > 0.6 && y < 0.7) k = '#6a3a4a'; for (const [a, b] of [[0.4, 0.36], [0.27, 0.45], [0.53, 0.45], [0.35, 0.55], [0.45, 0.55]]) if (Math.abs(x - a) < 0.008 && Math.abs(y - b) < 0.022) k = '#ffd06a'; if (y > 0.7 && y > h2 && Math.abs(x - 0.4 - 0.1 * Math.sin((y - 0.7) * 9)) < 0.018 + (y - 0.7) * 0.12) k = '#f4d8b0'; if (y > h3) k = '#1f5a5a'; for (let i = 0; i < 9; i++) { const a = 0.05 + i * 0.118 + (i % 3) * 0.02; if (y > h3 - 0.13 && y < h3 + 0.01 && Math.abs(x - a) < ((y - h3 + 0.13) / 0.14) * 0.026) k = x < a ? '#2f7a6a' : '#1f5a5a'; } return k; };
const SZ = [120, 60, 40, 20, 10];
const BG = (c: any) => fill(c, '#4a3a7a');
const DR = (c: any, t: number) => {
  const sc = kf(t + 0.55, [[0, 0], [0.5, 5.2], [0.68, 5.2], [0.95, 0]]); const J = (i: number, j: number) => ((i * 0.61803 + j * 0.38197 * 3.1) % 1);
  for (let y = 0; y < H; y += 120) for (let x = 0; x < W; x += 120) { const rec = (X: number, Y: number, L: number) => { const S = SZ[L], n = L < 4 ? S / SZ[L + 1] : 0, d = Math.hypot(X + S / 2 - 780, Y + S / 2 - 520) / 1300, go = L < 4 && sc > L + 0.25 + d * 0.75 + J(X / 10, Y / 10) * 0.25; if (go) { for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) rec(X + a * SZ[L + 1], Y + b * SZ[L + 1], L + 1); } else { const k = scn((X + S / 2) / W, (Y + S / 2) / H), e = L < 4 ? ss(0, 0.2, sc - L - 0.05 - d * 0.75 - J(X / 10, Y / 10) * 0.25) : 0; c.fillStyle = mix(k, '#ffffff', e * 0.35); c.fillRect(X, Y, S + 0.5, S + 0.5); if (S > 20) { c.fillStyle = 'rgba(255,255,255,0.1)'; c.fillRect(X, Y, S, 3); c.fillRect(X, Y, 3, S); } } }; rec(x, y, 0); }
};
export const Z0480SuperResolution: React.FC = () => <Scene bg={BG} draw={DR} />;
