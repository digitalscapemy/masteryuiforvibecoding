import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Makro: rigatoni keluar dari acuan gangsa, bilah berputar memotong setiap tiub lalu jatuh. */
const CX = 1210, CY = 250, RX = 520, RY = 190, TURN = 5;
const HOLES = [...Array.from({length: 11}, (_, i) => ({a: (i / 11) * TAU, q: 0.76})), ...Array.from({length: 6}, (_, i) => ({a: ((i + 0.4) / 6) * TAU, q: 0.4}))].map((h, i) => ({...h, i, x: CX + Math.cos(h.a) * RX * h.q, y: CY + Math.sin(h.a) * RY * h.q, s: 1.04 - 0.2 * Math.sin(h.a) * h.q}));
const FLOUR = (() => { const r = mulberry32(5); return Array.from({length: 70}, () => ({x: 500 + r() * 1400, p: r(), k: 1 + Math.floor(r() * 2), s: 0.8 + r() * 2.2, d: r()})); })();
const Tube: React.FC<{l: number; r: number; top?: boolean}> = ({l, r, top}) => ( // paksi menegak, muncung y=0 ke l
  <g>
    <path d={`M${-r} 0V${l}A${r} ${r * 0.42} 0 0 0 ${r} ${l}V0A${r} ${r * 0.42} 0 0 1 ${-r} 0Z`} fill="url(#pasta)" />
    {top && <ellipse rx={r} ry={r * 0.42} fill="#f4c968" />}
    {Array.from({length: 11}, (_, i) => { const a = Math.PI * ((i + 0.5) / 11), x = -Math.cos(a) * r, y = Math.sin(a) * r * 0.42; return <path key={i} d={`M${x.toFixed(1)} ${(top ? y : y * 0.9).toFixed(1)}V${(l + y).toFixed(1)}`} stroke={i < 4 ? '#ffeaa8' : '#b5771f'} strokeWidth={r * 0.055} opacity={0.65} />; })}
    <ellipse cy={l} rx={r} ry={r * 0.42} fill="#f8d67e" /><ellipse cy={l} rx={r * 0.62} ry={r * 0.25} fill="#7a430f" /><path d={`M${-r * 0.6} ${l + 1}A${r * 0.62} ${r * 0.25} 0 0 1 ${r * 0.6} ${l + 1}`} fill="none" stroke="#c98a2c" strokeWidth={r * 0.09} />
  </g>
);

export const F462PastaDie: React.FC = () => {
  const t = useT(), th = TAU * t * TURN, frac = (x: number) => ((x % 1) + 1) % 1;
  const ord = [...HOLES].sort((a, b) => b.y - a.y);
  const bl = (a: number, q: number) => [CX + Math.cos(a) * RX * q, CY + Math.sin(a) * RY * q] as const;
  return (
    <AbsoluteFill style={{background: '#120c0a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.62" cy="0.6" r="0.75"><stop offset="0" stopColor="#6b3d1a" /><stop offset="0.45" stopColor="#2f1a10" /><stop offset="1" stopColor="#0d0807" /></radialGradient>
          <linearGradient id="pasta"><stop offset="0" stopColor="#b8761f" /><stop offset="0.22" stopColor="#ffe08c" /><stop offset="0.5" stopColor="#f3c055" /><stop offset="1" stopColor="#94560f" /></linearGradient>
          <radialGradient id="brass" cx="0.36" cy="0.8" r="0.85"><stop offset="0" stopColor="#ffd98a" /><stop offset="0.4" stopColor="#c98a3c" /><stop offset="1" stopColor="#5b3412" /></radialGradient>
          <linearGradient id="side"><stop offset="0" stopColor="#4c2a10" /><stop offset="0.25" stopColor="#f0b866" /><stop offset="0.5" stopColor="#9a6128" /><stop offset="0.8" stopColor="#c98a3c" /><stop offset="1" stopColor="#2f190a" /></linearGradient>
          <linearGradient id="blade" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.5" stopColor="#a9b7c0" /><stop offset="1" stopColor="#4b5962" /></linearGradient>
          <linearGradient id="ray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffcf7a" stopOpacity="0.28" /><stop offset="1" stopColor="#ffcf7a" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {[-26, -12, 4, 18].map((a, i) => <path key={i} d="M-60 -100L-260 1300H260L60 -100Z" transform={`translate(${CX - 260 + i * 200} 0) rotate(${a + wave(t, 1, i * 0.2)})`} fill="url(#ray)" opacity={0.28 + 0.14 * wave(t, 1, i * 0.3)} />)}
        {/* silinder acuan */}
        <path d={`M${CX - RX - 34} -20V${CY - 30}A${RX + 34} ${RY + 14} 0 0 0 ${CX + RX + 34} ${CY - 30}V-20Z`} fill="url(#side)" />{[40, 96, 150].map((y) => <path key={y} d={`M${CX - RX - 34} ${y}A${RX + 34} ${RY + 14} 0 0 0 ${CX + RX + 34} ${y}`} stroke="#2c1608" strokeWidth={5} fill="none" opacity={0.55} />)}
        <ellipse cx={CX} cy={CY - 14} rx={RX + 34} ry={RY + 14} fill="#3b1f0b" /><ellipse cx={CX} cy={CY - 4} rx={RX + 14} ry={RY + 6} fill="url(#brass)" /><ellipse cx={CX} cy={CY} rx={RX} ry={RY} fill="none" stroke="#ffe3a4" strokeWidth={3} opacity={0.5} />
        {Array.from({length: 8}, (_, i) => <ellipse key={i} cx={CX} cy={CY} rx={RX * (0.16 + i * 0.105)} ry={RY * (0.16 + i * 0.105)} fill="none" stroke={i % 2 ? '#fff0c0' : '#6b3d12'} strokeWidth={1.6} opacity={0.25} />)}
        {HOLES.map((h) => <g key={h.i}><ellipse cx={h.x} cy={h.y} rx={66 * h.s} ry={28 * h.s} fill="#7a4a1a" /><ellipse cx={h.x} cy={h.y} rx={58 * h.s} ry={24 * h.s} fill="#1d0d04" /><path d={`M${h.x - 62 * h.s} ${h.y + 4}A${62 * h.s} ${26 * h.s} 0 0 0 ${h.x + 62 * h.s} ${h.y + 4}`} stroke="#ffe3a4" strokeWidth={3} fill="none" opacity={0.7} /></g>)}
        {/* tiub + kepingan jatuh */}
        {ord.map((h) => {
          const u = frac(t * TURN - h.a / TAU), L = 262 * h.s, r = 50 * h.s, fr = [0, 1].map((k) => u + k).filter((s) => s < 1.25 );
          return (
            <g key={h.i}>
              {fr.map((s, k) => { const z = s * 2, y = h.y + 30 + 480 * z * z * 0.9 + 60 * z, n = Math.round(t * TURN - h.a / TAU - u - k); const q = ((((n % TURN) + TURN) % TURN) * 0.37 + h.i * 0.21) % 1, a = (q - 0.5) * 150 * z; return y < H + 260 && <g key={k} transform={`translate(${h.x + (q - 0.5) * 120 * z} ${y + L * 0.5}) rotate(${a}) translate(0 ${-L * 0.5})`}><Tube l={L} r={r} top /></g>; })}
              <g transform={`translate(${h.x} ${h.y + 4})`}><Tube l={8 + L * u} r={r} /><path d={`M${-r} 2A${r} ${r * 0.42} 0 0 0 ${r} 2V34A${r} ${r * 0.42} 0 0 1 ${-r} 34Z`} fill="#3a1b05" opacity={0.4} /></g>
            </g>);
        })}
        {/* bilah */}
        {(() => { const [x1, y1] = bl(th, 0.98), [x2, y2] = bl(th + 0.2, 0.96), [x3, y3] = bl(th + 0.32, 0.1), [x4, y4] = bl(th - 0.7, 0.08); return <g transform="translate(0 26)"><path d={`M${x4} ${y4}L${x1} ${y1}L${x2} ${y2}L${x3} ${y3}Z`} fill="#0d0604" opacity={0.45} transform="translate(8 26)" /><path d={`M${x4} ${y4}L${x1} ${y1}L${x2} ${y2}L${x3} ${y3}Z`} fill="url(#blade)" stroke="#e9f2f6" strokeWidth={2.5} /><path d={`M${x4} ${y4}L${x1} ${y1}`} stroke="#fff" strokeWidth={5} /></g>; })()}
        <g transform={`translate(${CX} ${CY + 22})`}><ellipse rx={58} ry={26} cy={10} fill="#3c4850" /><ellipse rx={58} ry={26} fill="#a9b7c0" /><ellipse rx={34} ry={15} fill="#e9f2f6" /><path d={`M${-20 * Math.cos(th)} ${-9 * Math.sin(th)}L${20 * Math.cos(th)} ${9 * Math.sin(th)}`} stroke="#56656e" strokeWidth={6} strokeLinecap="round" /></g>
        {FLOUR.map((f, i) => { const p = (f.p + t * f.k) % 1; return <circle key={i} cx={f.x + 30 * wave(t, 1, f.d)} cy={260 + p * 820} r={f.s * Math.sin(Math.PI * p) * 1.6} fill="#ffe9b8" opacity={0.7} />; })}
      </svg>
    </AbsoluteFill>
  );
};
