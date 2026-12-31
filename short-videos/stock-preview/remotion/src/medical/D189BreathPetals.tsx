import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** Panduan nafas: bunga kelopak lut sinar mengembang ketika tarik nafas dan menguncup ketika hembus, dua kitaran perlahan. */
export const D189BreathPetals: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.lineCap = 'round';
    const c = 0.5 - 0.5 * Math.cos(TAU * (2 * t + 0.25)), b = c * c * (3 - 2 * c), CX = 960, CY = 540;
    let q: CanvasGradient = g.createLinearGradient(0, 0, W, H); q.addColorStop(0, '#cdb8ec'); q.addColorStop(0.5, '#f3cfdc'); q.addColorStop(1, '#ffd2b0'); g.fillStyle = q; g.fillRect(0, 0, W, H);
    q = g.createRadialGradient(CX, CY, 20, CX, CY, 560 + 260 * b); q.addColorStop(0, 'rgba(255,250,240,0.95)'); q.addColorStop(0.5, 'rgba(255,240,236,0.45)'); q.addColorStop(1, 'rgba(255,240,236,0)'); g.fillStyle = q; g.fillRect(0, 0, W, H);
    // riak nafas keluar
    for (let i = 0; i < 4; i++) { const u = (i / 4 + 2 * t) % 1; g.strokeStyle = `rgba(255,255,255,${0.7 * Math.sin(Math.PI * u) * (1 - u)})`; g.lineWidth = 3; g.beginPath(); g.arc(CX, CY, 250 + 620 * u, 0, TAU); g.stroke(); }
    const petal = (a: number, l: number, w: number, c0: string, c1: string, o: number) => { g.save(); g.translate(CX, CY); g.rotate(a); const k = g.createLinearGradient(0, 0, 0, -l); k.addColorStop(0, c0); k.addColorStop(1, c1); g.globalAlpha = o; g.fillStyle = k; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-w * 1.25, -l * 0.34, -w * 0.95, -l * 0.86, 0, -l); g.bezierCurveTo(w * 0.95, -l * 0.86, w * 1.25, -l * 0.34, 0, 0); g.fill(); g.globalAlpha = 0.75; g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 2; g.stroke(); g.globalAlpha = 0.35; g.beginPath(); g.moveTo(0, -l * 0.1); g.lineTo(0, -l * 0.86); g.stroke(); g.globalAlpha = 1; g.restore(); };
    const L: [number, number, number, number, string, string][] = [[12, 200, 480, 74, 'rgba(255,214,190,0.9)', 'rgba(176,142,230,0.75)'], [12, 170, 390, 72, 'rgba(255,226,200,0.95)', 'rgba(232,150,200,0.75)'], [8, 140, 292, 70, 'rgba(255,240,214,1)', 'rgba(255,160,160,0.8)'], [8, 100, 200, 54, 'rgba(255,250,230,1)', 'rgba(255,196,140,0.9)']];
    L.forEach(([n, l0, l1, w, a, d], i) => { const lag = 0.5 - 0.5 * Math.cos(TAU * (2 * t + 0.25 - i * 0.03)), e = lag * lag * (3 - 2 * lag), l = l0 + (l1 - l0) * e, rot = (i % 2 ? 1 : -1) * 0.5 * e + (i * Math.PI) / n + (TAU / n) * t * (i % 2 ? -1 : 1); for (let k = 0; k < n; k++) petal(rot + (k / n) * TAU, l, w * (0.55 + 0.6 * e), a, d, 0.5); });
    const r = 46 + 26 * b; q = g.createRadialGradient(CX - r * 0.3, CY - r * 0.3, 4, CX, CY, r); q.addColorStop(0, '#fffdf4'); q.addColorStop(1, '#ffd9a4'); g.fillStyle = q; g.beginPath(); g.arc(CX, CY, r, 0, TAU); g.fill();
    for (let i = 0; i < 60; i++) { const a = i * 2.39996 + TAU * t * (i % 2 ? 1 : -1), d = 180 + (i % 10) * 34 + 190 * b * (0.5 + (i % 7) / 9), o = 0.35 + 0.5 * Math.sin(TAU * (3 * t + i * 0.13)) ** 2; g.fillStyle = `rgba(255,255,255,${o})`; g.beginPath(); g.arc(CX + Math.cos(a) * d, CY + Math.sin(a) * d, 2 + (i % 4), 0, TAU); g.fill(); }
  }, [t]);
  return <AbsoluteFill style={{background: '#f3cfdc'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
