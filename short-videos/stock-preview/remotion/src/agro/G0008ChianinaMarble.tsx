import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Relief marmar: peta tinggi lembu Chianina diterangi cahaya yang menyapu, dikira piksel demi piksel. */
const w = 1440, h = 810;
let HM: Float32Array | null = null, VN: Float32Array | null = null;
/** Bina peta tinggi daripada lapisan [laluan, tinggi, kabur] dalam ruang 1920x1080. */
export const heights = (L: [string, number, number, boolean?][], w0: number, h0: number) => {
  const out = new Float32Array(w0 * h0);
  for (const [d, k, b, max] of L) {
    const c = document.createElement('canvas'); c.width = w0; c.height = h0; const g = c.getContext('2d', {willReadFrequently: true})!; g.filter = `blur(${b}px)`; g.scale(w0 / W, h0 / H); g.fillStyle = '#fff'; g.fill(new Path2D(d));
    const q = g.getImageData(0, 0, w0, h0).data; for (let i = 0; i < out.length; i++) { const v = (q[i * 4 + 3] / 255) * k; out[i] = max ? Math.max(out[i], v) : out[i] + v; }
  }
  return out;
};
const BODY = sm([180, 470, 260, 400, 480, 420, 680, 404, 800, 330, 900, 300, 1010, 330, 1030, 430, 960, 560, 860, 660, 700, 700, 520, 696, 360, 720, 230, 690, 170, 590]);
const leg = (x: number, y: number, k: number) => tube([x, y, x + k * 12, y + 110, x - k * 8, y + 190, x, y + 292], [56, 30, 20, 26]);
const LAY: [string, number, number, boolean?][] = [
  [BODY, 46, 26], [BODY, 14, 5], [leg(250, 620, 1), 30, 8], [leg(360, 640, -1), 20, 7], [leg(790, 610, 1), 30, 8], [leg(880, 590, -1), 20, 7],
  [sm([210, 450, 320, 440, 380, 540, 340, 660, 230, 650, 190, 560]), 20, 20], [sm([760, 400, 880, 380, 930, 480, 880, 600, 770, 600]), 20, 20], [sm([470, 470, 620, 460, 700, 540, 640, 630, 480, 620]), 10, 24],
  [sm([880, 320, 980, 250, 1080, 246, 1140, 320, 1180, 420, 1196, 500, 1150, 540, 1080, 520, 1000, 450, 930, 420]), 34, 12], [sm([1120, 440, 1186, 450, 1200, 506, 1150, 542, 1104, 510]), 14, 6],
  [tube([1060, 250, 1080, 190, 1130, 160], [18, 13, 3]), 26, 4], [tube([990, 256, 980, 196, 1014, 150], [18, 13, 3]), 30, 4], [sm([980, 290, 900, 262, 850, 290, 890, 330, 974, 330]), 26, 5], [tube([190, 450, 130, 560, 138, 700, 120, 800], [18, 12, 9, 20]), 24, 6],
  [sm([1076, 320, 1100, 312, 1116, 328, 1098, 342, 1078, 338]), -16, 3], [sm([1160, 474, 1178, 470, 1182, 486, 1166, 492]), -14, 3], [tube([1180, 520, 1130, 514, 1096, 500], [3, 3, 2]), -12, 2],
  ...[0, 1, 2, 3].map((i) => [tube([500 + i * 50, 470, 520 + i * 50, 560, 500 + i * 50, 650], [3, 5, 3]), -7, 5] as [string, number, number]), ...[0, 1, 2].map((i) => [tube([900 + i * 26, 420 + i * 10, 920 + i * 20, 520, 890 + i * 10, 620 - i * 30], [3, 6, 3]), -10, 4] as [string, number, number]),
  ['M40 920H1880V950H40Z', 22, 4], ['M40 40H1880V70H40Z M40 1010H1880V1040H40Z M40 40H70V1040H40Z M1850 40H1880V1040H1850Z', 26, 4],
  ...[[1420, 560], [1560, 470], [1690, 590]].map(([x, y]) => [tube([x, 930, x + 10, (y + 930) / 2, x, y], [9, 7, 4]), 20, 4] as [string, number, number]),
  ...[[1420, 560], [1560, 470], [1690, 590]].flatMap(([x, y]) => Array.from({length: 7}, (_, i) => [tube([x + 2, y + 20 + i * 40, x + (i % 2 ? 60 : -60), y - 14 + i * 40, x + (i % 2 ? 104 : -104), y - 50 + i * 44], [4, 17, 2]), 20, 4] as [string, number, number])),
];
export const G0008ChianinaMarble: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#ddd'}}><Cv w={w} h={h} draw={(c) => {
      if (!HM) { HM = heights(LAY, w, h); VN = new Float32Array(w * h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const u = x / 190, v = y / 190, n = Math.sin(u * 1.7 + Math.sin(v * 2.3 + Math.sin(u * 2.1) * 1.4) * 1.6 + Math.sin(v * 5.1 + u * 3.3) * 0.5); VN[y * w + x] = Math.exp(-Math.abs(n) * 13) * 0.16 + Math.sin(u * 0.9 + v * 0.6) * 0.02 + Math.exp(-Math.abs(Math.sin(u * 0.8 - v * 1.9 + Math.sin(v * 3)))* 22) * 0.1; } }
      const im = c.createImageData(w, h), D = im.data, a = t * TAU, lx = Math.cos(a) * 0.72, ly = -0.55 + Math.sin(a) * 0.3, lz = 0.62, sx = (0.5 + 0.42 * Math.cos(a)) * w, sy = h * 0.3;
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const i = y * w + x, gx = (HM[y * w + Math.min(w - 1, x + 1)] - HM[y * w + Math.max(0, x - 1)]) * 0.34, gy = (HM[Math.min(h - 1, y + 1) * w + x] - HM[Math.max(0, y - 1) * w + x]) * 0.34, m = 1 / Math.sqrt(gx * gx + gy * gy + 1);
        const df = Math.max(0, (-gx * lx - gy * ly + lz) * m), q = Math.hypot(x - sx, y - sy) / w, fall = 1.12 - q * 0.62, sp = Math.pow(Math.max(0, (-gx * lx * 0.6 - gy * ly * 0.6 + 0.9) * m), 26) * 0.1, l = (0.34 + df * 0.88) * fall + sp, v = 1 - VN![i];
        D[i * 4] = Math.min(255, 250 * l * v + 4); D[i * 4 + 1] = Math.min(255, 243 * l * v + 5); D[i * 4 + 2] = Math.min(255, 232 * l * (v * 0.94 + 0.06) + 12); D[i * 4 + 3] = 255;
      }
      c.putImageData(im, 0, 0);
    }} /><Svg>{R(4, 60, (r, i) => { const p = r(), x = r() * W, y = r() * H; return <circle key={i} cx={x + wave(t, 1, p) * 40} cy={y + wave(t, 1, p + 0.3) * 30} r={1.5 + r() * 3} fill="#fffaf0" opacity={0.35 + 0.35 * wave(t, 2, p)} />; })}</Svg></AbsoluteFill>
  );
};
