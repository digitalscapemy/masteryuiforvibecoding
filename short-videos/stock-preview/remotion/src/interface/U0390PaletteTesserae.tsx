import {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const es = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const hx = (h0: string) => { const h = h0.length === 4 ? '#' + [...h0.slice(1)].map((c) => c + c).join('') : h0; return [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); };
const mix = (a: string, b: string, k: number) => { const A = hx(a), C = hx(b); return '#' + A.map((v, i) => Math.round(lerp(v, C[i], cl(k))).toString(16).padStart(2, '0')).join(''); };
const ramp = (c: string[], k: number) => { const u = cl(k) * (c.length - 1), i = Math.min(c.length - 2, Math.floor(u)); return mix(c[i], c[i + 1], u - i); };
const loopc = (c: string[], k: number) => ramp([...c, c[0]], mod(k));

const r0 = mulberry32(99), TS: any[] = [], BL = [[560, 360, 78, 0], [740, 290, 76, 1], [930, 300, 76, 2], [1080, 400, 74, 3], [1130, 560, 72, 4], [470, 530, 76, 5]]; const inP = (x: number, y: number) => { const dx = (x - 790) / 470, dy = (y - 530) / 350, a = Math.atan2(dy, dx), r = Math.hypot(dx, dy), R = 1 + 0.05 * Math.sin(2 * a + 0.6) - 0.34 * Math.exp(-(((a - 1.02) / 0.34) ** 2)); return r - R; }; const S = 21; for (let y = -1; y < 54; y++) for (let x = -1; x < 94; x++) { const px = x * S + (y % 2 ? 9 : 0) + (r0() - 0.5) * 3, py = y * S + (r0() - 0.5) * 3, d = inP(px, py), th = Math.hypot((px - 960) / 62, (py - 690) / 46), bl = BL.findIndex(([a, b, r]) => Math.hypot(px - a, (py - b) * 1.1) < r * (1 + 0.1 * Math.sin(Math.atan2(py - b, px - a) * 3 + a))), bs = Math.abs((px - 1180) * 0.72 + (py - 860) * 0.69) < 26 && px > 880 && px < 1500 && py > 520; TS.push([px, py, bs ? (px > 1440 ? 5 : px > 1380 ? 6 : px < 920 ? 7 : 4) : d > 0.035 ? 0 : d > -0.035 ? 1 : th < 1 ? 0 : th < 1.35 ? 1 : bl >= 0 ? 3 : 2, r0(), (r0() - 0.5) * 0.22, bl, 17 + r0() * 2.6]); }
const draw = (c: any, t: number) => {
c.fillStyle = '#5f5648'; c.fillRect(0, 0, W, H); const BG = ['#d9cfbb', '#cbbfa8', '#e4dccb', '#beb29b'].map(hx), WD = ['#b5793f', '#c98d50', '#a66c36', '#d69c60'].map(hx), DK = ['#4a3524', '#5a422e', '#3d2b1d', '#54392a'].map(hx), CS = ['#e0382e', '#f28a24', '#f7cf2e', '#3fa860', '#2f74d0', '#8a4cc0'], HD = ['#2f6f78', '#3f848c', '#275d66', '#4a949b'].map(hx), FR = ['#c9ced4', '#aab2ba', '#dfe3e7', '#98a1aa'].map(hx), BT = ['#e0b070', '#c9965a', '#edc48a', '#d6a566'].map(hx);
for (const [x, y, k, r, a, b, s] of TS) { const q = Math.floor(r * 4); let A = k === 0 ? BG[q] : k === 1 ? DK[q] : k === 2 ? WD[q] : k === 4 ? HD[q] : k === 6 ? FR[q] : k === 5 || k === 7 ? BT[q] : hx(loopc(CS, b / 6 + Math.round((r - 0.5) * 2) * 0.0 + t * 1 * (1) * 0 + (es(mod(t * 1 - (x + y) / 9000) * 1) * 0))), l = 0.92 + (r - 0.5) * 0.2; if (k === 3) { const st = t * 6 - Math.hypot(x - BL[b][0], y - BL[b][1]) / 420 - 0.06 * b, n = Math.floor(st), f = es((st - n) / 0.3), C0 = CS[mod(b + n, 6)], C1 = CS[mod(b + n + 1, 6)]; A = hx(mix(C0, C1, f)); l += 0.22 * Math.sin(Math.PI * f); } l += 0.13 * Math.exp(-((((mod(t * 2 - (x + y * 0.6) / 2900) - 0.5) * 2900) / 130) ** 2)); c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = `rgb(${A.map((v: number) => Math.round(cl(v * l, 0, 255))).join(',')})`; c.fillRect(-s / 2, -s / 2, s, s); c.fillStyle = 'rgba(255,255,255,.15)'; c.fillRect(-s / 2, -s / 2, s, 2.2); c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(-s / 2, s / 2 - 2.2, s, 2.2); c.restore(); }
};
const Canvas = ({t}: {t: number}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true}) as any; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); draw(c, t); }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};

export const U0390PaletteTesserae = () => { const t = useT(); return <><Canvas t={t} /></>; };
