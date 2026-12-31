import React from 'react';
import {Cv, H, lerp, lit, mix, mod, mulberry32, TAU, useT, W, wave} from './K401CounterchangeCamels';

/** Kincir angin menegak Nashtifan, Iran: menara tanah liat, bilah kayu berpusing sekitar paksi tegak, diunjur 3D ke canvas; debu dan awan. */
type V = [number, number, number];
const C: V = [760, 330, -1500], yaw = -0.36, pit = 0.1, F = 1500;
const P = ([x, y, z]: V): [number, number, number] => { const a = x - C[0], b = y - C[1], c = z - C[2], x1 = a * Math.cos(yaw) - c * Math.sin(yaw), z1 = a * Math.sin(yaw) + c * Math.cos(yaw), y1 = b * Math.cos(pit) - z1 * Math.sin(pit), z2 = b * Math.sin(pit) + z1 * Math.cos(pit), k = F / Math.max(80, z2); return [W * 0.5 + x1 * k, H * 0.44 - y1 * k, k]; };
export const K497NashtifanWindmills: React.FC = () => {
  const t = useT();
  return <Cv draw={(g) => {
    const q = mulberry32(5), sk = g.createLinearGradient(0, 0, 0, 760); sk.addColorStop(0, '#2f7fc4'); sk.addColorStop(0.55, '#8fc7e6'); sk.addColorStop(1, '#f2e2c4'); g.fillStyle = sk; g.fillRect(0, 0, W, H);
    const poly = (v: V[], c: string, al = 1) => { g.globalAlpha = al; g.fillStyle = c; g.beginPath(); v.forEach((p, i) => { const [x, y] = P(p); if (i) g.lineTo(x, y); else g.moveTo(x, y); }); g.closePath(); g.fill(); g.strokeStyle = c; g.lineWidth = 1; g.stroke(); g.globalAlpha = 1; };
    for (let i = 0; i < 7; i++) { const x = mod(q() + t) * 2700 - 400, y = 90 + q() * 260, s = 0.7 + q() * 0.7; for (let k = 0; k < 9; k++) { const u = k / 8 - 0.5, R = (40 + 46 * (1 - 4 * u * u) + 12 * q()) * s; g.save(); g.translate(x + u * 330 * s, y + 14 * Math.sin(k * 2.1) * s); g.scale(1, 0.62); const G = g.createRadialGradient(0, 0, 0, 0, 0, R * 1.3); G.addColorStop(0, 'rgba(255,255,255,.62)'); G.addColorStop(0.55, 'rgba(255,255,255,.34)'); G.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = G; g.fillRect(-R * 1.3, -R * 1.3, R * 2.6, R * 2.6); g.restore(); } }
    // gunung
    for (let m = 0; m < 2; m++) { g.fillStyle = ['#b9a9a4', '#c49a74'][m]; g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W; x += 12) g.lineTo(x, 560 + m * 40 - (m ? 40 : 90) * Math.abs(Math.sin(x / 260 + m * 2) * 0.6 + Math.sin(x / 97 + m) * 0.28)); g.lineTo(W, H); g.fill(); }
    const gd = g.createLinearGradient(0, 590, 0, H); gd.addColorStop(0, '#d9b27c'); gd.addColorStop(1, '#a8743f'); g.fillStyle = gd; g.fillRect(0, 590, W, H);
    for (let i = 0; i < 700; i++) { const X = q() * 5200 - 2200, Z = q() ** 1.6 * 3200 - 1200, [x, y, k] = P([X, 0, Z]), s = q(); g.fillStyle = s > 0.5 ? 'rgba(120,76,36,.35)' : 'rgba(255,226,176,.4)'; g.beginPath(); g.ellipse(x, y, 5 * k * (1 + s), 1.8 * k * (1 + s), 0, 0, TAU); g.fill(); }
    const cl = '#c48a52', N = 6, pw = 300, bh = 330, th = 380, d = 300, sh = 60;
    // bayang tanah
    poly([[-40, 0, 0], [N * pw + 40, 0, 0], [N * pw + 40, 0, -10], [N * pw - 200, 0, -430], [-280, 0, -430]], '#7a4a24', 0.4);
    // asas pejal
    const wall = (x0: number, x1: number, y0: number, y1: number, z: number, c: string) => poly([[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], c);
    const strawed = (x0: number, x1: number, y0: number, y1: number, z: number, n: number) => { for (let i = 0; i < n; i++) { const x = x0 + q() * (x1 - x0), y = y0 + q() * (y1 - y0), l = 8 + q() * 26, [a, b] = P([x, y, z]), [c, e] = P([Math.min(x1, x + l), y + (q() - 0.5) * 8, z]); g.strokeStyle = q() > 0.5 ? 'rgba(255,224,170,.34)' : 'rgba(96,54,22,.28)'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(a, b); g.lineTo(c, e); g.stroke(); } };
    for (let i = N - 1; i >= 0; i--) {
      const x0 = i * pw, x1 = x0 + pw, cx = x0 + pw / 2 + sh / 2, cz = d / 2, yb = bh, yt = bh + th;
      // dinding belakang ruang: langit nampak; lantai atas
      poly([[x0, yb, 0], [x1, yb, 0], [x1, yb, d], [x0, yb, d]], lit(cl, -0.1));
      // tiang belakang
      wall(x0, x0 + sh, yb, yt, d, lit(cl, -0.3));
      // sisi kanan tiang (menghadap ruang)
      poly([[x0 + sh, yb, 0], [x0 + sh, yb, d], [x0 + sh, yt, d], [x0 + sh, yt, 0]], lit(cl, -0.34));
      // bilah: 8 panel sekitar paksi
      const a0 = -TAU * (t * (2 + (i % 2)) / 1) + i * 0.4, R = pw * 0.36, pn = [...Array(8)].map((_, k) => { const a = a0 + (k * TAU) / 8; return {a, z: Math.sin(a)}; }).sort((p, r) => r.z - p.z);
      const pole = () => { const [px, py] = P([cx, yb, cz]), [qx, qy, k] = P([cx, yt + 16, cz]); g.strokeStyle = '#5a3a20'; g.lineWidth = 15 * k; g.beginPath(); g.moveTo(px, py); g.lineTo(qx, qy); g.stroke(); };
      let dn = false; for (const p of pn) {
        if (!dn && p.z < 0) { pole(); dn = true; }
        const c = Math.cos(p.a), s = Math.sin(p.a), br = 0.5 + 0.5 * Math.cos(p.a + 0.9), base = mix('#6b4526', '#e2b478', br);
        for (let b = 0; b < 6; b++) { const r0 = R * (0.4 + b * 0.1), r1 = r0 + R * 0.086; poly([[cx + c * r0, yb + 26, cz + s * r0], [cx + c * r1, yb + 26, cz + s * r1], [cx + c * r1, yt - 26, cz + s * r1], [cx + c * r0, yt - 26, cz + s * r0]], lit(base, (b % 3) * 0.06 - 0.06)); }
        for (const y of [yb + 70, (yb + yt) / 2, yt - 70]) { const [ax, ay] = P([cx, y, cz]), [bx, by, k] = P([cx + c * R, y, cz + s * R]); g.strokeStyle = '#4a2f1a'; g.lineWidth = 8 * k; g.beginPath(); g.moveTo(ax, ay); g.lineTo(bx, by); g.stroke(); }
      } if (!dn) pole();
      // tiang depan + dinding asas depan
      wall(x0, x0 + sh, yb, yt, 0, cl); strawed(x0, x0 + sh, yb, yt, 0, 60);
      wall(x0, x1 + (i === N - 1 ? sh : 0), 0, yb, 0, lit(cl, 0.04)); strawed(x0, x1, 0, yb, 0, 170);
      // pintu melengkung kecil
      const dr: V[] = [[x0 + 120, 0, -1], [x0 + 210, 0, -1]]; for (let k = 0; k <= 10; k++) { const a = (k / 10) * Math.PI; dr.push([x0 + 165 + 45 * Math.cos(a), 120 + 48 * Math.sin(a), -1]); } if (i % 2 === 0) { poly(dr, '#4a2a14'); poly([[x0 + 124, 0, -2], [x0 + 162, 0, -2], [x0 + 162, 158, -2], [x0 + 124, 130, -2]], '#7a4f2c'); }
      // balok atas
      const Y = yt; poly([[x0, Y, 0], [x1 + sh, Y, 0], [x1 + sh, Y, d], [x0, Y, d]], lit(cl, 0.2), 0); for (const z of [d * 0.5]) { poly([[x0, Y + 26, z - 14], [x1 + sh, Y + 26, z - 14], [x1 + sh, Y, z - 14], [x0, Y, z - 14]], '#6b4526'); }
      if (i === N - 1) { wall(x1, x1 + sh, yb, yt, 0, cl); strawed(x1, x1 + sh, yb, yt, 0, 60); poly([[x1 + sh, 0, 0], [x1 + sh, 0, d], [x1 + sh, yt, d], [x1 + sh, yt, 0]], lit(cl, -0.25)); }
      if (i === 0) poly([[0, 0, 0], [0, 0, d], [0, yt, d], [0, yt, 0]], lit(cl, 0.22));
    }
    // debu ditiup angin
    for (let i = 0; i < 70; i++) { const z = q() * 900 - 1000, x = mod(q() + t * (1 + (i % 2))) * 3600 - 1200, y = 12 + q() * 90 + 16 * wave(t, 2, q()), [a, b, k] = P([x, y, z]), R = (30 + 90 * q()) * k * 0.8, G = g.createRadialGradient(a, b, 0, a, b, R); G.addColorStop(0, 'rgba(255,232,190,.2)'); G.addColorStop(1, 'rgba(255,232,190,0)'); g.fillStyle = G; g.fillRect(a - R, b - R, R * 2, R * 2); }
    // rumput kering depan
    for (let i = 0; i < 60; i++) { const X = q() * 3000 - 300, Z = -500 - q() * 560, [x, y, k] = P([X, 0, Z]); for (let b = 0; b < 7; b++) { const u = (b - 3) * 9 * k, h = (36 + q() * 40) * k, s = (12 + 10 * wave(t, 3, -X / 900 + b * 0.03)) * k; g.strokeStyle = q() > 0.4 ? '#8a6a34' : '#e8cf8a'; g.lineWidth = 3 * k; g.beginPath(); g.moveTo(x + u * 0.3, y); g.quadraticCurveTo(x + u * 0.6, y - h * 0.6, x + u + s, y - h); g.stroke(); } }
    const vg = g.createRadialGradient(W * 0.5, H * 0.45, 500, W * 0.5, H * 0.5, 1240); vg.addColorStop(0, 'rgba(60,28,8,0)'); vg.addColorStop(1, `rgba(60,28,8,${lerp(0.4, 0.4, t)})`); g.fillStyle = vg; g.fillRect(0, 0, W, H);
  }} />;
};
