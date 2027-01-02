import React from 'react';
import {TAU, useT} from '../lib';
import {Cv, fr, mix, seq} from './P0601StartCorral';

const S = 15, NX = 128, NY = 72;
const SH = 'M560 660C548 590 556 520 590 470L690 452C700 500 730 530 780 520C900 540 1010 590 1120 610C1190 622 1216 656 1212 700H566Z', SOLE = 'M548 712H1230V752H552Z', WG = ['M610 470C520 440 400 380 330 250C420 300 520 320 640 400Z', 'M600 510C500 500 360 460 270 360C380 400 500 400 620 450Z', 'M590 556C490 560 360 540 280 470C380 486 480 476 600 500Z', 'M584 604C500 620 400 610 330 560C420 566 500 550 590 552Z'], STR = ['M760 520L740 440L772 436L800 526Z', 'M700 380C740 360 790 380 800 420L690 440Z'];
/** Kasut bersayap dalam mozek jubin Rom; kilau bergelombang, sempadan meander berjalan. */
export const P0771MosaicWingFoot: React.FC = () => {
  const map = React.useMemo(() => { const c = document.createElement('canvas').getContext('2d')!, P = (d: string) => new Path2D(d), sh = P(SH), so = P(SOLE), w = WG.map(P), st = STR.map(P), q = (x: number) => Math.abs(Math.sin(x * 12.9898) * 43758.5453) % 1; return seq(NX * NY, (i) => { const gx = i % NX, gy = Math.floor(i / NX), x = gx * S + 7.5 - 170, y = gy * S + 7.5, jx = (q(i + 1) - 0.5) * 3, jy = (q(i + 9) - 0.5) * 3; let k = 0; if (c.isPointInPath(so, x, y)) k = 3; else if (c.isPointInPath(sh, x, y)) k = (x - 600) > 40 && Math.abs(((x + y * 0.5) % 110) - 55) < 12 && y > 540 && x < 1060 ? 4 : 1; else if (st.some((p) => c.isPointInPath(p, x, y))) k = 2; const wi = w.findIndex((p) => c.isPointInPath(p, x, y)); if (k === 0 && wi >= 0) k = 5 + (wi % 2); return {gx, gy, k, jx, jy, r: q(i + 33), a: (q(i + 77) - 0.5) * 0.24}; }); }, []);
  return <Cv draw={(c, t) => {
    c.fillStyle = '#8f7d66'; c.fillRect(0, 0, 1920, 1080); const sf = Math.floor(t * 96);
    const PAL = ['#efe2c6', '#b9492c', '#d98a3a', '#3a2a24', '#f2c65a', '#2f6a9a', '#5fa3c4'];
    map.forEach((m) => { const e = Math.min(m.gx, m.gy, NX - 1 - m.gx, NY - 1 - m.gy); let col = PAL[m.k]; const X = m.gx * S + 7.5, Y = m.gy * S + 7.5;
      if (e < 9) { // sempadan: garis, meander, garis
        const along = m.gy < 9 || m.gy >= NY - 9 ? (m.gy < 9 ? m.gx : NX - 1 - m.gx) : m.gx < 9 ? NY - 1 - m.gy : m.gy, u = (((along - sf) % 12) + 12) % 12, v = e - 2; col = e === 0 || e === 8 ? '#3a2a24' : e === 1 || e === 7 ? '#efe2c6' : (v === 0 || (v === 4 && u < 9) || (u === 0 && v <= 4) || (u === 8 && v >= 1 + 1) || (v === 2 && u >= 3 && u <= 8) || (u === 3 && v === 3 && false)) ? '#2f6a9a' : '#f7e8c8'; if (e < 9 && Math.min(m.gx, NX - 1 - m.gx) < 9 && Math.min(m.gy, NY - 1 - m.gy) < 9) { const qx = Math.min(m.gx, NX - 1 - m.gx), qy = Math.min(m.gy, NY - 1 - m.gy), d = Math.max(Math.abs(qx - 4), Math.abs(qy - 4)), dm = Math.abs(qx - 4) + Math.abs(qy - 4); col = d === 4 ? '#3a2a24' : dm < 2 ? '#f2c65a' : dm < 4 ? '#b9492c' : '#f7e8c8'; } }
      else if (m.k === 0) { const d = Math.hypot(X - 1390, Y - 360); col = d < 62 ? '#f2c65a' : d < 78 ? '#b9492c' : d < 260 && Math.floor(((Math.atan2(Y - 360, X - 1390) / TAU) * 16 + 16 + 2 * t) % 2) === 0 && d > 96 && d < 150 ? '#d98a3a' : Y > 760 && Y < 805 ? '#b98a5a' : Y >= 805 ? '#dcc69c' : m.r > 0.9 ? '#dfcda8' : '#efe2c6'; if (Y > 765 && Y < 800 && (((m.gx + Math.floor(t * 96)) % 8) + 8) % 8 < 4) col = '#3a2a24'; }
      const wv = 0.5 + 0.5 * Math.sin(TAU * ((X + Y * 0.7) / 760 - 2 * t) + m.r * 1.2), gl = Math.pow(wv, 6) * (m.k ? 0.42 : 0.24), col2 = mix(mix(col, m.r > 0.5 ? '#ffffff' : '#3a2010', Math.abs(m.r - 0.5) * 0.34), '#ffffff', gl);
      c.save(); c.translate(X + m.jx * 0.5, Y + m.jy * 0.5); c.rotate(m.a); const h = S / 2 - 1.1; c.fillStyle = 'rgba(40,24,12,.5)'; c.fillRect(-h + 1.4, -h + 1.6, h * 2, h * 2); c.fillStyle = col2; c.fillRect(-h, -h, h * 2, h * 2); c.fillStyle = `rgba(255,255,255,${0.2 + gl * 0.6})`; c.fillRect(-h, -h, h * 2, 2); c.restore(); });
    const g = c.createRadialGradient(900, 480, 300, 960, 540, 1200); g.addColorStop(0, 'rgba(255,236,190,.08)'); g.addColorStop(1, 'rgba(50,24,8,.35)'); c.fillStyle = g; c.fillRect(0, 0, 1920, 1080); void fr;
  }} />;
};
