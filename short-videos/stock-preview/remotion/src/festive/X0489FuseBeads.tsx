import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = clamp((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const mix = (a: string, b: string, k: number) => { const p = (c: string, i: number) => c.length < 5 ? parseInt(c[1 + i] + c[1 + i], 16) : parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lerp(p(a, i), p(b, i), clamp(k))).toString(16).padStart(2, '0')).join(''); };
const Cv: React.FC<{d: (c: CanvasRenderingContext2D, t: number) => void; bg?: string}> = ({d, bg}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), t = useT();
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); d(c, t); }, [t]);
  return <AbsoluteFill style={{background: bg}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
const dot = (c: CanvasRenderingContext2D, x: number, y: number, r: number, f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const rgba = (h: string, a: number) => `rgba(${parseInt(h.slice(1, 3), 16)},${parseInt(h.slice(3, 5), 16)},${parseInt(h.slice(5, 7), 16)},${Math.max(0, a).toFixed(3)})`;

const A: Record<string, string[]> = {tree: ['.....y.....', '.....g.....', '....ggg....', '...gGggg...', '..ggrgggg..', '....ggg....', '...gggyg...', '..gbggggg..', '.ggggrgggg.', '.....o.....', '.....o.....'], hat: ['...........', '.......ww..', '....rrrww..', '...rrrr....', '..rrRrrr...', '..rrrRrr...', '.rrrrrRrr..', '.wwwwwwwww.', '.wwwwwwwww.', '...........', '...........'], man: ['...kkkkk...', '...kkkkk...', '..kkkkkkk..', '...wwwww...', '...wkwkw...', '...wwOww...', '..rrrrrrr..', '..wwwrwww..', '.wwwkwwwww.', '.wwwwwwwww.', '..wwwkwww..'], gift: ['...yy.yy...', '..y..y..y..', '...yyyyy...', '.rrrryrrrr.', '.rrrryrrrr.', '.yyyyyyyyy.', '.rrrryrrrr.', '.rrrryrrrr.', '.rrrryrrrr.', '.rrrryrrrr.', '...........']}, KC: Record<string, string> = {g: '#2fa56c', G: '#57c98e', r: '#e23a4a', R: '#b3202f', y: '#ffd24a', b: '#4f9be0', w: '#ffffff', k: '#2c3148', o: '#a5683a', O: '#ff9440'}, BG = ['#8fd3ee', '#ffd7de', '#c9ecc9', '#ffe9b0'], KEYS = ['tree', 'hat', 'man', 'gift'];
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = '#eef1f5'; c.fillRect(0, 0, W, H); const S = 30, nx = 64, ny = 36;
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const x = i * S + S / 2, y = j * S + S / 2, bi = Math.floor(i / 13), bj = Math.floor((j + 1) / 13), u = i % 13, v = (j + 1) % 13, ch = u < 11 && v < 11 ? A[KEYS[(bi + bj * 2 + (bj % 2)) % 4]][v]?.[u] : '.', col = ch && ch !== '.' ? KC[ch] : u > 10 || v > 10 ? '#ffffff' : BG[(bi + bj) % 4]; dot(c, x + 2, y + 3, 5, 'rgba(60,70,90,0.28)'); dot(c, x, y, 4.6, '#ffffff'); const d = (i * 0.9 + j * 1.3 + ((i * 7 + j * 13) % 9) * 0.9) / 120, p = mod(t - d * 0.42), dr = p < 0.06 ? p / 0.06 : p < 0.62 ? 1 : p < 0.68 ? 1 - (p - 0.62) / 0.06 : 0; if (dr <= 0) continue; const z = 1 - ss(0, 1, dr), sc = 1 + z * 0.9, yy = y - z * 46; c.globalAlpha = clamp(dr * 2); dot(c, x + 3 + z * 16, y + 4 + z * 22, 14 * sc, 'rgba(50,60,80,0.22)'); c.fillStyle = mix(col, '#1a1a2e', 0.28); c.beginPath(); c.arc(x, yy, 14 * sc, 0, TAU); c.arc(x, yy, 5.6 * sc, 0, TAU, true); c.fill(); c.fillStyle = col; c.beginPath(); c.arc(x - 0.6, yy - 1, 12.8 * sc, 0, TAU); c.arc(x, yy, 6.2 * sc, 0, TAU, true); c.fill(); const g = Math.exp(-(((mod((i + j) / 50 - t * 2) - 0.5) / 0.08) ** 2)); c.strokeStyle = `rgba(255,255,255,${0.5 + 0.45 * g})`; c.lineWidth = 2.6 * sc; c.lineCap = 'round'; c.beginPath(); c.arc(x - 0.5, yy - 1, 9.6 * sc, 3.5, 4.7); c.stroke(); c.globalAlpha = 1; }
};
export const X0489FuseBeads: React.FC = () => <Cv d={draw} />;
