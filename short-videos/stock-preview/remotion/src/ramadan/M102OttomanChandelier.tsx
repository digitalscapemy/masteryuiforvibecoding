import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Mendongak ke kubah Uthmaniyah: candelier tiga gelang berputar tepat dua langkah lampu, api kaca berkelip. */
const TILT = 0.62, F = 980, CX = 1130, CY = 430;
const proj = (x: number, y: number, z: number) => { // z = ketinggian atas kamera
  const yy = y * Math.cos(TILT) - z * Math.sin(TILT) * -1 * 0 - y * 0, d = z * Math.cos(TILT) - y * Math.sin(TILT), v = z * Math.sin(TILT) + yy;
  return {x: CX + (x * F) / d, y: CY + 640 - (v * F) / d, k: F / d};
};
const DZ = 900, DR = 620; // kubah: pangkal z=900
const dp = (a: number, e: number, r = DR) => proj(Math.cos(a) * Math.cos(e) * r, Math.sin(a) * Math.cos(e) * r, DZ + Math.sin(e) * r * 0.8);
const poly = (ps: {x: number; y: number}[]) => 'M' + ps.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join('L') + 'Z';
const N = 24;
const EL = [0, 0.16, 0.42, 0.66, 0.9, 1.14, 1.36];
const PANELS = EL.slice(0, -1).flatMap((e, r) => Array.from({length: N}, (_, i) => {
  const a = (i / N) * TAU, b = ((i + 1) / N) * TAU, m = (a + b) / 2, e2 = EL[r + 1];
  const l = 0.5 + 0.5 * Math.cos(m - 2.4);
  return {r, i, d: poly([dp(a, e), dp((a + b) / 2, e), dp(b, e), dp(b, e2), dp(m, e2), dp(a, e2)]), l,
    motif: poly([dp(m, e + 0.03), dp(m + 0.09, (e + e2) / 2), dp(m, e2 - 0.03), dp(m - 0.09, (e + e2) / 2)]), dot: dp(m, (e + e2) / 2), w1: dp(m - 0.075, e + 0.02), w2: dp(m + 0.075, e + 0.02), w3: dp(m + 0.075, e + 0.1), w4: dp(m - 0.075, e + 0.1), top: dp(m, e + 0.155)};
}));
const DRUM = Array.from({length: N}, (_, i) => { // dinding bawah kubah
  const a = (i / N) * TAU, b = ((i + 1) / N) * TAU, p = (q: number, z: number) => proj(Math.cos(q) * DR, Math.sin(q) * DR, z), m = (a + b) / 2;
  return {d: poly([p(a, DZ), p(b, DZ), p(b, 620), p(a, 620)]), l: 0.5 + 0.5 * Math.cos(m - 2.4), arch: poly([p(m - 0.09, 640), p(m - 0.09, 790), p(m - 0.06, 830), p(m, 856), p(m + 0.06, 830), p(m + 0.09, 790), p(m + 0.09, 640)])};
});
const RINGS = [{r: 330, z: 470, n: 36}, {r: 225, z: 530, n: 24}, {r: 120, z: 590, n: 12}];
const HUB = proj(0, 0, DZ + DR * 0.8);

export const M102OttomanChandelier: React.FC = () => {
  const t = useT();
  const ring = (r: number, z: number) => poly(Array.from({length: 96}, (_, i) => proj(Math.cos((i / 96) * TAU) * r, Math.sin((i / 96) * TAU) * r, z)));
  return (
    <AbsoluteFill style={{background: '#071226'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="lg"><stop offset="0" stopColor="#fff7d8" /><stop offset="0.12" stopColor="#ffdf8c" stopOpacity="0.9" /><stop offset="0.4" stopColor="#ffb347" stopOpacity="0.28" /><stop offset="1" stopColor="#ff9a2e" stopOpacity="0" /></radialGradient>
          <radialGradient id="warm"><stop offset="0" stopColor="#ffbe5e" stopOpacity="0.55" /><stop offset="0.5" stopColor="#e88a2c" stopOpacity="0.18" /><stop offset="1" stopColor="#e88a2c" stopOpacity="0" /></radialGradient>
          <linearGradient id="left" x1="0" y1="0" x2="1" y2="0.25"><stop offset="0" stopColor="#050d1d" stopOpacity="0.94" /><stop offset="0.36" stopColor="#050d1d" stopOpacity="0.72" /><stop offset="0.6" stopColor="#050d1d" stopOpacity="0" /></linearGradient>
          <linearGradient id="win" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9f2ff" /><stop offset="1" stopColor="#6fb0dc" /></linearGradient>
        </defs>
        {DRUM.map((p, i) => <g key={i}><path d={p.d} fill={`hsl(212 48% ${9 + p.l * 13}%)`} stroke="#b98a3c" strokeOpacity={0.5} strokeWidth={2} /><path d={p.arch} fill={`hsl(206 60% ${13 + p.l * 20}%)`} stroke="#d2a14c" strokeWidth={3} /></g>)}
        {PANELS.map((p, k) => p.r === 0
          ? <path key={k} d={p.d} fill={p.i % 2 ? '#a5732a' : '#c08d3a'} stroke="#f0cd7f" strokeWidth={1.5} />
          : <g key={k}>
            <path d={p.d} fill={`hsl(${p.r % 2 ? 216 : 200} 58% ${11 + p.l * 17 + p.r}%)`} stroke="#d8aa55" strokeOpacity={0.75} strokeWidth={2} />
            {p.r === 1 ? <><path d={poly([p.w1, p.w2, p.w3, p.top, p.w4])} fill="url(#win)" opacity={0.72 + 0.28 * wave(t, 1, -p.i / N)} stroke="#f2d38b" strokeWidth={3} /></>
              : <><path d={p.motif} fill={p.r % 2 ? '#c4513f' : '#e8dcc0'} opacity={0.85} stroke="#f2d38b" strokeWidth={1.6} /><circle cx={p.dot.x} cy={p.dot.y} r={5} fill="#f0c867" /></>}
          </g>)}
        <circle cx={HUB.x} cy={HUB.y} r={52} fill="#122f5e" stroke="#e9bd63" strokeWidth={5} />
        {Array.from({length: 12}, (_, i) => <path key={i} d="M0 -8Q12 -28 0 -46Q-12 -28 0 -8" fill="#e9bd63" transform={`translate(${HUB.x} ${HUB.y}) rotate(${i * 30})`} />)}
        <ellipse cx={proj(0, 0, 520).x} cy={proj(0, 0, 520).y} rx={860} ry={620} fill="url(#warm)" />
        {[...RINGS].reverse().map((R, ri) => {
          const rot = (t * 2 * TAU) / 12 * (ri % 2 ? -1 : 1);
          const items = Array.from({length: R.n}, (_, i) => { const a = (i / R.n) * TAU + rot; return {i, a, ...proj(Math.cos(a) * R.r, Math.sin(a) * R.r, R.z), low: proj(Math.cos(a) * R.r, Math.sin(a) * R.r, R.z - 34), up: proj(Math.cos(a) * R.r * 0.12, Math.sin(a) * R.r * 0.12, DZ + 100)}; }).sort((p, q) => q.y - p.y || 0);
          return (
            <g key={ri}>
              {items.filter((p) => p.i % (R.n / 12) === 0).map((p) => <path key={p.i} d={`M${p.x} ${p.y}L${p.up.x} ${p.up.y}`} stroke="#d9b56a" strokeWidth={1.8} opacity={0.75} />)}
              <path d={ring(R.r, R.z)} fill="none" stroke="#4a2c0c" strokeWidth={17} /><path d={ring(R.r, R.z)} fill="none" stroke="#c98f35" strokeWidth={10} /><path d={ring(R.r - 4, R.z)} fill="none" stroke="#ffe3a0" strokeWidth={2.4} />
              {items.map((p) => {
                const fl = 0.86 + 0.14 * wave(t, 6 + (p.i % 2) * 3, (p.i % 2) * 0.33), s = p.low.k / 1.7;
                return (
                  <g key={p.i} transform={`translate(${p.low.x} ${p.low.y}) scale(${s})`}>
                    <path d={`M0 0L${(p.x - p.low.x) / s} ${(p.y - p.low.y) / s}`} stroke="#8a5c1f" strokeWidth={3} />
                    <circle r={62 * fl} fill="url(#lg)" />
                    <path d="M-15 -10C-19 8 -9 21 0 24C9 21 19 8 15 -10Z" fill="#ffe9b4" fillOpacity={0.55} stroke="#fff3cf" strokeWidth={2} /><ellipse cy={-10} rx={15} ry={5} fill="#fff6da" opacity={0.7} />
                    <path d={`M-5 6Q${-6 + 2 * wave(t, 8, (p.i % 2) / 2)} -8 0 ${-19 * fl}Q7 -7 5 6Q0 11 -5 6`} fill="#fffdf0" />
                  </g>
                );
              })}
            </g>
          );
        })}
        <rect width={W} height={H} fill="url(#left)" />
      </svg>
    </AbsoluteFill>
  );
};
