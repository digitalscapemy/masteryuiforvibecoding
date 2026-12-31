import React, {useMemo} from 'react';
import {clamp, Cv, f1, H, lit, mix, mulberry32, TAU, useT, Vig, W, wave} from './K401CounterchangeCamels';
import {AbsoluteFill} from 'remotion';

/** Mozek kerikil bergelombang (hitam/putih/kelabu); lapisan air nipis bergerak merentasi kerikil: kerikil basah gelap dan berkilat. */
type Pb = {x: number; y: number; a: number; w: number; h: number; c: string; r: number};
export const K435PebbleWave: React.FC = () => {
  const t = useT();
  const P = useMemo(() => {
    const r = mulberry32(10), o: Pb[] = [], gap = 25;
    for (let v = -180; v < H + 180; v += gap) for (let x = -30; x < 1330; ) {
      const w = 26 + r() * 16, y = v - 92 * Math.sin((x + w / 2) / 235) - 26 * Math.sin((x + w / 2) / 96 + 1.2), sl = -92 / 235 * Math.cos((x + w / 2) / 235) - (26 / 96) * Math.cos((x + w / 2) / 96 + 1.2);
      const k = Math.floor((((v / gap) % 12) + 12) % 12), c = k < 4 ? mix('#23262b', '#3a3f47', r()) : k < 8 ? mix('#f3efe6', '#dcd5c8', r()) : k === 8 || k === 11 ? mix('#b7654a', '#c98363', r()) : mix('#8f959b', '#a9aeb2', r());
      if (y > -30 && y < H + 30) o.push({x: x + w / 2, y: y + (r() - 0.5) * 2, a: Math.atan(sl) + (r() - 0.5) * 0.12, w: w * 0.5 - 1, h: gap * 0.46, c, r: r()});
      x += (w + 1.5) * Math.cos(Math.atan(sl));
    }
    return o;
  }, []);
  const base = useMemo(() => {
    const mk = (wet: boolean) => {
      const c = document.createElement('canvas'); c.width = W * 2; c.height = H * 2; const g = c.getContext('2d', {willReadFrequently: true})!; g.scale(2, 2);
      g.fillStyle = wet ? '#4a4036' : '#8b7f70'; g.fillRect(0, 0, W, H);
      for (const p of P) { g.save(); g.translate(p.x, p.y); g.rotate(p.a); const col = wet ? lit(p.c, -0.28) : p.c; g.fillStyle = 'rgba(30,22,14,.5)'; g.beginPath(); g.ellipse(2, 3.2, p.w, p.h, 0, 0, TAU); g.fill(); g.fillStyle = col; g.beginPath(); g.ellipse(0, 0, p.w, p.h, 0, 0, TAU); g.fill(); g.fillStyle = lit(col, wet ? 0.2 : 0.16); g.globalAlpha = 0.8; g.beginPath(); g.ellipse(-p.w * 0.16, -p.h * 0.24, p.w * 0.6, p.h * 0.44, 0, 0, TAU); g.fill(); g.globalAlpha = 1; if (wet) { g.fillStyle = 'rgba(255,255,255,.75)'; g.beginPath(); g.ellipse(-p.w * 0.34, -p.h * 0.38, p.w * 0.22, p.h * 0.14, -0.3, 0, TAU); g.fill(); } g.restore(); }
      // batu rata kanan (ruang teks)
      const q = g.createLinearGradient(1330, 0, W, H); q.addColorStop(0, wet ? '#8d8474' : '#d9d0c0'); q.addColorStop(1, wet ? '#6f6657' : '#b9ae9b'); g.fillStyle = q; g.fillRect(1330, 0, W - 1330, H); g.fillStyle = 'rgba(40,30,20,.35)'; g.fillRect(1322, 0, 10, H);
      const r = mulberry32(2); for (let i = 0; i < 1300; i++) { g.fillStyle = r() > 0.5 ? 'rgba(255,255,255,.18)' : 'rgba(60,48,34,.18)'; g.beginPath(); g.arc(1336 + r() * 590, r() * H, 0.8 + r() * 2, 0, TAU); g.fill(); }
      g.fillStyle = 'rgba(60,48,34,.35)'; g.fillRect(1330, 536, 590, 5); return c;
    };
    return [mk(false), mk(true)];
  }, [P]);
  return (
    <AbsoluteFill style={{background: '#8b7f70'}}>
      <Cv draw={(g) => {
        g.drawImage(base[0], 0, 0, W, H);
        const edge = (x: number, o: number) => 1010 - 760 * (0.5 + 0.5 * wave(t, 1, -0.12)) + 60 * Math.sin(x / 260 + TAU * t) + 24 * Math.sin(x / 90 - TAU * t * 2) + o - x * 0.16;
        const path = (o: number) => { g.beginPath(); g.moveTo(0, H + 40); for (let x = 0; x <= W; x += 14) g.lineTo(x, edge(x, o)); g.lineTo(W, H + 40); g.closePath(); };
        g.save(); path(-26); g.clip(); g.drawImage(base[1], 0, 0, W, H); g.restore();
        path(0); const q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, 'rgba(112,196,204,.30)'); q.addColorStop(1, 'rgba(40,120,140,.34)'); g.fillStyle = q; g.fill();
        g.lineJoin = 'round'; g.lineWidth = 9; g.strokeStyle = 'rgba(255,255,255,.75)'; g.beginPath(); for (let x = -20; x <= W + 20; x += 14) { const y = edge(x, 0) + 3 * Math.sin(x / 21 + TAU * t * 3); x < 0 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke();
        g.save(); path(14); g.clip(); g.lineWidth = 2.6; g.strokeStyle = 'rgba(255,255,255,.34)';
        for (let k = 0; k < 14; k++) { g.beginPath(); for (let x = -20; x <= W + 20; x += 24) { const y = k * 84 + 26 * Math.sin(x / 110 + k * 1.7 + TAU * t) + 14 * Math.sin(x / 47 - TAU * t * 2 + k); x < 0 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); }
        g.restore();
        g.fillStyle = `rgba(255,244,214,${f1(clamp(0.08 + 0.02 * wave(t, 1)) * 100) / 100})`; g.fillRect(0, 0, W, H);
      }} />
      <svg width={W} height={H} style={{position: 'absolute'}}><Vig c="#1c140c" o={0.42} /></svg>
    </AbsoluteFill>
  );
};
