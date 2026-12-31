import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Jam istana al-Jazari dalam pixel art: dua belas pintu terbuka satu demi satu, helang menjatuhkan bola ke dalam pasu. */
const PW = 320, PH = 180;
const rn = mulberry32(5);
const ST = Array.from({length: 90}, () => ({x: Math.floor(rn() * PW), y: Math.floor(rn() * 100), p: rn(), k: 1 + Math.floor(rn() * 3), b: rn() > 0.8}));
const BRK = Array.from({length: 260}, () => ({x: Math.floor(rn() * PW), y: Math.floor(rn() * PH), c: rn()}));
const P = {n0: '#0f1030', n1: '#1b1c4d', n2: '#30307a', n3: '#5a4a9c', n4: '#a0609c', n5: '#e88a7a', w0: '#6b2f3a', w1: '#a84f43', w2: '#d9845a', w3: '#f2b679', g0: '#8a5a1c', g1: '#e0a030', g2: '#ffdf6b', t0: '#164a5a', t1: '#2a8a8a', t2: '#7fd8c0', c: '#fff4d8', k: '#140c1e', v: '#7a2f5a'};

export const M296CastleClockPixel: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d')!; const r = (x: number, y: number, w: number, h: number, f: string) => { c.fillStyle = f; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
    const disc = (x: number, y: number, q: number, f: string) => { for (let j = -q; j <= q; j++) { const w = Math.floor(Math.sqrt(q * q - j * j + q * 0.6)); r(x - w, y + j, w * 2 + 1, 1, f); } };
    // langit berjalur dengan dither
    const bands = [P.n0, P.n1, P.n2, P.n3, P.n4, P.n5], ys = [0, 34, 66, 94, 116, 132]; bands.forEach((b, i) => { r(0, ys[i], PW, PH, b); if (i) for (let y = 0; y < 6; y++) for (let x = (y % 2); x < PW; x += y < 2 ? 4 : y < 4 ? 2 : 4) r(x + (y > 3 ? 1 : 0), ys[i] + y - 6, 1, 1, b); });
    for (const s of ST) { const on = wave(t, s.k, s.p); if (on > -0.5) r(s.x, s.y, 1, 1, on > 0.4 ? P.c : '#a89ad0'); if (s.b && on > 0.5) { r(s.x - 1, s.y, 3, 1, P.c); r(s.x, s.y - 1, 1, 3, P.c); } }
    // sabit + awan
    disc(44, 34, 13, P.g2); disc(50, 31, 11, P.n1); for (let i = 0; i < 4; i++) { const x = Math.round(((i * 0.25 + t) % 1) * (PW + 70)) - 60, y = 56 + (i % 2) * 22; r(x, y, 34, 3, P.n3); r(x + 6, y - 3, 20, 3, P.n3); r(x + 12, y - 5, 9, 2, P.n4); r(x + 3, y + 3, 24, 1, P.n4); }
    // bandar jauh
    for (let i = 0; i < 26; i++) { const h = 10 + ((i * 37) % 19), x = i * 13 - 4; r(x, 146 - h, 12, 40, P.v); if (i % 4 === 1) { r(x + 2, 143 - h, 8, 3, P.v); r(x + 4, 140 - h, 4, 3, P.v); r(x + 5, 137 - h, 2, 3, P.v); } if (i % 5 === 2) r(x + 4, 132 - h, 3, 20, P.v); if ((i * 7) % 3) r(x + 3, 150 - h, 2, 3, wave(t, 2, i * 0.13) > -0.6 ? P.g1 : P.w0); }
    r(0, 158, PW, 22, P.t0); for (let y = 0; y < 5; y++) for (let x = (y % 2) * 8; x < PW; x += 16) { r(x, 159 + y * 5, 14, 3, P.t1); r(x, 159 + y * 5, 14, 1, P.t2); }
    // fasad istana: kanan tengah
    const X = 118, Wd = 172, Y = 40; r(X - 4, 160, Wd + 14, 4, '#0b2f3a'); r(X, Y, Wd, 120, P.w2); r(X, Y, 3, 120, P.w3); r(X + Wd - 4, Y, 4, 120, P.w1);
    for (const b of BRK) if (b.x > X + 3 && b.x < X + Wd - 8 && b.y > Y + 2 && b.y < 158) { r(b.x, b.y, 4, 2, b.c > 0.5 ? P.w3 : P.w1); }
    for (let i = 0; i < 15; i++) { r(X + i * 12, Y - 7, 7, 7, P.w2); r(X + i * 12, Y - 7, 7, 1, P.w3); r(X + i * 12 + 6, Y - 6, 1, 6, P.w1); } r(X - 3, Y, Wd + 6, 3, P.g1); r(X - 3, Y + 3, Wd + 6, 1, P.g0);
    // menara tepi
    for (const mx of [X - 14, X + Wd]) { r(mx, 26, 14, 134, P.w3); r(mx + 9, 26, 5, 134, P.w2); r(mx - 2, 24, 18, 3, P.t1); r(mx - 2, 24, 18, 1, P.t2); r(mx + 1, 18, 12, 6, P.t1); r(mx + 3, 14, 8, 4, P.t1); r(mx + 5, 10, 4, 4, P.t1); r(mx + 3, 15, 2, 8, P.t2); r(mx + 6, 5, 2, 5, P.g1); for (let k = 0; k < 4; k++) { r(mx + 5, 40 + k * 28, 4, 8, P.k); r(mx + 6, 39 + k * 28, 2, 1, P.k); r(mx + 5, 42 + k * 28, 4, 6, P.g1); } }
    // roda langit di atas tengah
    const wx = X + 86, wy = 26; disc(wx, wy, 19, P.g0); disc(wx, wy, 17, P.g1); disc(wx, wy, 14, P.n1); for (let i = 0; i < 12; i++) { const a = TAU * (i / 12 + t), x = wx + Math.round(11 * Math.cos(a)), y = wy + Math.round(11 * Math.sin(a)); r(x, y, 1, 1, P.c); if (i % 3 === 0) { r(x - 1, y, 3, 1, P.g2); r(x, y - 1, 1, 3, P.g2); } } disc(wx, wy, 5, P.g2); disc(wx + 2, wy - 1, 4, P.n1);
    // dua belas pintu
    const q = t * 14; for (let i = 0; i < 12; i++) { const x = X + 9 + i * 13, y = Y + 11, o = Math.min(1, Math.max(0, (q - i) * 1.4)) * (1 - Math.min(1, Math.max(0, (q - 12.6) * 1.2))), w = Math.round(5 * o); r(x - 1, y - 1, 12, 19, P.g0); r(x, y, 10, 17, P.k); r(x, y, 10, 17, o > 0.1 ? P.g2 : P.t0); if (o > 0.1) { r(x + 1, y + 1, 8, 15, P.g1); r(x + 4, y + 4, 2, 9, P.c); r(x + 2, y + 7, 6, 3, P.c); r(x + 1, y + 8, 8, 1, P.c); r(x + 3, y + 6, 4, 5, P.c); } const dw = 5 - w; if (dw > 0) { r(x, y, dw, 17, P.t1); r(x + 10 - dw, y, dw, 17, P.t1); r(x, y, dw, 1, P.t2); r(x + 10 - dw, y, dw, 1, P.t2); if (dw > 3) { r(x + 3, y + 8, 1, 2, P.g2); r(x + 6, y + 8, 1, 2, P.g2); } } r(x + 2, y - 3, 6, 1, P.g1); }
    // barisan dua belas lampu bulat
    for (let i = 0; i < 12; i++) { const on = q > i && q < 13.3, x = X + 14 + i * 13; disc(x, Y + 37, 3, P.g0); disc(x, Y + 37, 2, on ? P.g2 : P.w0); if (on) r(x - 1, Y + 36, 1, 1, P.c); }
    // gerbang besar tengah
    const gx = X + 62, gy = 92; r(gx - 5, gy - 6, 58, 74, P.t0); r(gx - 4, gy - 5, 56, 72, P.t1); for (let k = 0; k < 14; k++) { r(gx - 3 + k * 4, gy - 4, 2, 2, P.t2); if (k < 17) { r(gx - 3, gy + 1 + k * 5, 2, 2, P.g2); r(gx + 49, gy + 1 + k * 5, 2, 2, P.g2); } } for (let j = 0; j < 68; j++) { const w = j < 18 ? Math.round(21 * Math.sqrt(1 - ((18 - j) / 18) ** 1.6)) : 21; r(gx + 24 - w, gy + j, w * 2, 1, P.k); if (w > 4) r(gx + 26 - w, gy + j + 1, w * 2 - 4, 1, j < 34 ? P.w0 : P.w1); } for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { r(gx + 9 + i * 9, gy + 24 + j * 11, 6, 8, P.w0); r(gx + 10 + i * 9, gy + 25 + j * 11, 4, 6, P.g0); r(gx + 11 + i * 9, gy + 27 + j * 11, 2, 2, P.g2); }
    // helang + bola + pasu kiri kanan
    for (const s of [-1, 1]) { const u = (t * 2 + (s > 0 ? 0.5 : 0)) % 1, fx = X + 86 + s * 58, fy = 96, bow = u < 0.18 ? Math.round(Math.sin(u / 0.18 * Math.PI) * 3) : 0; r(fx - 16, fy - 14, 32, 40, P.w1); r(fx - 14, fy - 12, 28, 36, P.k); r(fx - 13, fy - 11, 26, 34, P.n2); r(fx - 9, fy + 6, 18, 2, P.g1);
      r(fx - 4, fy - 4 + bow, 8, 10, P.g1); r(fx - 3, fy - 7 + bow, 6, 5, P.g2); r(fx - s * 4 - 1, fy - 5 + bow, 2, 2, P.w0); r(fx - s * 1 - 1, fy - 6 + bow, 1, 1, P.k); const wg = u < 0.3 ? (Math.floor(u * 40) % 2) * 3 : 0; r(fx - 8, fy - 3 - wg + bow, 4, 7, P.g0); r(fx + 4, fy - 3 - wg + bow, 4, 7, P.g0);
      const vy = 146; r(fx - 9, vy, 18, 2, P.g2); r(fx - 7, vy + 2, 14, 2, P.g0); r(fx - 9, vy + 4, 18, 8, P.g1); r(fx - 9, vy + 4, 3, 8, P.g2); r(fx - 7, vy + 12, 14, 2, P.g0); r(fx - 5, vy + 7, 10, 2, P.t1); if (u > 0.1 && u < 0.5) { const f = (u - 0.1) / 0.4, by = fy + 2 + (vy - fy - 4) * f * f; disc(fx - s * 4 * (1 - f), Math.round(by), 2, P.g2); r(fx - s * 4 * (1 - f) - 1, Math.round(by) - 1, 1, 1, P.c); } if (u > 0.5 && u < 0.72) { const k = Math.floor((u - 0.5) * 36); for (const [a, b] of [[-1, -1], [1, -1], [0, -1.4], [-1.4, -0.4], [1.4, -0.4]]) r(fx + a * (4 + k), vy - 2 + b * (3 + k * 0.8), 1, 1, k < 5 ? P.c : P.g1); } }
    // tanglung tiang kiri dan pokok
    for (const [x, s] of [[24, 1], [92, 0.9], [306, 1]] as const) { r(x, 118, 2, 42, P.k); r(x - 4, 108, 10, 2, P.g0); r(x - 3, 110, 8, 9, P.g0); r(x - 2, 111, 6, 7, wave(t, 5, x * 0.1) > -0.3 ? P.g2 : P.g1); r(x - 1, 106, 4, 2, P.g0); r(x - 3, 158, 8, 3, P.k); void s; }
    { const x = 58, sw = Math.round(wave(t, 1)); for (let j = 0; j < 46; j++) r(x + Math.round(Math.sin(j / 18) * 3) + (j > 34 ? sw : 0), 160 - j, 4, 1, j % 5 ? P.w0 : P.w1); for (const [dx, dy, l] of [[-1, -0.3, 20], [1, -0.3, 20], [-1, 0.25, 18], [1, 0.25, 18], [-0.6, -0.9, 14], [0.6, -0.9, 14]]) for (let k = 0; k < l; k++) { const px = x + 4 + sw + dx * k, py = 113 + dy * k + (k * k) / 34; r(px, py, 2, 2, P.t1); r(px, py + 2, 1, k % 3 ? 2 : 1, P.t0); r(px, py, 1, 1, P.t2); } r(x + 2 + sw, 114, 3, 3, P.g1); r(x + 6 + sw, 115, 3, 3, P.w1); }
  }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={PW} height={PH} style={{width: W, height: H, imageRendering: 'pixelated'}} /></AbsoluteFill>;
};
