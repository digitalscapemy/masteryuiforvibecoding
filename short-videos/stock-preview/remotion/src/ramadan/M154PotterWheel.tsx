import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tanah liat berputar di atas roda; profil bernafas dari mangkuk rendah ke pasu tinggi. */
const CX = 640, BASE = 800;
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const prof = (p: number, k: number) => {
  const bowl = 120 + 190 * Math.pow(p, 0.62);
  const vase = 125 + 125 * Math.sin(Math.PI * Math.min(1, p * 1.18) * 0.92) - 45 * p + 95 * Math.pow(Math.max(0, p - 0.8) / 0.2, 2) * 1.0;
  return mix(bowl, vase, k);
};
const DOT = (() => { const r = mulberry32(8); return Array.from({length: 60}, () => ({p: 0.04 + r() * 0.92, a: r() * TAU, s: 4 + r() * 11, d: r() > 0.5})); })();
const POTS = [[1130, 1.1, 0], [1270, 0.8, 1], [1400, 1.2, 2], [1560, 0.9, 0], [1700, 1.15, 1], [1830, 0.95, 2]];
const PP = ['M-40 0C-66 -40 -58 -96 -22 -116V-140H22V-116C58 -96 66 -40 40 0Z', 'M-34 0C-60 -26 -70 -60 -72 -84H72C70 -60 60 -26 34 0Z', 'M-30 0C-50 -50 -40 -90 -16 -110L-20 -168H20L16 -110C40 -90 50 -50 30 0Z'];

export const M154PotterWheel: React.FC = () => {
  const t = useT(), k = 0.5 - 0.5 * Math.cos(TAU * t), hgt = mix(230, 500, k), rot = t * TAU * 10;
  const N = 40, pts = Array.from({length: N + 1}, (_, i) => { const p = i / N; return [prof(p, k) + Math.sin(p * 46 + t * TAU * 3) * 2.2, BASE - p * hgt]; });
  const wob = (p: number) => Math.sin(rot + p * 2) * 2.5 * p;
  const body = 'M' + pts.map(([r, y], i) => `${(CX - r + wob(i / N)).toFixed(1)} ${y.toFixed(1)}`).join('L') + 'L' + [...pts].reverse().map(([r, y], i) => `${(CX + r + wob(1 - i / N)).toFixed(1)} ${y.toFixed(1)}`).join('L') + 'Z';
  const [rr, ry] = pts[N], e = 0.2;
  return (
    <AbsoluteFill style={{background: '#f0c9a0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.33" cy="0.4" r="0.9"><stop offset="0" stopColor="#ffe9cb" /><stop offset="0.5" stopColor="#f2c795" /><stop offset="1" stopColor="#cf8f5d" /></radialGradient>
          <linearGradient id="cl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#a34f2a" /><stop offset="0.16" stopColor="#d97f4e" /><stop offset="0.36" stopColor="#f6b184" /><stop offset="0.62" stopColor="#d0713f" /><stop offset="0.9" stopColor="#8a3c1e" /><stop offset="1" stopColor="#a9562f" /></linearGradient>
          <linearGradient id="in" x1="0" y1="0" x2="1" y2="0.3"><stop offset="0" stopColor="#5a2411" /><stop offset="1" stopColor="#b96339" /></linearGradient>
          <linearGradient id="wh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6c5d5a" /><stop offset="0.3" stopColor="#e9ddd2" /><stop offset="0.6" stopColor="#a4938c" /><stop offset="1" stopColor="#5a4a48" /></linearGradient>
          <linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8f6e60" /><stop offset="1" stopColor="#4a332c" /></linearGradient>
          <radialGradient id="sh"><stop offset="0.4" stopColor="#3a170a" stopOpacity="0.55" /><stop offset="1" stopColor="#3a170a" stopOpacity="0" /></radialGradient>
          <clipPath id="bd"><path d={body} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* rak pasu siap */}
        <g opacity={0.5}><rect x={1050} y={846} width={900} height={20} rx={8} fill="#a5623b" /><rect x={1050} y={866} width={900} height={8} fill="#7c4527" />{POTS.map(([x, s, i]) => <g key={x} transform={`translate(${x} 846) scale(${s * 0.92})`}><path d={PP[i]} fill="#c77b4c" /><path d={PP[i]} fill="#8d4a29" opacity={0.5} transform="translate(8 0) scale(0.8 1)" /><path d="M-26 -30C-34 -50 -30 -70 -24 -80" stroke="#ffd9b3" strokeWidth={8} fill="none" strokeLinecap="round" /></g>)}</g>
        <rect y={970} width={W} height={120} fill="#9c6644" /><rect y={970} width={W} height={9} fill="#d29b70" />
        <ellipse cx={CX + 40} cy={1010} rx={620} ry={46} fill="url(#sh)" />
        {/* roda */}
        <path d={`M${CX - 90} 880H${CX + 90}L${CX + 130} 1040H${CX - 130}Z`} fill="url(#tb)" />
        <path d={`M${CX - 420} ${BASE + 34}V${BASE + 66}A420 84 0 0 0 ${CX + 420} ${BASE + 66}V${BASE + 34}Z`} fill="url(#wh)" />
        <ellipse cx={CX} cy={BASE + 34} rx={420} ry={84} fill="#cfc0b5" /><ellipse cx={CX} cy={BASE + 34} rx={420} ry={84} fill="none" stroke="#fff5ea" strokeWidth={3} />
        {[380, 330, 280, 235].map((r) => <ellipse key={r} cx={CX} cy={BASE + 34} rx={r} ry={r * e} fill="none" stroke="#8b7a72" strokeWidth={2.5} opacity={0.6} />)}
        {Array.from({length: 16}, (_, i) => { const a = rot + (i / 16) * TAU, r = 210 + ((i * 53) % 170); return <ellipse key={i} cx={CX + Math.cos(a) * r} cy={BASE + 34 + Math.sin(a) * r * e} rx={16 + (i % 4) * 7} ry={5 + (i % 3) * 2} fill="#c9764a" />; })}
        <ellipse cx={CX} cy={BASE + 22} rx={prof(0, k) + 90} ry={34} fill="#5a2a14" opacity={0.35} />
        <ellipse cx={CX} cy={BASE + 8} rx={prof(0, k) + 26} ry={34} fill="#b05f37" />
        {/* badan */}
        <path d={body} fill="url(#cl)" stroke="#8a3c1e" strokeWidth={2} /><ellipse cx={CX} cy={BASE} rx={prof(0, k)} ry={prof(0, k) * e} fill="#8a3c1e" clipPath="url(#bd)" opacity={0.25} />
        <g clipPath="url(#bd)">
          {Array.from({length: 26}, (_, i) => { const p = (i + 0.5) / 26, r = prof(p, k), y = BASE - p * hgt; return <g key={i}><path d={`M${CX - r} ${y}A${r} ${r * 0.16} 0 0 0 ${CX + r} ${y}`} stroke="#8a3c1e" strokeOpacity={0.34} strokeWidth={4} fill="none" /><path d={`M${CX - r} ${y + 5}A${r} ${r * 0.16} 0 0 0 ${CX + r} ${y + 5}`} stroke="#ffd2ae" strokeOpacity={0.3} strokeWidth={3} fill="none" /></g>; })}
          {DOT.map((d, i) => { const a = d.a + rot, c = Math.cos(a), r = prof(d.p, k); if (c <= 0) return null; return <ellipse key={i} cx={CX + Math.sin(a) * r} cy={BASE - d.p * hgt + c * r * 0.15} rx={d.s * (0.25 + c)} ry={d.s * 0.42} fill={d.d ? '#7d3417' : '#ffd9b8'} opacity={0.5 * c} />; })}
          <path d={`M${CX - 95} ${BASE - 20}C${CX - 150} ${BASE - hgt * 0.4} ${CX - 130} ${BASE - hgt * 0.7} ${CX - 105} ${BASE - hgt * 0.9}`} stroke="#ffe6cf" strokeOpacity={0.4} strokeWidth={34} fill="none" strokeLinecap="round" />
        </g>
        {/* bibir */}
        <g transform={`translate(${wob(1)} 0)`}><ellipse cx={CX} cy={ry} rx={rr} ry={rr * e} fill="#e9986a" stroke="#8a3c1e" strokeWidth={2} /><ellipse cx={CX} cy={ry + 3} rx={rr - 20} ry={(rr - 20) * e} fill="url(#in)" />
          <path d={`M${CX - rr * 0.8} ${ry + rr * 0.1}A${rr} ${rr * e} 0 0 0 ${CX + rr * 0.1} ${ry + rr * e - 3}`} stroke="#ffe2c8" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.8} /></g>
        {/* span + mangkuk air */}
        <g transform="translate(1180 965)"><path d="M-90 -50C-86 -8 -60 6 0 6C60 6 86 -8 90 -50Z" fill="#6e8f8a" /><ellipse cy={-50} rx={90} ry={18} fill="#54736f" /><ellipse cy={-47} rx={78} ry={12} fill="#a9cfca" /><ellipse cx={-10 + wave(t, 1) * 10} cy={-48} rx={36} ry={5} fill="#e6fbf7" opacity={0.7} /><path d="M120 6C116 -30 150 -44 186 -40C222 -40 236 -18 230 6Z" fill="#f0c35d" />{[[150, -14], [175, -26], [200, -10], [186, -4]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={4.5} fill="#c08f2e" />)}</g>
        {Array.from({length: 9}, (_, i) => { const p = (t * 3 + i / 9) % 1, dir = i % 2 ? 1 : -1; return <circle key={i} cx={CX + dir * (430 + p * (80 + i * 9))} cy={BASE + 40 - Math.sin(Math.PI * p) * (40 + i * 6) + p * 120} r={(5 + (i % 3) * 2) * Math.sin(Math.PI * p)} fill="#b9683d" />; })}
      </svg>
    </AbsoluteFill>
  );
};
