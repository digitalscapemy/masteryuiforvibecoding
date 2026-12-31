import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Isometrik mainan: jambatan putus disambung papan demi papan oleh kren. */
const OX = 980, OY = 500, U = 46;
const P = (x: number, y: number, z = 0): [number, number] => [OX + (x - y) * U * 0.87, OY + (x + y) * U * 0.5 - z * U];
const pl = (...p: [number, number][]) => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + 'Z';
const Box: React.FC<{x: number; y: number; z: number; w: number; d: number; h: number; c: [string, string, string]; o?: number}> = ({x, y, z, w, d, h, c, o = 1}) => (
  <g opacity={o}><path d={pl(P(x, y + d, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x, y + d, z + h))} fill={c[1]} /><path d={pl(P(x + w, y, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x + w, y, z + h))} fill={c[2]} /><path d={pl(P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h))} fill={c[0]} /></g>
);
const SAND: [string, string, string] = ['#f2cf97', '#d39c62', '#a96f45'], WOOD: [string, string, string] = ['#e98a3c', '#c4632a', '#93441f'], NEW: [string, string, string] = ['#ffd15c', '#dd9a2e', '#ab6c1e'], TEAL: [string, string, string] = ['#3fb0a6', '#238680', '#16605f'];
const ez = (x: number) => { const c = Math.min(1, Math.max(0, x)); return c * c * (3 - 2 * c); };
const Tree: React.FC<{x: number; y: number; s: number; t: number}> = ({x, y, s, t}) => { const [a, b] = P(x, y, 0.02), w = wave(t, 1, x * 0.1) * 3; return <g transform={`translate(${a} ${b}) scale(${s})`}><ellipse cx={14} cy={6} rx={36} ry={14} fill="#6b3f22" opacity={0.3} /><rect x={-6} y={-30} width={12} height={34} fill="#8a5230" /><path d={`M${w} -128L-36 -30Q0 -14 36 -30Z`} fill="#2f9a86" /><path d={`M${w} -128L0 -20Q22 -22 36 -30Z`} fill="#1c6f68" /></g>; };
export const W408BridgeRepair: React.FC = () => {
  const t = useT(), r = mulberry32(3), N = 6, T0 = 0.05, STEP = 0.125, open = ez((t - 0.9) / 0.09);
  const act = Math.min(N - 1, Math.max(0, Math.floor((t - T0) / STEP))), f = (t - T0 - act * STEP) / STEP, busy = t > T0 && t < T0 + N * STEP;
  const place = (i: number) => T0 + (i + 0.62) * STEP;
  const px = (i: number) => -2.94 + i * 1.0;
  const carry = busy ? (f < 0.62 ? 1 : 0) : 0;
  const from = act === 0 ? 0 : 1; const hx0 = busy ? px(Math.max(0, act - 1) * from) + (act ? 0 : 0) : t < T0 ? px(0) : px(N - 1) + (px(0) - px(N - 1)) * ez((t - T0 - N * STEP) / 0.16);
  const hx = busy ? hx0 + (px(act) - hx0) * ez(f / 0.4) : hx0, hz = 3.0 - (busy ? 2.7 * ez((f - 0.3) / 0.32) * (1 - ez((f - 0.66) / 0.3)) : 0);
  const pier = (x: number) => <g key={x}>{[0.1, 1.6].map((y) => <Box key={y} x={x} y={y} z={-6} w={0.5} d={0.4} h={6} c={['#c9bfb4', '#a2978f', '#776d6b']} />)}</g>;
  const mast = P(4.6, -1.6, 0), top = P(4.6, -1.6, 6.2), hook = P(hx + 0.45, 1.05, hz + 0.5), jib = P(hx + 0.45, 1.05, 6.4), jEnd = P(-4.6, 1.6, 6.4), jBack = P(7, -2.4, 6.4);
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bfe6dc" /><stop offset="1" stopColor="#79c2bd" /></linearGradient><linearGradient id="riv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2c9aa6" /><stop offset="1" stopColor="#146b80" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {/* tebing + sungai */}
      <path d={pl(P(-3.6, -9, -6), P(3.4, -9, -6), P(3.4, 12, -6), P(-3.6, 12, -6))} fill="url(#riv)" />
      {Array.from({length: 16}, (_, i) => { const u = (r() + t * (1 + (i % 2))) % 1, x = -2 + r() * 5, y = -8 + u * 18, l = 0.7 + r(); const a = P(x, y, -6), b = P(x, y + l, -6); return <path key={i} d={`M${a}L${b}`} stroke="#bff0ea" strokeWidth={7} strokeLinecap="round" opacity={0.75 * Math.sin(Math.PI * u)} />; })}
      <Box x={-12} y={-7} z={-7} w={8.4} d={15} h={7} c={SAND} />
      {[-1.4, -2.9, -4.4].map((z, i) => <path key={i} d={`M${P(-3.6, -7, z)}L${P(-3.6, 8, z + 0.2)}`} stroke={i % 2 ? '#8d5735' : '#c98d59'} strokeWidth={16} opacity={0.6} />)}
      <path d={pl(P(-12, 0.1, 0.01), P(-3.6, 0.1, 0.01), P(-3.6, 2, 0.01), P(-12, 2, 0.01))} fill="#8f8a92" /><path d={`M${P(-12, 1.05, 0.02)}L${P(-3.7, 1.05, 0.02)}`} stroke="#fff" strokeWidth={5} strokeDasharray="34 24" />
      <Tree x={-5} y={-3.6} s={1.1} t={t} /><Tree x={-7} y={-2} s={0.9} t={t} /><Tree x={-6} y={4.4} s={1.15} t={t} /><Tree x={-8.4} y={5} s={0.95} t={t} />
      {pier(-3.6)}
      <Box x={3.4} y={-7} z={-7} w={10} d={15} h={7} c={SAND} />
      <path d={pl(P(3.4, 0.1, 0.01), P(13.4, 0.1, 0.01), P(13.4, 2, 0.01), P(3.4, 2, 0.01))} fill="#8f8a92" /><path d={`M${P(3.6, 1.05, 0.02)}L${P(13, 1.05, 0.02)}`} stroke="#fff" strokeWidth={5} strokeDasharray="34 24" />
      <Tree x={9} y={-3} s={1.05} t={t} />
      {/* kren */}
      <Box x={4} y={-2.2} z={0} w={1.3} d={1.2} h={0.5} c={['#9a93a0', '#77707f', '#544e5e']} />
      <path d={`M${mast[0] - 16} ${mast[1] - 24}V${top[1]}M${mast[0] + 16} ${mast[1] - 24}V${top[1]}`} stroke="#1f6d6c" strokeWidth={8} />{Array.from({length: 11}, (_, i) => <path key={i} d={`M${mast[0] - 16} ${mast[1] - 26 - i * 24}L${mast[0] + 16} ${mast[1] - 38 - i * 24}L${mast[0] - 16} ${mast[1] - 50 - i * 24}`} stroke="#3fb0a6" strokeWidth={5} fill="none" />)}
      <path d={`M${jBack}L${jEnd}`} stroke="#16605f" strokeWidth={22} /><path d={`M${jBack}L${jEnd}`} stroke="#3fb0a6" strokeWidth={14} strokeDasharray="22 6" /><path d={`M${top[0]} ${top[1] - 90}L${jEnd}M${top[0]} ${top[1] - 90}L${jBack}M${top}V${top[1] - 90}`} stroke="#16605f" strokeWidth={5} /><g transform={`translate(${jBack})`}><rect x={-34} y={-6} width={60} height={62} rx={5} fill="#e98a3c" /><rect x={4} y={-6} width={22} height={62} rx={5} fill="#b5571f" /></g>
      {/* papan */}
      {[-3.6, 3.0].map((x) => <Box key={x} x={x} y={0.1} z={-0.35} w={0.62} d={1.9} h={0.35} c={WOOD} />)}
      {Array.from({length: N}, (_, i) => { const on = t > place(i) && t < 0.99; if (!on) return null; const dr = open * (1.2 + (i % 3) * 0.5) * 3, b = Math.exp(-((t - place(i)) / 0.012)) * 0.08; return <Box key={i} x={px(i)} y={0.1} z={-0.35 - dr * dr * 0.35 - b} w={0.94} d={1.9} h={0.35} c={i % 2 ? NEW : ['#ffc348', '#d38f27', '#a0631a']} o={1 - open} />; })}
      <path d={`M${jib}L${hook}`} stroke="#33303c" strokeWidth={4} /><g transform={`translate(${jib})`}><rect x={-20} y={-10} width={40} height={18} rx={4} fill="#33303c" /></g>
      {carry ? <><path d={`M${hook}L${P(hx, 0.1, hz)}M${hook}L${P(hx + 0.94, 2, hz)}`} stroke="#33303c" strokeWidth={3} /><Box x={hx} y={0.1} z={hz - 0.35} w={0.94} d={1.9} h={0.35} c={act % 2 ? NEW : ['#ffc348', '#d38f27', '#a0631a']} o={ez(f / 0.12)} /></> : null}<circle cx={hook[0]} cy={hook[1]} r={9} fill="#e0432f" />
      {/* pagar tebing kanan depan */}
      {[-3.4, 3.7, 5.2, 6.7, 8.2].map((x) => <Box key={x} x={x} y={2.05} z={0} w={0.16} d={0.16} h={0.7} c={TEAL} />)}<path d={`M${P(3.7, 2.1, 0.62)}L${P(8.3, 2.1, 0.62)}`} stroke="#238680" strokeWidth={8} />
      {[[4.4, 3.2], [5.3, 3.4], [-4.6, 3]].map(([x, y], i) => { const [a, b] = P(x, y, 0); return <g key={i} transform={`translate(${a} ${b})`}><ellipse rx={24} ry={10} fill="#7b4a28" opacity={0.35} cx={6} /><path d="M-18 0L-5 -46H5L18 0Q0 10 -18 0Z" fill="#ef6b2f" /><path d="M-12 -18L-8 -31H8L12 -18Q0 -12 -12 -18Z" fill="#fff" /></g>; })}
    </svg></AbsoluteFill>
  );
};
