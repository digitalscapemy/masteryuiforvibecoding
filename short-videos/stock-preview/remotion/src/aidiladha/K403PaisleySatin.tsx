import React, {useMemo} from 'react';
import {AbsoluteFill} from 'remotion';
import {clamp, Cv, H, TAU, times, Vig, W, useT, wave} from './K401CounterchangeCamels';

/** Satin damask: tekstur paisley dilukis sekali, kemudian dianjak jalur demi jalur mengikut lipatan kain + kilau gradient. */
const TW = 2200, TH = 1300;
const paisley = (g: CanvasRenderingContext2D, x: number, y: number, s: number, a: number, f: number) => {
  g.save(); g.translate(x, y); g.rotate(a); g.scale(s * f, s);
  const shape = (k: number) => { g.beginPath(); g.moveTo(0, 62 * k); g.bezierCurveTo(-62 * k, 60 * k, -66 * k, -18 * k, -22 * k, -44 * k); g.bezierCurveTo(8 * k, -62 * k, 24 * k, -84 * k, 6 * k, -112 * k); g.bezierCurveTo(58 * k, -92 * k, 66 * k, -30 * k, 58 * k, 10 * k); g.bezierCurveTo(52 * k, 46 * k, 28 * k, 62 * k, 0, 62 * k); };
  shape(1); g.fillStyle = '#7f8fd0'; g.fill(); shape(0.84); g.fillStyle = '#26337c'; g.fill(); shape(0.7); g.strokeStyle = '#aeb9ea'; g.lineWidth = 3; g.stroke();
  for (let i = 0; i < 8; i++) { const b = (i / 8) * TAU; g.save(); g.translate(2, 16); g.rotate(b); g.beginPath(); g.ellipse(0, -17, 6, 13, 0, 0, TAU); g.fillStyle = '#b9c3ef'; g.fill(); g.restore(); }
  g.beginPath(); g.arc(2, 16, 6, 0, TAU); g.fillStyle = '#e8ecff'; g.fill();
  for (let i = 0; i < 16; i++) { const b = 0.5 + (i / 16) * 4.6; g.beginPath(); g.arc(Math.cos(b) * 76, 4 + Math.sin(b) * 74, 5, 0, TAU); g.fillStyle = '#8f9ddb'; g.fill(); }
  g.restore();
};
export const K403PaisleySatin: React.FC = () => {
  const t = useT();
  const tex = useMemo(() => {
    const c = document.createElement('canvas'); c.width = TW; c.height = TH; const g = c.getContext('2d', {willReadFrequently: true})!;
    g.fillStyle = '#26337c'; g.fillRect(0, 0, TW, TH);
    g.strokeStyle = '#2f3d8c'; g.lineWidth = 1.4; for (let i = -TH; i < TW; i += 6) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + TH, TH); g.stroke(); }
    for (let j = -1; j < 7; j++) for (let i = -1; i < 11; i++) {
      const x = i * 220 + (j % 2 ? 110 : 0), y = j * 220 + 80; paisley(g, x, y, 0.92, 0.35 * (j % 2 ? 1 : -1), j % 2 ? 1 : -1);
      for (let k = 0; k < 5; k++) { g.save(); g.translate(x + 110, y + 6); g.rotate((k / 5) * TAU); g.beginPath(); g.ellipse(0, -15, 7, 12, 0, 0, TAU); g.fillStyle = '#93a1de'; g.fill(); g.restore(); }
    }
    return c;
  }, []);
  const S = 6;
  return (
    <AbsoluteFill style={{background: '#141c4a'}}>
      <Cv draw={(g) => {
        const fold = (x: number, y: number) => 30 * wave(t, 1, -x / 760 + y / 2600) + 15 * wave(t, 2, -x / 430 - y / 1900) + 7 * wave(t, 1, x / 300 + y / 900);
        for (let i = 0; i < W; i += S) {
          const x = i + S / 2, d = fold(x, 540), sl = (fold(x + 8, 540) - fold(x - 8, 540)) / 16;
          const sx = 120 + x + sl * 60; g.drawImage(tex, sx, 60 - d * 0.6, S * (1 - sl * 0.3) + 0.5, 1140, i, 0, S + 0.6, H);
          const L = clamp(0.46 + sl * 0.95, 0, 1); g.fillStyle = `rgba(8,12,44,${(0.72 * (1 - L)).toFixed(3)})`; g.fillRect(i, 0, S + 0.4, H);
          const sp = Math.pow(clamp(0.5 + sl * 0.82), 5); g.fillStyle = `rgba(214,222,255,${(0.62 * sp).toFixed(3)})`; g.fillRect(i, 0, S + 0.4, H);
        }
        const q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, 'rgba(14,19,58,.93)'); q.addColorStop(0.3, 'rgba(14,19,58,.6)'); q.addColorStop(0.55, 'rgba(14,19,58,0)'); g.fillStyle = q; g.fillRect(0, 0, W, H);
        times(26, (k) => { const x = (k * 397) % W, y = 460 + ((k * 211) % 560), a = Math.pow(clamp(wave(t, 1 + (k % 3), k * 0.21)), 6); g.fillStyle = `rgba(255,255,255,${a.toFixed(2)})`; g.beginPath(); g.moveTo(x - 11 * a, y); g.lineTo(x, y - 2); g.lineTo(x + 11 * a, y); g.lineTo(x, y + 2); g.moveTo(x, y - 11 * a); g.lineTo(x + 2, y); g.lineTo(x, y + 11 * a); g.lineTo(x - 2, y); g.fill(); });
      }} />
      <svg width={W} height={H} style={{position: 'absolute'}}><Vig c="#060a26" o={0.5} cy={0.7} /></svg>
    </AbsoluteFill>
  );
};
