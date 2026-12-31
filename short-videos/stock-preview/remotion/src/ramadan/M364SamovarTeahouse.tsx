import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Samovar rumah teh Asia Tengah dalam gaya ukiran garis: ketebalan garis = bayang, wap = aliran garis bergulung. */
const INK = '#3b1f14', PAPER = '#efdcb6';
type Pt = [number, number];
const lerpProf = (p: Pt[], y: number) => { for (let i = 0; i < p.length - 1; i++) if (y >= p[i][0] && y <= p[i + 1][0]) { const u = (y - p[i][0]) / (p[i + 1][0] - p[i][0]), s = u * u * (3 - 2 * u); return p[i][1] + (p[i + 1][1] - p[i][1]) * s; } return 0; };
// profil (y, jejari)
const SAMO: Pt[] = [[330, 60], [345, 92], [352, 92], [372, 66], [400, 72], [420, 150], [430, 158], [520, 176], [640, 150], [720, 92], [760, 60], [790, 56], [812, 96], [830, 104], [850, 150], [872, 156]];
const POT: Pt[] = [[196, 6], [206, 13], [218, 8], [226, 34], [240, 44], [246, 36], [270, 78], [300, 84], [322, 60], [330, 46]];
const GLASS: Pt[] = [[0, 46], [30, 40], [64, 29], [96, 34], [128, 40], [140, 32], [146, 30]];
const r = mulberry32(364), FLECK = Array.from({length: 420}, () => ({x: r() * W, y: r() * H, a: r() * 0.12, s: r() * 2}));

export const M364SamovarTeahouse: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d')!; g.setTransform(2, 0, 0, 2, 0, 0); g.globalAlpha = 1; g.lineCap = 'round';
    const bg = g.createRadialGradient(900, 460, 100, 960, 540, 1150); bg.addColorStop(0, '#f8ebcd'); bg.addColorStop(1, '#dcbf8c'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    for (const f of FLECK) { g.fillStyle = `rgba(110,64,30,${f.a})`; g.fillRect(f.x, f.y, f.s + 0.6, f.s + 0.6); }
    const la = TAU * t; // cahaya lampu beralih perlahan
    const Lx = -0.62 + 0.24 * Math.sin(la), Lz = Math.sqrt(1 - Lx * Lx) ;
    g.strokeStyle = INK; g.fillStyle = INK;
    // garis latar: gelap di belakang samovar kanan, pudar ke kanan (ruang teks)
    for (let y = 60; y < 850; y += 9) for (let x = 60; x < 1230; x += 26) { const d = Math.hypot((x - 560) / 640, (y - 520) / 470), a = Math.max(0, 1 - d) * (0.55 + 0.45 * Math.sin(x / 90 + y / 60 + 0)) + Math.max(0, 0.4 - d) * 1.2; if (a < 0.06) continue; g.lineWidth = Math.min(4.4, 4.6 * a); g.beginPath(); g.moveTo(x, y + Math.sin(x / 120) * 4); g.lineTo(x + 26, y + Math.sin((x + 26) / 120) * 4); g.stroke(); }
    // lengkung tingkap di belakang
    const arch = (cx: number, by: number, w: number, h: number) => { const p = new Path2D(); p.moveTo(cx - w, by); p.lineTo(cx - w, by - h * 0.55); p.bezierCurveTo(cx - w, by - h * 0.84, cx - w * 0.3, by - h * 0.88, cx, by - h); p.bezierCurveTo(cx + w * 0.3, by - h * 0.88, cx + w, by - h * 0.84, cx + w, by - h * 0.55); p.lineTo(cx + w, by); p.closePath(); return p; };
    g.fillStyle = PAPER; g.fill(arch(560, 850, 390, 800)); g.lineWidth = 9; g.stroke(arch(560, 850, 390, 800)); g.lineWidth = 3; g.stroke(arch(560, 850, 368, 772)); g.lineWidth = 2; g.stroke(arch(560, 850, 412, 826));
    g.save(); g.clip(arch(560, 850, 366, 770));
    for (let y = 84; y < 850; y += 7) { const q = 1 - (y - 84) / 900; for (let x = 180; x < 940; x += 20) { const mdx = x - 330, mdy = y - 270, out = Math.hypot(mdx, mdy), inn = Math.hypot(mdx - 30, mdy + 12); if (out < 78 && inn > 62) continue; const gl = Math.max(0, 1 - out / 260); g.lineWidth = Math.max(0.4, 3.7 * q * (1 - gl * 0.75) + 0.5 * Math.sin(x / 50 + y / 30 + la)); g.beginPath(); g.moveTo(x, y); g.lineTo(x + 20.5, y); g.stroke(); } }
    // bandar kubah jauh
    g.fillStyle = INK; for (const [cx, w, h] of [[250, 60, 190], [390, 40, 130], [760, 74, 230], [890, 46, 150]]) { g.globalAlpha = 1; const p = new Path2D(); p.rect(cx - w, 850 - h * 0.55, w * 2, h); p.moveTo(cx - w * 0.9, 850 - h * 0.55); p.bezierCurveTo(cx - w * 1.1, 850 - h * 0.9, cx - w * 0.3, 850 - h * 1.0, cx, 850 - h * 1.25); p.bezierCurveTo(cx + w * 0.3, 850 - h, cx + w * 1.1, 850 - h * 0.9, cx + w * 0.9, 850 - h * 0.55); g.fillStyle = PAPER; g.fill(p); g.save(); g.clip(p); for (let k = -w * 1.2; k < w * 1.2; k += 7) { g.lineWidth = 1 + 4.6 * Math.max(0, (k + w * 0.5) / (w * 1.8)); g.beginPath(); g.moveTo(cx + k, 500); g.lineTo(cx + k, 860); g.stroke(); } g.restore(); g.lineWidth = 3; g.stroke(p); }
    g.restore();
    // badan putaran: garis lintang elips, tebal ikut bayang
    const lathe = (cx: number, y0: number, prof: Pt[], sc: number, tilt: number, step: number, dark = 1, tint?: string) => {
      const a = prof[0][0], b = prof[prof.length - 1][0], out = new Path2D(); for (let y = a; y <= b; y += 2) out.lineTo(cx - lerpProf(prof, y) * sc, y0 + y * sc); for (let y = b; y >= a; y -= 2) out.lineTo(cx + lerpProf(prof, y) * sc, y0 + y * sc); out.closePath(); g.fillStyle = tint ?? PAPER; g.fill(out);
      for (let y = a; y < b; y += step) { const R = lerpProf(prof, y), dR = (lerpProf(prof, y + 3) - lerpProf(prof, Math.max(a, y - 3))) / 6, ny = -dR / Math.hypot(1, dR); const n = Math.max(6, Math.round(R / 5)); let px = 0, py = 0; for (let i = 0; i <= n; i++) { const th = -Math.PI / 2 + (i / n) * Math.PI, nx = Math.sin(th), nz = Math.cos(th), x = cx + nx * R * sc, yy = y0 + (y + nz * R * tilt) * sc; if (i) { const df = Math.max(0, (nx * Lx + nz * Lz) * 0.82 - ny * -0.45), sp = Math.pow(Math.max(0, nx * Lx * 1.1 + nz * 0.8), 14), rim = nx > 0.8 ? (nx - 0.8) * 2.2 : 0; const sh = Math.max(0, 1.02 - df - sp * 0.9 - rim) * dark; g.lineWidth = Math.min(step * sc * 0.98, 0.35 + sh * step * sc * 1.05); g.beginPath(); g.moveTo(px, py); g.lineTo(x, yy); g.stroke(); } px = x; py = yy; } }
      g.lineWidth = 3.4; g.stroke(out);
    };
    // meja
    const ty = 880; g.fillStyle = PAPER; g.fillRect(0, ty - 20, W, H); for (let y = ty; y < H + 20; y += 11) for (let x = 0; x < W; x += 30) { const s = Math.max(0, 1 - Math.hypot((x - 640) / 620, (y - 900) / 90)), v = 1.1 + 2 * ((y - ty) / 200) + s * 6 + 0.7 * Math.sin(x / 70 + Math.sin(y / 14) * 3); g.lineWidth = Math.min(9.5, v * (1 - 0.35 * Math.min(1, Math.max(0, (x - 900) / 700)))); g.beginPath(); g.moveTo(x, y + Math.sin(x / 160 + y) * 1.6); g.lineTo(x + 30, y + Math.sin((x + 30) / 160 + y) * 1.6); g.stroke(); } g.lineWidth = 6; g.beginPath(); g.moveTo(0, ty - 20); g.lineTo(W, ty - 20); g.stroke();
    // pemegang + paip samovar
    const S = 1, sx = 560, sy = 10; for (const s of [-1, 1]) { for (const [w, c] of [[26, INK], [18, PAPER], [6, INK]] as const) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(sx + s * 160, sy + 470); g.bezierCurveTo(sx + s * 250, sy + 440, sx + s * 262, sy + 570, sx + s * 158, sy + 574); g.stroke(); } } g.strokeStyle = INK;
    lathe(sx, sy, SAMO, S, 0.12, 6.4); lathe(sx, sy, POT, S, 0.12, 5.6);
    // jalur hiasan
    for (let i = 0; i < 13; i++) { const th = -1.3 + (i / 12) * 2.6, x = sx + Math.sin(th) * 176, w = 13 * Math.cos(th) + 2; g.fillStyle = PAPER; g.beginPath(); g.moveTo(x, sy + 500 + Math.cos(th) * 18); g.lineTo(x + w, sy + 524 + Math.cos(th) * 18); g.lineTo(x, sy + 548 + Math.cos(th) * 18); g.lineTo(x - w, sy + 524 + Math.cos(th) * 18); g.closePath(); g.fill(); g.lineWidth = 3; g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(x, sy + 524 + Math.cos(th) * 18, Math.max(1, w * 0.26), 0, TAU); g.fill(); }
    for (const [w, c] of [[24, INK], [16, PAPER], [4, INK]] as const) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(sx + 78, sy + 288); g.quadraticCurveTo(sx + 128, sy + 286, sx + 140, sy + 236); g.stroke(); g.beginPath(); g.moveTo(sx - 78, sy + 262); g.bezierCurveTo(sx - 142, sy + 238, sx - 136, sy + 330, sx - 76, sy + 306); g.stroke(); } g.strokeStyle = INK;
    for (const [w, c] of [[30, INK], [21, PAPER], [5, INK]] as const) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(sx + 110, sy + 672); g.lineTo(sx + 206, sy + 672); g.quadraticCurveTo(sx + 226, sy + 674, sx + 226, sy + 700); g.stroke(); } g.strokeStyle = INK; g.fillStyle = INK; g.fillRect(sx + 170, sy + 634, 9, 30); g.beginPath(); g.ellipse(sx + 174, sy + 630, 30, 8, Math.sin(la) * 0.12, 0, TAU); g.fill();
    // titisan teh
    const gx = sx + 226, gy = 726; for (let i = 0; i < 3; i++) { const u = (t * 6 + i / 3) % 1, y = sy + 706 + u * u * 76; g.fillStyle = INK; g.beginPath(); g.moveTo(gx, y - 14); g.quadraticCurveTo(gx + 8, y, gx, y + 6); g.quadraticCurveTo(gx - 8, y, gx, y - 14); g.fill(); }
    const glass = (cx: number, y0: number, lvl: number) => { g.fillStyle = 'rgba(248,235,205,0.92)'; const p = new Path2D(); for (let y = 0; y <= 146; y += 3) p.lineTo(cx - lerpProf(GLASS, y), y0 + y); for (let y = 146; y >= 0; y -= 3) p.lineTo(cx + lerpProf(GLASS, y), y0 + y); p.closePath(); g.fill(p); g.save(); g.clip(p); for (let y = lvl; y < 146; y += 5) { g.lineWidth = 2.1 + 1.5 * Math.sin(y / 20); g.beginPath(); for (let x = -50; x <= 50; x += 5) g.lineTo(cx + x, y0 + y + Math.sin(x / 14 + la * 3) * 2 * Math.max(0, 1 - (y - lvl) / 40)); g.stroke(); } g.fillStyle = PAPER; g.fillRect(cx - 27, y0 + 10, 7, 122); g.restore(); g.lineWidth = 3.4; g.stroke(p); g.beginPath(); g.ellipse(cx, y0, 46, 8, 0, 0, TAU); g.stroke(); g.fillStyle = PAPER; g.beginPath(); g.ellipse(cx, y0 + 154, 84, 16, 0, 0, TAU); g.fill(); g.stroke(); for (let k = 0; k < 4; k++) { g.lineWidth = 2 + k * 0.7; g.beginPath(); g.ellipse(cx, y0 + 154, 78 - k * 9, 13 - k * 2, 0, 0.2, Math.PI - 0.2); g.stroke(); } };
    glass(gx, gy, 30); glass(1010, 760, 26); glass(236, 748, 22);
    // semangkuk kurma/gula: bulatan bergaris
    for (let i = 0; i < 9; i++) { const x = 1160 + (i % 5) * 44 - (i > 4 ? -22 : 0), y = i > 4 ? 852 : 884; g.fillStyle = PAPER; g.beginPath(); g.ellipse(x, y, 30, 18, -0.2, 0, TAU); g.fill(); g.lineWidth = 3; g.stroke(); g.save(); g.clip(); for (let k = 0; k < 8; k++) { g.lineWidth = 1 + k * 0.55; g.beginPath(); g.ellipse(x - 6, y - 8, 10 + k * 4.4, 5 + k * 3.2, -0.2, 0, Math.PI); g.stroke(); } g.restore(); }
    // wap: berkas garis mengalir
    const steam = (cx: number, y0: number, hgt: number, w: number, n: number, ph: number) => { for (let i = 0; i < n; i++) { const v = i / (n - 1) - 0.5; let px = 0, py = 0; for (let k = 0; k <= 60; k++) { const u = k / 60, y = y0 - u * hgt, x = cx + v * w * (0.25 + u * 1.5) + Math.sin(u * 7 - la * 2 + ph + v * 1.6) * (6 + u * 58) + Math.sin(u * 13 - la * 3 + ph) * u * 18 + u * u * 40; if (k) { const al = Math.sin(Math.min(1, u * 1.02) * Math.PI) ** 0.7; g.lineWidth = Math.max(0.2, (1.1 + 2.6 * Math.max(0, Math.sin(u * 10 - la * 2 + v * 5 + ph))) * al); g.strokeStyle = `rgba(59,31,20,${0.9 * al})`; g.beginPath(); g.moveTo(px, py); g.lineTo(x, y); g.stroke(); } px = x; py = y; } } g.strokeStyle = INK; };
    g.globalCompositeOperation = 'source-over'; steam(sx + 142, sy + 226, 210, 60, 11, 0); steam(1010, 750, 330, 60, 12, 2); steam(236, 738, 240, 44, 9, 4);
  }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
