import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const mix = (a: string, b: string, k: number) => { const p = (c: string, i: number) => c.length < 5 ? parseInt(c[1 + i] + c[1 + i], 16) : parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lerp(p(a, i), p(b, i), clamp(k))).toString(16).padStart(2, '0')).join(''); };
const Cv: React.FC<{d: (c: CanvasRenderingContext2D, t: number) => void; bg?: string}> = ({d, bg}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), t = useT();
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); d(c, t); }, [t]);
  return <AbsoluteFill style={{background: bg}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
const rad = (c: CanvasRenderingContext2D, x: number, y: number, r: number, s: [number, string][], r0 = 0) => { const g = c.createRadialGradient(x, y, r0, x, y, r); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const lin = (c: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, s: [number, string][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const rgba = (h: string, a: number) => `rgba(${parseInt(h.slice(1, 3), 16)},${parseInt(h.slice(3, 5), 16)},${parseInt(h.slice(5, 7), 16)},${Math.max(0, a).toFixed(3)})`;

const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = '#1a0a0c'; c.fillRect(0, 0, W, H); c.save(); c.translate(W / 2, H / 2); c.rotate(-Math.PI / 4); const S = 120, G = 8, P = S * 6, o = t * P, N = 15, RC = ['#c3202f', '#d9303c', '#a61628'], GC = ['#146647', '#1f8058', '#e8c777'];
  const tile = (i: number, j: number, hor: boolean) => { const v = hor ? j : i, u = hor ? i : j, x = i * S, y = j * S, w = S - G, col = (hor ? RC : GC)[mod(v, 3)], sh = Math.exp(-(((mod((i + j + mod(o, S * 6) / S) / 16 - t * 2) - 0.5) / 0.09) ** 2)); const g = hor ? lin(c, x - G, 0, x + S, 0, [[0, mix(col, '#12040a', 0.72)], [0.22, col], [0.5, mix(col, '#ffffff', 0.34 + 0.4 * sh)], [0.78, col], [1, mix(col, '#12040a', 0.72)]]) : lin(c, 0, y - G, 0, y + S, [[0, mix(col, '#04120c', 0.72)], [0.22, col], [0.5, mix(col, '#ffffff', 0.3 + 0.4 * sh)], [0.78, col], [1, mix(col, '#04120c', 0.72)]]); c.fillStyle = g; hor ? c.fillRect(x - G, y + G / 2, S + G, w) : c.fillRect(x + G / 2, y - G, w, S + G); c.fillStyle = mix(col, '#fff2d0', 0.5); if (hor) { c.fillRect(x - G, y + G / 2 + 7, S + G, 3); c.fillRect(x - G, y + w - 6, S + G, 3); } else { c.fillRect(x + G / 2 + 7, y - G, 3, S + G); c.fillRect(x + w - 6, y - G, 3, S + G); } for (let k = 0; k < 9; k++) { c.fillStyle = `rgba(255,255,255,${0.035 * (k % 2)})`; hor ? c.fillRect(x - G, y + G + k * 12, S + G, 6) : c.fillRect(x + G + k * 12, y - G, 6, S + G); } if (u > 99) return; };
  c.translate(mod(o, S * 6) - S * 3, 0); for (let pass = 0; pass < 2; pass++) for (let i = -N; i < N + 4; i++) for (let j = -N; j < N; j++) { const top = mod(i + j, 2) === 0; if (pass === 0) { tile(i, j, !top); } else tile(i, j, top); }
  c.restore(); c.fillStyle = rad(c, 960, 540, 1180, [[0, 'rgba(255,240,210,0.1)'], [0.5, 'rgba(0,0,0,0)'], [1, 'rgba(10,0,4,0.55)']]); c.fillRect(0, 0, W, H);
};
export const X0453RibbonBasket: React.FC = () => <Cv d={draw} />;
