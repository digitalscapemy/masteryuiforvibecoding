import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

import {heights} from './G0008ChianinaMarble';
/** Panel terakota kuil: kambing Black Bengal timbul dalam relung, cahaya senja menyapu. */
const w = 1440, h = 810;
let HM: Float32Array | null = null, TX: Float32Array | null = null;
const goat = (x: number, y: number, s: number, f: number, up: number): [string, number, number, boolean?][] => { const q = (p: number[]) => p.map((v, i) => (i % 2 ? y + v * s : x + v * s * f)), T = (p: number[], r: number[]) => tube(q(p), r.map((v) => v * s)), S = (p: number[]) => sm(q(p)); return [
  [S([-120, -150, -40, -168, 60, -160, 110, -140, 110, -90, 60, -62, -70, -60, -124, -90]), 30, 8], [S([-120, -150, -40, -168, 60, -160, 110, -140, 110, -90, 60, -62, -70, -60, -124, -90]), 8, 3],
  [T([-96, -90, -112, -40, -100, 0], [26, 11, 11]), 20, 4], [T([-66, -80, -70, -40, -60, 0], [20, 10, 10]), 14, 4], [T([66, -90, up ? 120 : 62, up ? -70 : -40, up ? 112 : 70, up ? -28 : 0], [22, 11, 10]), 20, 4], [T([90, -90, 96, -40, 90, 0], [18, 10, 10]), 14, 4],
  [S([80, -150, 110, -210, 150, -236, 190, -214, 222, -180, 210, -164, 170, -170, 140, -150, 120, -110]), 32, 6], [T([146, -232, 120, -280, 80, -290], [10, 8, 2]), 26, 3.2], [T([162, -234, 150, -292, 116, -312], [10, 8, 2]), 26, 3.2], [S([136, -214, 100, -212, 84, -190, 110, -184, 140, -196]), 22, 3], [T([190, -168, 186, -140, 178, -126], [7, 6, 1]), 18, 3], [T([-122, -140, -146, -172, -138, -186], [8, 9, 2]), 20, 3], [S([170, -208, 180, -210, 182, -202, 172, -200]), -14, 2], [T([-60, -60, -44, -44, -34, -60], [6, 7, 6]), 14, 3]]; };
const petal = (x: number, y: number, r: number, n: number): [string, number, number, boolean?][] => [...Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, c = Math.cos(a), s = Math.sin(a); return [sm([x + c * r * 0.25, y + s * r * 0.25, x + c * r * 0.65 - s * r * 0.24, y + s * r * 0.65 + c * r * 0.24, x + c * r, y + s * r, x + c * r * 0.65 + s * r * 0.24, y + s * r * 0.65 - c * r * 0.24]), 20, 4] as [string, number, number]; }), [`M${x - r * 0.22} ${y}a${r * 0.22} ${r * 0.22} 0 1 0 ${r * 0.44} 0a${r * 0.22} ${r * 0.22} 0 1 0 ${-r * 0.44} 0`, 26, 4]];
const RC = (x: number, y: number, a: number, b: number) => `M${x} ${y}h${a}v${b}h${-a}Z`;
const arch = (x: number, y: number) => `M${x - 230} ${y}V${y - 300}Q${x - 220} ${y - 380} ${x - 120} ${y - 390}Q${x - 40} ${y - 400} ${x} ${y - 450}Q${x + 40} ${y - 400} ${x + 120} ${y - 390}Q${x + 220} ${y - 380} ${x + 230} ${y - 300}V${y}Z`;
const LAY: [string, number, number, boolean?][] = [
  ...[325, 960, 1595].flatMap((x) => [[arch(x, 850) + RC(x - 290, 350, 580, 540), 24, 3], ...[-262, 262].map((d) => [RC(x + d - 16, 420, 32, 430), 14, 4])] as [string, number, number][]),
  ...goat(300, 836, 1.12, 1, 1), ...goat(1000, 836, 1.12, -1, 0), ...goat(1570, 836, 1.12, 1, 0),
  ...[0, 1].flatMap((j) => [[RC(0, j ? 930 : 40, 1920, 16), 18, 3], [RC(0, j ? 1060 : 300, 1920, 14), 18, 3]] as [string, number, number][]),
  ...Array.from({length: 9}, (_, i) => petal(120 + i * 210, 176, 88, 8)).flat(), ...Array.from({length: 10}, (_, i) => petal(225 + (i - 0) * 210, 176, 0.1, 1)).slice(0, 0).flat(),
  ...Array.from({length: 25}, (_, i) => [`M${i * 80 + 4} 1052L${i * 80 + 40} 956L${i * 80 + 76} 1052Z`, 20, 4] as [string, number, number]), ...Array.from({length: 49}, (_, i) => [`M${i * 40 + 6} 328a13 13 0 1 0 26 0a13 13 0 1 0 -26 0`, 16, 3] as [string, number, number]),
  ...Array.from({length: 60}, (_, i) => { const r = R(50 + i, 5, (q) => q()); return [tube([r[0] * W, r[1] * H, r[0] * W + (r[2] - 0.5) * 120, r[1] * H + r[3] * 70, r[0] * W + (r[2] - 0.5) * 160, r[1] * H + r[3] * 130], [1, 2, 0.6]), -9, 2] as [string, number, number]; }),
];
/** Gabung lapisan sama tinggi dan kabur supaya peta tinggi dibina cepat. */
const MG = (() => { const m = new Map<string, [string, number, number]>(); for (const [d, k, b] of LAY) { const q = k + '|' + b, e = m.get(q); if (e) e[0] += d; else m.set(q, [d, k, b]); } return [...m.values()]; })();
export const G0041BengalTerracotta: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#8a3f24'}}><Cv w={w} h={h} draw={(c) => {
      if (!HM) { HM = heights(MG, w, h); TX = new Float32Array(R(3, w * h, (r) => r())); }
      const im = c.createImageData(w, h), D = im.data, a = (t - 0.25) * TAU, lx = Math.sin(a) * 0.95, ly = -0.45 - 0.2 * Math.cos(a), lz = 0.5, hx = (0.5 + Math.sin(a) * 0.45) * w;
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const i = y * w + x, gx = (HM[y * w + Math.min(w - 1, x + 1)] - HM[y * w + Math.max(0, x - 1)]) * 0.27 + (TX![i] - 0.5) * 0.1, gy = (HM[Math.min(h - 1, y + 1) * w + x] - HM[Math.max(0, y - 1) * w + x]) * 0.27 + (TX![(i * 7 + 13) % (w * h)] - 0.5) * 0.1, m = 1 / Math.sqrt(gx * gx + gy * gy + 1);
        const df = Math.max(0, (-gx * lx - gy * ly + lz) * m), ao = Math.min(1, 0.74 + HM[i] * 0.008), l = (0.3 + df * 1.05) * ao * (1.16 - Math.abs(x - hx) / w * 0.5), v = 0.94 + TX![i] * 0.12;
        D[i * 4] = Math.min(255, 214 * l * v + 14); D[i * 4 + 1] = Math.min(255, 112 * l * v + 6); D[i * 4 + 2] = Math.min(255, 70 * l * v + 8); D[i * 4 + 3] = 255;
      }
      c.putImageData(im, 0, 0);
    }} /></AbsoluteFill>
  );
};
