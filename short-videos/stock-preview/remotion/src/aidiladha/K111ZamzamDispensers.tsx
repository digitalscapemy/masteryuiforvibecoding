import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

type C = CanvasRenderingContext2D;
const Cv: React.FC<{draw: (c: C) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = r.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; draw(c); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
const lin = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: [number, string][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const rad = (c: C, x: number, y: number, r: number, ...s: [number, string][]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const poly = (c: C, f: string | CanvasGradient, ...p: number[][]) => { c.fillStyle = f; c.beginPath(); p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill(); };
const fr = (x: number) => ((x % 1) + 1) % 1;

/** Deretan tong air dan gelas kertas: gelas diisi, kemudian bergerak ke tong seterusnya. */
const SP = 480;
const ease = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x));

export const K111ZamzamDispensers: React.FC = () => {
  const t = useT(), f = fr(t * 2), go = ease((f - 0.62) / 0.34), pour = ease((f - 0.06) / 0.05) * (1 - ease((f - 0.52) / 0.05)), fill = ease((f - 0.1) / 0.46);
  return <AbsoluteFill><Cv draw={(c) => {
    // dinding marmar berpetak
    c.fillStyle = '#f7efe0'; c.fillRect(0, 0, W, H);
    const r = mulberry32(2); for (let y = 0; y < 5; y++) for (let x = -1; x < 9; x++) { const xx = x * 240 + (y % 2) * 120, k = r(); c.fillStyle = k > 0.6 ? '#f2e7d3' : k > 0.3 ? '#faf4e8' : '#f5ecdb'; c.fillRect(xx + 2, y * 176 + 2, 236, 172); c.strokeStyle = 'rgba(190,164,126,0.3)'; c.lineWidth = 2; c.beginPath(); c.moveTo(xx + r() * 200, y * 176 + 4); c.quadraticCurveTo(xx + r() * 240, y * 176 + 90, xx + r() * 200, y * 176 + 170); c.stroke(); }
    // jalur jubin bintang
    c.fillStyle = '#1f7a70'; c.fillRect(0, 296, W, 74); c.fillStyle = '#e9c46a'; c.fillRect(0, 290, W, 7); c.fillRect(0, 369, W, 7);
    for (let i = 0; i < 27; i++) { c.save(); c.translate(i * 74 + 20, 333); for (let k = 0; k < 2; k++) { c.rotate(TAU / 8); c.fillStyle = i % 2 ? '#f7efe0' : '#7cc7b5'; c.fillRect(-17, -17, 34, 34); } c.fillStyle = '#1f7a70'; c.beginPath(); c.arc(0, 0, 8, 0, TAU); c.fill(); c.restore(); }
    // cahaya serong dari tingkap
    for (let i = 0; i < 4; i++) { const x = 120 + i * 520 + 40 * wave(t, 1, i * 0.21); poly(c, 'rgba(255,255,255,0.34)', [x, 0], [x + 170, 0], [x - 130, 900], [x - 300, 900]); }
    // kaunter
    c.fillStyle = '#cbb48e'; c.fillRect(0, 900, W, 12); c.fillStyle = lin(c, 0, 868, 0, 900, [0, '#ffffff'], [1, '#e6dac4']); c.fillRect(0, 866, W, 36); c.fillStyle = '#2f8f83'; c.fillRect(0, 912, W, 168); for (let i = 0; i < 17; i++) { c.fillStyle = i % 2 ? '#2a857a' : '#36998c'; c.fillRect(i * 120 - 10, 930, 104, 150); }
    c.fillStyle = 'rgba(12,60,56,0.3)'; c.fillRect(0, 912, W, 16);
    for (let i = -1; i < 5; i++) {
      const x = i * SP + 200;
      c.save(); c.translate(0, -48);
      c.fillStyle = 'rgba(120,92,52,0.18)'; c.beginPath(); c.roundRect(x - 122, 470, 300, 360, 50); c.fill();
      // kaki rak
      c.fillStyle = '#b8c4c6'; c.fillRect(x - 118, 792, 14, 124); c.fillRect(x + 104, 792, 14, 124); c.fillStyle = '#dfe7e8'; c.fillRect(x - 142, 780, 284, 18); c.fillStyle = '#9fadb0'; c.fillRect(x - 142, 794, 284, 5);
      // tong
      c.fillStyle = lin(c, x - 126, 0, x + 126, 0, [0, '#fffdf6'], [0.25, '#f3e3c2'], [0.75, '#e6cf9f'], [1, '#c6a873']); c.beginPath(); c.roundRect(x - 124, 470, 248, 312, 34); c.fill();
      c.fillStyle = lin(c, x - 130, 0, x + 130, 0, [0, '#4fb3a2'], [0.4, '#2f8f83'], [1, '#1c645c']); c.beginPath(); c.roundRect(x - 134, 440, 268, 58, 24); c.fill(); c.beginPath(); c.roundRect(x - 52, 410, 104, 38, 16); c.fill(); c.fillStyle = 'rgba(255,255,255,0.35)'; c.beginPath(); c.roundRect(x - 116, 450, 150, 9, 5); c.fill();
      c.fillStyle = '#2f8f83'; c.fillRect(x - 124, 540, 248, 12); c.fillRect(x - 124, 706, 248, 12);
      // lencana titisan air
      c.fillStyle = '#fff'; c.beginPath(); c.arc(x, 628, 52, 0, TAU); c.fill(); c.fillStyle = '#3aa8c9'; c.beginPath(); c.moveTo(x, 590); c.bezierCurveTo(x + 38, 634, x + 26, 664, x, 664); c.bezierCurveTo(x - 26, 664, x - 38, 634, x, 590); c.fill(); c.fillStyle = '#bfeaf2'; c.beginPath(); c.ellipse(x - 11, 638, 5, 12, 0.3, 0, TAU); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.5)'; c.beginPath(); c.roundRect(x - 108, 506, 13, 250, 7); c.fill();
      // paip
      const push = pour * 7; c.fillStyle = '#7d8b8e'; c.fillRect(x - 13, 742, 26, 34); c.fillStyle = '#c7d2d4'; c.fillRect(x - 13, 742, 9, 34); c.fillStyle = '#e2574c'; c.beginPath(); c.roundRect(x - 26, 728 + push, 52, 17, 8); c.fill(); c.fillStyle = '#8f9da0'; c.fillRect(x - 9, 776, 18, 10);
      if (pour > 0.02) { c.fillStyle = 'rgba(92,190,216,0.85)'; const w = 5 * pour; c.fillRect(x - w, 786, w * 2, 116 - 66 * fill); c.fillStyle = 'rgba(255,255,255,0.8)'; for (let k = 0; k < 4; k++) { const yy = 786 + fr(t * 30 + k / 4) * (104 - 66 * fill); c.fillRect(x - 1.5, yy, 3, 9); } }
      // timbunan gelas di tepi
      const gx = x + 196; c.fillStyle = 'rgba(120,92,52,0.2)'; c.fillRect(gx - 26, 560, 62, 236); c.fillStyle = '#c3ced0'; c.fillRect(gx - 34, 556, 68, 12); c.fillRect(gx - 34, 772, 68, 12); for (let k = 0; k < 10; k++) { const y = 752 - k * 20; poly(c, k % 2 ? '#fffdf8' : '#ece2cf', [gx - 26, y], [gx + 26, y], [gx + 21, y + 24], [gx - 21, y + 24]); c.fillStyle = '#55b6a6'; c.fillRect(gx - 25, y + 5, 50, 4); }
      c.fillStyle = 'rgba(190,220,224,0.4)'; c.fillRect(gx - 30, 566, 60, 208); c.fillStyle = 'rgba(255,255,255,0.7)'; c.fillRect(gx - 24, 570, 7, 200);
      c.restore();
    }
    // gelas bergerak: isi bertambah pada setiap tong
    for (let i = -1; i < 5; i++) {
      const x = i * SP + 200;
      const cx = x + go * SP, hop = Math.sin(Math.PI * go) * 26, y0 = 868 - hop, lv = (i + 1 + fill) / 6;
      c.fillStyle = `rgba(80,60,40,${0.24 - hop * 0.004})`; c.beginPath(); c.ellipse(cx, 872, 44, 7, 0, 0, TAU); c.fill();
      c.save(); c.translate(cx, y0); c.rotate(0.05 * Math.sin(TAU * go)); poly(c, '#fffdf8', [-40, -88], [40, -88], [31, 0], [-31, 0]); poly(c, '#eadfca', [18, -88], [40, -88], [31, 0], [13, 0]);
      c.fillStyle = '#2f8f83'; for (let k = -1; k < 2; k++) { c.save(); c.translate(k * 21, -38); c.rotate(TAU / 8); c.fillRect(-6, -6, 12, 12); c.restore(); } poly(c, '#55b6a6', [-36.5, -56], [36.5, -56], [36, -51], [-36, -51]); poly(c, '#55b6a6', [-34, -24], [34, -24], [33.4, -19], [-33.4, -19]);
      c.fillStyle = '#e4d8c1'; c.beginPath(); c.ellipse(0, -88, 41, 9, 0, 0, TAU); c.fill(); c.fillStyle = `rgba(92,190,216,${Math.min(1, lv * 1.6)})`; c.beginPath(); c.ellipse(0, -86 + 5 * (1 - lv), 36, 6.6, 0, 0, TAU); c.fill(); c.fillStyle = 'rgba(255,255,255,0.7)'; c.beginPath(); c.ellipse(-12 + 10 * wave(t, 4), -87, 10, 2, 0, 0, TAU); c.fill(); c.restore();
    }
  }} /></AbsoluteFill>;
};
