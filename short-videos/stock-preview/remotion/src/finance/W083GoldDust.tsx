import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Syiling emas daripada puluhan ribu zarah; sisi kanan terurai jadi debu ditiup angin, sentiasa diganti semula. Canvas deterministik. */
const r = mulberry32(183), CX = 620, CY = 540, R = 330;
const shade = (x: number, y: number) => { const q = Math.hypot(x, y) / R, a = Math.atan2(y, x); let l = 0.55 - 0.32 * (x * 0.6 + y * 0.8) / R; if (q > 0.93) l += 0.28; else if (q > 0.9) l -= 0.3; if (q > 0.72 && q < 0.75) l -= 0.32; if (q > 0.75 && q < 0.765) l += 0.25; if (q > 0.8 && q < 0.87 && Math.abs(Math.sin(a * 20)) > 0.75) l += 0.3; const s = Math.cos(a * 5 + Math.PI / 2) * 0.13 + 0.38; if (q < s) l += 0.2; if (Math.abs(q - s) < 0.018) l -= 0.34; return Math.max(0.05, Math.min(1, l + (r() - 0.5) * 0.16)); };
const N = 34000, P = (() => { const o: number[][] = []; while (o.length < N) { const x = (r() * 2 - 1) * R, y = (r() * 2 - 1) * R; if (x * x + y * y > R * R) continue; o.push([x, y, shade(x, y), r(), r(), 1 + Math.floor(r() * 2), r(), 1.7 + r() * 2]); } return o; })();
const B = 16, BK = Array.from({length: 34}, () => [r(), r(), r()]);
export const W083GoldDust: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0);
    const bg = g.createRadialGradient(CX, CY, 60, CX, CY, 1500); bg.addColorStop(0, '#173028'); bg.addColorStop(0.45, '#0b1a16'); bg.addColorStop(1, '#030807'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    const gl = g.createRadialGradient(CX, CY, R * 0.6, CX, CY, R * 2.1); gl.addColorStop(0, 'rgba(255,200,90,.26)'); gl.addColorStop(1, 'rgba(255,200,90,0)'); g.fillStyle = gl; g.fillRect(0, 0, W, H);
    const lots: number[][] = Array.from({length: B * 4}, () => []), fr = 0.12 + 0.1 * Math.sin(TAU * t);
    for (const [x, y, l, a, b, k, w, s] of P) {
      // kebarangkalian terurai naik ke arah kanan
      const e = Math.max(0, Math.min(1, (x / R + 0.35 - fr * 0.6 + 0.16 * Math.sin(y / 46 + TAU * t + w * 1.2)) / 1.15)), life = e ** 1.3, u = (t * k + a) % 1, st = 1 - life * 0.93; let X = CX + x, Y = CY + y, al = 3, sz = s, L = l;
      if (u > st) { const f = (u - st) / (1 - st), d = f * f * 0.35 + f * 0.65; X += d * (560 + 760 * b) * (0.5 + 0.7 * life); Y += -d * (60 + 260 * w) + 56 * Math.sin(d * 7 + y / 90 + TAU * t) * d + (w - 0.5) * 190 * d; al = Math.min(3, Math.floor((1 - f) * 4.4)); sz = s * (1 - f * 0.45); L = Math.min(1, l + 0.2 * f); }
      else if (u < 0.05 && life > 0.02) al = Math.min(3, Math.floor((u / 0.05) * 4));
      lots[Math.min(B - 1, Math.floor(L * B)) * 4 + al].push(X, Y, sz);
    }
    lots.forEach((q, i) => { if (!q.length) return; const l = Math.floor(i / 4) / (B - 1), A = [0.22, 0.45, 0.72, 1][i % 4], c = l < 0.5 ? [90 + 280 * l, 48 + 220 * l, 10 + 70 * l] : [230 + 50 * (l - 0.5), 158 + 180 * (l - 0.5), 45 + 270 * (l - 0.5)]; g.fillStyle = `rgba(${c.map((v) => Math.round(Math.min(255, v))).join(',')},${A})`; for (let k = 0; k < q.length; k += 3) g.fillRect(q[k], q[k + 1], q[k + 2], q[k + 2]); });
    g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 34; i++) { const e = BK[i], u = (t * (1 + (i % 2)) + e[0]) % 1, x = CX + 180 + u * 1150, y = CY - 230 + e[1] * 460 - u * 170 + 50 * Math.sin(u * 6 + i), q = (1.5 + e[2] ** 3 * 9) * Math.sin(u * Math.PI), G = g.createRadialGradient(x, y, 0, x, y, q * 4 + 0.1); G.addColorStop(0, 'rgba(255,232,170,.75)'); G.addColorStop(1, 'rgba(255,200,90,0)'); g.fillStyle = G; g.beginPath(); g.arc(x, y, q * 4 + 0.1, 0, 7); g.fill(); } g.globalCompositeOperation = 'source-over';
  }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
