import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Pixel art: kelip-kelip di pokok bakau berkelip serentak, denyut merebak dari tengah, pantulan sungai. */
const PW = 320, PH = 180, WL = 124;
const r = mulberry32(418);
const px: Record<string, [number, number, string][]> = {far: [], tree: [], house: []};
const add = (k: string, x: number, y: number, c: string) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && x < PW && y >= 0 && y < PH) px[k].push([x, y, c]); };
// pokok bakau: gumpalan daun + akar jangkang
const LV = ['#0d2b33', '#123c3c', '#1b5247', '#2a6b50'];
const spots: [number, number][] = [];
const tree = (tx: number, w: number, h: number) => {
  for (let i = 0; i < 9; i++) { const d = (i - 4) * w * 0.055, s = d * 1.5; for (let q = 0; q <= 26; q++) { const u = q / 26; add('tree', tx + d * 0.3 + s * u * u, WL - 24 + u * 25, i % 2 ? '#241a26' : '#3a2a30'); } }
  for (let y = WL - h * 0.6; y < WL - 18; y++) for (let k = -2; k <= 2; k++) add('tree', tx + k + Math.sin(y / 7) * 1.5, y, k < 0 ? '#3a2a30' : '#241a26');
  const bl = Array.from({length: 22}, () => { const a = r() * TAU, q = Math.sqrt(r()); return {x: tx + Math.cos(a) * q * w * 0.42, y: WL - h * 0.62 + Math.sin(a) * q * h * 0.3, s: w * (0.09 + r() * 0.09)}; }).sort((a, b) => a.y - b.y);
  bl.forEach((b) => { for (let y = -b.s; y <= b.s; y++) for (let x = -b.s; x <= b.s; x++) { const d = Math.hypot(x, y * 1.25) / b.s; if (d > 1 || (d > 0.82 && r() > 0.55)) continue; const l = (-x * 0.5 - y) / b.s + (r() - 0.5) * 0.7; add('tree', b.x + x, b.y + y, LV[l > 0.75 ? 3 : l > 0.25 ? 2 : l > -0.35 ? 1 : 0]); } if (b.x > 90) for (let i = 0; i < 4; i++) spots.push([Math.round(b.x + (r() - 0.5) * b.s * 1.6), Math.round(b.y + (r() - 0.5) * b.s * 1.5)]); });
};
for (let x = 0; x < PW; x++) { const h = 14 + 7 * Math.sin(x / 23) + 4 * Math.sin(x / 9) + 2 * Math.sin(x / 3.1); for (let y = 0; y < h; y++) add('far', x, WL - y, y > h - 2 ? '#1d3a5a' : '#142c4a'); }
tree(296, 92, 104); tree(158, 62, 74); tree(228, 100, 116);
// rumah tiang
{ const X = 34, Y = WL - 20; for (let x = 0; x < 46; x++) for (let y = 0; y < 18; y++) add('house', X + x, Y - y, y % 4 === 0 ? '#3d2733' : x % 11 === 10 ? '#432c38' : '#54364a'); for (let y = 0; y < 17; y++) for (let x = -6 + y * 1.4; x < 52 - y * 1.4; x++) add('house', X + x, Y - 18 - y, y % 3 === 0 ? '#2a1d38' : y % 3 === 1 ? '#4a2f4e' : '#38264a'); for (const p of [2, 15, 29, 42]) for (let y = 0; y < 22; y++) { add('house', X + p, Y + y, '#2a1d2c'); add('house', X + p + 1, Y + y, '#432c38'); } for (let x = -8; x < 0; x++) for (let y = 0; y < 2; y++) add('house', X + x, Y + y, '#432c38'); for (let i = 0; i < 9; i++) { add('house', X - 8 - Math.floor(i / 3), Y + 2 + i * 2, '#54364a'); add('house', X - 5 - Math.floor(i / 3), Y + 2 + i * 2, '#54364a'); add('house', X - 7 - Math.floor(i / 3), Y + 2 + i * 2, '#6b4658'); add('house', X - 6 - Math.floor(i / 3), Y + 2 + i * 2, '#6b4658'); } }
const WIN = [[42, WL - 32], [58, WL - 32]];
const stars = Array.from({length: 64}, () => [Math.floor(r() * PW), Math.floor(r() * 74), r(), 1 + Math.floor(r() * 3)]);
const loose = Array.from({length: 20}, () => ({x: 100 + r() * 210, y: 88 + r() * 34, a: 5 + r() * 12, b: 3 + r() * 6, p: r(), k: 1 + Math.floor(r() * 2)}));
const SKY = ['#0a1030', '#0c153b', '#101d49', '#152757', '#1c3465', '#254472', '#33587e'];
const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

export const F418PixelFireflies: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d')!; const dot = (x: number, y: number, c: string, w = 1, h = 1) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
    for (let y = 0; y < WL; y++) { const v = (y / WL) * (SKY.length - 1), i = Math.floor(v), f = v - i; dot(0, y, SKY[i], PW); for (let x = 0; x < PW; x++) if ((BAY[(x % 4) + (y % 4) * 4] + 0.5) / 16 < f) dot(x, y, SKY[i + 1]); }
    // jalur awan nipis bergerak satu kitaran
    for (let k = 0; k < 3; k++) for (let x = 0; x < PW; x++) { const u = (x / PW - t * 1 + k * 0.33 + 2) % 1, h = Math.round(3.2 * Math.max(0, Math.sin(u * TAU * 2 + k) * Math.sin(u * TAU * 3 + k * 2))); if (h) dot(x, 34 + k * 16 - h, '#1e3a6b', 1, h); }
    stars.forEach(([x, y, p, k]) => { const b = Math.sin(TAU * (k * t + p)); dot(x, y, b > 0.4 ? '#f4f0d0' : b > -0.4 ? '#8fa4cf' : '#40588f'); if (b > 0.85 && p > 0.6) { dot(x - 1, y, '#7a90c4'); dot(x + 1, y, '#7a90c4'); dot(x, y - 1, '#7a90c4'); dot(x, y + 1, '#7a90c4'); } });
    px.far.forEach(([x, y, c]) => dot(x, y, c)); px.house.forEach(([x, y, c]) => dot(x, y, c));
    WIN.forEach(([x, y], i) => { const f = Math.sin(TAU * (7 * t + i * 0.4)) + Math.sin(TAU * (11 * t + i)); dot(x, y, f > 0.4 ? '#ffc85a' : '#f5a83e', 8, 9); dot(x + 3, y, '#54364a', 1, 9); dot(x, y + 4, '#54364a', 8, 1); });
    px.tree.forEach(([x, y, c]) => dot(x, y, c));
    // denyut serentak
    const glow: [number, number, number][] = [];
    spots.forEach(([x, y]) => { const d = Math.hypot(x - 228, y - 58) / 420, u = (((t * 5 - d + 0.42) % 1) + 1) % 1, b = u < 0.1 ? u / 0.1 : Math.max(0, 1 - (u - 0.1) / 0.5); if (b > 0.12) glow.push([x, y, b]); });
    loose.forEach((l) => { const b = Math.max(0, Math.sin(TAU * (4 * t + l.p))); glow.push([Math.round(l.x + l.a * Math.sin(TAU * (l.k * t + l.p))), Math.round(l.y + l.b * Math.sin(TAU * (2 * t + l.p * 3))), 0.25 + 0.75 * b]); });
    const flies = (list: [number, number, number][]) => list.forEach(([x, y, b]) => { if (b > 0.75) { dot(x - 1, y - 1, 'rgba(150,214,70,.35)', 3, 3); dot(x - 2, y, 'rgba(150,214,70,.28)', 5, 1); dot(x, y - 2, 'rgba(150,214,70,.28)', 1, 5); } else if (b > 0.4) { dot(x - 1, y, 'rgba(150,214,70,.35)', 3, 1); dot(x, y - 1, 'rgba(150,214,70,.35)', 1, 3); } dot(x, y, b > 0.75 ? '#fbffb0' : b > 0.4 ? '#cdee5c' : '#6fa03c'); });
    flies(glow);
    // sungai: pantulan disalin terbalik dengan anjakan riak
    const src = g.getImageData(0, 0, PW, WL), out = g.createImageData(PW, PH - WL), S = src.data, O = out.data;
    for (let y = 0; y < PH - WL; y++) { const sy = Math.max(0, WL - 1 - Math.round(y * 1.75)), sh = Math.round((0.6 + y * 0.07) * Math.sin(y * 0.9 - TAU * 3 * t) + 0.8 * Math.sin(y * 0.37 + TAU * 2 * t)); for (let x = 0; x < PW; x++) { const sx = Math.min(PW - 1, Math.max(0, x + sh)), i = (y * PW + x) * 4, j = (sy * PW + sx) * 4, rp = Math.sin(x * 0.11 + y * 1.7) + Math.sin(x * 0.043 - y * 0.8 + TAU * 2 * t) > 1.55 ? 26 : 0; O[i] = S[j] * 0.62 + 4 + rp * 0.5; O[i + 1] = S[j + 1] * 0.7 + 10 + rp; O[i + 2] = S[j + 2] * 0.72 + 20 + rp; O[i + 3] = 255; } }
    g.putImageData(out, 0, WL); for (let x = 0; x < PW; x++) dot(x, WL + (Math.sin(x * 0.8) > 0.3 ? 1 : 0), '#2c5a72');
    // perahu kecil
    const bx = 112 + Math.round(4 * Math.sin(TAU * t)), by = 150 + Math.round(Math.sin(TAU * 2 * t)); for (let y = 0; y < 6; y++) dot(bx + y, by + y, y < 1 ? '#8a5f56' : y % 2 ? '#4f343f' : '#5f404a', 44 - y * 2); dot(bx - 3, by - 2, '#8a5f56', 5, 2); dot(bx + 42, by - 2, '#8a5f56', 5, 2); dot(bx + 6, by + 7, '#081a30', 34, 1); dot(bx + 22, by - 9, '#3a2a30', 1, 9); dot(bx + 20, by - 12, Math.sin(TAU * 9 * t) > 0 ? '#ffd873' : '#f8b64a', 5, 4); dot(bx + 14, by + 9, 'rgba(248,182,74,.4)', 16, 1); dot(bx + 17, by + 11, 'rgba(248,182,74,.3)', 10, 1);
  }, [t]);
  return <AbsoluteFill style={{background: '#0a1030'}}><canvas ref={ref} width={PW} height={PH} style={{width: W, height: H, imageRendering: 'pixelated'}} /></AbsoluteFill>;
};
