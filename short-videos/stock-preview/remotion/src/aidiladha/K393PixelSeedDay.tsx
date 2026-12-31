import {useEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

const PX = 12, GW = 160, GH = 90, GY = 70, TX = 58, r = mulberry32(93);
type C = [number, number, number]; const SKY: [number, C, C][] = [[0, [255, 176, 120], [255, 226, 170]], [0.2, [96, 178, 226], [190, 230, 240]], [0.5, [82, 160, 220], [200, 236, 236]], [0.68, [214, 106, 116], [255, 190, 116]], [0.8, [22, 26, 66], [58, 54, 112]], [0.93, [28, 34, 84], [120, 84, 130]], [1, [255, 176, 120], [255, 226, 170]]];
const lerp = (a: C, b: C, q: number): C => [0, 1, 2].map((i) => a[i] + (b[i] - a[i]) * q) as C;
const sky = (u: number) => { let i = 0; while (i < SKY.length - 2 && u > SKY[i + 1][0]) i++; const q = (u - SKY[i][0]) / (SKY[i + 1][0] - SKY[i][0]); return [lerp(SKY[i][1], SKY[i + 1][1], q), lerp(SKY[i][2], SKY[i + 1][2], q)]; };
const stars = Array.from({length: 46}, () => [Math.floor(r() * GW), Math.floor(r() * 46), r()]), tuft = Array.from({length: 40}, () => [Math.floor(r() * GW), r()]);
// kanopi: gugus daun dengan masa tumbuh
const leaves = Array.from({length: 900}, () => { const a = r() * TAU, d = Math.sqrt(r()); return {x: Math.cos(a) * d * 27, y: Math.sin(a) * d * 17, k: r(), g: d}; }), S = (x: number) => { const v = Math.max(0, Math.min(1, x)); return v * v * (3 - 2 * v); };
export const K393PixelSeedDay: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null), t = useT();
  useEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(1, 0, 0, 1, 0, 0); g.imageSmoothingEnabled = false;
    const u = (t + 0.45) % 1, st = Math.floor(t * 120 + 1e-6) / 120, uu = (st + 0.45) % 1, R = (x: number, y: number, w: number, h: number, c: string) => { g.fillStyle = c; g.fillRect(Math.round(x) * PX, Math.round(y) * PX, Math.round(w) * PX, Math.round(h) * PX); }, [a, b] = sky(u), rgb = (c: C, k = 1) => `rgb(${c.map((v) => Math.round(v * k)).join(',')})`, night = S((u - 0.68) / 0.1) * (1 - S((u - 0.92) / 0.08)), dk = 1 - night * 0.55;
    for (let y = 0; y < GY; y++) { const q = Math.floor((y / GY) * 9) / 9; R(0, y, GW, 1, rgb(lerp(a, b, q))); } // jalur warna
    for (const [x, y, k] of stars) if (night > 0.3 && (Math.floor(st * 24 + k * 7) % 5)) R(x, y, 1, 1, `rgba(255,255,255,${night})`);
    // matahari dan bulan mengikut lengkung
    const orb = (p: number, c1: string, c2: string, rad: number, moon: boolean) => { if (p < 0 || p > 1) return; const cx = Math.round(-10 + p * (GW + 20)), cy = Math.round(58 - Math.sin(p * Math.PI) * 48); for (let y = -rad; y <= rad; y++) for (let x = -rad; x <= rad; x++) { const d = x * x + y * y; if (d > rad * rad + 2) continue; if (moon && (x - 3) ** 2 + (y + 2) ** 2 < rad * rad * 0.8) continue; R(cx + x, cy + y, 1, 1, d < (rad - 2) ** 2 ? c1 : c2); } };
    orb((uu + 0.03) / 0.72, '#fff3b0', '#ffd34a', 7, false); orb((uu - 0.7) / 0.3, '#fbf6dc', '#d9d4b8', 7, true);
    // awan
    for (let i = 0; i < 4; i++) { const x = Math.floor((i * 50 + st * 200) % 200) - 30, y = 12 + ((i * 11) % 22), c = rgb([255, 255, 255], 0.55 + 0.45 * dk); R(x, y, 22, 3, c); R(x + 4, y - 3, 12, 3, c); R(x + 8, y - 5, 6, 2, c); R(x - 3, y + 2, 20, 1, rgb([205, 220, 236], 0.5 + 0.5 * dk)); }
    // bukit
    for (let x = 0; x < GW; x++) { const h1 = Math.round(50 + 6 * Math.sin(x / 17) + 3 * Math.sin(x / 7)), h2 = Math.round(60 + 4 * Math.sin(x / 23 + 2)); R(x, h1, 1, GY - h1 + 4, rgb([110, 160, 150], dk)); R(x, h2, 1, GY - h2 + 4, rgb([84, 150, 104], dk)); const gy = GY + Math.round(1.4 * Math.sin(x / 15)); R(x, gy, 1, 2, rgb([140, 204, 84], dk)); R(x, gy + 2, 1, 2, rgb([84, 156, 66], dk)); R(x, gy + 4, 1, GH - gy, rgb([124, 80, 54], dk)); if ((x * 7) % 11 === 0) R(x, gy + 8 + ((x * 5) % 9), 2, 1, rgb([92, 56, 40], dk)); if ((x * 5) % 17 === 0) R(x, gy + 6 + ((x * 3) % 11), 1, 1, rgb([170, 120, 84], dk)); }
    for (const [x, k] of tuft) { const gy = GY + Math.round(1.4 * Math.sin(x / 15)), w = Math.sin(TAU * (st * 6 + k)) > 0 ? 1 : 0; R(x, gy - 2, 1, 2, rgb([110, 184, 74], dk)); R(x + w, gy - 3, 1, 1, rgb([140, 204, 84], dk)); if (k > 0.72) R(x + w, gy - 4, 1, 1, rgb(k > 0.86 ? [255, 140, 150] : [255, 246, 200], dk)); }
    // pertumbuhan: biji -> tunas -> pokok -> layu lembut kembali ke biji sebelum fajar
    const gr = S((uu - 0.04) / 0.5) * (1 - S((uu - 0.9) / 0.09)), base = GY + Math.round(1.4 * Math.sin(TX / 15)), h = Math.round(gr * 34), sw = Math.round(Math.sin(TAU * st * 3) * (gr > 0.4 ? 1 : 0));
    if (gr < 0.12) { const y = base + 5; R(TX - 1, y, 3, 2, rgb([222, 170, 96], dk)); R(TX, y - 1, 1, 1, rgb([250, 214, 150], dk)); }
    for (let i = 1; i < Math.round(gr * 13); i++) { R(TX - Math.round(i * 0.9), base + 4 + i * 0.7, 1, 1, rgb([226, 184, 130], dk)); R(TX + Math.round(i * 0.8), base + 5 + i * 0.8, 1, 1, rgb([226, 184, 130], dk)); R(TX + (i % 3 ? 0 : 1), base + 4 + i, 1, 1, rgb([226, 184, 130], dk)); }
    for (let y = 0; y < h; y++) { const w = Math.max(1, Math.round(gr * 6 * (1 - (y / 40) * 0.6))); R(TX - Math.floor(w / 2), base - y, w, 1, rgb(gr < 0.25 ? [98, 170, 70] : [128, 82, 52], dk)); if (w > 2) R(TX - Math.floor(w / 2), base - y, 1, 1, rgb([170, 116, 74], dk)); if (w > 3) R(TX + Math.ceil(w / 2) - 1, base - y, 1, 1, rgb([90, 54, 38], dk)); }
    if (gr > 0.06 && gr < 0.45) { const y = base - h; R(TX - 4, y, 4, 2, rgb([126, 200, 84], dk)); R(TX + 1, y - 1, 4, 2, rgb([98, 176, 72], dk)); R(TX - 5, y - 1, 2, 1, rgb([170, 224, 110], dk)); }
    if (gr > 0.3) { const k = (gr - 0.3) / 0.7, cy = base - h - 4; for (const l of leaves) { if (l.g > k * 1.05) continue; const x = TX + l.x * (0.4 + k * 0.6) + (l.y < 0 ? sw : 0), y = cy + l.y * (0.45 + k * 0.55), li = l.k * 0.5 + (l.y < -4 ? 0.3 : 0) + (l.x < 0 ? 0.12 : 0); R(x, y, 2, 2, rgb(li > 0.66 ? [160, 218, 96] : li > 0.38 ? [98, 176, 78] : [54, 124, 70], dk)); } if (gr > 0.9) for (let i = 0; i < 12; i++) { const l = leaves[i * 31]; R(TX + l.x * 0.86 + sw, cy + l.y * 0.8, 2, 2, rgb([238, 96, 78], dk)); R(TX + l.x * 0.86 + sw, cy + l.y * 0.8, 1, 1, rgb([255, 190, 150], dk)); } }
    if (night > 0.4) for (let i = 0; i < 9; i++) { const x = 20 + i * 15 + Math.round(5 * Math.sin(TAU * (st * 2 + i * 0.3))), y = 56 + Math.round(6 * Math.sin(TAU * (st * 3 + i * 0.21))); if ((Math.floor(st * 30) + i) % 3) R(x, y, 1, 1, '#ffe97a'); }
  }, [t]);
  return <canvas ref={ref} width={W} height={H} style={{width: W, height: H, imageRendering: 'pixelated'}} />;
};
