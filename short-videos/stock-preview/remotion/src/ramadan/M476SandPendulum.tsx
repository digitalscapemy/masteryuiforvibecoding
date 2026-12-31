import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Dari atas: bandul loyang melukis roset atas dulang pasir; alur lama perlahan-lahan dihalus semula. */
const CX = 960, CY = 540, R = 392, K = 10.5, E = 0.2, M = 1500;
const at = (u: number) => { const p = TAU * K * u, f = Math.PI * u, a = Math.cos(p) * R * (0.93 + 0.07 * Math.cos(TAU * 6 * u)), b = Math.sin(p) * R * E; return [CX + a * Math.cos(f) - b * Math.sin(f), CY + a * Math.sin(f) + b * Math.cos(f)] as const; };
const PTS = Array.from({length: M}, (_, i) => at(i / M));
const GRAIN = (() => { const r = mulberry32(11), o = ['', '', '']; for (let i = 0; i < 3600; i++) { const a = r() * TAU, q = Math.sqrt(r()) * 474; o[i % 3] += `M${(CX + Math.cos(a) * q).toFixed(1)} ${(CY + Math.sin(a) * q).toFixed(1)}h${(0.8 + r() * 1.8).toFixed(1)}`; } return o; })();
const PEB = [[190, 250, 96, 62, 12, '#5a5d63'], [286, 176, 58, 40, -28, '#83868a'], [150, 368, 46, 32, 40, '#a7a6a1'], [1740, 860, 104, 66, -18, '#4c5057'], [1636, 948, 56, 38, 20, '#8c8d8e'], [1806, 748, 44, 30, -42, '#b3b0a9']] as const;
const star = (r: number) => 'M' + Array.from({length: 16}, (_, i) => { const a = (i / 16) * TAU, k = i % 2 ? r * 0.76 : r; return `${(CX + Math.cos(a) * k).toFixed(1)} ${(CY + Math.sin(a) * k).toFixed(1)}`; }).join('L') + 'Z';

export const M476SandPendulum: React.FC = () => {
  const t = useT(), B = 30, per = M / B, head = t * M, [px, py] = at(t);
  // kumpulan segmen ikut umur; setiap kumpulan satu laluan
  const seg = Array.from({length: B}, (_, b) => { const a0 = head - (b + 1) * per, d: string[] = []; for (let i = 0; i <= per; i++) { const q = Math.min(a0 + i, head); const j = ((q % M) + M) % M, i0 = Math.floor(j), f = j - i0, p = PTS[i0], n = PTS[(i0 + 1) % M]; d.push(`${(p[0] + (n[0] - p[0]) * f).toFixed(1)} ${(p[1] + (n[1] - p[1]) * f).toFixed(1)}`); } return {d: 'M' + d.join('L'), o: 1 - Math.max(0, (b + 0.5) / B - 0.55) / 0.45}; });
  const lift = 1 - Math.hypot(px - CX, py - CY) / R * 0.12;
  return (
    <AbsoluteFill style={{background: '#2c2f34'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx=".3" cy=".2" r="1"><stop offset="0" stopColor="#5b6067" /><stop offset=".5" stopColor="#383c42" /><stop offset="1" stopColor="#17191d" /></radialGradient>
          <radialGradient id="sd" cx=".36" cy=".3" r=".85"><stop offset="0" stopColor="#fbeccd" /><stop offset=".55" stopColor="#ecd3a4" /><stop offset="1" stopColor="#c49f6b" /></radialGradient>
          <linearGradient id="wd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8a5a36" /><stop offset=".5" stopColor="#5a3520" /><stop offset="1" stopColor="#33190c" /></linearGradient>
          <radialGradient id="br" cx=".34" cy=".28" r=".85"><stop offset="0" stopColor="#fffbe0" /><stop offset=".25" stopColor="#f3d07a" /><stop offset=".65" stopColor="#b47c26" /><stop offset="1" stopColor="#4e2f0a" /></radialGradient>
          <radialGradient id="in"><stop offset=".9" stopColor="#5a3515" stopOpacity="0" /><stop offset="1" stopColor="#5a3515" stopOpacity=".5" /></radialGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#3b210c" stopOpacity=".6" /><stop offset="1" stopColor="#3b210c" stopOpacity="0" /></radialGradient>
          <pattern id="lin" width={12} height={12} patternUnits="userSpaceOnUse"><path d="M0 0H12M0 6H12" stroke="#fff" strokeWidth={1.4} opacity=".07" /><path d="M0 0V12M6 0V12" stroke="#000" strokeWidth={1.6} opacity=".16" /></pattern>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#lin)" />
        {PEB.map(([x, y, a, b, r, c], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><ellipse cx={14} cy={18} rx={a} ry={b} fill="#0b0c0e" opacity={0.5} /><ellipse rx={a} ry={b} fill={c} /><ellipse cx={-a * 0.24} cy={-b * 0.34} rx={a * 0.6} ry={b * 0.4} fill="#fff" opacity={0.16} /></g>)}
        <circle cx={CX + 24} cy={CY + 32} r={530} fill="#08090a" opacity={0.5} /><circle cx={CX} cy={CY} r={522} fill="url(#wd)" />{[518, 508, 496].map((r, i) => <circle key={r} cx={CX} cy={CY} r={r} fill="none" stroke={i % 2 ? '#2b1408' : '#c98d5a'} strokeWidth={2.5} opacity={0.55} />)}
        <circle cx={CX} cy={CY} r={482} fill="url(#sd)" />
        <g fill="none">{[462, 448].map((r) => <g key={r}><circle cx={CX} cy={CY} r={r} stroke="#a87c48" strokeWidth={4} opacity={0.4} /><circle cx={CX + 1.5} cy={CY + 3} r={r} stroke="#fff6dd" strokeWidth={2.5} opacity={0.6} /></g>)}</g>
        <path d={GRAIN[0]} stroke="#8d6334" strokeWidth={1.8} opacity={0.4} /><path d={GRAIN[1]} stroke="#fffaf0" strokeWidth={1.8} opacity={0.6} /><path d={GRAIN[2]} stroke="#b98a50" strokeWidth={1.5} opacity={0.5} />
        <g fill="none" strokeLinejoin="round">
          {seg.slice().reverse().map((s, i) => <g key={i} opacity={Math.max(0, s.o)}><path d={s.d} stroke="#fff7e0" strokeWidth={7} transform="translate(3 4)" opacity={0.75} /><path d={s.d} stroke="#fff3d4" strokeWidth={4} transform="translate(-4 -5)" opacity={0.5} /><path d={s.d} stroke="#b4824a" strokeWidth={7.5} /><path d={s.d} stroke="#7d5426" strokeWidth={3.4} transform="translate(-1.2 -1.6)" opacity={0.8} /></g>)}
        </g>
        <circle cx={CX} cy={CY} r={482} fill="url(#in)" /><path d={star(470)} fill="none" stroke="none" />
        {/* bandul: bayang, tali ke titik gantung, bebola */}
        <g opacity={0.9}><ellipse cx={px + 74} cy={py + 92} rx={74} ry={70} fill="url(#sh)" /><path d={`M${px + 74} ${py + 92}L${CX + 330} ${CY + 420}`} stroke="#3b210c" strokeWidth={5} opacity={0.16} /></g>
        <circle cx={px} cy={py} r={7} fill="#5a3515" />
        <g transform={`translate(${px + (px - CX) * 0.05} ${py + (py - CY) * 0.05 - 6}) scale(${lift})`}>
          <circle r={52} fill="url(#br)" />{[43, 33].map((r) => <circle key={r} r={r} fill="none" stroke={r > 40 ? '#5e3b0e' : '#fff0b8'} strokeWidth={2} opacity={0.55} />)}
          <g transform={`rotate(${(Math.PI * t * 180) / Math.PI * 2})`}><path d={'M' + Array.from({length: 16}, (_, i) => { const a = (i / 16) * TAU, k = i % 2 ? 20 : 29; return `${Math.cos(a) * k} ${Math.sin(a) * k}`; }).join('L') + 'Z'} fill="#8a5b17" stroke="#ffe9a8" strokeWidth={2} /></g>
          <ellipse cx={-18} cy={-22} rx={14} ry={8} transform="rotate(-40 -18 -22)" fill="#fff" opacity={0.8} /><circle r={8} fill="#3d2407" />
        </g>
        <path d={`M${px + (px - CX) * 0.05} ${py + (py - CY) * 0.05 - 6}Q${(px + CX) / 2 + 6 * wave(t, 4)} ${(py + CY) / 2 - 26} ${CX} ${CY - 30}`} stroke="#f4e6cc" strokeWidth={4} fill="none" /><circle cx={CX} cy={CY - 30} r={10} fill="#e9d2a4" stroke="#6b4a26" strokeWidth={3} />
      </svg>
    </AbsoluteFill>
  );
};
