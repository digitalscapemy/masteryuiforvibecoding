import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** gelombang air melalui dua celah jadi jalur interferens | riak */
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const cm = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const Vg: React.FC<{c?: string; o?: number}> = ({c = '#000000', o = 0.45}) => <><defs><radialGradient id="vgn" cx={0.5} cy={0.5} r={0.75}><stop offset={0.55} stopColor={c} stopOpacity={0} /><stop offset={1} stopColor={c} /></radialGradient></defs><rect width={W} height={H} fill="url(#vgn)" opacity={o} /></>;
const Cv: React.FC<{t: number; draw: (c: CanvasRenderingContext2D, t: number) => void}> = ({t, draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round'; draw(c, t); }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};
/** Medan piksel resolusi rendah dibesarkan licin. f(x,y) dalam koordinat 1920x1080 -> [r,g,b]. */
const fld = (c: CanvasRenderingContext2D, q: number, f: (x: number, y: number, o: number[]) => void) => { const w = Math.round(W / q), h = Math.round(H / q), k = document.createElement('canvas'); k.width = w; k.height = h; const g = k.getContext('2d', {willReadFrequently: true})!, im = g.createImageData(w, h), d = im.data, o = [0, 0, 0]; for (let j = 0, i = 0; j < h; j++) for (let x = 0; x < w; x++, i += 4) { f((x + 0.5) * q, (j + 0.5) * q, o); d[i] = o[0]; d[i + 1] = o[1]; d[i + 2] = o[2]; d[i + 3] = 255; } g.putImageData(im, 0, 0); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.drawImage(k, 0, 0, W, H); };

const BX = 620, A = 400, B = 680, L = 64;
const draw0 = (c: CanvasRenderingContext2D, t: number) => {
const ph = TAU * 8 * t, kk = TAU / L;
fld(c, 2.5, (x, y, o) => {
  let v = 0, a = 0;
  if (x < BX) { v = Math.cos(kk * (x - BX) - ph) * 0.8; a = -Math.sin(kk * (x - BX) - ph) * 0.8; }
  else { const d1 = Math.hypot(x - BX, y - A), d2 = Math.hypot(x - BX, y - B), q1 = 1 / (1 + d1 / 420), q2 = 1 / (1 + d2 / 420), e1 = 0.35 + 0.65 * (x - BX) / (d1 + 1), e2 = 0.35 + 0.65 * (x - BX) / (d2 + 1); v = Math.cos(kk * d1 - ph) * q1 * e1 + Math.cos(kk * d2 - ph) * q2 * e2; a = -(Math.sin(kk * d1 - ph) * q1 * e1 + Math.sin(kk * d2 - ph) * q2 * e2); }
  const s = Math.max(0, a) ** 3 * 0.9, m = 0.5 + v * 0.42; o[0] = 6 + m * 50 + s * 210; o[1] = 46 + m * 120 + s * 120; o[2] = 96 + m * 130 + s * 50;
});
};
const S1: React.FC = () => {
  const t = useT();
const seg = [[-20, A - 46], [A + 46, B - 46], [B + 46, H + 20]];
return <>
  {seg.map(([a, b], i) => <g key={i}><rect x={BX - 10} y={a + 8} width={54} height={b - a} rx={14} fill="#021830" opacity={0.35} /><rect x={BX - 24} y={a} width={48} height={b - a} rx={12} fill="#f4f8fb" /><rect x={BX + 6} y={a} width={18} height={b - a} rx={9} fill="#b7cbdc" /></g>)}
  <rect x={1830} y={-10} width={100} height={H + 20} fill="#061a36" />
  {N(108).map((i) => { const y = i * 10 + 5, d = Math.hypot(1830 - BX, y - A) - Math.hypot(1830 - BX, y - B), I = Math.cos((Math.PI * d) / L) ** 2 * Math.exp(-(((y - 540) / 430) ** 2)); return <rect key={i} x={1842} y={y - 4} width={12 + I * 66} height={8} rx={4} fill={cm('#1c5fa8', '#e8fbff', I)} opacity={0.55 + 0.45 * I * (0.75 + 0.25 * wave(t, 8, i * 0.03))} />; })}
  <Vg c="#02122a" o={0.45} />
</>;
};

export const Z0607DoubleSlitFringe: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S1 /></svg></AbsoluteFill>;
};
