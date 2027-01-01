import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const pa = (p: number[][], z = 'Z') => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + z;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
/** Low-poly: kolam berlapik di lembah; paras naik turun menyingkap lapik, facet air berkilau. */
const r = mulberry32(44), CX = 800, CY = 600;
const GX = 17, GY = 10, V = R((GX + 1) * (GY + 1), (n) => { const i = n % (GX + 1), j = Math.floor(n / (GX + 1)); return [(i / GX) * 2060 - 70 + (r() - 0.5) * 76, (j / GY) * 1180 - 50 + (r() - 0.5) * 70, r()]; });
const T = R(GX * GY * 2, (n) => { const c = Math.floor(n / 2), i = c % GX, j = Math.floor(c / GX), a = j * (GX + 1) + i; return n % 2 ? [a, a + 1, a + GX + 2] : [a, a + GX + 2, a + GX + 1]; });
const SHP = R(10, (i) => { const a = (i / 10) * TAU + 0.2; return [Math.cos(a) * (1 + 0.12 * Math.sin(i * 2.2)), Math.sin(a) * (1 + 0.1 * Math.cos(i * 1.7))]; });
const ring = (k: number, dy = 0) => SHP.map((p) => [CX + p[0] * 560 * k, CY + p[1] * 330 * k + dy]);
const TR = R(54, () => ({x: r() * W, y: 60 + r() * 1000, s: 0.7 + r() * 0.6, p: r()})).filter((p) => Math.hypot((p.x - CX) / 760, (p.y - CY) / 480) > 1 && !(p.x > 1340 && p.y > 100 && p.y < 560)).sort((a, b) => a.y - b.y);
const col = (h: number, s: number, l: number) => `hsl(${h} ${s}% ${l}%)`;
export const G0610PondLiner: React.FC = () => {
  const t = useT();
  const k = 0.74 + 0.11 * wave(t, 1), w = ring(k, (1 - k) * 120), o = ring(1), b = ring(1.13, -6);
  return (
    <Sv bg="#9aa85a">
      {T.map((q, i) => { const [a, b2, c] = q.map((v) => V[v]), l = 38 + 15 * Math.sin(a[0] / 300 + a[1] / 210) + 9 * (a[2] - 0.5) + (b2[1] - c[1]) * 0.06; return <path key={i} d={pa([a, b2, c])} fill={col(72 + 14 * a[2], 38, l)} stroke={col(72 + 14 * a[2], 38, l)} strokeWidth={1.5} />; })}
      <path d={pa(ring(1.2, 26))} fill="#3c4a22" opacity={0.35} />
      {b.map((p, i) => { const n = (i + 1) % 10; return <path key={i} d={pa([p, b[n], o[n], o[i]])} fill={col(38, 42, 52 + 14 * Math.sin(i * 0.63 - 1.2))} />; })}
      {o.map((p, i) => { const n = (i + 1) % 10, l = 24 + 12 * Math.sin(i * 0.63 + 1.9); return <g key={i}><path d={pa([p, o[n], w[n]])} fill={col(210, 16, l)} /><path d={pa([p, w[n], w[i]])} fill={col(210, 16, l + 5)} /><path d={`M${p}L${w[i]}`} stroke="#8fa0b0" strokeWidth={2.4} opacity={0.6} /></g>; })}
      <clipPath id="w"><path d={pa(w)} /></clipPath><path d={pa(w)} fill="#1f84ac" />
      <g clipPath="url(#w)">{R(13 * 9 * 2, (n) => { const c = Math.floor(n / 2), i = c % 13, j = Math.floor(c / 13), g = (a: number, e: number) => [180 + a * 100 + (e % 2) * 50 + 12 * wave(t, 1, a * 0.13 + e * 0.21), 200 + e * 92 + 10 * wave(t, 1, a * 0.3 + e * 0.17)], p = n % 2 ? [g(i, j), g(i + 1, j), g(i + 1, j + 1)] : [g(i, j), g(i + 1, j + 1), g(i, j + 1)], l = 46 + 14 * Math.sin(TAU * (2 * t + i * 0.16 + j * 0.27 + (n % 2) * 0.3)); return <path key={n} d={pa(p)} fill={col(196, 66, l)} stroke={col(196, 66, l)} strokeWidth={1.4} />; })}
        {[[560, 470, 1], [960, 690, 1.25]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + 60 * wave(t, 1, i * 0.4)} ${y}) scale(${s})`} fill="#ffffff" opacity={0.42}><path d="M-130 20L-90 -24L-30 -40L30 -30L90 -36L140 6L90 30L-60 36Z" /><path d="M-90 -24L-30 -40L-20 10Z" opacity={0.6} /></g>)}</g>
      <path d={pa(w)} fill="none" stroke="#d8f6ff" strokeWidth={6} opacity={0.85} />
      {/* paip masuk mencurah */}
      <path d="M1420 330L1260 430" stroke="#5a4a30" strokeWidth={40} opacity={0.3} transform="translate(10 18)" /><path d="M1440 316L1256 430" stroke="#e7ecec" strokeWidth={34} /><path d="M1436 308L1252 422" stroke="#fff" strokeWidth={9} /><ellipse cx={1256} cy={430} rx={15} ry={20} fill="#39454c" />
      {(() => { const y1 = 560 + (0.74 - k) * 120; return <g>{R(6, (i) => <path key={i} d={`M${1250 - i * 2} ${424 + i * 3}Q${1190 - i * 6} 440 ${1176 - i * 8} ${y1}`} stroke={i % 2 ? '#bfeeff' : '#5fc3e6'} strokeWidth={9} fill="none" strokeDasharray="36 12" strokeDashoffset={-t * 48 * (16 + i)} />)}{[0, 1, 2].map((i) => { const u = fr(t * 4 + i / 3); return <path key={i} d={pa(R(7, (q) => [1160 + Math.cos((q / 7) * TAU) * (20 + 110 * u), y1 + Math.sin((q / 7) * TAU) * (9 + 46 * u)]))} fill="none" stroke="#fff" strokeWidth={5} opacity={1 - u} />; })}</g>; })()}
      {TR.map((p, i) => <g key={i} transform={`translate(${p.x} ${p.y}) scale(${p.s})`}><path d="M-10 8L60 30L84 14L30 -4Z" fill="#33401c" opacity={0.35} /><path d="M-6 10V-20H6V10Z" fill="#6b4a2c" /><g transform={`skewX(${2.4 * wave(t, 2, p.p)})`}><path d="M-38 -14L-20 -60L8 -72L0 -10Z" fill="#8fa84a" /><path d="M8 -72L36 -46L40 -14L0 -10Z" fill="#5f7a34" /><path d="M-20 -60L8 -72L6 -40Z" fill="#b2c765" /></g></g>)}
    </Sv>
  );
};
