import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Mozek: tren laju melintas di stesen terowong; jubin terkeluar dari barisan dan bertukar merah semasa ia lalu. */
const S = 20, NX = W / S, NY = H / S;
const RN = (() => { const r = mulberry32(6); return Array.from({length: NX * NY}, () => [r(), r(), r(), r()]); })();
const mix = (a: number[], b: number[], k: number) => a.map((v, i) => v + (b[i] - v) * k);
const TQ = [38, 158, 160], DT = [18, 84, 98], WH = [238, 240, 232], RD = [214, 52, 44], DK = [20, 34, 46], AM = [250, 190, 80];
export const Y397MosaicTrain: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.fillStyle = '#c9c4b4'; c.fillRect(0, 0, W, H);
    // tren: hidung ke kanan, panjang 2900, dua kali lalu
    const LEN = 2900, tr = -300 + ((t * 2 + 0.55) % 1) * 5400, nose = tr, tail = tr - LEN, Y0 = 560, Y1 = 830;
    const col = (px: number, py: number, k: number[]): number[] => {
      const inX = px < nose && px > tail;
      if (inX && py > Y0 && py < Y1) {
        const d = nose - px, dt2 = px - tail, nz = Math.min(1, d / 420), tz = Math.min(1, dt2 / 420), top = Y0 + (Y1 - Y0 - 60) * (1 - Math.sqrt(1 - (1 - nz) ** 2)) + (Y1 - Y0 - 60) * (1 - Math.sqrt(1 - (1 - tz) ** 2));
        if (py > top) {
          if (py > Y1 - 30) return DK; if (py > Y1 - 70) return RD; if (py > Y1 - 90) return WH;
          if (d > 90 && d < 260 && py < top + 74 && py > top + 14) return DK;
          const wx = ((d % 290) + 290) % 290; if (d > 420 && dt2 > 420 && py > Y0 + 50 && py < Y0 + 120) return wx > 34 && wx < 250 ? (wx % 72 < 58 ? AM : WH) : wx < 18 ? DK : WH;
          return py < top + 26 ? [255, 255, 250] : mix(WH, [196, 206, 206], (py - Y0) / 260);
        }
      }
      if (py > 830) { if (py < 852) return [70, 78, 84]; if (py < 892) return AM; const u = Math.floor((px + (py - 892) * 0.4 * (px > 960 ? -1 : 1)) / 120) % 2; return mix(u ? [214, 210, 194] : [186, 184, 170], WH, k[0] * 0.4); }
      if (py > 520) { const l = Math.floor(px / 160) % 2; return py < 560 ? (l ? DT : TQ) : mix([26, 44, 56], [44, 68, 80], ((px / 40) | 0) % 5 === 0 ? 1 : 0); }
      // dinding + gerbang
      const ax = ((px % 480) + 480) % 480 - 240, ay = 520 - py, rr = Math.hypot(ax, ay * 0.82); if (rr < 176) return mix([22, 100, 116], [92, 206, 204], ay / 260); if (rr < 214) return Math.floor((Math.atan2(ay, ax) + 4) * 8) % 2 ? WH : RD; if (py < 60) return Math.floor(px / 40) % 2 ? DT : TQ; if (py < 90) return WH;
      return mix(TQ, [120, 206, 198], 0.25 + 0.5 * k[0]);
    };
    const hue = (x: number, y: number) => 0.5 + 0.5 * Math.sin(x * 0.09 + y * 0.13 - TAU * t * 4);
    for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
      const k = RN[j * NX + i], x = (i + 0.5) * S, y = (j + 0.5) * S;
      // kuasa gangguan: berhampiran hidung tren dan ekor
      const dn = Math.abs(x - nose + 260) / 420, g = Math.max(0, 1 - dn) * Math.max(0, 1 - Math.abs(y - 640) / 520), band = Math.sin(j * 1.7 + Math.floor(t * 40) * 2.1) > 0.45 ? 1 : 0, gl = g > 0.12 && k[2] < g * 0.9;
      const sx = gl && band ? (k[1] - 0.5) * 260 * g : 0; let q = col(x + sx, y, k); const red = gl && k[3] > 0.72; if (red) q = RD; else if (gl && k[3] > 0.6) q = DK;
      const lit = 0.86 + 0.2 * k[1] + 0.07 * hue(i, j), ox = gl ? (k[1] - 0.5) * 26 * g : 0, oy = gl ? (k[0] - 0.5) * 34 * g : 0, a = (k[2] - 0.5) * 0.16 + (gl ? (k[3] - 0.5) * 1.3 * g : 0), h = S / 2 - 1.3;
      c.save(); c.translate(x + ox, y + oy); c.rotate(a); if (gl) { c.fillStyle = 'rgba(20,20,20,0.35)'; c.fillRect(-h + 4, -h + 5, h * 2, h * 2); }
      c.fillStyle = `rgb(${q.map((v) => Math.min(255, Math.round(v * lit))).join(',')})`; c.fillRect(-h, -h, h * 2, h * 2); c.fillStyle = 'rgba(255,255,255,0.26)'; c.fillRect(-h, -h, h * 2, 2.4); c.fillRect(-h, -h, 2.4, h * 2); c.fillStyle = 'rgba(0,0,0,0.2)'; c.fillRect(-h, h - 2.4, h * 2, 2.4); c.fillRect(h - 2.4, -h, 2.4, h * 2); c.restore();
    }
    const v = c.createRadialGradient(W / 2, H * 0.45, 500, W / 2, H / 2, 1250); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(6,26,34,0.5)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
  }, [t]);
  return <AbsoluteFill style={{background: '#c9c4b4'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
