import React from 'react';
import {AbsoluteFill} from 'remotion';
import {clamp, Cv, H, mix, TAU, useT, W, wave} from './K401CounterchangeCamels';

/** Gumuk pasir halftone: saiz titik ikut lorekan tiga lapisan gumuk; rabung mengalir perlahan, matahari besar juga titik. */
export const K430HalftoneDunes: React.FC = () => {
  const t = useT();
  const ridge = (k: number, x: number) => [480 + 90 * Math.sin(x / 330 + 1) + 34 * Math.sin(x / 140 + TAU * t), 640 + 120 * Math.sin(x / 420 + 3.4) + 30 * Math.sin(x / 170 - TAU * t), 830 + 110 * Math.sin(x / 520 + 5.2) + 26 * Math.sin(x / 210 + TAU * t + 2)][k];
  return (
    <AbsoluteFill style={{background: '#fbe9d2'}}>
      <Cv draw={(g) => {
        g.fillStyle = '#fbe6cb'; g.fillRect(0, 0, W, H);
        const cols = ['#f48a6b', '#e2574c', '#1f2f63'], P = 19, co = Math.cos(0.42), si = Math.sin(0.42);
        const bg = ['#fbd3b4', '#f6a98a', '#e97a63'];
        for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W; x += 12) g.lineTo(x, ridge(k, x)); g.lineTo(W, H); g.closePath(); g.fillStyle = bg[k]; g.fill(); }
        const B: Path2D[] = [new Path2D(), new Path2D(), new Path2D(), new Path2D()];
        for (let j = -70; j < 90; j++) for (let i = -10; i < 125; i++) {
          const x = (i * co - j * si) * P, y = (i * si + j * co) * P; if (x < -14 || x > W + 14 || y < -14 || y > H + 14) continue;
          let L = -1; for (let k = 2; k >= 0; k--) if (y > ridge(k, x)) { L = k; break; }
          let r = 0;
          if (L >= 0) {
            const d = (y - ridge(L, x)) / 250, sl = (ridge(L, x + 14) - ridge(L, x - 14)) / 28;
            const rip = 0.5 + 0.5 * Math.sin(y / 17 + x / 60 + 2.2 * Math.sin(x / 190 + L) - TAU * t * 3);
            r = P * clamp(0.16 + 0.6 * clamp(0.45 - sl * 1.4) * (0.35 + 0.65 * d) + 0.2 * rip * (1 - 0.4 * d), 0.05, 0.72);
          } else { const s = Math.hypot(x - 1440, y - 330); if (s < 262) { L = 3; r = P * clamp(0.7 - (y - 80) / 760 + 0.05 * wave(t, 2, s / 260)); } }
          if (r > 0.6) { B[L].moveTo(x + r, y); B[L].arc(x, y, r, 0, TAU); }
        }
        [...cols, '#e2574c'].forEach((c, i) => { g.fillStyle = c; g.fill(B[i]); });
        const q = g.createLinearGradient(0, 0, W, 0); q.addColorStop(0, 'rgba(255,246,230,.5)'); q.addColorStop(0.5, 'rgba(255,246,230,0)'); q.addColorStop(1, mix('#1f2f63', '#1f2f63', 0) + '18'); g.fillStyle = q; g.fillRect(0, 0, W, H);
      }} />
    </AbsoluteFill>
  );
};
