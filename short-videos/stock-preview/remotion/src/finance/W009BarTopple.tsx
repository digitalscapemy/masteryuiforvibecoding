import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Isometrik: sebelas bar carta di atas pelantar rebah berturutan seperti domino, kemudian ditegakkan semula. */
type V = [number, number, number];
const N = 11, GAP = 118, BW = 46, BD = 150;
const HT = [470, 430, 450, 380, 400, 330, 350, 280, 300, 230, 250];
const iso = ([x, y, z]: V) => `${(930 + (x - y) * 0.866 * 0.98).toFixed(1)},${(560 + (x + y) * 0.5 * 0.98 - z * 0.98).toFixed(1)}`;
const ease = (u: number) => u * u * u * (u * (u * 6 - 15) + 10), cl = (u: number) => Math.max(0, Math.min(1, u));
const shade = (c: number[], k: number) => `rgb(${c.map((v) => Math.round(Math.min(255, v * k))).join(',')})`;
export const W009BarTopple: React.FC = () => {
  const t = useT();
  const bars = HT.map((h, i) => {
    const fall = cl((t - 0.08 - i * 0.026) / 0.09), up = ease(cl((t - 0.56 - (N - 1 - i) * 0.026) / 0.12));
    const max = i === N - 1 ? 90 : 90 - Math.asin(Math.min(1, (GAP - BW) / Math.min(h, 300)) * 0.62) * 57.3 * 0.62 - 10;
    const bounce = fall >= 1 ? 0 : 0, a = ((max * fall * fall + bounce) * (1 - up) * Math.PI) / 180;
    const x0 = (i - (N - 1) / 2) * GAP, px = x0 + BW / 2;
    const q = (x: number, z: number): [number, number] => { const dx = x - BW / 2; return [px + dx * Math.cos(a) + z * Math.sin(a), -dx * Math.sin(a) + z * Math.cos(a)]; };
    const c = [q(-BW / 2, 0), q(BW / 2, 0), q(BW / 2, h), q(-BW / 2, h)];
    return {i, h, a, c, red: i > 1 ? cl((a * 57.3) / 40) : cl((a * 57.3) / 40), x0};
  });
  const plate = (s: number, z: number) => [[-820 - s, -250 - s, z], [800 + s, -250 - s, z], [800 + s, 250 + s, z], [-820 - s, 250 + s, z]] as V[];
  const P = plate(0, 0), Q = plate(0, -46);
  return (
    <AbsoluteFill style={{background: 'linear-gradient(160deg, #eef2f8 0%, #dbe3ef 55%, #c3cfe2 100%)'}}>
      <svg width={W} height={H}>
        <g transform="translate(120 190) scale(0.84)">
        <polygon points={plate(70, -150).map(iso).join(' ')} fill="#8fa2c2" opacity={0.35} />
        <polygon points={[P[3], P[2], Q[2], Q[3]].map(iso).join(' ')} fill="#b9c6dc" /><polygon points={[P[2], P[1], Q[1], Q[2]].map(iso).join(' ')} fill="#9fb0cc" />
        <polygon points={P.map(iso).join(' ')} fill="#fdfefe" />
        {Array.from({length: 13}, (_, i) => <line key={i} {...(() => { const [a, b] = iso([-780 + i * 130, -250, 0]).split(','), [c, d] = iso([-780 + i * 130, 250, 0]).split(','); return {x1: a, y1: b, x2: c, y2: d}; })()} stroke="#d5deec" strokeWidth={3} />)}
        {Array.from({length: 5}, (_, i) => <line key={i} {...(() => { const [a, b] = iso([-820, -200 + i * 100, 0]).split(','), [c, d] = iso([800, -200 + i * 100, 0]).split(','); return {x1: a, y1: b, x2: c, y2: d}; })()} stroke="#d5deec" strokeWidth={3} />)}
        {bars.map((b) => { const xs = b.c.map((p) => p[0]), zs = b.c.map((p) => p[1]), lx = Math.min(...xs), rx = Math.max(...xs), sh = Math.max(...zs) * 0.34; return <polygon key={b.i} points={([[lx, BD / 2, 0], [rx, BD / 2, 0], [rx + sh * 0.6, BD / 2 + sh, 0], [lx + sh * 0.6, BD / 2 + sh, 0], [lx, -BD / 2, 0]] as V[]).map(iso).join(' ')} fill="#5a6f97" opacity={0.16} />; })}
        {bars.map((b) => {
          const m = (k: number) => [[38, 226], [104, 62], [214, 56]].map(([p, q]) => p + (q - p) * k), base = m(b.red), f = (y: number) => b.c.map((p) => [p[0], y, p[1]] as V);
          const F = f(BD / 2), B = f(-BD / 2), top = [F[3], F[2], B[2], B[3]], right = [F[1], F[2], B[2], B[1]], left = [F[0], F[3], B[3], B[0]];
          const nTop = Math.cos(b.a), nR = Math.sin(b.a);
          return (
            <g key={b.i} strokeLinejoin="round" strokeWidth={2}>
              {b.a < 0.62 && <polygon points={right.map(iso).join(' ')} fill={shade(base, 0.62)} stroke={shade(base, 0.62)} />}
              {b.a > 0.6 && <polygon points={left.map(iso).join(' ')} fill={shade(base, 1.0 + 0.28 * nR)} stroke={shade(base, 1.1)} />}
              <polygon points={top.map(iso).join(' ')} fill={shade(base, 1.15 + 0.35 * nTop - 0.55 * nR)} stroke={shade(base, 1.2)} />
              <polygon points={F.map(iso).join(' ')} fill={shade(base, 0.86)} stroke={shade(base, 0.9)} />
              <polygon points={F.map((p, k) => iso([p[0] * 0.86 + (F[0][0] + F[2][0]) * 0.07, p[1], p[2] * 0.96 + (F[0][2] + F[2][2]) * 0.02])).join(' ')} fill="none" stroke="#fff" strokeOpacity={0.22} strokeWidth={3} />
            </g>
          );
        })}
        </g>
        {[0, 1, 2].map((i) => <g key={i} transform={`translate(${1330 + i * 170} ${150 + i * 98 + 12 * wave(t, 2, i * 0.2)})`} opacity={0.9}><path d="M-34 -14L0 18L34 -14V8L0 40L-34 8Z" fill={['#f7b3ae', '#f07f79', '#e2473f'][i]} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
