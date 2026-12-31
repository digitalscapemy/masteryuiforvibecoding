import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Peta dunia titik (poligon benua kasar) dengan lengkung serangan dan riak. Canvas 2D. */
const LAND: number[][][] = [
  [[-168, 66], [-156, 71], [-125, 70], [-95, 72], [-82, 68], [-78, 62], [-65, 60], [-56, 52], [-66, 44], [-75, 38], [-81, 31], [-80, 25], [-84, 30], [-97, 27], [-97, 20], [-88, 21], [-87, 16], [-83, 9], [-78, 8], [-85, 10], [-96, 15], [-106, 21], [-114, 31], [-124, 40], [-124, 49], [-135, 58], [-152, 59], [-165, 55]],
  [[-55, 60], [-44, 60], [-22, 70], [-20, 81], [-45, 83], [-68, 78], [-54, 70]],
  [[-78, 8], [-62, 11], [-50, 1], [-35, -7], [-39, -17], [-48, -26], [-57, -36], [-65, -42], [-68, -54], [-74, -50], [-72, -30], [-70, -18], [-81, -5]],
  [[-17, 15], [-16, 28], [-6, 36], [10, 37], [20, 32], [33, 31], [43, 12], [51, 11], [40, -4], [40, -15], [33, -26], [26, -34], [18, -34], [12, -17], [9, 4], [-8, 5]],
  [[-9, 37], [-9, 43], [-1, 44], [-4, 48], [4, 52], [9, 58], [5, 61], [14, 67], [28, 71], [60, 69], [75, 73], [105, 77], [140, 73], [178, 68], [162, 59], [155, 52], [142, 58], [135, 44], [128, 36], [121, 39], [121, 30], [108, 20], [109, 11], [103, 2], [100, 13], [92, 21], [80, 14], [77, 8], [72, 20], [61, 25], [55, 17], [44, 13], [35, 30], [36, 36], [27, 37], [19, 41], [12, 44], [18, 40], [15, 38], [8, 44], [0, 39]],
  [[-6, 50], [1, 51], [-2, 57], [-6, 58]], [[131, 32], [140, 35], [145, 44], [141, 45], [137, 37]],
  [[96, 5], [106, -6], [115, -8], [106, -7], [101, 0]], [[109, 1], [117, 7], [118, 0], [114, -4]], [[131, -1], [150, -8], [140, -8]], [[119, 1], [125, 1], [122, -5]], [[121, 18], [126, 8], [122, 10]],
  [[114, -22], [122, -17], [131, -11], [137, -12], [142, -11], [153, -26], [150, -37], [139, -36], [129, -32], [115, -34]], [[173, -35], [178, -38], [168, -46]], [[44, -16], [50, -15], [46, -25]],
];
const inside = (x: number, y: number, p: number[][]) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if (p[i][1] > y !== p[j][1] > y && x < ((p[j][0] - p[i][0]) * (y - p[i][1])) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };
const X = (lo: number) => 960 + lo * 5.15, Y = (la: number) => 535 - la * 5.9;
const DOTS = (() => { const o: [number, number, number][] = [], r = mulberry32(4); for (let la = 80; la > -56; la -= 2.35) for (let lo = -170; lo < 180; lo += 2.7) if (LAND.some((p) => inside(lo, la, p))) o.push([X(lo), Y(la), r()]); return o; })();
const CITY = [[-122, 38], [-74, 41], [-47, -23], [0, 51], [37, 56], [31, 30], [28, -26], [77, 28], [102, 3], [121, 31], [140, 36], [151, -33], [-99, 19], [55, 25], [13, 52]].map(([a, b]) => [X(a), Y(b)]);
const ATT = (() => { const r = mulberry32(21); return Array.from({length: 22}, (_, i) => { const a = Math.floor(r() * 15); let b = i % 3 ? [8, 1, 3][i % 3] : Math.floor(r() * 15); if (b === a) b = (b + 5) % 15; return {a, b, p: r(), hot: i % 3 !== 1, h: 0.22 + r() * 0.2}; }); })();

export const Y403ThreatMapDots: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0);
    const g = c.createRadialGradient(960, 420, 60, 960, 480, 1150);
    g.addColorStop(0, '#12305a'); g.addColorStop(0.55, '#0a1836'); g.addColorStop(1, '#050a1a');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.strokeStyle = 'rgba(120,170,255,.07)'; c.lineWidth = 1;
    for (let x = 0; x < W; x += 96) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); }
    for (let y = 60; y < H; y += 96) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
    const rip = ATT.map((q) => ({x: CITY[q.b][0], y: CITY[q.b][1], e: (((t * 3 + q.p - 0.62) % 1) + 1) % 1, hot: q.hot}));
    const sweep = t * 2300 - 190;
    for (const [x, y, r] of DOTS) {
      let k = 0.34 + 0.12 * wave(t, 2, r), R = 3.3, red = 0;
      const d = Math.abs(x - sweep); if (d < 170) { k += 0.5 * (1 - d / 170); }
      for (const q of rip) { const dd = Math.hypot(x - q.x, y - q.y), f = q.e * 150; if (q.e < 0.5 && Math.abs(dd - f) < 20) { const m = (1 - Math.abs(dd - f) / 20) * (1 - q.e * 2); k += m; R += 2.2 * m; if (q.hot) red = Math.max(red, m); } }
      c.fillStyle = `rgba(${Math.round(96 + 159 * red)},${Math.round(168 - 50 * red)},${Math.round(255 - 180 * red)},${Math.min(1, k)})`;
      c.beginPath(); c.arc(x, y, R, 0, TAU); c.fill();
    }
    ATT.forEach((q) => {
      const [ax, ay] = CITY[q.a], [bx, by] = CITY[q.b], e = (t * 3 + q.p) % 1, D = Math.hypot(bx - ax, by - ay), mx = (ax + bx) / 2, my = (ay + by) / 2 - D * q.h - 40;
      const B = (s: number) => [(1 - s) ** 2 * ax + 2 * s * (1 - s) * mx + s * s * bx, (1 - s) ** 2 * ay + 2 * s * (1 - s) * my + s * s * by];
      const col = q.hot ? '255,122,60' : '110,220,255', head = e / 0.62, tail = Math.max(0, head - 0.45), h1 = Math.min(1, head);
      c.lineCap = 'round';
      if (tail < 1) for (let i = 0; i < 26; i++) { const s0 = tail + ((h1 - tail) * i) / 26, s1 = tail + ((h1 - tail) * (i + 1)) / 26, [x0, y0] = B(s0), [x1, y1] = B(s1); c.strokeStyle = `rgba(${col},${(i / 26) ** 1.4})`; c.lineWidth = 1.5 + 3 * (i / 26); c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); }
      if (head < 1 && head > 0) { const [x, y] = B(head), gg = c.createRadialGradient(x, y, 0, x, y, 24); gg.addColorStop(0, '#fff'); gg.addColorStop(0.25, `rgba(${col},.9)`); gg.addColorStop(1, `rgba(${col},0)`); c.fillStyle = gg; c.fillRect(x - 24, y - 24, 48, 48); }
    });
    CITY.forEach(([x, y], i) => { const hot = [8, 1, 3].includes(i), R = 9 + 3 * wave(t, 3, i * 0.13); c.fillStyle = hot ? '#ff7a3c' : '#8fe6ff'; c.beginPath(); c.arc(x, y, hot ? 7 : 4.5, 0, TAU); c.fill(); c.strokeStyle = hot ? 'rgba(255,150,90,.9)' : 'rgba(143,230,255,.6)'; c.lineWidth = 2; c.beginPath(); c.arc(x, y, R + (hot ? 7 : 2), 0, TAU); c.stroke(); });
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />;
};
