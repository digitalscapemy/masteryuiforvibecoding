import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Meja taktik: hologram bandar berputar penuh, gelombang imbasan menaikkan blok, zon ambar ditanda. */
const CX = 960, CY = 690, N = 9;
const B = (() => { const r = mulberry32(17), o: {x: number; y: number; w: number; h: number; hot: boolean; p: number}[] = []; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const x = i - 4, y = j - 4, d = Math.hypot(x, y); if (d > 4.4 || r() < 0.13) continue; o.push({x, y, w: 0.28 + r() * 0.14, h: 0.35 + (1 - d / 5.4) ** 1.5 * (1.4 + r() * 2.6), hot: (i === 6 && j === 3) || (i === 2 && j === 6), p: r()}); } return o; })();
export const Y409HoloTable: React.FC = () => {
  const t = useT(), a = TAU * t, U = 88, c = Math.cos(a), s = Math.sin(a);
  const P = (x: number, y: number, z: number): [number, number] => [CX + (x * c - y * s) * U, CY + (x * s + y * c) * U * 0.42 - z * U];
  const L = (p: [number, number][]) => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + 'Z';
  const sorted = [...B].sort((m, n) => m.x * s + m.y * c - (n.x * s + n.y * c)), ring = ((t * 3) % 1) * 6.4;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#04080e'}}>
      <defs>
        <radialGradient id="bg" cx="0.5" cy="0.62" r="0.75"><stop offset="0" stopColor="#0d3a4c" /><stop offset="0.45" stopColor="#081c2a" /><stop offset="1" stopColor="#03060b" /></radialGradient>
        <linearGradient id="beam" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#42e8ff" stopOpacity="0.42" /><stop offset="1" stopColor="#42e8ff" stopOpacity="0" /></linearGradient>
        <linearGradient id="fc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8df6ff" stopOpacity="0.6" /><stop offset="1" stopColor="#1fa9c9" stopOpacity="0.1" /></linearGradient>
        <linearGradient id="fh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd08a" stopOpacity="0.85" /><stop offset="1" stopColor="#ff7a2a" stopOpacity="0.2" /></linearGradient>
        <linearGradient id="rim" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#0b1620" /><stop offset="0.3" stopColor="#35566a" /><stop offset="0.5" stopColor="#7fb4c6" /><stop offset="0.7" stopColor="#2b4759" /><stop offset="1" stopColor="#080f17" /></linearGradient>
        <radialGradient id="top"><stop offset="0" stopColor="#1f8ca8" stopOpacity="0.7" /><stop offset="0.75" stopColor="#0b3242" stopOpacity="0.95" /><stop offset="1" stopColor="#06141d" /></radialGradient>
        <radialGradient id="fl"><stop offset="0" stopColor="#2fc3e0" stopOpacity="0.35" /><stop offset="1" stopColor="#2fc3e0" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {/* panel dinding belakang */}
      {Array.from({length: 9}, (_, i) => <g key={i}><path d={`M${40 + i * 215} 90H${215 + i * 215}V430H${40 + i * 215}Z`} fill="#0a1a26" stroke="#1a4152" strokeWidth={3} /><path d={`M${60 + i * 215} 404H${195 + i * 215}`} stroke="#2fb8d2" strokeWidth={4} opacity={0.35 + 0.3 * wave(t, 2, i * 0.17)} /></g>)}
      <ellipse cx={CX} cy={1000} rx={900} ry={130} fill="url(#fl)" />
      {/* badan meja */}
      <path d={`M${CX - 250} 830H${CX + 250}L${CX + 330} 1080H${CX - 330}Z`} fill="url(#rim)" /><path d={`M${CX - 120} 850V1080M${CX + 120} 850V1080`} stroke="#42e8ff" strokeWidth={5} opacity={0.5} />
      <path d={`M${CX - 540} ${CY + 20}A540 227 0 0 0 ${CX + 540} ${CY + 20}V${CY + 62}A540 227 0 0 1 ${CX - 540} ${CY + 62}Z`} fill="url(#rim)" />
      <ellipse cx={CX} cy={CY + 20} rx={540} ry={227} fill="#0c1d28" stroke="#7fb4c6" strokeWidth={4} /><ellipse cx={CX} cy={CY + 8} rx={478} ry={201} fill="url(#top)" stroke="#42e8ff" strokeWidth={4} />
      {Array.from({length: 48}, (_, i) => { const q = (i / 48) * TAU + a, k = i % 4 === 0; return <path key={i} d={`M${CX + 490 * Math.cos(q)} ${CY + 14 + 206 * Math.sin(q)}L${CX + (k ? 522 : 508) * Math.cos(q)} ${CY + 14 + (k ? 219 : 213) * Math.sin(q)}`} stroke="#8df6ff" strokeWidth={k ? 5 : 3} opacity={0.75} />; })}
      <path d={`M${CX - 478} ${CY + 8}L${CX - 620} 130H${CX + 620}L${CX + 478} ${CY + 8}A478 201 0 0 1 ${CX - 478} ${CY + 8}Z`} fill="url(#beam)" opacity={0.6 + 0.06 * wave(t, 9)} />
      {/* grid hologram */}
      {Array.from({length: 10}, (_, i) => { const q = i - 4.5, m = Math.sqrt(Math.max(0, 25 - q * q)); return <path key={i} d={`M${P(q, -m, 0)}L${P(q, m, 0)}M${P(-m, q, 0)}L${P(m, q, 0)}`} stroke="#42e8ff" strokeWidth={2} opacity={0.4} />; })}
      <ellipse cx={CX} cy={CY} rx={ring * U} ry={ring * U * 0.42} stroke="#c9fcff" strokeWidth={6} fill="none" opacity={Math.max(0, 1 - ring / 5.4) * 0.9} />
      {sorted.map((b, i) => {
        const d = Math.hypot(b.x, b.y), k = Math.exp(-(((ring - d) / 0.6) ** 2)), h = b.h * (1 + 0.22 * k) + 0.06 * wave(t, 2, b.p), w = b.w;
        const cor = [[-w, -w], [w, -w], [w, w], [-w, w]].map(([x, y]) => [b.x + x, b.y + y]), dep = cor.map(([x, y]) => x * s + y * c), f = b.hot ? 'url(#fh)' : 'url(#fc)', st = b.hot ? '#ffc27a' : '#9df8ff', far = Math.min(...dep);
        return <g key={i} strokeLinejoin="round">{[0, 1, 2, 3].map((e) => { const n = (e + 1) % 4; if (Math.min(dep[e], dep[n]) <= far + 1e-6 && Math.max(dep[e], dep[n]) < Math.max(...dep) - 1e-6) return null; return <path key={e} d={L([P(cor[e][0], cor[e][1], h), P(cor[n][0], cor[n][1], h), P(cor[n][0], cor[n][1], 0), P(cor[e][0], cor[e][1], 0)])} fill={f} stroke={st} strokeOpacity={0.6} strokeWidth={2} />; })}
          <path d={L(cor.map(([x, y]) => P(x, y, h)))} fill={st} fillOpacity={0.4 + 0.5 * k} stroke={st} strokeWidth={2.4} />
          {[0.3, 0.55, 0.8].map((q) => q * h > 0.35 && <path key={q} d={L(cor.map(([x, y]) => P(x, y, h * q)))} fill="none" stroke={st} strokeOpacity={0.28} strokeWidth={1.5} />)}
          {b.hot && (() => { const p = P(b.x, b.y, h + 0.9 + 0.12 * wave(t, 4)); return <g><path d={`M${P(b.x, b.y, h)}L${p}`} stroke="#ffc27a" strokeWidth={3} /><path d={`M${p[0]} ${p[1] - 34}L${p[0] + 24} ${p[1] - 10}L${p[0]} ${p[1] + 14}L${p[0] - 24} ${p[1] - 10}Z`} fill="#ff8a34" stroke="#ffe3b8" strokeWidth={4} /><circle cx={p[0]} cy={p[1] - 10} r={26 + 30 * ((t * 4) % 1)} stroke="#ffb066" strokeWidth={4} fill="none" opacity={1 - ((t * 4) % 1)} /></g>; })()}
        </g>;
      })}
      {Array.from({length: 24}, (_, i) => { const q = i * 2.4, e = (t * (1 + (i % 2)) + i / 24) % 1, R = 1 + (i % 5) * 0.8, p = P(R * Math.cos(q), R * Math.sin(q), e * 5.2); return <circle key={i} cx={p[0]} cy={p[1]} r={3.4} fill="#c9fcff" opacity={Math.sin(Math.PI * e) * 0.9} />; })}
    </svg>
  );
};
