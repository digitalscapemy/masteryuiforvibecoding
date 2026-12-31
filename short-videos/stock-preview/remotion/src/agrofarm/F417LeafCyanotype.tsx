import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Cyanotype: daun putih atas biru Prusia, tisu reput meninggalkan renda urat lalu pulih semula. */
type P = [number, number];
const r = mulberry32(417);
const LEN = 860;
// lebar separuh daun ikut u (0 pangkal, 1 hujung)
const hw = (u: number) => 268 * Math.sin(Math.PI * Math.min(1, u) ** 0.78) ** 0.86 * (1 - 0.25 * u);
const inside = (x: number, y: number) => { const u = -y / LEN; return u > 0.004 && u < 0.996 && Math.abs(x) < hw(u); };
const OUT: P[] = []; for (let i = 0; i <= 80; i++) OUT.push([hw(i / 80), -LEN * (i / 80)]); for (let i = 80; i >= 0; i--) OUT.push([-hw(i / 80), -LEN * (i / 80)]);
const pth = (p: P[], z = true) => p.map((q, i) => `${i ? 'L' : 'M'}${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('') + (z ? 'Z' : '');
const sites: P[] = [];
for (let n = 0; sites.length < 620 && n < 40000; n++) { const p: P = [(r() - 0.5) * 560, -r() * LEN]; if (inside(p[0], p[1]) && !sites.some((s) => (s[0] - p[0]) ** 2 + (s[1] - p[1]) ** 2 < 19 ** 2)) sites.push(p); }
const vor = sites.map((a) => { let poly: P[] = [[a[0] - 60, a[1] - 60], [a[0] + 60, a[1] - 60], [a[0] + 60, a[1] + 60], [a[0] - 60, a[1] + 60]]; for (const b of sites) { const dx = b[0] - a[0], dy = b[1] - a[1]; if (b === a || dx * dx + dy * dy > 14400) continue; const mx = a[0] + dx / 2, my = a[1] + dy / 2, f = (p: P) => (p[0] - mx) * dx + (p[1] - my) * dy, o: P[] = []; poly.forEach((p, i) => { const q = poly[(i + 1) % poly.length], u = f(p), v = f(q); if (u <= 0) o.push(p); if (u < 0 !== v < 0) { const m = u / (u - v); o.push([p[0] + (q[0] - p[0]) * m, p[1] + (q[1] - p[1]) * m]); } }); poly = o; } return {d: pth(poly), s: a, n: r(), k: r()}; });
const LACE = vor.map((v) => v.d).join('');
const sec = Array.from({length: 22}, (_, i) => { const u = 0.07 + Math.floor(i / 2) * 0.077 + (i % 2) * 0.03, d = i % 2 ? 1 : -1, y = -LEN * u, e = Math.min(0.985, u + 0.17), ex = d * hw(e) * 0.96, ey = -LEN * e; return {d: `M0 ${y}C${ex * 0.45} ${y - 22} ${ex * 0.85} ${ey + 60} ${ex} ${ey}`, w: 7 - i * 0.18, ex, ey, y, dd: d, u}; });
const ter = sec.flatMap((s) => Array.from({length: 7}, (_, j) => { const m = 0.18 + j * 0.115, x = s.ex * (m * 0.95), y = s.y + (s.ey - s.y) * m ** 1.5 - 8; return `M${x} ${y}q${s.dd * 8} -26 ${s.dd * -4} -${46 - j * 3}M${x} ${y}q${s.dd * 14} 14 ${s.dd * 10} 34`; })).join('');
const brush = Array.from({length: 64}, (_, i) => ({y: 6 + i * 17, a: 58 + 26 * Math.sin(i * 0.31) + r() * 34, b: 62 + 26 * Math.sin(i * 0.23 + 2) + r() * 34, w: 26 + r() * 14}));
const sp = Array.from({length: 240}, () => [r() * W, r() * H, 0.6 + r() * 2.2, r()]);
const ferns = [{x: 1840, y: 1060, a: -22, s: 1.0}, {x: 700, y: 1100, a: 12, s: 0.62}];

export const F417LeafCyanotype: React.FC = () => {
  const t = useT();
  // sapuan reput pepenjuru: naik kemudian pulih
  const front = 1.5 * (0.5 - 0.5 * Math.cos(Math.PI * 2 * t)) - 0.2;
  const sm = (x: number) => { const q = Math.max(0, Math.min(1, x)); return q * q * (3 - 2 * q); };
  return (
    <AbsoluteFill style={{background: '#efeee2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bl" cx="0.6" cy="0.45" r="0.8"><stop offset="0" stopColor="#1f5f9e" /><stop offset="0.5" stopColor="#134480" /><stop offset="1" stopColor="#0a2a58" /></radialGradient>
          <clipPath id="lf"><path d={pth(OUT)} /></clipPath>
          <linearGradient id="ts" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#bcd6ea" /></linearGradient>
          <mask id="br"><rect width={W} height={H} fill="#000" /><rect x={130} width={W - 270} height={H} fill="#fff" />{brush.map((b, i) => <path key={i} d={`M${b.a} ${b.y}Q960 ${b.y + 8} ${W - b.b} ${b.y - 3}`} stroke="#fff" strokeWidth={b.w} strokeLinecap="round" />)}</mask>
        </defs>
        <rect width={W} height={H} fill="#efeee2" />
        <g mask="url(#br)">
          <rect width={W} height={H} fill="url(#bl)" />
          {brush.map((b, i) => <path key={i} d={`M40 ${b.y + 7}Q900 ${b.y + 15} 1890 ${b.y + 4}`} stroke={i % 3 ? '#0a2a58' : '#4a8cc4'} strokeOpacity={0.14} strokeWidth={2 + (i % 4)} fill="none" />)}
          {ferns.map((f, k) => <g key={k} transform={`translate(${f.x} ${f.y}) rotate(${f.a + 2 * wave(t, 1, k * 0.4)}) scale(${f.s})`} fill="#8fb8dc" opacity={0.62}><path d="M-3 0Q14 -250 0 -520L4 -520Q22 -250 5 0Z" />{Array.from({length: 26}, (_, i) => [-1, 1].map((d) => { const l = 150 * Math.sin(Math.PI * (0.16 + 0.84 * (1 - i / 26)) ** 0.9 * 0.75) , y = -40 - i * 18.4; return <path key={`${i}${d}`} transform={`translate(${8 * Math.sin((-y / 520) * Math.PI)} ${y}) rotate(${d * (62 - i * 0.9) + d * 1.5 * wave(t, 2, i * 0.05)})`} d={`M-5 0Q-13 ${-l * 0.5} 0 ${-l}Q13 ${-l * 0.5} 5 0Z`} />; }))}</g>)}
          <g transform={`translate(1210 975) rotate(${14 + 1.6 * wave(t, 1)}) scale(1.02)`}>
            <path d="M-6 0C-10 50 -26 100 -58 138L-42 146C-12 106 4 56 7 0Z" fill="#f6fbff" />
            <path d={pth(OUT)} fill="#6fa3cf" opacity={0.34} />
            <g clipPath="url(#lf)">
              {vor.map((v, i) => { const q = (v.s[0] / 560 + 0.5) * 0.35 + (1 + v.s[1] / LEN) * 0.62 + (v.n - 0.5) * 0.34, e = 1 - sm((front - q) / 0.13); if (e < 0.01) return null; return <path key={i} d={v.d} fill="url(#ts)" opacity={0.9 * e * (0.82 + 0.18 * v.k)} transform={e > 0.98 ? undefined : `translate(${v.s[0] * (1 - e)} ${v.s[1] * (1 - e)}) scale(${e})`} />; })}
              <path d={LACE} fill="none" stroke="#d9ebf8" strokeWidth={2.1} />
              <path d={LACE} fill="none" stroke="#2a6aa8" strokeWidth={0.8} opacity={0.5} />
              <path d={ter} fill="none" stroke="#fff" strokeWidth={2.6} strokeLinecap="round" />
              {sec.map((s, i) => <g key={i}><path d={s.d} stroke="#2b67a3" strokeWidth={s.w + 4} strokeOpacity={0.4} fill="none" /><path d={s.d} stroke="#fff" strokeWidth={s.w} fill="none" strokeLinecap="round" /></g>)}
            </g>
            <path d={`M-8 0Q-3 ${-LEN * 0.5} -1 ${-LEN * 0.995}L1 ${-LEN * 0.995}Q5 ${-LEN * 0.5} 8 0Z`} fill="#fff" stroke="#2b67a3" strokeOpacity={0.4} strokeWidth={2} />
            <path d={pth(OUT)} fill="none" stroke="#fff" strokeWidth={4} />
          </g>
          {vor.map((v, i) => { if (i % 5) return null; const q = (v.s[0] / 560 + 0.5) * 0.35 + (1 + v.s[1] / LEN) * 0.62 + (v.n - 0.5) * 0.34, e = (front - q) / 0.9; if (e < 0.02 || e > 1) return null; const x = 1210 + v.s[0] * 0.97 - v.s[1] * 0.24, y = 975 + v.s[1] * 0.97 + v.s[0] * 0.24; return <path key={i} transform={`translate(${x + e * (150 + 160 * v.k) + 20 * Math.sin(e * 8 + i)} ${y - e * (70 + 90 * v.n) + e * e * 120}) rotate(${e * 300 * (v.k - 0.5) + v.n * 360}) scale(${Math.sin(Math.PI * e) ** 0.5})`} d="M-9 -4L2 -9L9 1L-1 8Z" fill="#dcecf8" opacity={0.75 * Math.sin(Math.PI * e)} />; })}
        </g>
        {sp.map((s, i) => <circle key={i} cx={s[0]} cy={s[1]} r={s[2]} fill={s[3] > 0.5 ? '#efeee2' : '#0a2a58'} opacity={0.3} />)}
      </svg>
    </AbsoluteFill>
  );
};
