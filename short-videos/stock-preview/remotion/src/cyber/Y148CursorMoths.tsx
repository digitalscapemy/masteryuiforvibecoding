import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Kursor kecil mengorbit nyalaan lampu seperti kelkatu, terbakar jadi bara di tengah. */
const r0 = mulberry32(148), FX = 1290, FY = 560;
const M = Array.from({length: 230}, () => ({a: r0() * TAU, p: r0(), R: 330 + r0() * 760, k: 1, turn: (1.2 + r0() * 1.4) * TAU, fl: r0(), s: 0.6 + r0() * 0.9, tilt: 0.55 + r0() * 0.3}));
const EM = Array.from({length: 80}, () => ({p: r0(), x: (r0() - 0.5) * 120, w: r0(), k: 1 + Math.floor(r0() * 2), s: 1 + r0() * 3}));

export const Y148CursorMoths: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!;
    g.setTransform(2, 0, 0, 2, 0, 0);
    const fk = 1 + 0.05 * Math.sin(TAU * t * 5) + 0.03 * Math.sin(TAU * (t * 11 + 0.3));
    const b = g.createRadialGradient(FX, FY, 0, FX, FY, 1350); b.addColorStop(0, '#8a4a12'); b.addColorStop(0.12 * fk, '#5a2c0c'); b.addColorStop(0.35, '#26130a'); b.addColorStop(0.7, '#0d0808'); b.addColorStop(1, '#050406'); g.fillStyle = b; g.fillRect(0, 0, W, H);
    const pts = M.map((m) => { const u = (t * m.k + m.p) % 1, q = u ** 1.4, R = m.R * (1 - q) + 26, a = m.a + q * m.turn + 0.12 * Math.sin(TAU * (t * 6 + m.fl)); const x = FX + Math.cos(a) * R, z = Math.sin(a), y = FY - 30 + z * R * m.tilt - (1 - q) * 40; return {m, u, x, y, a, R, z}; });
    const cur = (p: (typeof pts)[number]) => {
      const {m, u, x, y, a, R} = p, al = Math.min(1, u * 5) * Math.min(1, (1 - u) * 9), near = Math.max(0, 1 - R / 620), dir = Math.atan2(Math.cos(a) * m.tilt * R - 0, -Math.sin(a) * R) ;
      const fl = 0.45 + 0.55 * Math.abs(Math.sin(TAU * (t * 24 + m.fl))), s = m.s * (0.8 + 0.5 * (p.z + 1) / 2);
      // jejak
      g.strokeStyle = `rgba(255,${150 + near * 80},${60 + near * 80},${al * (0.12 + near * 0.3)})`; g.lineWidth = 1.6 * s; g.beginPath(); for (let i = 0; i < 9; i++) { const uu = Math.max(0, u - i * 0.007), qq = uu ** 1.4, RR = m.R * (1 - qq) + 26, aa = m.a + qq * m.turn; const X = FX + Math.cos(aa) * RR, Y = FY - 30 + Math.sin(aa) * RR * m.tilt - (1 - qq) * 40; i ? g.lineTo(X, Y) : g.moveTo(X, Y); } g.stroke();
      g.save(); g.translate(x, y); g.rotate(dir + Math.PI / 2); g.scale(s * fl, s); g.globalAlpha = al;
      g.beginPath(); g.moveTo(0, -20); g.lineTo(14, 14); g.lineTo(4, 11); g.lineTo(3, 24); g.lineTo(-3, 24); g.lineTo(-4, 11); g.lineTo(-14, 14); g.closePath(); g.fillStyle = near > 0.7 ? '#fff6d8' : near > 0.35 ? '#ffc46a' : '#c98d5a'; g.fill(); g.lineWidth = 1.6; g.strokeStyle = 'rgba(40,16,6,.8)'; g.stroke(); g.restore();
    };
    pts.filter((p) => p.z < 0).forEach(cur);
    // lampu minyak
    g.fillStyle = '#1a0d08'; g.beginPath(); g.ellipse(FX, 900, 250, 30, 0, 0, TAU); g.fill();
    const br = g.createLinearGradient(FX - 130, 0, FX + 130, 0); br.addColorStop(0, '#4a2a0c'); br.addColorStop(0.35, '#e8a94a'); br.addColorStop(0.6, '#9a5f1c'); br.addColorStop(1, '#2c1706');
    g.fillStyle = br; g.beginPath(); g.moveTo(FX - 60, 740); g.bezierCurveTo(FX - 170, 780, FX - 150, 880, FX - 90, 890); g.lineTo(FX + 90, 890); g.bezierCurveTo(FX + 150, 880, FX + 170, 780, FX + 60, 740); g.closePath(); g.fill(); g.fillRect(FX - 70, 708, 140, 40); g.fillRect(FX - 100, 888, 200, 16);
    const h = g.createRadialGradient(FX, FY, 0, FX, FY, 430 * fk); h.addColorStop(0, 'rgba(255,236,170,.95)'); h.addColorStop(0.15, 'rgba(255,190,80,.55)'); h.addColorStop(0.5, 'rgba(255,130,30,.16)'); h.addColorStop(1, 'rgba(255,110,20,0)'); g.fillStyle = h; g.fillRect(0, 0, W, H);
    const flame = (w: number, hh: number, c: string, o: number) => { const sx = Math.sin(TAU * (t * 3 + o)) * 12 + Math.sin(TAU * (t * 8 + o)) * 5; g.fillStyle = c; g.beginPath(); g.moveTo(FX, 706); g.bezierCurveTo(FX - w * 1.5, 660, FX - w, 706 - hh * 0.6, FX + sx, 706 - hh * fk); g.bezierCurveTo(FX + w, 706 - hh * 0.6, FX + w * 1.5, 660, FX, 706); g.fill(); };
    flame(58, 270, 'rgba(255,140,30,.9)', 0); flame(42, 215, '#ffc04a', 0.1); flame(24, 140, '#fff3c4', 0.2); g.fillStyle = 'rgba(90,140,255,.5)'; g.beginPath(); g.ellipse(FX, 696, 22, 13, 0, 0, TAU); g.fill();
    // kaca
    g.strokeStyle = 'rgba(255,220,160,.35)'; g.lineWidth = 4; g.beginPath(); g.moveTo(FX - 62, 706); g.bezierCurveTo(FX - 140, 600, FX - 110, 480, FX - 54, 380); g.lineTo(FX - 54, 300); g.moveTo(FX + 62, 706); g.bezierCurveTo(FX + 140, 600, FX + 110, 480, FX + 54, 380); g.lineTo(FX + 54, 300); g.stroke();
    EM.forEach((e) => { const u = (t * e.k + e.p) % 1; g.fillStyle = `rgba(255,${190 - u * 110},70,${Math.sin(Math.PI * u)})`; g.beginPath(); g.arc(FX + e.x * (0.4 + u * 1.6) + Math.sin(TAU * (u * 2 + e.w)) * 26, 560 - u * 560, e.s, 0, TAU); g.fill(); });
    pts.filter((p) => p.z >= 0).forEach(cur);
  }, [t]);
  return <AbsoluteFill style={{background: '#050406'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
