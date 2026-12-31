import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

/** Papan flip-dot: ribuan cakera terbalik dalam gelombang, melukis sabit, tanglung, masjid dan ketupat berturutan. */
const P = 24, NX = 76, NY = 41, OX = (W - NX * P) / 2 + P / 2, OY = (H - NY * P) / 2 + P / 2;
const seg = (x: number, y: number, a: number, b: number, c: number, d: number) => x >= a && x <= b && y >= c && y <= d;
type F = (x: number, y: number) => boolean; // koordinat titik relatif pusat
const star = (x: number, y: number, r: number) => { const a = Math.abs(x), b = Math.abs(y); return Math.sqrt(a) + Math.sqrt(b) < Math.sqrt(r); };
const SH: F[] = [
  (x, y) => (Math.hypot(x, y) < 15.6 && Math.hypot(x - 6.2, y - 0) > 12.6) || star(x - 9, y, 7.6),
  (x, y) => seg(x, y, -0.5, 0.5, -19, -15) || (y >= -15 && y < -10 && Math.abs(x) <= 2 + (y + 15) * 1.1) || (y >= -9 && y <= 9 && Math.abs(x) <= 9 - Math.max(0, y) * 0.3 && !(Math.abs(x) <= 6 - Math.max(0, y) * 0.25 && y > -8 && y < 8 && !(Math.hypot(x * 1.5, y - 1) < 4.4))) || (y > 10 && y <= 14 && Math.abs(x) <= 7 - (y - 10)) || seg(x, y, -0.5, 0.5, 15, 18),
  (x, y) => { const dome = y > -9 && y <= 3 && Math.hypot(x / 9.5, (y - 3) / 11.5) < 1, tip = seg(x, y, -0.5, 0.5, -14, -8), body = seg(x, y, -17, 17, 4, 17) && !(Math.hypot(x, (y - 9) * 0.8) < 3.4 || seg(x, y, -3, 3, 9, 17)) && !([-10, 10].some((c) => Math.hypot(x - c, y - 9) < 2.2 || seg(x, y, c - 2, c + 2, 9, 13))), mi = [-22, 22].some((c) => seg(x, y, c - 2, c + 2, -9, 17) || seg(x, y, c - 3, c + 3, -5, -4) || (y >= -14 && y < -9 && Math.abs(x - c) <= (y + 14) * 0.45)); return dome || tip || body || mi; },
  (x, y) => { const d = Math.abs(x) + Math.abs(y); if (d > 17) return x > -7 && x < 8 && y > 14 && y < 20 && (Math.abs(x + 3 + (y - 14) * 0.7) < 1 || Math.abs(x - 3 - (y - 14) * 0.7) < 1); const u = Math.floor((x + y + 34) / 5), v = Math.floor((x - y + 34) / 5), fu = (x + y + 34) % 5, fv = (x - y + 34) % 5; return (u + v) % 2 ? fu > 0.9 : fv > 0.9 && !(fu < 0.5); },
];
const rn = mulberry32(88);
const CELL = Array.from({length: NX * NY}, (_, i) => { const ix = i % NX, iy = Math.floor(i / NX), x = ix - (NX - 1) / 2, y = iy - (NY - 1) / 2; const edge = (iy < 2 || iy > NY - 3) && (ix + (iy < 2 ? iy : NY - 1 - iy)) % 4 === 0; return {x: OX + ix * P, y: OY + iy * P, on: SH.map((f, k) => edge ? k % 2 === 0 : f(Math.round(x), Math.round(y))), d: k(ix, iy) + rn() * 0.05, r: rn()}; });
function k(ix: number, iy: number) { return Math.hypot(ix - NX / 2, (iy - NY / 2) * 1.2) / 62; }

export const M276FlipDotMoon: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null), {width} = useVideoConfig(), S = 2 * (width / W);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d')!; c.setTransform(S, 0, 0, S, 0, 0);
    c.fillStyle = '#101113'; c.fillRect(0, 0, W, H); const q = t * 4, n = Math.floor(q) % 4, f = q % 1;
    for (const d of CELL) {
      // 0.5 pertama tahan, kemudian gelombang ke corak seterusnya
      const p = Math.min(1, Math.max(0, (f - 0.42 - d.d * 0.5) / 0.13)), a = d.on[n], b = d.on[(n + 1) % 4], e = p * p * (3 - 2 * p), flip = a !== b, ang = flip ? e * Math.PI : 0, co = Math.cos(ang), lit = co >= 0 ? a : b, h = Math.max(0.07, Math.abs(co)), R = 10.2;
      c.fillStyle = '#060708'; c.beginPath(); c.roundRect(d.x - 11.4, d.y - 11.4, 22.8, 22.8, 5); c.fill();
      c.fillStyle = '#1d1f23'; c.beginPath(); c.roundRect(d.x - 11.4, d.y + 9.6, 22.8, 1.8, 1); c.fill();
      c.save(); c.translate(d.x, d.y); c.rotate(-Math.PI / 4); c.scale(1, h);
      const sh = 0.82 + 0.18 * d.r + (flip ? Math.sin(ang) * 0.35 : 0), sheen = 1 - (d.x + d.y) / (W + H) * 0.28;
      if (lit) c.fillStyle = `rgb(${Math.min(255, 255 * sh * sheen)},${Math.min(255, 208 * sh * sheen)},${46 * sh * sheen})`; else { const v = 34 * sh * sheen * (1 + Math.sin(ang) * 1.6); c.fillStyle = `rgb(${v},${v + 1},${v + 5})`; }
      c.beginPath(); c.arc(0, 0, R, 0, 7); c.fill(); c.fillStyle = lit ? 'rgba(255,250,210,.4)' : 'rgba(255,255,255,.07)'; c.beginPath(); c.arc(0, 0, R - 1, Math.PI * 1.1, Math.PI * 1.9); c.arc(0, 3, R, Math.PI * 1.86, Math.PI * 1.14, true); c.fill(); c.restore();
    }
    const v = c.createLinearGradient(0, 0, W, H); v.addColorStop(0, 'rgba(255,255,255,.07)'); v.addColorStop(0.4, 'rgba(255,255,255,0)'); v.addColorStop(1, 'rgba(0,0,0,.4)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
  }, [t, S]);
  return <AbsoluteFill><canvas ref={ref} width={W * S} height={H * S} style={{width: W, height: H}} /></AbsoluteFill>;
};
