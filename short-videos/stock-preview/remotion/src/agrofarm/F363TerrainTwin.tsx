import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Kembar digital ladang: grid rupa bumi bergerak ke arah kamera, barisan tanaman titik, gelombang imbas dan menara data. */
const P = 24, ZN = 46, XN = 80, CELL = 62; // P = tempoh rupa bumi (petak z)
const hgt = (x: number, z: number) => { const a = (TAU * z) / P; return 95 * Math.sin(x / 7.5 + Math.sin(a) * 0.8) * (0.5 + 0.5 * Math.min(1, Math.abs(x) / 16)) + 60 * Math.cos(a * 2 + x / 6) * Math.min(1, Math.abs(x) / 9) + Math.max(0, Math.abs(x) - 14) ** 1.55 * 6.5; };

export const F363TerrainTwin: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d')!; c.setTransform(2, 0, 0, 2, 0, 0); c.lineJoin = 'round';
    const bg = c.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#02060f'); bg.addColorStop(0.42, '#06243a'); bg.addColorStop(0.5, '#0d4a5c'); bg.addColorStop(0.6, '#031420'); bg.addColorStop(1, '#010509'); c.fillStyle = bg; c.fillRect(0, 0, W, H);
    const adv = t * P, f0 = Math.floor(adv), fr = adv - f0, F = 980, HY = 430, CAM = 330;
    const pr = (x: number, y: number, z: number) => { const Z = z * CELL + 190; return [W / 2 + (x * CELL * F) / Z, HY + ((CAM - y) * F) / Z, Z] as const; };
    const scan = ((t * 3) % 1) * ZN * 1.15; // gelombang imbas menjauh
    c.globalCompositeOperation = 'source-over';
    for (let i = ZN - 1; i >= 0; i--) {
      const z0 = i - fr, z1 = z0 + 1; if (z0 < 0) continue;
      const w0 = i + f0, fade = Math.min(1, (ZN - z0) / 16) * Math.min(1, (z0 + 0.3) / 1.2), hit = Math.exp(-(((z0 - scan) / 1.7) ** 2)) * (1 - scan / (ZN * 1.15));
      // jalur isi menutup garis di belakang
      const top: string[] = []; void top; c.beginPath();
      for (let k = 0; k <= XN; k++) { const x = k - XN / 2, q = pr(x, hgt(x, w0 + 1), z1); k ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); }
      for (let k = XN; k >= 0; k--) { const x = k - XN / 2, q = pr(x, hgt(x, w0), z0); c.lineTo(q[0], q[1]); }
      c.closePath(); c.fillStyle = `rgb(${3 + hit * 14},${20 + hit * 90 + (1 - z0 / ZN) * 6},${30 + hit * 90})`; c.fill();
      c.lineWidth = Math.max(0.7, 2.4 - z0 / 18);
      c.strokeStyle = `rgba(${70 + hit * 180},${220 + hit * 35},${215},${(0.55 + hit * 0.45) * fade})`; c.beginPath();
      for (let k = 0; k <= XN; k++) { const x = k - XN / 2, q = pr(x, hgt(x, w0), z0); k ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); } c.stroke();
      c.strokeStyle = `rgba(40,170,190,${0.45 * fade})`; c.beginPath();
      for (let k = 0; k <= XN; k += 2) { const x = k - XN / 2, a = pr(x, hgt(x, w0), z0), b = pr(x, hgt(x, w0 + 1), z1); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); } c.stroke();
      // tanaman: batang bercahaya dalam lembah
      for (let k = -12; k <= 12; k++) {
        const lane = ((k % 6) + 6) % 6; if (lane === 0) continue; const x = k * 1.0, hh = 52 + 16 * Math.sin(TAU * ((w0 % P) / P) * 3 + k * 0.6), g = hgt(x, w0), a = pr(x, g, z0), b = pr(x, g + hh * (1 + hit * 0.5), z0), v = 0.5 + 0.5 * Math.sin(TAU * ((w0 % P) / P) * 2 + k * 0.5), s = F / a[2];
        c.strokeStyle = `rgba(${90 + v * 160},${255 - (1 - v) * 40},${110},${(0.55 + hit * 0.45) * fade})`; c.lineWidth = Math.max(1, 5 * s); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]);
        c.moveTo(a[0] - 15 * s, b[1] + 8 * s); c.quadraticCurveTo(a[0], b[1] + 24 * s, a[0], b[1] + 26 * s); c.quadraticCurveTo(a[0], b[1] + 24 * s, a[0] + 15 * s, b[1] + 8 * s); c.stroke();
        c.fillStyle = `rgba(${200 + v * 55},255,${170},${(0.75 + hit * 0.25) * fade})`; c.beginPath(); c.arc(b[0], b[1], Math.max(1.2, 6.5 * s * (1 + hit * 0.6)), 0, TAU); c.fill();
      }
      // menara data
      if (w0 % 8 === 3) for (const x of [-15, 15]) {
        const g = hgt(x, w0), a = pr(x, g, z0), b = pr(x, g + 330, z0), s = F / a[2]; c.strokeStyle = `rgba(255,190,90,${0.8 * fade})`; c.lineWidth = Math.max(1, 4 * s); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke();
        for (let r = 0; r < 3; r++) { const u = (t * 6 + r / 3) % 1; c.strokeStyle = `rgba(255,200,110,${(1 - u) * 0.8 * fade})`; c.lineWidth = Math.max(0.8, 3 * s); c.beginPath(); c.ellipse(b[0], b[1], u * 190 * s, u * 60 * s, 0, 0, TAU); c.stroke(); }
        const gl = c.createRadialGradient(b[0], b[1], 0, b[0], b[1], 60 * s); gl.addColorStop(0, `rgba(255,240,190,${fade})`); gl.addColorStop(0.2, `rgba(255,190,90,${0.7 * fade})`); gl.addColorStop(1, 'rgba(255,170,60,0)'); c.fillStyle = gl; c.fillRect(b[0] - 60 * s, b[1] - 60 * s, 120 * s, 120 * s);
      }
    }
    c.globalCompositeOperation = 'lighter';
    const hz = c.createLinearGradient(0, 380, 0, 560); hz.addColorStop(0, 'rgba(70,230,230,0)'); hz.addColorStop(0.5, `rgba(70,230,230,${0.2 + 0.05 * wave(t, 1)})`); hz.addColorStop(1, 'rgba(70,230,230,0)'); c.fillStyle = hz; c.fillRect(0, 380, W, 180);
    for (let i = 0; i < 46; i++) { const u = (t * (1 + (i % 2)) + i * 0.137) % 1, x = (i * 397) % W, y = 760 - u * 620, o = Math.sin(Math.PI * u) * 0.55; c.fillStyle = `rgba(120,255,230,${o})`; c.fillRect(x, y, 2.5, 14 + (i % 4) * 9); }
    c.globalCompositeOperation = 'source-over';
    const v = c.createRadialGradient(W / 2, 600, 420, W / 2, 560, 1180); v.addColorStop(0, 'rgba(0,4,8,0)'); v.addColorStop(1, 'rgba(0,4,8,0.8)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
