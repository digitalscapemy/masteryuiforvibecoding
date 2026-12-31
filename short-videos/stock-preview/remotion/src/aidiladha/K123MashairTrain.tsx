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

/** Poster pelancongan retro: kereta api bertingkat meluncur di atas khemah putih, kamera mengikut tren. */
const PAL = {sky: '#f4c98a', sun: '#f7e6bb', m1: '#b98aa0', m2: '#7c5f91', land: '#d99b63', land2: '#b97a50', ink: '#2f2546', green: '#1f7a63', green2: '#175c4d', vio: '#6b4a94', cream: '#fbf1d9'};
const GR = (() => { const r = mulberry32(8); return Array.from({length: 2600}, () => [r() * W, r() * H, 0.8 + r() * 2, r()]); })();
const hills = (c: C, off: number, per: number, y: number, amp: number, f: string, seed: number) => { const r = mulberry32(seed), pk = Array.from({length: 7}, () => r()); c.fillStyle = f; c.beginPath(); c.moveTo(-20, 1000); const n = 7, s = per / n; for (let i = -1; i <= Math.ceil(W / s) + 2; i++) { const k = i + Math.floor(off / s), x = k * s - off; c.lineTo(x, y - amp * (0.25 + 0.75 * pk[((k % n) + n) % n])); c.lineTo(x + s * 0.55, y - amp * 0.12); } c.lineTo(W + 40, 1000); c.fill(); };

export const K123MashairTrain: React.FC = () => {
  const t = useT(), by = 2.2 * wave(t, 8);
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = PAL.sky; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 24; i++) if (i % 2) { const a = (i / 24 + t / 12) * TAU; c.fillStyle = 'rgba(251,225,170,0.6)'; c.beginPath(); c.moveTo(520, 420); c.arc(520, 420, 1900, a, a + TAU / 24); c.fill(); }
    c.fillStyle = '#ee9a5d'; c.beginPath(); c.arc(520, 420, 176, 0, TAU); c.fill(); c.fillStyle = PAL.sun; c.beginPath(); c.arc(520, 420, 146, 0, TAU); c.fill();
    for (const [x, y, s, k] of [[200, 150, 1, 1], [1100, 110, 1.3, 1], [1700, 220, 0.9, 1]]) { const xx = fr(x / 2300 - k * t) * 2300 - 200; c.fillStyle = PAL.cream; c.beginPath(); c.roundRect(xx, y, 230 * s, 20 * s, 10 * s); c.roundRect(xx + 50 * s, y - 22 * s, 130 * s, 24 * s, 12 * s); c.roundRect(xx - 40 * s, y + 18 * s, 170 * s, 16 * s, 8 * s); c.fill(); }
    hills(c, t * 1400, 1400, 640, 250, PAL.m1, 4); hills(c, t * 1890, 1890, 690, 170, PAL.m2, 9);
    c.fillStyle = PAL.land; c.fillRect(0, 676, W, 420);
    // barisan khemah parallax
    [[706, 0.52, 14, '#efd0a4', '#c79a86'], [752, 0.78, 18, '#f7e3bf', '#cfa08a'], [822, 1.15, 20, '#fdf4de', '#d6a68c']].forEach(([y, s, n, a, b]) => {
      const sp = 150 * (s as number), off = t * sp * (n as number); c.fillStyle = 'rgba(120,66,52,0.22)'; c.fillRect(0, (y as number) + 26 * (s as number), W, 16 * (s as number));
      for (let i = -1; i < W / sp + 2; i++) { const x = i * sp - (off % sp), S = s as number, Y = y as number; poly(c, b as string, [x + 66 * S, Y - 82 * S], [x + 134 * S, Y - 28 * S], [x + 128 * S, Y + 30 * S], [x + 66 * S, Y + 30 * S]); poly(c, a as string, [x + 66 * S, Y - 82 * S], [x + 70 * S, Y - 30 * S], [x + 70 * S, Y + 30 * S], [x + 6 * S, Y + 30 * S], [x, Y - 28 * S]); poly(c, PAL.m2, [x + 26 * S, Y + 30 * S], [x + 30 * S, Y - 8 * S], [x + 40 * S, Y - 16 * S], [x + 50 * S, Y - 8 * S], [x + 54 * S, Y + 30 * S]); poly(c, PAL.green, [x + 66 * S, Y - 82 * S], [x + 66 * S, Y - 106 * S], [x + (90 + 5 * wave(t, 6, i * 0.2)) * S, Y - 98 * S], [x + 66 * S, Y - 90 * S]); }
    });
    c.fillStyle = PAL.land2; c.fillRect(0, 868, W, 230);
    for (let i = 0; i < 3; i++) for (let k = -1; k < 9; k++) { const sp = 260, y = 900 + i * 62, x = k * sp - fr(t * (16 + i * 4)) * sp + i * 90; c.fillStyle = i % 2 ? '#c98a5b' : '#a4683f'; c.beginPath(); c.roundRect(x, y, 120 + i * 30, 9 + i * 2, 6); c.fill(); }
    // jejambat: tiang bergerak, rasuk
    const sp = 460, off = fr(t * 16) * sp;
    for (let i = -1; i < 6; i++) { const x = i * sp - off + 120; c.fillStyle = 'rgba(47,37,70,0.22)'; poly(c, c.fillStyle as string, [x - 40, 1080], [x + 60, 1080], [x + 190, 1000], [x + 100, 1000]); poly(c, '#cdbba5', [x - 34, 1090], [x - 28, 700], [x - 96, 640], [x + 96, 640], [x + 28, 700], [x + 34, 1090]); poly(c, '#8f7f8d', [x + 6, 1090], [x + 6, 700], [x + 20, 640], [x + 96, 640], [x + 28, 700], [x + 34, 1090]); c.fillStyle = PAL.green; c.fillRect(x - 30, 760, 60, 12); }
    c.fillStyle = PAL.cream; c.fillRect(0, 588, W, 56); c.fillStyle = '#d3c0a8'; c.fillRect(0, 618, W, 28); c.fillStyle = PAL.ink; c.fillRect(0, 576, W, 12); for (let i = -1; i < 26; i++) { const x = i * 80 - fr(t * 92) * 80; c.fillStyle = '#a48f94'; c.fillRect(x, 618, 6, 28); }
    // tren
    c.save(); c.translate(0, by); const NX = 1560;
    for (let k = 0; k < 4; k++) { const x1 = NX - 330 - k * 520, x0 = x1 - 506; c.fillStyle = PAL.ink; c.fillRect(x1 - 4, 452, 22, 100); for (const w of [70, 150, 356, 436]) { c.fillStyle = PAL.ink; c.beginPath(); c.arc(x0 + w, 566, 21, 0, TAU); c.fill(); c.save(); c.translate(x0 + w, 566); c.rotate(TAU * t * 24); c.fillStyle = '#b8a9b4'; c.fillRect(-13, -3, 26, 6); c.restore(); } c.fillStyle = PAL.cream; c.beginPath(); c.roundRect(x0, 394, 506, 160, 14); c.fill(); }
    for (const w of [1310, 1400]) { c.fillStyle = PAL.ink; c.beginPath(); c.arc(w, 566, 21, 0, TAU); c.fill(); c.save(); c.translate(w, 566); c.rotate(TAU * t * 24); c.fillStyle = '#b8a9b4'; c.fillRect(-13, -3, 26, 6); c.restore(); }
    c.fillStyle = PAL.cream; c.beginPath(); c.moveTo(1226, 394); c.lineTo(1400, 394); c.bezierCurveTo(1520, 398, 1600, 470, 1640, 530); c.quadraticCurveTo(1650, 554, 1610, 554); c.lineTo(1226, 554); c.fill();
    c.fillStyle = PAL.green; c.beginPath(); c.rect(-400, 500, 1626, 34); c.moveTo(1226, 500); c.lineTo(1616, 500); c.quadraticCurveTo(1634, 520, 1642, 534); c.lineTo(1226, 534); c.fill(); c.fillStyle = PAL.vio; c.fillRect(-400, 536, 1626, 18); c.beginPath(); c.moveTo(1226, 536); c.lineTo(1642, 536); c.quadraticCurveTo(1644, 554, 1610, 554); c.lineTo(1226, 554); c.fill();
    c.fillStyle = '#d8c7ad'; c.fillRect(-400, 394, 1800, 10); c.fillStyle = '#efdfc3'; for (let k = 0; k < 4; k++) { c.beginPath(); c.roundRect(NX - 330 - k * 520 - 380, 376, 220, 20, 6); c.fill(); }
    // tingkap dengan pantulan
    const win = (x: number, w: number) => { c.save(); c.beginPath(); c.roundRect(x, 420, w, 62, 10); c.clip(); c.fillStyle = PAL.ink; c.fillRect(x, 420, w, 62); for (let q = -1; q < 4; q++) { const xx = x + q * 260 - fr(t * 18 + x / 700) * 260 + 60; poly(c, 'rgba(244,201,138,0.55)', [xx + 60, 420], [xx + 130, 420], [xx + 80, 482], [xx + 10, 482]); poly(c, 'rgba(255,255,255,0.3)', [xx + 146, 420], [xx + 160, 420], [xx + 110, 482], [xx + 96, 482]); } c.restore(); };
    for (let k = 0; k < 4; k++) { const x0 = NX - 330 - k * 520 - 506; win(x0 + 24, 118); win(x0 + 232, 104); win(x0 + 430, 54); for (const d of [160, 352]) { c.fillStyle = '#e4d3b7'; c.fillRect(x0 + d, 412, 56, 140); win(x0 + d + 8, 40); c.fillStyle = PAL.green2; c.fillRect(x0 + d + 27, 412, 3, 140); } }
    win(1246, 110); c.fillStyle = PAL.ink; c.beginPath(); c.moveTo(1430, 418); c.bezierCurveTo(1510, 428, 1560, 466, 1588, 492); c.lineTo(1440, 492); c.quadraticCurveTo(1424, 470, 1430, 418); c.fill(); poly(c, 'rgba(244,201,138,0.6)', [1452, 426], [1480, 434], [1470, 490], [1446, 490]);
    c.fillStyle = '#fff6cf'; c.beginPath(); c.ellipse(1622, 520, 13, 9, 0.5, 0, TAU); c.fill(); poly(c, `rgba(255,246,206,${0.42 + 0.08 * wave(t, 3)})`, [1630, 512], [1920, 470], [1920, 600], [1634, 526]);
    c.restore();
    c.strokeStyle = PAL.cream; c.lineWidth = 5; for (let i = 0; i < 6; i++) { const u = fr(t * 5 + i / 6), x = W + 100 - u * (W + 700), y = 330 + i * 9 + (i % 2) * 24; c.globalAlpha = 0.6; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 240, y); c.stroke(); } c.globalAlpha = 1;
    for (const [x, y, s, o] of GR) { c.fillStyle = o > 0.5 ? 'rgba(255,248,226,0.18)' : 'rgba(60,30,50,0.12)'; c.fillRect(x, y, s, s); }
    c.strokeStyle = PAL.cream; c.lineWidth = 26; c.strokeRect(13, 13, W - 26, H - 26);
  }} /></AbsoluteFill>;
};
