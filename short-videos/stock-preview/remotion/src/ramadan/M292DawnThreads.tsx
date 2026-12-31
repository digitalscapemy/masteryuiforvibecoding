import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Benang putih dan benang hitam fajar: dua benang berpilin secara makro, malam di atas berubah menjadi cahaya pagi. */
const PER = 640, AMP = 92, RAD = 88, NS = 30;
const rn = mulberry32(70);
const FUZZ = Array.from({length: 76}, () => ({x: rn(), th: rn() < 0.5 ? 0 : 1, a: rn() * TAU, l: 20 + rn() * 70, b: (rn() - 0.5) * 60, o: 0.12 + rn() * 0.35, k: rn()}));
const DUST = Array.from({length: 60}, () => ({x: rn() * W, y: rn() * H, s: 1 + rn() * 3.5, p: rn(), k: 1 + Math.floor(rn() * 2)}));
const TONE = Array.from({length: NS * 2}, () => rn());

export const M292DawnThreads: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null), {width} = useVideoConfig(), S = 2 * (width / W);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d')!; c.setTransform(S, 0, 0, S, 0, 0); c.globalCompositeOperation = 'source-over';
    const g = c.createLinearGradient(0, 0, 420, H); g.addColorStop(0, '#0a0c1c'); g.addColorStop(0.42, '#2b2648'); g.addColorStop(0.62, '#8c4f6a'); g.addColorStop(0.8, '#f0906a'); g.addColorStop(1, '#ffd9a6'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    // tenunan kain kabur latar
    c.lineWidth = 7; for (let i = -20; i < 90; i++) { c.strokeStyle = `rgba(255,220,190,${0.03 + 0.02 * (i % 2)})`; c.beginPath(); c.moveTo(i * 44, 0); c.lineTo(i * 44 - 500, H); c.stroke(); c.strokeStyle = 'rgba(10,8,30,.05)'; c.beginPath(); c.moveTo(i * 44 - 500, 0); c.lineTo(i * 44, H); c.stroke(); }
    const hz = c.createRadialGradient(1500, 1120, 40, 1500, 1120, 900); hz.addColorStop(0, `rgba(255,240,200,${0.7 + 0.08 * wave(t, 1)})`); hz.addColorStop(1, 'rgba(255,200,150,0)'); c.fillStyle = hz; c.fillRect(0, 0, W, H);
    for (const d of DUST) { c.fillStyle = `rgba(255,236,206,${0.3 + 0.25 * wave(t, 2, d.p)})`; c.beginPath(); c.arc(d.x + wave(t, d.k, d.p) * 26, d.y + wave(t, 1, d.p * 3) * 20, d.s, 0, TAU); c.fill(); }
    c.save(); c.translate(960, 610); c.rotate(-0.13); c.translate(-1060 - PER + t * PER, 0); c.lineCap = 'butt';
    const X1 = 2120 + PER, ST = 10, ph = (x: number, k: number) => TAU * (x / PER) + k * Math.PI;
    const ctr = (x: number, k: number) => ({y: AMP * Math.sin(ph(x, k)), z: Math.cos(ph(x, k)) + 1e-6});
    // bayang lembut
    for (let k = 0; k < 2; k++) { c.strokeStyle = 'rgba(20,8,24,.10)'; for (const w of [230, 200, 176]) { c.lineWidth = w; c.beginPath(); for (let x = -40; x <= X1; x += 20) { const y = ctr(x, k).y + 74; x < -30 ? c.moveTo(x + 30, y) : c.lineTo(x + 30, y); } c.stroke(); } }
    const strands = (k: number, front: boolean) => {
      // benang k: 0 putih, 1 hitam
      const runs: [number, number][] = []; let s0 = -1; for (let x = -40; x <= X1; x += ST) { const v = ctr(x, k).z >= 0 === front; if (v && s0 < 0) s0 = x; if ((!v || x + ST > X1) && s0 >= 0) { runs.push([s0 - ST, x + ST]); s0 = -1; } }
      for (const [a, b] of runs) {
        c.lineWidth = RAD * 2; c.strokeStyle = k ? '#0b0a12' : '#b9a392'; c.beginPath(); const a2 = front ? a + 10 : a, b2 = front ? b - 10 : b; for (let x = a2; x <= b2; x += ST) { const y = ctr(x, k).y; x === a2 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke();
        for (let i = 0; i < NS; i++) { let on = false; const seg = 1; for (let x0 = a; x0 < b; x0 += ST * seg) { const xm = x0 + (ST * seg) / 2, th = (i / NS) * TAU + TAU * (xm / 320) + (k ? 1 : 0) + ph(xm, k) * 1, up = Math.sin(th), fz = Math.cos(th); if (fz < -0.12) { on = false; continue; }
          const l = Math.max(0, up * -0.45 + fz * 0.62) + 0.22, sp = Math.pow(Math.max(0, up * -0.55 + fz * 0.8), 14), warm = Math.max(0, up) * 0.5, n = TONE[i + k * NS] * 0.16;
          const base = k ? [26 + 60 * l, 24 + 56 * l, 40 + 74 * l] : [150 + 118 * l, 136 + 122 * l, 126 + 124 * l]; const col = base.map((v, j) => Math.min(255, (v * (0.86 + n) + sp * (k ? 90 : 40)) + warm * [k ? 120 : 60, k ? 50 : 10, k ? 30 : -30][j]));
          c.strokeStyle = `rgb(${col.map(Math.round).join()})`; c.lineWidth = 17 * Math.max(0.35, fz) + 3; c.beginPath(); for (let x = x0 - 2; x <= Math.min(b, x0 + ST * seg) + 2; x += ST) { const t2 = (i / NS) * TAU + TAU * (x / 320) + (k ? 1 : 0) + ph(x, k), y = ctr(x, k).y + RAD * Math.sin(t2); x === x0 - 2 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke(); void on; } }
        // sempadan gelap tepi
        c.lineWidth = 5; for (const s of [-1, 1]) { c.strokeStyle = k ? 'rgba(6,4,14,.55)' : 'rgba(90,60,60,.35)'; c.beginPath(); for (let x = a; x <= b; x += ST) { const y = ctr(x, k).y + s * RAD; x === a ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke(); }
      } };
    strands(0, false); strands(1, false);
    // bayang benang depan jatuh pada belakang
    strands(0, true); strands(1, true);
    for (const f of FUZZ) for (let rp = 0; rp < 5; rp++) { const x = (rp + f.x) * PER - 100, q = ctr(x, f.th), sd = Math.sin(f.a) > 0 ? 1 : -1, y = q.y + sd * (RAD - 4); if (q.z < -0.4) continue; c.strokeStyle = f.th ? `rgba(60,50,80,${f.o})` : `rgba(255,246,232,${f.o})`; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + f.b * 0.4, y + sd * f.l * 0.7, x + f.b + wave(t, 2, f.k) * 6, y + sd * f.l * 0.6); c.stroke(); }
    c.restore();
    const v = c.createRadialGradient(W / 2, H / 2, 500, W / 2, H / 2, 1200); v.addColorStop(0, 'rgba(8,4,20,0)'); v.addColorStop(1, 'rgba(8,4,20,.45)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
  }, [t, S]);
  return <AbsoluteFill><canvas ref={ref} width={W * S} height={H * S} style={{width: W, height: H}} /></AbsoluteFill>;
};
