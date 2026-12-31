import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kolaj: zip besar merentasi wang kertas generik; gelangsar bergerak ke kanan membuka helaian dan mendedahkan kosong gelap, kemudian ditutup. */
const r = mulberry32(172), X0 = 250, X1 = 1670, CY = 460, N = 58;
const TP = Array.from({length: 60}, () => ({x: r() * W, y: r() * H, a: r() * 360, s: 0.5 + r() * 1.2, c: ['#ff9d85', '#ffd9a8', '#f47f6b'][Math.floor(r() * 3)]}));
export const W072ZipperNote: React.FC = () => {
  const t = useT(), z = 0.5 - 0.5 * Math.cos(TAU * t), zx = X0 + 90 + (X1 - X0 - 230) * (z * z * (3 - 2 * z)), open = Math.min(120, (zx - X0) * 0.17);
  const gap = (x: number) => { if (x >= zx) return 0; const u = (zx - x) / (zx - X0 + 1); return open * Math.sin(Math.min(1, u * 1.06) ** 0.72 * Math.PI) ** 0.8 * 1.05 + open * 0.42 * Math.min(1, u * 1.4) * 0.9; };
  const S = 46, edge = (s: number, o = 0) => Array.from({length: S + 1}, (_, i) => { const x = X0 + ((zx - X0) * i) / S; return `${x.toFixed(1)} ${(CY + s * (gap(x) + o)).toFixed(1)}`; });
  const half = (s: number) => `M${edge(s).join('L')}L${X1} ${CY}V${CY + s * 330}H${X0}Z`;
  const deco = (s: number) => <g><path d={`M${X0 + 34} ${CY + s * 296}H${X1 - 34}`} stroke="#2c7355" strokeWidth={9} /><path d={`M${X0 + 34} ${CY + s * 296}V${CY + s * 40}M${X1 - 34} ${CY + s * 296}V${CY + s * 40}`} stroke="#2c7355" strokeWidth={9} /><path d={`M${X0 + 56} ${CY + s * 274}H${X1 - 56}`} stroke="#2c7355" strokeWidth={3} />
    {Array.from({length: 9}, (_, i) => <ellipse key={i} cx={960} cy={CY} rx={250 - i * 24} ry={262 - i * 25} fill={i === 0 ? '#cfe3c6' : 'none'} stroke="#3f8f6a" strokeWidth={i ? 3 : 8} />)}{[X0 + 150, X1 - 150].map((x) => <g key={x}><circle cx={x} cy={CY + s * 200} r={58} fill="#7fb68c" stroke="#2c7355" strokeWidth={7} /><path d={`M${x} ${CY + s * 200 - 32}l32 32l-32 32l-32 -32Z`} fill="#2c7355" /></g>)}
    {[X0 + 280, X1 - 440].map((x) => <g key={x} fill="#2c7355" opacity={0.75}><rect x={x} y={CY + s * 230 - 8} width={160} height={12} rx={6} /><rect x={x} y={CY + s * 198 - 8} width={110} height={12} rx={6} /></g>)}</g>;
  return (
    <AbsoluteFill style={{background: '#ff8d74'}}>
      <svg width={W} height={H}>
        <defs>
          <linearGradient id="w72m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff3c4" /><stop offset=".4" stopColor="#e0a93e" /><stop offset="1" stopColor="#8f5f14" /></linearGradient>
          <linearGradient id="w72n" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#bfdcb4" /><stop offset="1" stopColor="#94c49c" /></linearGradient>
          <radialGradient id="w72v"><stop offset="0" stopColor="#0a0a18" /><stop offset="1" stopColor="#23203f" /></radialGradient>
          <clipPath id="w72a"><path d={half(-1)} /></clipPath><clipPath id="w72b"><path d={half(1)} /></clipPath>
        </defs>
        {TP.map((q, i) => <path key={i} transform={`translate(${q.x} ${q.y}) rotate(${q.a}) scale(${q.s})`} d="M-40 -12L36 -18L42 14L-34 20Z" fill={q.c} opacity={0.6} />)}
        <path d={`M${X0 - 6} ${CY - 336}H${X1 + 8}V${CY + 338}H${X0 - 6}Z`} fill="#7a2f2a" opacity={0.35} transform="translate(18 28)" />
        <rect x={X0} y={CY - 330} width={X1 - X0} height={660} fill="url(#w72v)" />
        {Array.from({length: 22}, (_, i) => { const x = X0 + 60 + (i * 197) % 1300, k = 0.5 + 0.5 * wave(t, 2 + (i % 3), i * 0.17); return <circle key={i} cx={x} cy={CY - 60 + (i * 53) % 120} r={2 + (i % 3) * 1.6} fill="#cfd2ff" opacity={0.25 + 0.5 * k} />; })}
        {[-1, 1].map((s) => <g key={s}>
          <path d={`M${edge(s, 0).join('L')}`} fill="none" stroke="#05050f" strokeWidth={40} opacity={0.6} transform={`translate(0 ${s * -6 + 12})`} />
          <path d={half(s)} fill="url(#w72n)" /><g clipPath={`url(#w72${s < 0 ? 'a' : 'b'})`}>{deco(s)}<path d={`M${edge(s, 24).join('L')}L${X1} ${CY + s * 24}`} fill="none" stroke="#b5483c" strokeWidth={50} /><path d={`M${edge(s, 48).join('L')}L${X1} ${CY + s * 48}`} fill="none" stroke="#ffd9a8" strokeWidth={5} strokeDasharray="18 13" /></g>
        </g>)}
        {Array.from({length: N}, (_, i) => { const x = X0 + 14 + (i * (X1 - X0 - 28)) / (N - 1), s = i % 2 ? 1 : -1, g = gap(x), g2 = gap(x + 6), a = Math.atan2((g2 - g) * s, 6) * 57.3; return <g key={i} transform={`translate(${x} ${CY + s * g}) rotate(${a})`}><rect x={-8} y={s < 0 ? -20 : -9} width={16} height={29} rx={4} fill="#5c3a0a" transform="translate(2 4)" /><rect x={-8} y={s < 0 ? -20 : -9} width={16} height={29} rx={4} fill="url(#w72m)" /></g>; })}
        <rect x={X1 - 16} y={CY - 32} width={32} height={64} rx={8} fill="url(#w72m)" stroke="#6b450c" strokeWidth={4} />
        <g transform={`translate(${zx} ${CY})`}><path d="M-58 -46Q-10 -62 46 -36V36Q-10 62 -58 46Q-34 0 -58 -46Z" fill="#5c3a0a" opacity={0.5} transform="translate(8 13)" /><path d="M-58 -46Q-10 -62 46 -36V36Q-10 62 -58 46Q-34 0 -58 -46Z" fill="url(#w72m)" stroke="#6b450c" strokeWidth={5} /><path d="M-36 -34Q0 -44 32 -26" stroke="#fffbe2" strokeWidth={7} strokeLinecap="round" fill="none" />
          <g transform={`rotate(${72 + 26 * wave(t, 1, 0.25) + 5 * wave(t, 4)})`}><rect x={-12} y={-15} width={46} height={30} rx={12} fill="none" stroke="#a8701a" strokeWidth={9} /><path d="M26 -21H150a22 22 0 0 1 0 42H26Z" fill="url(#w72m)" stroke="#6b450c" strokeWidth={5} /><rect x={66} y={-8} width={76} height={16} rx={8} fill="#6b450c" opacity={0.55} /></g></g>
      </svg>
    </AbsoluteFill>
  );
};
