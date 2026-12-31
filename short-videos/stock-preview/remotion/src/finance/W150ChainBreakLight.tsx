import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kanvas zarah: rantai dibina dari ribuan titik cahaya; pautan tengah menegang, pecah jadi letusan, kemudian bercantum semula. */
const r = mulberry32(100), ss = (a: number, b: number, x: number) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
type Pt = {l: number; a: number; o: number; q: number; v: number; d: number; s: number; p: number};
const NL = 9, PER = 620, PT: Pt[] = Array.from({length: NL}, (_, l) => Array.from({length: PER}, () => { const g = (r() + r() + r()) / 1.5 - 1; return {l, a: r() * TAU, o: g, q: (r() - 0.5) * 2, v: 0.35 + r() * 1.2, d: r() * TAU, s: r(), p: r()}; })).flat();
const EM = Array.from({length: 90}, () => ({x: r() * W, y: r() * H, p: r(), s: 0.8 + r() * 2.2}));

export const W150ChainBreakLight: React.FC = () => {
  const t = (useT() + 0.36) % 1, ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.globalCompositeOperation = 'source-over';
    const pull = ss(0.05, 0.28, t) * (1 - ss(0.3, 0.33, t)), br = t < 0.3 ? 0 : 1, u = t < 0.3 ? 0 : Math.min(1, (t - 0.3) / 0.32), back = ss(0.62, 0.97, t), ex = br * (1 - Math.exp(-u * 4.2)) * (1 - back), glow = pull * 0.75 + (t > 0.3 ? Math.exp(-(t - 0.3) * 13) * 1.6 : 0);
    g.fillStyle = '#07060a'; g.fillRect(0, 0, W, H); const bg = g.createRadialGradient(960, 540, 20, 960, 540, 900); bg.addColorStop(0, `rgba(190,96,24,${0.24 + 0.36 * Math.min(1, glow)})`); bg.addColorStop(0.4, 'rgba(80,34,20,.22)'); bg.addColorStop(1, 'rgba(8,6,14,0)'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    g.globalCompositeOperation = 'lighter';
    EM.forEach((e) => { const y = (((e.y / H - t + e.p) % 1) + 1) % 1; g.fillStyle = `rgba(255,170,80,${0.4 * Math.sin(Math.PI * y)})`; g.beginPath(); g.arc(e.x + wave(t, 1, e.p) * 30, y * H, e.s, 0, TAU); g.fill(); });
    const mid = (NL - 1) / 2, SP = 196, buckets: Record<string, number[][]> = {};
    PT.forEach((p) => {
      const k = p.l - mid, side = Math.sign(k), odd = p.l % 2, rec = side * (ex * 150 * (1 + 0.05 * Math.abs(k)) - pull * -10), cx = 960 + k * (SP + pull * 7) + rec + (t > 0.3 && t < 0.62 ? side * Math.sin((t - 0.3) * 60) * Math.exp(-(t - 0.3) * 14) * 26 : 0), dang = side * ex * 0.0, cy = 540 + wave(t, 1, k * 0.09) * 14 * (1 - pull) + ex * Math.max(0, 2.2 - Math.abs(k)) * 44 * (k ? 1 : 0);
      // pautan: elips tiub; ganjil = dilihat tepi
      const rx = 138, ry = odd ? 22 : 66, tube = odd ? 14 : 21, a = p.a + (p.l % 2 ? 1 : -1) * TAU * t * 0 + TAU * t * (p.s > 0.5 ? 1 : -1) * (p.s > 0.85 ? 1 : 0), ca = Math.cos(a), sa = Math.sin(a), sup = (v: number, e: number) => Math.sign(v) * Math.abs(v) ** e;
      let x = cx + sup(ca, 0.72) * (rx + p.o * tube), y = cy + sup(sa, 0.8) * (ry + p.o * tube) + (odd ? p.q * 3 : 0); void dang;
      let life = 1; if (k === 0) { const d = ex * p.v * 620; x += Math.cos(p.d) * d + (x - 960) * ex * 1.2; y += Math.sin(p.d) * d * 0.72 + ex * ex * 90 * p.s; const sw = ex * 0.9 * Math.sin(p.p * TAU + t * TAU); x += sw * 26; y -= sw * 20; life = 1 - 0.45 * ex; }
      const edge = Math.min(1, Math.max(0, x / 260), Math.max(0, (W - x) / 260)), li = 0.5 + 0.5 * -Math.sin(a) * 0.8 + 0.25 * wave(t, 3, p.p), heat = Math.min(1, Math.max(0, glow * Math.exp(-Math.abs(k) * 0.75) + (k === 0 ? ex * 0.7 : 0))), al = Math.min(1, Math.max(0.12, li)) * edge * life;
      const key = `${Math.round(heat * 4)}|${Math.max(1, Math.round(al * 5))}`; (buckets[key] ||= []).push([x, y, (1.15 + p.s * 1.9) * (1 + heat * 0.5)]);
    });
    for (const k in buckets) { const [h, a] = k.split('|').map(Number), c = [[226, 160, 78], [255, 176, 74], [255, 196, 96], [255, 220, 150], [255, 244, 214]][h]; g.fillStyle = `rgba(${c.join(',')},${(a / 5) * 0.8})`; g.beginPath(); buckets[k].forEach((q) => { g.moveTo(q[0] + q[2], q[1]); g.arc(q[0], q[1], q[2], 0, TAU); }); g.fill(); }
    if (glow > 0.02) { const f = g.createRadialGradient(960, 540, 0, 960, 540, 330 + glow * 170); f.addColorStop(0, `rgba(255,240,205,${Math.min(0.95, glow * 0.62)})`); f.addColorStop(0.22, `rgba(255,180,80,${Math.min(0.7, glow * 0.36)})`); f.addColorStop(1, 'rgba(255,130,40,0)'); g.fillStyle = f; g.fillRect(0, 0, W, H); }
    if (u > 0 && u < 1 && back <= 0) { g.strokeStyle = `rgba(255,214,150,${0.55 * (1 - u)})`; g.lineWidth = 10 * (1 - u) + 1; g.beginPath(); g.ellipse(960, 540, 90 + u * 900, 66 + u * 560, 0, 0, TAU); g.stroke(); }
    g.globalCompositeOperation = 'source-over';
  }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
