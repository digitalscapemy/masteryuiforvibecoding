import {TAU} from '../lib';
import {Cv, P} from './U0801LoadSeesaw';
// Nakar: medan warna pada sel kecil + garis pertumbuhan
const S = 12, NX = 161, NY = 91, hue = (h: number): [number, number, number] => [0.5 + 0.5 * Math.cos(TAU * h), 0.5 + 0.5 * Math.cos(TAU * (h + 0.33)), 0.5 + 0.5 * Math.cos(TAU * (h + 0.67))]; let OFF: HTMLCanvasElement | null = null;
const fld = (x: number, y: number, a: number) => { const u = x * 0.0021, v = y * 0.0027; return Math.sin(u * 3 + 1.4 * Math.sin(v * 2.2 + Math.sin(a) * 0.5)) + 0.8 * Math.sin(v * 3.6 - u * 1.6 + 1.1 * Math.sin(u * 2.4 + Math.cos(a) * 0.5)) + 0.35 * Math.sin((u + v) * 7); };
const draw = (p: P, t: number) => {
  const a = TAU * t; if (!OFF) { OFF = document.createElement('canvas'); OFF.width = NX; OFF.height = NY; } const o = OFF.getContext('2d', {willReadFrequently: true})!, im = o.createImageData(NX, NY); for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const x = i * S, y = j * S, f = fld(x, y, a), g = fld(x + 9, y + 9, a) - f, h = hue(f * 0.36 + t), l = 0.9 + Math.max(-0.2, Math.min(0.2, g * 2.6)), k = (j * NX + i) * 4; for (let q = 0; q < 3; q++) im.data[k + q] = Math.min(255, (l * 232 + (h[q] - 0.5) * 50) * 1.0); im.data[k + 3] = 255; } o.putImageData(im, 0, 0); const c = p.c; c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.drawImage(OFF, -S / 2, -S / 2, NX * S, NY * S);
  for (let i = 0; i < 46; i++) { const q: [number, number][] = []; for (let x = -20; x <= 1940; x += 30) { const y = i * 27 - 60; q.push([x, y + 46 * Math.sin(x * 0.0042 + i * 0.1 + 0.6 * Math.sin(a)) + 22 * Math.sin(x * 0.009 - i * 0.2 + 0.5 * Math.cos(a))]); } p.curve(q, null, `rgba(255,255,255,${0.16 + 0.12 * Math.sin(i * 1.7)})`, 2 + (i % 4) * 1.6); p.curve(q.map(([x, y]) => [x, y + 5] as [number, number]), null, 'rgba(110,100,140,0.1)', 2.4); } p.glow(960 + Math.cos(a) * 520, 440 + Math.sin(a) * 240, 620, '#ffffff', 0.36); p.grain(0.04, 300, 95);
};
export const U0995NacreSwirl = () => <Cv draw={draw} />;
