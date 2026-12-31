import React from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Dinding mozek: jubin terbalik ikut gelombang pepenjuru; muka A ialah lautan, muka B membentuk matahari sel data. */
const S = 48, NX = 41, NY = 23, RT = mulberry32(14), T = Array.from({length: NX * NY}, (_, i) => ({i: i % NX, j: Math.floor(i / NX), q: RT(), r: (RT() - 0.5) * 3, e: RT()}));
const pick = (a: string[], q: number) => a[Math.min(a.length - 1, Math.floor(q * a.length))];
const faceA = (x: number, y: number, q: number) => { const w = Math.sin(x * 0.32 + Math.sin(y * 0.5) * 1.3) * 1.5 + y; return Math.floor(w / 2.4) % 2 ? pick(['#1d5a86', '#236a9a', '#184d74'], q) : pick(['#4f9fc4', '#6bb6d2', '#3f8fb6'], q); };
const faceB = (x: number, y: number, q: number) => { const d = Math.hypot(x - 27.5, y - 11), a = ((Math.atan2(y - 11, x - 27.5) / TAU) * 16 + 32) % 1; if (d < 3.2) return pick(['#f8d06a', '#f4bf45'], q); if (d < 4.3) return '#a83e24'; if (d < 8.6) return a < 0.5 ? pick(['#e2703a', '#d95f2c'], q) : pick(['#f6e7c6', '#efdcb2'], q); if (d < 9.7) return '#a83e24'; return pick(['#f1e2c2', '#e8d5ae', '#f6ead0', '#e3cba0'], q); };
export const Y452TileFlipMosaic: React.FC = () => {
  const t = useT();
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#5f564a'}}>
      <defs>
        <linearGradient id="gr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8a7f6e" /><stop offset="1" stopColor="#4f473c" /></linearGradient>
        <radialGradient id="lt" cx="0.25" cy="0.15" r="1.05"><stop offset="0" stopColor="#fff6dc" stopOpacity="0.4" /><stop offset="0.5" stopColor="#fff6dc" stopOpacity="0" /><stop offset="1" stopColor="#1c140a" stopOpacity="0.5" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#gr)" />
      {T.map((q, n) => {
        const cx = q.i * S - 24 + S / 2, cy = q.j * S - 12 + S / 2, ph = (((t - (q.i * 0.6 + q.j * 0.45) / 60 - q.e * 0.03) % 1) + 1) % 1, f = (a: number) => { const c = Math.max(0, Math.min(1, (ph - a) / 0.09)); return c * c * (3 - 2 * c); };
        const ang = Math.PI * (f(0.08) + f(0.56)), c = Math.cos(ang), B = c < 0, k = Math.abs(c), li = Math.sin(ang) * (B ? 1 : -1), w = (S - 5) / 2, col = B ? faceB(q.i, q.j, q.q) : faceA(q.i, q.j, q.q), lift = Math.abs(Math.sin(ang));
        const dx = w * k, sk = 5 * Math.sin(ang);
        return <g key={n} transform={`translate(${cx} ${cy}) rotate(${q.r})`}>
          {lift > 0.02 && <rect x={-w + 4} y={-w + 7 + 7 * lift} width={2 * w} height={2 * w} fill="#2a2219" opacity={0.42 * lift} />}
          <path d={`M${-dx} ${-w - sk}L${dx} ${-w + sk}V${w - sk}L${-dx} ${w + sk}Z`} fill={col} /><path d={`M${-dx} ${-w - sk}L${dx} ${-w + sk}V${w - sk}L${-dx} ${w + sk}Z`} fill={li > 0 ? '#fff' : '#000'} opacity={Math.min(0.42, Math.abs(li) * 0.42)} />
          {k > 0.35 && <path d={`M${-dx + 3} ${w - 4 + sk}V${-w + 3 - sk}L${dx - 3} ${-w + 3 + sk}`} stroke="#fff" strokeWidth={2.6} fill="none" opacity={0.42} />}
        </g>;
      })}
      <rect width={W} height={H} fill="url(#lt)" />
    </svg>
  );
};
