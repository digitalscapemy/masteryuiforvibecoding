import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W} from '../lib';

/** corak tulang ikan emas berkilau: kilau menyapu pepenjuru. */
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => {
  const r = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => {
    const c = r.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); d(c); c.restore();
  });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};
const rgb = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b), z = Math.max(0, Math.min(1, k)); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * z).toString(16).padStart(2, '0')).join(''); };
const lit = (c: string, k: number) => (k > 0 ? mix(c, '#ffffff', k) : mix(c, '#000000', -k));
const A = 46, N = 4;

export const N0985HerringboneGold: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#0c3f46'}}>
      <Cv d={(c) => {
c.fillStyle = '#052226'; c.fillRect(0, 0, W, H); c.translate(960, 540); c.rotate(-Math.PI / 4);
/* tulang ikan klasik: plank NA x A, langkah (A, A) dan (NA, -NA) */
for (let u = -12; u <= 12; u++) for (let v = -34; v <= 34; v++) for (const d of [0, 1]) {
  const x = v * A + u * N * A, y = v * A - u * N * A, w = d ? A : N * A, h = d ? N * A : A, X = d ? x + N * A : x, Y = d ? y - (N - 1) * A : y, mx = X + w / 2, my = Y + h / 2;
  if (Math.abs(mx * 0.7071 + my * 0.7071) > 1140 || Math.abs(my * 0.7071 - mx * 0.7071) > 720) continue;
  const q = (mx * 0.7071 + my * 0.7071) / 2200, s = pulse(t, q + 0.5 + (d ? 0.06 : 0), 0.07), r = Math.abs((u * 7 + v * 13 + d * 5) % 9) / 9, gold = Math.abs(u * 3 + v + d) % 3 === 0, base = gold ? mix('#a8782a', '#d9a94a', r) : mix('#0d4a50', '#156a6e', r);
  const g = d ? c.createLinearGradient(X, 0, X + w, 0) : c.createLinearGradient(0, Y, 0, Y + h), e = lit(base, s * (gold ? 0.75 : 0.4)); g.addColorStop(0, lit(e, 0.18)); g.addColorStop(0.12, e); g.addColorStop(0.88, e); g.addColorStop(1, lit(e, -0.35)); c.fillStyle = g; c.fillRect(X + 2, Y + 2, w - 4, h - 4);
}
      }} />
    </AbsoluteFill>
  );
};
