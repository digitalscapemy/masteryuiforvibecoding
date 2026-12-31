import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Untaian cili kering dan bawang putih tergantung pada rasuk kayu di hadapan dinding batu; berayun dengan bayang. */
const STN = (() => { const r = mulberry32(34), o: {d: string; c: number; x: number; y: number; w: number; h: number; sp: [number, number, number][]}[] = []; let y = -20; while (y < H + 40) { const h = 86 + r() * 60; let x = -60 - r() * 90; while (x < W + 40) { const w = 120 + r() * 190, g = 7, q = () => (r() - 0.5) * 22; const x0 = x + g, x1 = x + w - g, y0 = y + g, y1 = y + h - g; o.push({x: x0, y: y0, w: x1 - x0, h: y1 - y0, c: r(), d: `M${x0 + 16} ${y0 + q() * 0.4}Q${(x0 + x1) / 2} ${y0 + q() * 0.6} ${x1 - 16} ${y0 + q() * 0.4}Q${x1 + q() * 0.3} ${y0} ${x1 + q() * 0.3} ${y0 + 18}Q${x1 + q() * 0.4} ${(y0 + y1) / 2} ${x1 + q() * 0.3} ${y1 - 16}Q${x1} ${y1 + q() * 0.3} ${x1 - 18} ${y1 + q() * 0.3}Q${(x0 + x1) / 2} ${y1 + q() * 0.5} ${x0 + 18} ${y1 + q() * 0.3}Q${x0 + q() * 0.3} ${y1} ${x0 + q() * 0.3} ${y1 - 16}Q${x0 + q() * 0.4} ${(y0 + y1) / 2} ${x0 + q() * 0.3} ${y0 + 18}Q${x0} ${y0} ${x0 + 16} ${y0}Z`, sp: Array.from({length: 7}, () => [x0 + r() * (x1 - x0), y0 + r() * (y1 - y0), r()])}); x += w; } y += h; } return o; })();
type Chi = {a: number; y: number; l: number; b: number; c: number; z: number; p: number};
const mk = (seed: number, n: number, len: number): Chi[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => { const a = (i * 137.5 + r() * 40) * Math.PI / 180, z = Math.cos(a); return {a: Math.sin(a), y: (i / n) * len + r() * 14, l: 105 + r() * 50, b: (r() - 0.5) * 46, c: Math.floor(r() * 4), z, p: r()}; }).sort((p, q) => p.y + p.z * 60 - (q.y + q.z * 60)); };
const STR = [{x: 220, n: 58, len: 560, s: 1, k: 0}, {x: 520, n: 0, len: 470, s: 1, k: 1}, {x: 1410, n: 50, len: 470, s: 0.95, k: 0}, {x: 1730, n: 66, len: 640, s: 1.050, k: 0}].map((s, i) => ({...s, ch: mk(50 + i, s.n, s.len)}));
const COL = [['#c81e1e', '#ff6a4a', '#6d0a12'], ['#a8141c', '#ea4a3a', '#560810'], ['#d83a1e', '#ff8a56', '#7c1410'], ['#8c1018', '#cc3630', '#44060c']];

const Chilli: React.FC<{c: Chi; t: number}> = ({c, t}) => { const k = COL[c.c], dir = c.a, an = -dir * 58 + 3 * wave(t, 2, c.p); return <g transform={`rotate(${an}) scale(${0.86 + 0.16 * c.z})`}>
  <path d={`M-13 6C-22 40 ${-16 + c.b * 0.4} ${c.l * 0.6} ${c.b} ${c.l}C${c.b + 8} ${c.l * 0.7} 22 40 14 6Z`} fill={k[0]} /><path d={`M4 6C10 40 ${8 + c.b * 0.5} ${c.l * 0.6} ${c.b} ${c.l}C${c.b + 8} ${c.l * 0.7} 22 40 14 6Z`} fill={k[2]} /><path d={`M-8 16C-14 44 ${-9 + c.b * 0.35} ${c.l * 0.5} ${-3 + c.b * 0.7} ${c.l * 0.78}`} stroke={k[1]} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.85} /><path d={`M1 26q3 14 -1 26M6 50q-3 10 0 20`} stroke={k[2]} strokeWidth={2.600} fill="none" opacity={0.7} />
  <path d="M-15 10C-14 -4 -6 -8 0 -8C8 -8 15 -4 16 10C8 4 -8 4 -15 10Z" fill="#7d7a34" /><path d="M-2 -6C-4 -16 -2 -24 4 -30" stroke="#96893c" strokeWidth={7} fill="none" strokeLinecap="round" /></g>; };
const Garlic: React.FC<{t: number; p: number}> = ({t, p}) => <g transform={`rotate(${3 * wave(t, 2, p)})`}><path d="M-9 -58C-6 -30 -14 -20 -34 -6C-66 18 -56 58 0 60C56 58 66 18 34 -6C14 -20 6 -30 9 -58Z" fill="#efe3d2" /><path d="M4 -58C6 -30 12 -18 30 -4C62 18 54 56 6 60C30 44 32 8 12 -10Z" fill="#b8a292" /><path d="M-4 -40C-10 -10 -34 0 -34 28C-34 44 -20 54 -10 58M0 -36V58M10 -10C24 6 26 38 14 56" stroke="#b58fa0" strokeWidth={3.500} fill="none" opacity={0.75} /><path d="M-40 14C-42 26 -36 40 -28 46" stroke="#fffdf4" strokeWidth={7} fill="none" strokeLinecap="round" /><path d="M-12 60q4 8 0 12M0 60v14M12 60q-4 8 2 12" stroke="#8a7560" strokeWidth={3.500} fill="none" /></g>;

export const F034ChilliString: React.FC = () => {
  const t = useT();
  const body = (s: typeof STR[number], i: number) => { const a = 3.600 * wave(t, 2, i * 0.19), seg = (y: number) => a * (1 + y / 700) + 0.8 * wave(t, 4, i * 0.2 + y / 900); return s.k ? (
    <g>{Array.from({length: 13}, (_, q) => { const y = q * 38, x = -Math.sin((seg(y) * Math.PI) / 180) * y, d = q % 2 ? 1 : -1; return <g key={q}><path d={`M${x} ${y - 40}C${x + d * 18} ${y - 20} ${x - d * 18} ${y} ${x} ${y + 24}`} stroke="#c9ad74" strokeWidth={13} fill="none" strokeLinecap="round" /></g>; })}{Array.from({length: 12}, (_, q) => { const y = 34 + q * 38, x = -Math.sin((seg(y) * Math.PI) / 180) * y, d = [1, -1, 0][q % 3]; return <g key={'g' + q} transform={`translate(${x + d * 48} ${y + 20}) rotate(${-d * 26}) scale(0.92)`}><Garlic t={t} p={q * 0.13} /></g>; })}</g>) : (
    <g><path d={'M0 -60L' + Array.from({length: 12}, (_, q) => { const y = (q / 11) * s.len; return `${(-Math.sin((seg(y) * Math.PI) / 180) * y).toFixed(1)} ${y.toFixed(1)}`; }).join('L')} stroke="#d8c08a" strokeWidth={7} fill="none" />{s.ch.map((c, q) => <g key={q} transform={`translate(${(-Math.sin((seg(c.y) * Math.PI) / 180) * c.y + c.a * 16).toFixed(1)} ${c.y.toFixed(1)}) rotate(${seg(c.y) * 0.8})`}><Chilli c={c} t={t} /></g>)}</g>); };
  const shade = (s: typeof STR[number], i: number) => { const a = 3.600 * wave(t, 2, i * 0.19), w = s.k ? 88 : 104; const d = `M-16 -40C${-w} 20 ${-w * 1.050} 80 ${-w - a * 3} ${s.len * 0.5}C${-w - a * 6} ${s.len * 0.8} ${-w * 0.7 - a * 9} ${s.len + 90} ${-a * 11} ${s.len + 130}C${w * 0.7 - a * 9} ${s.len + 90} ${w - a * 6} ${s.len * 0.8} ${w - a * 3} ${s.len * 0.5}C${w * 1.050} 80 ${w} 20 16 -40Z`; return <g stroke="#1c0f0a" fill="#1c0f0a" strokeLinejoin="round">{[44, 36, 28, 20, 12, 4].map((b) => <path key={b} d={d} strokeWidth={b} opacity={0.115} />)}</g>; };
  return (
    <AbsoluteFill style={{background: '#8d7a68'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="f34l" cx="0.42" cy="0.3" r="0.85"><stop offset="0" stopColor="#fff0cc" stopOpacity="0.5" /><stop offset="0.45" stopColor="#fff0cc" stopOpacity="0.05" /><stop offset="1" stopColor="#1c0f0a" stopOpacity="0.62" /></radialGradient>
          <linearGradient id="f34w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7a5232" /><stop offset="0.5" stopColor="#a87446" /><stop offset="1" stopColor="#4a2c18" /></linearGradient>
          <linearGradient id="f34s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1c0f0a" stopOpacity="0.6" /><stop offset="1" stopColor="#1c0f0a" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="#5c4c40" />
        {STN.map((s, i) => { const c = ['#b9a68f', '#a8937d', '#c7b59c', '#968373', '#b39a80'][Math.floor(s.c * 5)]; return <g key={i}><path d={s.d} fill="#2f241d" opacity={0.6} transform="translate(5 8)" /><path d={s.d} fill={c} /><path d={s.d} fill="none" stroke="#efe2ca" strokeWidth={5} opacity={0.4} transform={`translate(${s.x + s.w / 2} ${s.y + s.h / 2}) scale(0.95 0.9) translate(${-s.x - s.w / 2 - 3} ${-s.y - s.h / 2 - 3})`} />{s.sp.map(([x, y, v], q) => v > 0.6 ? <ellipse key={q} cx={x} cy={y} rx={10 + v * 26} ry={5 + v * 9} fill="#fff4dd" opacity={0.13} /> : <circle key={q} cx={x} cy={y} r={2 + v * 5} fill="#3d2f25" opacity={0.32} />)}{s.c > 0.6 ? <path d={`M${s.x + s.w * 0.2} ${s.y + s.h * 0.3}l${s.w * 0.2} ${s.h * 0.2}l${s.w * 0.1} ${s.h * 0.24}`} stroke="#4c3c30" strokeWidth={3} fill="none" opacity={0.6} /> : null}</g>; })}
        {/* lumut + tumbuhan kecil */}
        {[[60, 1010], [980, 1040], [1120, 1030]].map(([x, y], i) => <g key={i}>{[-40, -18, 6, 28, 48].map((a, k) => <path key={k} transform={`translate(${x} ${y}) rotate(${a + 3 * wave(t, 2, i * 0.2 + k * 0.1)})`} d="M0 40C-14 0 -10 -40 0 -70C10 -40 14 0 0 40Z" fill={k % 2 ? '#6f8a45' : '#4f6b35'} />)}</g>)}
        <rect width={W} height={H} fill="url(#f34l)" />
        <path d={`M-20 20H${W + 20}V54H-20Z`} fill="url(#f34s)" transform="translate(0 70)" />
        <g>{STR.map((s, i) => <g key={i} transform={`translate(${s.x + 54} 176) scale(${s.s})`}>{shade(s, i)}</g>)}</g>
        {/* rasuk */}
        <rect x={-10} y={-10} width={W + 20} height={96} fill="url(#f34w)" />{[8, 26, 44, 62].map((y, i) => <path key={y} d={`M-10 ${y}C400 ${y + 10 - i * 5} 900 ${y - 8 + i * 3} 1300 ${y + 6}S1800 ${y - 6} 1930 ${y}`} stroke="#3a2010" strokeWidth={3} fill="none" opacity={0.55} />)}<path d={`M-10 4H${W}`} stroke="#e2b27a" strokeWidth={5} opacity={0.6} />
        {STR.map((s, i) => <g key={i}><path d={`M${s.x} 50V100M${s.x - 15} 78A15 15 0 0 0 ${s.x + 15} 78`} stroke="#241a16" strokeWidth={9} fill="none" strokeLinecap="round" /><g transform={`translate(${s.x} 150) scale(${s.s})`}>{body(s, i)}</g></g>)}
        {Array.from({length: 26}, (_, i) => { const u = (t + i * 0.137) % 1; return <circle key={i} cx={(i * 311) % W + 50 * u} cy={150 + ((i * 197) % 800) - 60 * u} r={1.600 + (i % 3)} fill="#ffedc4" opacity={0.6 * Math.sin(Math.PI * u)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
