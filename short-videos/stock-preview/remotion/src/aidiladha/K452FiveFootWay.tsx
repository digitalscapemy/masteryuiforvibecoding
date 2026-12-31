import React from 'react';
import {AbsoluteFill} from 'remotion';
import {clamp, Cv, G2, H, lit, mix, TAU, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Kaki lima: unjuran satu titik dikira sendiri; kamera maju tepat dua petak setiap loop (petak genap = ganjil bergilir warna, period 2). */
const FX = 1180, FY = 470, F = 900, BAY = 420, NB = 13, XL = -300, XR = 250, YF = 250, YT = -330;
export const K452FiveFootWay: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#f6ecd2'}}>
      <Cv draw={(g: G2) => {
        const cam = t * BAY * 4, near = 60, P = (x: number, y: number, z: number): [number, number] => { const q = F / Math.max(near, z); return [FX + x * q, FY + y * q]; };
        const quad = (p: [number, number, number][], c: string) => { g.beginPath(); p.forEach((v, i) => { const [a, b] = P(...v); i ? g.lineTo(a, b) : g.moveTo(a, b); }); g.closePath(); g.fillStyle = c; g.fill(); };
        const fog = (c: string, z: number) => mix(c, '#fff3d0', clamp((z - 300) / (NB * BAY) * 0.95));
        const q = g.createRadialGradient(FX, FY, 10, FX, FY, 900); q.addColorStop(0, '#fffaf0'); q.addColorStop(1, '#f3dcae'); g.fillStyle = q; g.fillRect(0, 0, W, H);
        const off = cam % BAY, base = Math.floor(cam / BAY);
        for (let k = NB; k >= -1; k--) {
          const z0 = k * BAY - off + 40, z1 = z0 + BAY, id = (k + base) % 4, A = Math.max(near, z0), B = Math.max(near, z1); if (z1 < near) continue;
          const zm = Math.max(near, (z0 + z1) / 2), wall = ['#5fae9f', '#f2c46d', '#e88f7a', '#8fb8d8'][((id % 4) + 4) % 4];
          // lantai jubin
          const n = 4, m = 5; for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = z0 + (i * BAY) / n, b = a + BAY / n; if (b < near) continue; const x0 = XL + ((XR - XL) * j) / m, x1 = x0 + (XR - XL) / m; quad([[x0, YF, Math.max(near, a)], [x1, YF, Math.max(near, a)], [x1, YF, Math.max(near, b)], [x0, YF, Math.max(near, b)]], fog((i + j) % 2 ? '#c4553f' : '#f4e3c0', a)); const cx = (x0 + x1) / 2, cz = (a + b) / 2, h = 24; if (a > near) quad([[cx, YF, cz - h * 1.4], [cx + h, YF, cz], [cx, YF, cz + h * 1.4], [cx - h, YF, cz]], fog((i + j) % 2 ? '#f4e3c0' : '#2f7f78', a)); }
          // siling
          quad([[XL, YT, A], [XR, YT, A], [XR, YT, B], [XL, YT, B]], fog('#efe3c8', zm)); for (let j = 0; j < 5; j++) { const a = Math.max(near, z0 + j * 84), b = Math.max(near, z0 + j * 84 + 22); if (b > near) quad([[XL, YT, a], [XR, YT, a], [XR, YT, b], [XL, YT, b]], fog('#b98a5a', zm)); }
          // dinding kedai (kiri)
          quad([[XL, YF, A], [XL, YT, A], [XL, YT, B], [XL, YF, B]], fog(wall, zm)); quad([[XL, YF, A], [XL, YF - 90, A], [XL, YF - 90, B], [XL, YF, B]], fog(lit(wall, -0.32), zm));
          const door = (a0: number, a1: number, y0: number, y1: number, c: string) => { const a = Math.max(near, z0 + a0), b = Math.max(near, z0 + a1); if (b > a) quad([[XL + 3, y0, a], [XL + 3, y1, a], [XL + 3, y1, b], [XL + 3, y0, b]], fog(c, zm)); };
          door(60, 220, YF, -150, '#fff4dc'); door(70, 210, YF, -140, '#2b4f58'); door(74, 137, YF - 4, -134, '#3f8f86'); door(143, 206, YF - 4, -134, '#3f8f86');
          for (let s = 0; s < 6; s++) { door(82, 130, 200 - s * 54, 170 - s * 54, '#2f7269'); door(150, 198, 200 - s * 54, 170 - s * 54, '#2f7269'); }
          door(262, 372, 130, -140, '#fff4dc'); door(272, 362, 120, -130, '#4a2f22'); door(276, 314, 116, -126, '#a8553f'); door(320, 358, 116, -126, '#a8553f'); for (let s = 0; s < 7; s++) { door(281, 309, 104 - s * 32, 88 - s * 32, '#7d3a2a'); door(325, 353, 104 - s * 32, 88 - s * 32, '#7d3a2a'); }
          // cahaya jalan masuk di antara tiang (lantai)
          const la = Math.max(near, z0 + 90), lb = Math.max(near, z0 + 360), sh = 60 * wave(t, 1); if (lb > near) { g.globalAlpha = 0.34; quad([[XR, YF, la], [XR, YF, lb], [XL + 160 + sh, YF, lb + 90], [XL + 160 + sh, YF, la + 90]], '#fff3b8'); g.globalAlpha = 1; }
          // tiang kanan + gerbang ke jalan
          const pz0 = z0 + BAY - 60, pz1 = z0 + BAY; if (pz1 > near) {
            const a = Math.max(near, pz0), b = pz1; g.beginPath(); const N = 16; for (let i = 0; i <= N; i++) { const u = i / N, zz = Math.max(near, z0 + u * (BAY - 60)), y = -120 - 130 * Math.sin(u * Math.PI); const [x, yy] = P(XR, y, zz); i ? g.lineTo(x, yy) : g.moveTo(x, yy); } { const [x, y] = P(XR, YT, a); g.lineTo(x, y); const [x2, y2] = P(XR, YT, A); g.lineTo(x2, y2); } g.closePath(); g.fillStyle = fog(lit(wall, 0.32), zm); g.fill();
            quad([[XR, YF, a], [XR, YT, a], [XR, YT, b], [XR, YF, b]], fog(lit(wall, 0.5), zm)); quad([[XR, YF, a], [XR + 60, YF, a], [XR + 60, YT, a], [XR, YT, a]], fog(lit(wall, 0.12), a)); quad([[XR - 8, YF, a], [XR + 68, YF, a], [XR + 68, YF - 70, a], [XR - 8, YF - 70, a]], fog(lit(wall, -0.25), a)); quad([[XR - 8, -96, a], [XR + 68, -96, a], [XR + 68, -120, a], [XR - 8, -120, a]], fog('#fff4dc', a));
            // pasu bunga
            const pp = P(XR - 46, YF, a), s = F / a; if (a > 140) { g.fillStyle = fog('#2f6f9a', a); g.beginPath(); g.moveTo(pp[0] - 26 * s, pp[1] - 48 * s); g.lineTo(pp[0] + 26 * s, pp[1] - 48 * s); g.lineTo(pp[0] + 18 * s, pp[1]); g.lineTo(pp[0] - 18 * s, pp[1]); g.fill(); for (let l = 0; l < 9; l++) { const an = -Math.PI / 2 + (l - 4) * 0.32 + 0.07 * wave(t, 2, l * 0.1 + id * 0.25); g.beginPath(); g.ellipse(pp[0] + Math.cos(an) * 34 * s, pp[1] - 48 * s + Math.sin(an) * 36 * s, 34 * s, 8 * s, an, 0, TAU); g.fillStyle = fog(l % 2 ? '#3f8f4a' : '#5cae5a', a); g.fill(); } }
          }
        }
        // jalan di luar gerbang kanan: silau
        const s = g.createLinearGradient(1500, 0, W, 0); s.addColorStop(0, 'rgba(255,244,205,0)'); s.addColorStop(1, 'rgba(255,240,190,.42)'); g.fillStyle = s; g.fillRect(1500, 0, 420, H);
        const l = g.createLinearGradient(0, 0, 760, 0); l.addColorStop(0, 'rgba(255,248,228,.93)'); l.addColorStop(0.55, 'rgba(255,248,228,.62)'); l.addColorStop(1, 'rgba(255,248,228,0)'); g.fillStyle = l; g.fillRect(0, 0, 760, H);
      }} />
      <svg width={W} height={H} style={{position: 'absolute'}}><Vig c="#4a2c12" o={0.3} cx={0.6} /></svg>
    </AbsoluteFill>
  );
};
