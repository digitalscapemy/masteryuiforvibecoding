import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Kapur pada papan hitam: tulang patah merapat, kalus dilukis di celah, kemudian garis dipadam dan retak semula. */
const sm = (a: number, b: number, x: number) => {const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k);};
type Q = [number, number];
const curve = (P: Q[], n = 14): Q[] => {const o: Q[] = []; for (let i = 0; i < P.length - 1; i++) for (let k = 0; k < n; k++) {const f = k / n, a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)], q = (m: number) => 0.5 * (2 * b[m] + (c[m] - a[m]) * f + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * f * f + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * f ** 3); o.push([q(0), q(1)]);} o.push(P[P.length - 1]); return o;};
const LEFT = curve([[-20, -62], [-160, -58], [-330, -60], [-440, -78], [-500, -140], [-590, -150], [-640, -90], [-620, -20], [-622, 30], [-645, 96], [-590, 156], [-500, 142], [-440, 80], [-330, 60], [-160, 60], [-14, 64]]);
const CR: Q[] = [[-20, -62], [10, -40], [-24, -16], [18, 4], [-18, 28], [12, 44], [-14, 64]];
const RIGHT = curve([[-20, -62], [150, -60], [330, -58], [440, -80], [520, -150], [610, -140], [644, -70], [600, -10], [640, 60], [610, 140], [520, 156], [440, 84], [330, 62], [150, 62], [-14, 64]]);

export const D228BoneChalk: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!;
    g.setTransform(2, 0, 0, 2, 0, 0); g.globalAlpha = 1;
    const bg = g.createLinearGradient(0, 0, W, H); bg.addColorStop(0, '#26302f'); bg.addColorStop(0.5, '#1d2625'); bg.addColorStop(1, '#141b1b'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    const R = mulberry32(3);
    for (let i = 0; i < 26; i++) {const x = R() * W, y = R() * H, l = 260 + R() * 500, a = (R() - 0.5) * 0.5, q = g.createLinearGradient(x, y - 60, x, y + 60); q.addColorStop(0, 'rgba(220,235,230,0)'); q.addColorStop(0.5, `rgba(220,235,230,${0.02 + R() * 0.035})`); q.addColorStop(1, 'rgba(220,235,230,0)'); g.save(); g.translate(x, y); g.rotate(a); g.translate(-x, -y); g.fillStyle = q; g.fillRect(x - l / 2, y - 60, l, 120); g.restore();}
    // garis kapur: titik berbutir
    const chalk = (P: Q[], col: string, w: number, u0 = 0, u1 = 1, seed = 1, al = 1) => {
      const r = mulberry32(seed); let L = 0; const S: number[] = [0]; for (let i = 1; i < P.length; i++) {L += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); S.push(L);}
      g.fillStyle = col; let j = 1; const st = 1.5; w *= 1.5;
      for (let d = 0; d < L; d += st) {
        const a = r(), b = r(), c = r(), e = r(); if (d < u0 * L || d > u1 * L) continue;
        while (j < S.length - 1 && S[j] < d) j++;
        const f = (d - S[j - 1]) / (S[j] - S[j - 1] || 1), x = P[j - 1][0] + (P[j][0] - P[j - 1][0]) * f, y = P[j - 1][1] + (P[j][1] - P[j - 1][1]) * f;
        g.globalAlpha = al * (0.45 + a * 0.5); g.fillRect(x + (b - 0.5) * w - 1.2, y + (c - 0.5) * w - 1.2, 2 + e * 3.4, 2 + a * 3);
        if (e > 0.35) {g.globalAlpha = al * 0.6; g.fillRect(x + (c - 0.5) * w * 0.8, y + (e - 0.5) * w * 0.8, 3.6, 3);}
      }
      g.globalAlpha = 1;
    };
    const c = (t + 0.62) % 1, gap = 1 - sm(0.06, 0.24, c) + sm(0.88, 0.99, c), cal = sm(0.26, 0.6, c), er = 1 - sm(0.84, 0.92, c);
    const half = (s: number, fn: () => void) => {g.save(); g.translate(960 + s * gap * 74, 600 + s * gap * 12); g.rotate(-0.1 + s * gap * 0.05); fn(); g.restore();};
    const shade = (x0: number, x1: number, seed: number) => {for (let i = 0; i < Math.abs(x1 - x0) / 17; i++) {const x = Math.min(x0, x1) + i * 17; chalk([[x, 52], [x + 17, 22]], '#a9c4c9', 4, 0, 1, seed + i, 0.55);}};
    half(-1, () => {chalk(LEFT, '#f6f3e6', 8, 0, 1, 11); chalk(CR, '#ff8b7b', 7, 0, 1, 12, 0.5 + gap * 0.5); shade(-420, -34, 100); chalk(curve([[-590, -112], [-560, -118], [-530, -108]]), '#f6f3e6', 6, 0, 1, 15, 0.8);});
    half(1, () => {chalk(RIGHT, '#f6f3e6', 8, 0, 1, 21); if (gap > 0.02) chalk(CR, '#ff8b7b', 7, 0, 1, 22, gap); shade(30, 420, 200); chalk(curve([[540, -112], [580, -112], [606, -90]]), '#f6f3e6', 6, 0, 1, 25, 0.8);});
    // kalus: jaring + lengkung kuning biru
    g.save(); g.translate(960, 600); g.rotate(-0.1);
    chalk(curve([[-150, -64], [-90, -92], [0, -106], [90, -92], [150, -62]]), '#ffd86b', 9, 0, cal, 31, er); chalk(curve([[-150, 64], [-90, 94], [0, 108], [90, 94], [150, 66]]), '#ffd86b', 9, 0, cal, 32, er);
    for (let i = 0; i < 9; i++) {const x = -104 + i * 26, k = sm(0.3 + i * 0.025, 0.4 + i * 0.025, c), h = 94 - Math.abs(i - 4) * 5; chalk([[x - 14, -h], [x + 14, h]], '#7fd3e8', 6, 0, k, 40 + i, er); chalk([[x + 14, -h], [x - 14, h]], '#7fd3e8', 6, 0, k, 60 + i, er);}
    g.restore();
    // bulatan perhatian & anak panah
    const ring: Q[] = Array.from({length: 61}, (_, i) => {const a = (i / 60) * TAU * 1.04 - 2 + 0; return [960 + Math.cos(a) * (212 + i * 0.3), 600 + Math.sin(a) * (196 + i * 0.3)];});
    chalk(ring, '#9be39a', 7, 0, sm(0.5, 0.68, c), 80, er);
    for (const s of [-1, 1]) {const o = Math.sin(TAU * 4 * t) * 10, y = 832; chalk([[960 + s * (330 + o), y], [960 + s * (200 + o), y]], '#f6f3e6', 7, 0, 1, 90, 0.85); chalk([[960 + s * (234 + o), y - 24], [960 + s * (200 + o), y], [960 + s * (234 + o), y + 24]], '#f6f3e6', 7, 0, 1, 91, 0.85);}
    // debu kapur jatuh
    const q = mulberry32(8); g.fillStyle = '#fff'; for (let i = 0; i < 90; i++) {const u = (t * (1 + Math.floor(q() * 2)) + q()) % 1, x = 760 + q() * 400, z = q(); g.globalAlpha = 0.5 * Math.sin(u * Math.PI) * z; g.fillRect(x + Math.sin(u * 6 + z * 9) * 14, 640 + u * 380, 2 + z * 2, 2 + z * 2);} g.globalAlpha = 1;
    // bingkai kayu bawah
    g.fillStyle = '#7a5232'; g.fillRect(0, 1040, W, 40); g.fillStyle = '#a87648'; g.fillRect(0, 1040, W, 8);
    [['#ffd86b', 300], ['#7fd3e8', 420], ['#f6f3e6', 1500]].forEach(([k, x]) => {g.fillStyle = k as string; g.beginPath(); g.roundRect(+x, 1024, 92, 18, 7); g.fill();});
  });
  return <AbsoluteFill style={{background: '#1d2625'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
