import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Neon: urat daun menjari (betik) menyala, denyut tenaga mengalir dari tangkai ke setiap hujung. */
const r = mulberry32(443);
type V = {d: string; s: number; L: number; w: number; lv: number; end: [number, number]};
const VE: V[] = [];
const curve = (x: number, y: number, a: number, L: number, bend: number) => { const n = 14, p: [number, number][] = [[x, y]]; let ca = a; for (let i = 0; i < n; i++) { ca += bend / n; x += Math.cos(ca) * (L / n); y += Math.sin(ca) * (L / n); p.push([x, y]); } return {p, a: ca}; };
const put = (p: [number, number][], s: number, L: number, w: number, lv: number) => VE.push({d: 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L'), s, L, w, lv, end: p[p.length - 1]});
const LOBE = [-104, -70, -35, 0, 35, 70, 104].map((a, i) => ({a: (a - 90) * Math.PI / 180, L: [300, 400, 470, 520, 470, 400, 300][i], b: a * 0.0035}));
const OUT: string[] = [];
LOBE.forEach((l) => {
  const {p} = curve(0, 0, l.a, l.L, l.b); put(p, 220, l.L, 7, 0);
  // garis luar lobus bergerigi
  const side = (d: number) => p.map((q, i) => { const u = i / 14, m = p[Math.min(14, i + 1)], o = p[Math.max(0, i - 1)], n = Math.hypot(m[0] - o[0], m[1] - o[1]), w = l.L * 0.21 * Math.sin(Math.PI * Math.min(1, 0.16 + 0.84 * u) ** 0.95) * (1 + (i % 3 === 2 ? 0.34 : -0.1)) * (u > 0.99 ? 0 : 1); return `${(q[0] - ((m[1] - o[1]) / n) * w * d).toFixed(1)} ${(q[1] + ((m[0] - o[0]) / n) * w * d).toFixed(1)}`; });
  OUT.push('M' + side(1).slice(2).join('L') + 'L' + side(-1).slice(2).reverse().join('L'));
  for (let i = 3; i < 13; i += 1) for (const d of [-1, 1]) { const q = p[i], u = i / 14, dir = Math.atan2(p[i + 1][1] - q[1], p[i + 1][0] - q[0]), L2 = l.L * 0.25 * Math.sin(Math.PI * Math.min(1, u * 0.9 + 0.1)) * (0.8 + r() * 0.35), c = curve(q[0], q[1], dir + d * 0.95, L2, -d * 0.55); put(c.p, 220 + l.L * u, L2, 3.4, 1); for (const k of [5, 9]) for (const e of [-1, 1]) { const z = c.p[k], c2 = curve(z[0], z[1], Math.atan2(c.p[k + 1][1] - z[1], c.p[k + 1][0] - z[0]) + e * 0.9, L2 * 0.3, -e * 0.5); put(c2.p, 220 + l.L * u + L2 * (k / 14), L2 * 0.3, 1.8, 2); } }
});
{ const c = curve(-150, 470, -1.15, 490, -0.55); void c; VE.push({d: 'M-120 560C-90 400 -20 240 0 0', s: -360, L: 580, w: 10, lv: 0, end: [0, 0]}); }
const PER = 420; // jarak denyut
const motes = Array.from({length: 80}, () => ({x: r() * W, y: r() * H, s: 1 + r() * 3.4, p: r(), k: 1 + Math.floor(r() * 2), c: r() > 0.5}));

export const F443VeinNeon: React.FC = () => {
  const t = useT(), K = 5;
  const col = ['#38f0ff', '#7c8bff', '#ff5fd6'];
  return (
    <AbsoluteFill style={{background: '#060614'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.66" cy="0.48" r="0.75"><stop offset="0" stopColor="#1d1450" /><stop offset="0.5" stopColor="#0d0a2a" /><stop offset="1" stopColor="#05050f" /></radialGradient>
          <radialGradient id="gw"><stop offset="0" stopColor="#4adfff" stopOpacity="0.38" /><stop offset="0.5" stopColor="#8b5cff" stopOpacity="0.16" /><stop offset="1" stopColor="#8b5cff" stopOpacity="0" /></radialGradient>
          <radialGradient id="tp"><stop offset="0" stopColor="#fff" /><stop offset="0.3" stopColor="#ff8fe4" stopOpacity="0.8" /><stop offset="1" stopColor="#ff4fd0" stopOpacity="0" /></radialGradient>
          <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#38f0ff" stopOpacity="0" /><stop offset="1" stopColor="#38f0ff" stopOpacity="0.14" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 13}, (_, i) => <path key={i} d={`M${960 + (i - 6) * 90} 860L${960 + (i - 6) * 420} 1090`} stroke="#6a5cff" strokeOpacity={0.2} strokeWidth={2} />)}{Array.from({length: 6}, (_, i) => { const u = (i + t * 2) / 6 % 1; return <path key={i} d={`M0 ${860 + 230 * u * u}H1920`} stroke="#6a5cff" strokeOpacity={0.3 * u} strokeWidth={2} />; })}<rect y={760} width={W} height={320} fill="url(#fl)" />
        {motes.map((m, i) => <circle key={i} cx={m.x + 30 * wave(t, 1, m.p)} cy={m.y + 24 * wave(t, 1, m.p + 0.25)} r={m.s} fill={m.c ? '#7feaff' : '#ff8fe4'} opacity={0.35 + 0.3 * wave(t, m.k, m.p)} />)}
        <ellipse cx={1300} cy={480} rx={700} ry={620} fill="url(#gw)" opacity={0.85 + 0.15 * wave(t, K)} />
        <g transform={`translate(1300 560) rotate(${2.4 * wave(t, 1)})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
          {OUT.map((d, i) => <g key={i}><path d={d} fill="#38f0ff" fillOpacity={0.045} stroke="#38f0ff" strokeOpacity={0.12} strokeWidth={26} /><path d={d} stroke="#2bc8ff" strokeOpacity={0.35} strokeWidth={9} /><path d={d} stroke="#c9fbff" strokeWidth={3.4} /></g>)}
          {VE.map((v, i) => <path key={i} d={v.d} stroke={col[v.lv]} strokeOpacity={[0.4, 0.36, 0.34][v.lv]} strokeWidth={v.w * 0.8} />)}
          {VE.map((v, i) => { const off = -(t * K * PER - v.s); return <g key={i} strokeDasharray={`${PER * 0.36} ${PER * 0.64}`} strokeDashoffset={off}>{v.lv < 2 && <path d={v.d} stroke={col[v.lv]} strokeOpacity={0.22} strokeWidth={v.w * 4.6} />}<path d={v.d} stroke={col[v.lv]} strokeWidth={v.w * 1.5} /><path d={v.d} stroke="#ffffff" strokeWidth={v.w * 0.62} /></g>; })}
          {VE.filter((v) => v.lv < 2 && v.L < 560).map((v, i) => { const u = ((((t * K * PER - v.s - v.L) / PER) % 1) + 1) % 1, b = u < 0.36 ? Math.sin((u / 0.36) * Math.PI) : 0; return b > 0.03 ? <circle key={i} cx={v.end[0]} cy={v.end[1]} r={(v.lv ? 15 : 36) * b} fill="url(#tp)" /> : null; })}
          <circle r={16 + 5 * wave(t, K)} fill="#38f0ff" fillOpacity={0.3} stroke="none" /><circle r={9} fill="#fff" stroke="none" />
        </g>
      </svg>
    </AbsoluteFill>
  );
  void TAU;
};
