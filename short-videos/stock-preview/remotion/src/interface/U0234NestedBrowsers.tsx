import {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const rr = (c: any, x: number, y: number, w: number, h: number, r: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); };

const draw = (c: any, t: number) => {
const Z = 1.62, k = mod(t * 4), cx = 960, cy = 560; c.fillStyle = '#111'; c.fillRect(0, 0, W, H);
for (let i = -2; i < 13; i++) { const s = Math.pow(Z, 3.4 - i + k), rot = 0.075 * (i - k), q = mod(i + Math.floor(t * 4 + 1e-6), 4), w = 1180 * s * 0.3, h = 720 * s * 0.3; if (w > 9000 || w < 2) continue;
c.save(); c.translate(cx, cy); c.rotate(rot * 1.0 * Math.PI); const dk = q % 2 === 0, hd = h * 0.13; c.fillStyle = dk ? '#111' : '#fff'; rr(c, -w / 2, -h / 2, w, h, w * 0.02); c.fill(); c.lineWidth = w * 0.006; c.strokeStyle = dk ? '#fff' : '#111'; c.stroke();
c.fillStyle = q === 1 ? '#ff6a13' : q === 3 ? '#111' : '#fff'; c.fillRect(-w / 2, -h / 2 + w * 0.0, w, hd); const fg = q === 1 ? '#111' : q === 3 ? '#ff6a13' : '#111'; c.fillStyle = fg; for (let j = 0; j < 3; j++) { c.beginPath(); c.arc(-w / 2 + w * (0.035 + j * 0.028), -h / 2 + hd / 2, w * 0.009, 0, TAU); c.fill(); } rr(c, -w * 0.33, -h / 2 + hd * 0.28, w * 0.6, hd * 0.44, hd * 0.22); c.fill();
c.strokeStyle = dk ? '#fff' : '#111'; c.lineWidth = w * 0.004; for (let j = 1; j < 9; j++) { c.globalAlpha = 0.9; const y = -h / 2 + hd + (h - hd) * j / 9; c.beginPath(); c.moveTo(-w * 0.47, y); c.lineTo(-w * 0.34, y); c.moveTo(w * 0.34, y); c.lineTo(w * 0.47, y); c.stroke(); } c.restore(); }
};
const Canvas = ({t}: {t: number}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true}) as any; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); draw(c, t); }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};

export const U0234NestedBrowsers = () => { const t = useT(); return <><Canvas t={t} /></>; };
