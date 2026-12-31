import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Pixel art 320x180: traktor tanpa pemandu (kabin kosong) menyala lampu, ladang bergulir berlapis pada waktu malam. */
const PW = 320, PH = 180;
export const F366NightTractor: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const el = ref.current!, c = el.getContext('2d')!; c.setTransform(12, 0, 0, 12, 0, 0); c.imageSmoothingEnabled = false;
    const q = t; // kedudukan dibulatkan ke pixel oleh R()
    const R = (x: number, y: number, w: number, h: number, f: string) => { c.fillStyle = f; c.fillRect(Math.round(x), Math.round(y), w, h); };
    const sky = ['#120d33', '#1a1445', '#251b5a', '#33246e', '#473084', '#5f3f97', '#7c51a6'];
    R(0, 0, PW, PH, sky[6]); sky.forEach((s, i) => R(0, i * 16, PW, 17, s));
    for (let i = 1; i < 7; i++) for (let x = 0; x < PW; x += 2) { R(x + (i % 2), i * 16 - 1, 1, 1, sky[i]); if (x % 4 === 0) R(x, i * 16 - 3, 1, 1, sky[i]); }
    const r = mulberry32(366);
    for (let i = 0; i < 80; i++) { const x = r() * PW, y = r() * 86, p = r(), on = Math.sin(TAU * (q * (1 + (i % 3)) + p)) > -0.45; if (on) R(x, y, 1, 1, i % 5 ? '#c9b8ff' : '#fff3c4'); if (i % 17 === 0 && on) { R(x - 1, y, 3, 1, '#fff3c4'); R(x, y - 1, 1, 3, '#fff3c4'); } }
    // bulan sabit kecil
    for (let y = -11; y <= 11; y++) for (let x = -11; x <= 11; x++) if (x * x + y * y <= 121 && (x - 5) ** 2 + (y + 3) ** 2 > 92) R(262 + x, 28 + y, 1, 1, x < -6 ? '#fff9dc' : '#ffe9a3');
    const scroll = (per: number, n: number) => Math.floor(q * per * n) % per;
    // bukit jauh (tempoh 320)
    const hills = (base: number, a: number, k: number, col: string, off: number, hi: string) => { for (let x = 0; x < PW; x++) { const u = ((x + off) / PW) * TAU, y = Math.round(base - a * Math.sin(u * k) - a * 0.5 * Math.sin(u * k * 2 + 1)); R(x, y, 1, PH - y, col); R(x, y, 1, 1, hi); } };
    hills(104, 9, 4, '#3a2a70', scroll(80, 1), '#5b45a0'); hills(112, 6, 2, '#2a2158', scroll(160, 1), '#44398a');
    // rumah kaca + silo bercahaya, tempoh 320
    const o2 = scroll(320, 1);
    for (const b of [0, 320]) { const x = b + 70 - o2; for (let i = 0; i < 3; i++) { const gx = x + i * 24; R(gx, 104, 22, 12, '#3f6d9c'); R(gx + 1, 105, 20, 10, Math.sin(TAU * (q * 2 + i * 0.2)) > -0.6 ? '#ff8ad0' : '#d45fb0'); for (let k = 0; k < 11; k++) R(gx + k, 104 - Math.min(k, 6), 22 - k * 2 > 0 ? 22 - k * 2 : 0, 1, '#5b8fc0'); for (let k = 3; k < 22; k += 5) R(gx + k, 104, 1, 12, '#3f6d9c'); }
      const s = b + 210 - o2; R(s, 88, 14, 28, '#6a5fae'); R(s + 1, 88, 3, 28, '#9a90dc'); R(s + 2, 85, 10, 3, '#8a80cc'); R(s + 5, 83, 4, 2, '#8a80cc'); R(s + 18, 94, 10, 22, '#574d98'); R(s + 19, 94, 2, 22, '#8a80cc'); if (Math.sin(TAU * q * 5) > 0) R(s + 6, 81, 2, 2, '#ff5a6a'); }
    // pokok renek, tempoh 64
    const o3 = scroll(64, 6); for (let x = -64; x < PW + 64; x += 32) { const X = x - (o3 % 64) + (x % 64 ? 5 : 0), hh = x % 64 ? 9 : 13; R(X + 5, 116, 2, 5, '#1c1638'); for (let k = 0; k < hh; k++) { const w = Math.round(5.5 * Math.sin((Math.PI * (k + 1)) / (hh + 1))) * 2; R(X + 6 - w / 2, 118 - hh + k, w, 1, k < 4 ? '#3c5a78' : '#27405c'); } }
    // tanah: barisan tanaman bergulir, tempoh 16
    R(0, 120, PW, 60, '#241a3d'); R(0, 120, PW, 1, '#5a4a7a');
    const o4 = scroll(16, 30);
    for (let x = -16; x < PW + 16; x += 16) { const X = x - o4; R(X, 123, 6, 1, '#3d2f5c'); R(X + 8, 127, 7, 1, '#1a1230'); }
    const plant = (x: number, y: number, lit: boolean) => { const a = lit ? '#d6f56a' : '#3f8f6a', b = lit ? '#8fd050' : '#2c6a58', d = lit ? '#4f9a3c' : '#1f4c48'; R(x + 3, y - 5, 2, 6, d); R(x, y - 6, 3, 2, a); R(x + 5, y - 6, 3, 2, a); R(x + 1, y - 4, 2, 1, b); R(x + 5, y - 4, 2, 1, b); R(x + 2, y - 9, 4, 3, a); R(x + 3, y - 10, 2, 1, b); };
    for (let x = -16; x < PW + 16; x += 16) plant(x - o4, 134, x - o4 > 212);
    // pancaran lampu
    for (let k = 0; k < 108; k++) { const x = 206 + k, h = 5 + Math.floor(k * 0.3), a = (1 - k / 108) * 0.5; c.fillStyle = `rgba(255,226,120,${Math.ceil(a * 8) / 8 * 0.6})`; c.fillRect(x, 118 - Math.floor(h * 0.45), 1, h + Math.floor(k * 0.12)); }
    // traktor
    const bob = Math.sin(TAU * q * 20) > 0.2 ? 0 : 1, tx = 112, ty = 82 + bob;
    const O = '#140e2c';
    R(tx + 30, ty + 26, 64, 22, O); R(tx + 31, ty + 27, 62, 20, '#e2503f'); R(tx + 31, ty + 27, 62, 4, '#ff8a5c'); R(tx + 31, ty + 41, 62, 6, '#a8303c');
    for (let k = 0; k < 6; k++) R(tx + 62 + k * 4, ty + 33, 2, 7, '#7a2036');
    R(tx + 89, ty + 30, 5, 6, '#fff3b0'); R(tx + 90, ty + 31, 4, 4, '#ffffff');
    R(tx + 30, ty + 46, 62, 5, '#2a2348');
    // kabin kosong berlampu
    R(tx + 6, ty - 6, 40, 4, O); R(tx + 7, ty - 5, 38, 2, '#ffd35c'); R(tx + 8, ty - 2, 36, 32, O); R(tx + 11, ty, 30, 28, '#2f6f8f'); R(tx + 12, ty + 1, 28, 12, '#5fb8cf'); R(tx + 25, ty, 2, 28, O); for (let k = 0; k < 9; k++) R(tx + 14 + k, ty + 11 - k, 2, 1, '#d4fbff');
    R(tx + 29, ty + 19, 9, 6, O); R(tx + 30, ty + 20, 7, 4, Math.sin(TAU * q * 3) > 0 ? '#7dffb0' : '#54e6c8');
    // antena GPS
    R(tx + 24, ty - 14, 2, 8, '#8a80cc'); R(tx + 19, ty - 17, 12, 3, '#ffffff'); R(tx + 20, ty - 18, 10, 1, '#c9b8ff');
    for (let k = 0; k < 3; k++) { const on = Math.floor(q * 40) % 4 > k; if (on) { const d = 5 + k * 5; for (let a = -2 - k; a <= 2 + k; a++) { const yy = ty - 22 - k * 4 + Math.round((a * a) / (3 + k * 3)); R(tx + 25 + a * 2, yy, 2, 1, '#7dffd8'); } void d; } }
    // ekzos
    R(tx + 70, ty + 12, 4, 15, O); R(tx + 71, ty + 13, 2, 14, '#6a5fae');
    // penyodok belakang + bajak
    R(tx - 26, ty + 36, 34, 4, '#8a80cc'); R(tx - 28, ty + 30, 4, 26, '#574d98'); for (let k = 0; k < 3; k++) { R(tx - 34 + k * 9, ty + 40, 3, 16, '#c9b8ff'); R(tx - 37 + k * 9, ty + 55, 6, 2, '#fff'); }
    for (let k = 0; k < 12; k++) { const u = (q * 20 + k / 12) % 1; R(tx - 36 - u * 34, ty + 55 - Math.sin(u * Math.PI) * (8 + (k % 4) * 3) + (k % 3), 2, 2, k % 2 ? '#6b4a5c' : '#8f6a6a'); }
    const wheel = (x: number, y: number, rad: number, hub: string) => {
      for (let yy = -rad; yy <= rad; yy++) { const w = Math.floor(Math.sqrt(rad * rad - yy * yy + rad * 0.6)); R(x - w, y + yy, w * 2 + 1, 1, '#1b1533'); }
      const hr = Math.round(rad * 0.52); for (let yy = -hr; yy <= hr; yy++) { const w = Math.floor(Math.sqrt(hr * hr - yy * yy + hr * 0.6)); R(x - w, y + yy, w * 2 + 1, 1, hub); }
      const a0 = q * TAU * 12 * (17 / rad); void a0; const lug = rad > 17 ? 16 : 10, turn = q * (rad > 17 ? 3 : 5) * TAU;
      for (let k = 0; k < lug; k++) { const a = turn + (k / lug) * TAU; R(x + Math.cos(a) * (rad - 1), y + Math.sin(a) * (rad - 1), 3, 3, '#4a3f78'); }
      for (let k = 0; k < 5; k++) { const a = turn + (k / 5) * TAU; R(x + Math.cos(a) * hr * 0.6, y + Math.sin(a) * hr * 0.6, 2, 2, '#8a4a1c'); }
      R(x - 1, y - 1, 3, 3, '#fff3c4');
    };
    R(tx + 2, ty + 24, 34, 6, '#a8303c'); R(tx + 2, ty + 24, 34, 2, '#ff8a5c');
    wheel(tx + 18, 122, 24, '#ffc24a'); wheel(tx + 80, 131, 14, '#ffc24a');
    // baris depan besar, tempoh 32
    R(0, 148, PW, 32, '#191130'); const o5 = scroll(32, 20);
    for (let x = -32; x < PW + 32; x += 32) { const X = x - o5, lit = X > 200, a = lit ? '#b8e65a' : '#2f7a62', b = lit ? '#6fb044' : '#1f5650', d = '#12322f'; R(X + 12, 156, 3, 20, d); for (const [dx, dy, w] of [[0, 160, 12], [15, 158, 12], [2, 168, 10], [15, 167, 10]]) { R(X + dx, dy, w, 3, a); R(X + dx + 1, dy + 3, w - 2, 2, b); } R(X + 9, 150, 9, 6, a); R(X + 10, 148, 7, 2, a); R(X + 11, 156, 5, 2, b); }
    R(0, 176, PW, 4, '#0e0920');
    for (let i = 0; i < 14; i++) { const u = (q * (1 + (i % 2)) + i / 14) % 1, x = (i * 71) % PW, y = 100 + ((i * 29) % 50) + Math.round(Math.sin(TAU * (u + i * 0.2)) * 5); if (Math.sin(TAU * (q * 3 + i * 0.37)) > 0.1) { R(x + Math.round(Math.cos(TAU * u) * 7), y, 1, 1, '#eaff8a'); } }
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
void PH;
