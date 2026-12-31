import React, {useEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** Dinding syiling: gelombang membalikkan syiling dari emas (naik) kepada marun (turun) dan kembali. */
const NX = 21, NY = 12, P = 98;
export const W468CoinFlipField: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current; if (!cv) return; const c = cv.getContext('2d', {willReadFrequently: true}); if (!c) return; const K = cv.width / W; c.setTransform(K, 0, 0, K, 0, 0);
    const g = c.createLinearGradient(0, 0, W, 0); g.addColorStop(0, '#2a0a12'); g.addColorStop(1, '#4a121c'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
      const x = i * P - 10 + (j % 2) * P * 0.5, y = j * P * 0.9 + 22, ph = (x * 0.9 + y * 0.55) / 2300; const s = ((t * 2 - ph) % 1 + 1) % 1, half = Math.floor(((t * 2 - ph) % 2 + 2) % 2), e = Math.min(1, s / 0.34), q = e * e * (3 - 2 * e), a = Math.PI * (half + q), ca = Math.cos(a), sa = Math.sin(a), up = ca > 0, w = Math.max(0.035, Math.abs(ca)), R = P * 0.43, lift = Math.abs(sa);
      c.fillStyle = `rgba(12,2,5,${0.5 - 0.2 * lift})`; c.beginPath(); c.ellipse(x + 6 + lift * 13, y + 9 + lift * 18, R, R * w, 0, 0, TAU); c.fill();
      const sc = 1 + 0.16 * lift; c.save(); c.translate(x, y - lift * 10); c.scale(sc, sc);
      const ed = 8 * sa * (up ? 1 : -1); const [e1, e2] = up ? ['#8a5a12', '#c98f2a'] : ['#4d0c16', '#8c1c2a']; c.fillStyle = e1; c.beginPath(); c.ellipse(0, ed, R, R * w, 0, 0, TAU); c.fill(); if (Math.abs(ed) > 1) { c.fillStyle = e2; c.fillRect(-R, Math.min(0, ed), R * 2, Math.abs(ed)); }
      const f = c.createLinearGradient(-R, -R * w, R, R * w), gl = Math.exp(-(((s - 0.34) / 0.08) ** 2)); if (up) { f.addColorStop(0, gl > 0.3 ? '#fffbe0' : '#ffe9a0'); f.addColorStop(0.5, '#eeb942'); f.addColorStop(1, '#c08320'); } else { f.addColorStop(0, gl > 0.3 ? '#ffb3a6' : '#e2505a'); f.addColorStop(0.5, '#b52435'); f.addColorStop(1, '#7a1222'); }
      c.fillStyle = f; c.beginPath(); c.ellipse(0, 0, R, R * w, 0, 0, TAU); c.fill(); c.scale(1, w); c.strokeStyle = up ? 'rgba(130,82,14,.8)' : 'rgba(70,6,16,.8)'; c.lineWidth = 3; c.beginPath(); c.arc(0, 0, R * 0.76, 0, TAU); c.stroke(); c.strokeStyle = up ? 'rgba(255,250,215,.85)' : 'rgba(255,170,160,.6)'; c.lineWidth = 2.4; c.beginPath(); c.arc(0, 0, R * 0.93, Math.PI * 0.95, Math.PI * 1.6); c.stroke();
      c.fillStyle = up ? '#8a5a12' : '#ffd0c4'; const m = up ? 1 : -1; c.beginPath(); c.moveTo(0, -20 * m); c.lineTo(17, 1 * m); c.lineTo(6.5, 1 * m); c.lineTo(6.5, 19 * m); c.lineTo(-6.5, 19 * m); c.lineTo(-6.5, 1 * m); c.lineTo(-17, 1 * m); c.closePath(); c.fill(); c.restore();
    }
    const v = c.createLinearGradient(0, 0, W * 0.62, 0); v.addColorStop(0, 'rgba(36,8,15,.94)'); v.addColorStop(0.5, 'rgba(36,8,15,.62)'); v.addColorStop(1, 'rgba(36,8,15,0)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
  }, [t]);
  return <AbsoluteFill style={{background: '#2a0a12'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
