import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Hujan petak dan titik (tiada huruf): 80 lajur jatuh; di mana hujan melintasi sfera maya, sel membesar dan memutih mendedahkan bentuknya. */
const S = 24, NC = W / S, NR = H / S, r0 = mulberry32(12), C = Array.from({length: NC}, () => Array.from({length: 2}, () => ({k: 1 + Math.floor(r0() * 2), p: r0(), l: 12 + Math.floor(r0() * 22)}))), CX = 1270, CY = 540, R = 350;
export const Y497GlyphRain: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0);
    const g = c.createRadialGradient(CX, CY, 50, CX, CY, 1300); g.addColorStop(0, '#0a2a1c'); g.addColorStop(0.5, '#04130c'); g.addColorStop(1, '#010504'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    for (let i = 0; i < NC; i++) for (let j = 0; j < NR; j++) {
      const x = (i + 0.5) * S, y = (j + 0.5) * S, dx = (x - CX) / R, dy = (y - CY) / R, d = dx * dx + dy * dy, inn = d < 1, z = inn ? Math.sqrt(1 - d) : 0; let b = 0, head = 0;
      for (const q of C[i]) { const span = NR + q.l + 6, pos = ((t * q.k * 2 + q.p) % 1) * span - 2, e = pos - j; if (e >= 0 && e < q.l) { b = Math.max(b, (1 - e / q.l) ** 1.3); if (e < 1.2) head = 1; } }
      let sh = 0; if (inn) { const lo = Math.atan2(dx, z) / TAU + t, la = Math.asin(dy) / Math.PI, ln = Math.abs((((lo * 14) % 1) + 1) % 1 - 0.5) > 0.38 || Math.abs((((la * 9 + 0.5) % 1) + 1) % 1 - 0.5) > 0.38; sh = (0.18 + 0.82 * Math.max(0, z * 0.62 - dx * 0.5 - dy * 0.6)) * (ln ? 1 : 0.42); b = Math.max(b * (0.5 + sh), sh * 0.75); }
      const edge = Math.abs(Math.sqrt(d) - 1) < 0.045 ? 0.8 : 0; b = Math.max(b, edge * (0.7 + 0.3 * wave(t, 2, Math.atan2(dy, dx) / TAU))); if (b < 0.035) continue;
      const kd = Math.floor((Math.abs(Math.sin(i * 12.9898 + j * 78.233) * 437.58) % 1) * 4), fl = 0.82 + 0.18 * wave(t, 6, (i * 7 + j * 13) * 0.071), s = (S - 9) * (0.55 + 0.45 * Math.min(1, b * 1.3)), w = Math.max(head * 0.85, inn ? sh * 0.75 : 0, edge * 0.5), o = Math.min(1, b * 1.15) * fl; c.fillStyle = `rgba(${Math.round(40 + 190 * w)},${Math.round(225 + 30 * w)},${Math.round(120 + 110 * w)},${o})`;
      if (kd === 0) { c.beginPath(); c.arc(x, y, s / 2, 0, TAU); c.fill(); } else if (kd === 1) c.fillRect(x - s / 2, y - s / 2, s, s); else if (kd === 2) c.fillRect(x - s / 2, y - s / 5, s, s / 2.5); else { c.fillRect(x - s / 2, y - s / 2, s * 0.42, s * 0.42); c.fillRect(x + s * 0.08, y + s * 0.08, s * 0.42, s * 0.42); }
    }
    const v = c.createRadialGradient(CX - 120, CY - 140, 20, CX, CY, R * 1.5); v.addColorStop(0, 'rgba(170,255,210,.17)'); v.addColorStop(0.65, 'rgba(60,220,140,.06)'); v.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = v; c.fillRect(CX - R * 1.5, 0, R * 3, H);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />;
};
