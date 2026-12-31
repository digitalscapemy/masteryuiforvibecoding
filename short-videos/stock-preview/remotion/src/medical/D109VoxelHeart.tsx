import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

/** Hati kiub isometrik terbaring atas pentas pastel: lajur kiub naik turun ikut degup yang merebak dari pusat. */
type V = {x: number; y: number; h: number; d: number; c: number};
const VOX: V[] = [];
// hati terbaring: puncak dua lobus di belakang, hujung menghala penonton
for (let x = -16; x <= 16; x++) for (let y = -16; y <= 16; y++) { const a = (x - y) / 9.6, b = -(x + y + 2.2) / 12.4 + 0.12, q = a * a + b * b - 1, f = q * q * q - a * a * b * b * b; if (f < 0) VOX.push({x, y, h: 1 + 3.6 * Math.min(1, -f * 2.2) ** 0.45, d: Math.hypot(x, y) / 16, c: (((x * 7 + y * 13) % 5) + 5) % 5}); }
VOX.sort((a, b) => a.x + a.y - b.x - b.y);
const beat = (x: number) => { const u = ((x % 1) + 1) % 1; return Math.exp(-(((u - 0.3) / 0.11) ** 2)) + 0.45 * Math.exp(-(((u - 0.55) / 0.1) ** 2)); };
const S = 30;
export const D109VoxelHeart: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0);
    let q: CanvasGradient = g.createLinearGradient(0, 0, W, H); q.addColorStop(0, '#e9e2ff'); q.addColorStop(0.6, '#d3c5f5'); q.addColorStop(1, '#b7a4e6'); g.fillStyle = q; g.fillRect(0, 0, W, H);
    const CX = 1270, CY = 330, C = Math.cos(Math.PI / 6), iso = (x: number, y: number, z: number) => [CX + (x - y) * C * S, CY + (x + y) * 0.5 * S - z * S];
    const poly = (p: number[][], f: string) => { g.fillStyle = f; g.strokeStyle = f; g.lineWidth = 0.8; g.beginPath(); p.forEach(([a, b]) => g.lineTo(a, b)); g.closePath(); g.fill(); g.stroke(); };
    const box = (x: number, y: number, z: number, a: number, b: number, h: number, top: string, l: string, r: string) => { poly([iso(x - a, y + b, z + h), iso(x + a, y + b, z + h), iso(x + a, y + b, z), iso(x - a, y + b, z)], l); poly([iso(x + a, y - b, z + h), iso(x + a, y + b, z + h), iso(x + a, y + b, z), iso(x + a, y - b, z)], r); poly([iso(x - a, y - b, z + h), iso(x + a, y - b, z + h), iso(x + a, y + b, z + h), iso(x - a, y + b, z + h)], top); };
    // grid lantai + pentas
    g.strokeStyle = 'rgba(255,255,255,0.4)'; g.lineWidth = 1.6; for (let i = -40; i <= 30; i += 2) { let a = iso(i, -30, -12), b = iso(i, 44, -12); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); a = iso(-30, i + 8, -12); b = iso(30, i + 8, -12); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); }
    box(0, 0, -11.2, 13, 13, 1.2, '#fbf7ff', '#b39be4', '#9a80d6'); box(0, 0, -10, 11.6, 11.6, 1, '#ffe3ec', '#e59fc0', '#cf82ac');
    const bar = (x: number, y: number) => { const h = 0.25 + 1.5 * beat(t * 7 - Math.hypot(x, y) * 0.03 - 0.12); box(x, y, -9, 0.42, 0.42, h, '#ffd66e', '#f0a044', '#d98534'); };
    for (let i = -10; i <= 10; i += 2) { bar(i, -10.4); bar(-10.4, i); }
    const RD = [[255, 104, 122], [250, 84, 106], [255, 122, 134], [244, 70, 98], [255, 96, 128]];
    for (const v of VOX) {
      const b = beat(t * 7 - v.d * 0.22), h = v.h * (1 + 0.34 * b), c = RD[v.c], l = v.h / 4.6, m = (f: number) => `rgb(${c.map((n, i) => Math.round(Math.min(255, n * f * (0.72 + 0.36 * l) + 34 * b * (i ? 1 : 0)))).join()})`;
      box(v.x, v.y, -9, 0.5, 0.5, h, m(1.1), m(0.76), m(0.58));
    }
    for (let i = -10; i <= 10; i += 2) { bar(i, 10.4); bar(10.4, i); }
    // kiub kecil terapung kiri
    for (let i = 0; i < 9; i++) { const u = (i / 9 + t) % 1, x = -15 + (i % 3) * 2.4, y = 13 - (i % 4) * 2.2, sz = 0.42 * Math.sin(Math.PI * u); box(x, y, -9 + u * 17, sz, sz, sz * 2, '#ff9fb0', '#e06788', '#c14e76'); }
  }, [t]);
  return <AbsoluteFill style={{background: '#d3c5f5'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
