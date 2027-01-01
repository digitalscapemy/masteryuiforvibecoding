import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** 2028 sapuan berus dakwat: dakwat mengering dan percik. */
type Pt = [number, number];
/** Rangka digit dalam kotak w x h (asal kiri atas). n = kepetakan, top = bahagian atas angka 8. */
const dig = (d: string, w: number, h: number, n = 2, top = 0.46): Pt[][] => {
  const se = (cx: number, cy: number, a: number, b: number, k: number, a0: number, a1: number): Pt[] => Array.from({length: k + 1}, (_, i) => {
    const q = a0 + ((a1 - a0) * i) / k, c = Math.cos(q), s = Math.sin(q);
    return [cx + a * Math.sign(c) * Math.abs(c) ** (2 / n), cy + b * Math.sign(s) * Math.abs(s) ** (2 / n)] as Pt;
  });
  const P = Math.PI;
  const sb = (l: Pt[]): Pt[] => [...l, l[1], l[2]];
  if (d === '0') return [sb(se(w / 2, h / 2, w / 2, h / 2, 64, -P / 2, 1.5 * P))];
  if (d === '8') { const a = (h * top) / 2, b = (h - 2 * a) / 2; return [sb(se(w / 2, a, w * 0.43, a, 44, P / 2, 2.5 * P)), sb(se(w / 2, 2 * a + b, w / 2, b, 52, -P / 2, 1.5 * P))]; }
  const b = Math.min(w / 2, h * 0.3), arc = se(w / 2, b, w / 2, b, 34, -P * 0.97, P * (n > 3 ? 0.1 : 0.17)), e = arc[arc.length - 1];
  const di: Pt[] = Array.from({length: 14}, (_, i) => { const q = (i + 1) / 14, m = 1 - q; return [m * m * e[0] + 2 * m * q * (e[0] - w * 0.1) + q * q * 0, m * m * e[1] + 2 * m * q * (e[1] + h * 0.16) + q * q * h] as Pt; });
  return [[...arc, ...di, ...Array.from({length: 8}, (_, i) => [((i + 1) / 8) * w, h] as Pt)]];
};
/** 2028 berpusat di x, atas di y: satu senarai garis setiap digit. */
const yr = (x: number, y: number, w: number, h: number, gap: number, n = 2, top = 0.46): Pt[][][] =>
  ['2', '0', '2', '8'].map((d, i) => dig(d, w, h, n, top).map((l) => l.map((p) => [p[0] + x - (4 * w + 3 * gap) / 2 + i * (w + gap), p[1] + y] as Pt)));
/** Titik sama jarak sepanjang garis: [x, y, sudut]. */
const along = (l: Pt[], step: number, off = 0): [number, number, number][] => {
  const o: [number, number, number][] = []; let need = off;
  for (let i = 1; i < l.length; i++) {
    const [ax, ay] = l[i - 1], [bx, by] = l[i], L = Math.hypot(bx - ax, by - ay), a = Math.atan2(by - ay, bx - ax);
    while (need <= L) { o.push([ax + ((bx - ax) * need) / (L || 1), ay + ((by - ay) * need) / (L || 1), a]); need += step; }
    need -= L;
  }
  return o;
};
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => {
  const r = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => {
    const c = r.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); d(c); c.restore();
  });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** 0 -> 1 pada a..a+u, tahan, 1 -> 0 pada b..b+v (fasa loop). */
const env = (t: number, a: number, u: number, b: number, v: number) => { const q = ((t % 1) + 1) % 1; return ss(a, a + u, q) * (1 - ss(b, b + v, q)); };
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };
const bg = (c: CanvasRenderingContext2D, s: string[], a = 90) => {
  const q = (a * Math.PI) / 180, g = c.createLinearGradient(W / 2 - Math.cos(q) * W / 2, H / 2 - Math.sin(q) * H / 2, W / 2 + Math.cos(q) * W / 2, H / 2 + Math.sin(q) * H / 2);
  s.forEach((k, i) => g.addColorStop(i / (s.length - 1), k)); c.fillStyle = g; c.fillRect(0, 0, W, H);
};
const Y = yr(960, 300, 260, 460, 110, 1.9, 0.44);
const SP = rnd(33, 90);

export const N0974InkBrushYear: React.FC = () => {
  const t = useT();
const d = (j: number) => cl(env(t + 0.5, 0.03 + j * 0.07, 0.11, 0.84, 0.13));
  return (
    <AbsoluteFill style={{background: '#f6f1e6'}}>
      <Cv d={(c) => {
bg(c, ['#faf6ec', '#efe7d6'], 70);
for (const s of SP) { c.strokeStyle = 'rgba(150,130,95,.13)'; c.lineWidth = 1; c.beginPath(); c.moveTo(s[0] * W, s[1] * H); c.quadraticCurveTo(s[0] * W + 40, s[1] * H + s[2] * 30 - 15, s[0] * W + 50 + s[3] * 60, s[1] * H + s[4] * 40 - 20); c.stroke(); }
Y.forEach((g, j) => {
  const k = d(j); if (k <= 0) return; const L = g.flat(), P = along(L, 2.2), n = Math.floor(P.length * k), r = mulberry32(50 + j), br = rep(46, () => [r() * 2 - 1, r(), r()]);
  for (const [u, v, z] of br) {
    c.beginPath(); let on = false;
    for (let i = 0; i < n; i += 2) {
      const p = P[i], q = i / P.length, w = (34 + 15 * Math.sin(p[2] * 2 + 0.6)) * (1 - 0.35 * q), dry = q > 0.35 + v * 0.75 && Math.abs(u) > 0.2;
      const x = p[0] - Math.sin(p[2]) * u * w, y = p[1] + Math.cos(p[2]) * u * w + Math.sin(i * 0.05 + z * 9) * 0.8;
      if (dry) { on = false; continue; } if (on) c.lineTo(x, y); else c.moveTo(x, y); on = true;
    }
    c.strokeStyle = `rgba(20,18,24,${0.55 + 0.4 * z})`; c.lineWidth = 2.2 + 3.4 * z; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke();
  }
  for (let i = 0; i < 16; i++) { const a = r() * TAU, e = 40 + r() * 110, s = P[Math.floor(r() * P.length * 0.5)]; c.fillStyle = `rgba(20,18,24,${0.8 * ss(0.2, 0.6, k)})`; c.beginPath(); c.arc(s[0] + Math.cos(a) * e, s[1] + Math.sin(a) * e, 1.5 + r() * 5, 0, TAU); c.fill(); }
});
const z = ss(0.9, 1, d(3)); c.save(); c.translate(1690, 850); c.scale(1.5 - 0.5 * z, 1.5 - 0.5 * z); c.globalAlpha = z; c.fillStyle = '#c8341f'; c.fillRect(-46, -46, 92, 92); c.strokeStyle = '#f6f1e6'; c.lineWidth = 6; c.strokeRect(-34, -34, 68, 68); c.beginPath(); c.arc(0, 0, 18, 0, TAU); c.moveTo(-34, 0); c.lineTo(34, 0); c.stroke(); c.restore();
      }} />
    </AbsoluteFill>
  );
};
