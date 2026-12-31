import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Tunas plastisin memecah lantai konkrit; tumbuh, buka daun, kemudian surut semula. */
const S = (x: number) => 1 / (1 + Math.exp(-x));
const SP = (() => { const r = mulberry32(8); return Array.from({length: 240}, () => [r() * W, 610 + Math.pow(r(), 0.8) * 470, 1 + r() * 4, r()]); })();
const CX = 700, GY = 770;
const CR = ['M0 0L-120 -22L-200 6L-330 -14L-470 14L-640 -4', 'M0 0L90 26L190 4L320 34L430 16L560 48', 'M-20 4L-70 80L-40 150L-130 240L-110 310', 'M10 0L80 -40L70 -80L160 -118L150 -160', 'M60 20L120 100L240 150L270 230', 'M-120 -18L-180 -70L-290 -96'];
const Leaf: React.FC<{x: number; y: number; r: number; s: number; f: string}> = ({x, y, r, s, f}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M0 0C26 -56 104 -92 206 -58C176 24 78 54 0 0Z" fill="#245c1e" transform="translate(4 12)" /><path d="M0 0C26 -56 104 -92 206 -58C176 24 78 54 0 0Z" fill={`url(#${f})`} /><path d="M8 -4C70 -26 130 -44 190 -54" stroke="#3a7f25" strokeWidth={6} fill="none" strokeLinecap="round" /><path d="M34 -34C62 -62 104 -74 140 -72" stroke="#e6ffb0" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.6} /></g>
);
export const W404ConcreteSprout: React.FC = () => {
  const t = useT(), g = S((t - 0.2) * 22) * (1 - S((t - 0.88) * 34)), op = S((t - 0.33) * 24) * (1 - S((t - 0.84) * 36)), sw = wave(t, 2) * 16 * g;
  const h = 40 + 400 * g, tx = CX + 26 * g + sw, ty = GY - h + 30, mx = CX - 34 * g;
  const at = (u: number) => { const a = (1 - u) ** 2, b = 2 * u * (1 - u), c = u * u; return [a * CX + b * mx + c * tx, a * (GY + 20) + b * (GY - h * 0.5) + c * ty]; };
  const l1 = at(0.45), l2 = at(0.68);
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="w" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffd9a8" /><stop offset="0.5" stopColor="#f2a98b" /><stop offset="1" stopColor="#a56a86" /></linearGradient>
        <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b9aeb0" /><stop offset="0.35" stopColor="#968c94" /><stop offset="1" stopColor="#544b5b" /></linearGradient>
        <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c6f06a" /><stop offset="1" stopColor="#4fa02d" /></linearGradient>
        <linearGradient id="g2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#a5de55" /><stop offset="1" stopColor="#3c8a2a" /></linearGradient>
        <linearGradient id="ch" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d3cacb" /><stop offset="1" stopColor="#8b8089" /></linearGradient>
        <radialGradient id="gl"><stop offset="0" stopColor="#fff3b8" stopOpacity="0.85" /><stop offset="1" stopColor="#fff3b8" stopOpacity="0" /></radialGradient>
        <radialGradient id="sh"><stop offset="0" stopColor="#2a2030" stopOpacity="0.6" /><stop offset="1" stopColor="#2a2030" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={W} height={640} fill="url(#w)" />
      {[[60, 300, 210], [250, 190, 150], [1010, 250, 170], [1200, 370, 230], [1450, 210, 190], [1660, 310, 260]].map(([x, y, w], i) => <g key={i}><rect x={x} y={y} width={w} height={640 - y} rx={26} fill={i % 2 ? '#c98390' : '#d8938f'} /><rect x={x} y={y} width={w * 0.3} height={640 - y} rx={26} fill="#fff" opacity={0.12} />{Array.from({length: 6}, (_, k) => <rect key={k} x={x + 34 + (k % 2) * (w - 104)} y={y + 40 + Math.floor(k / 2) * 74} width={36} height={42} rx={9} fill="#ffe0a3" opacity={0.35 + 0.3 * (k % 3 === 0 ? 0.5 + 0.5 * wave(t, 1, i * 0.2) : 0.5)} />)}</g>)}
      <circle cx={CX} cy={460} r={460} fill="url(#gl)" opacity={0.4 + 0.5 * g} />
      <path d="M0 612C400 600 900 618 1920 606V1080H0Z" fill="url(#fl)" />
      {SP.map(([x, y, r, o], i) => <ellipse key={i} cx={x} cy={y} rx={r * 1.4} ry={r * 0.7} fill={o > 0.5 ? '#d4c9ca' : '#4a4150'} opacity={0.4} />)}
      <path d="M1290 608L1920 930M0 900L420 608" stroke="#443b4a" strokeWidth={9} opacity={0.55} /><path d="M1290 612L1920 938" stroke="#d6cccd" strokeWidth={4} opacity={0.6} />
      <g transform={`translate(${CX} ${GY})`} fill="none" strokeLinejoin="round" strokeLinecap="round">{CR.map((d, i) => <g key={i}><path d={d} transform="translate(0 5)" stroke="#d9d0d0" strokeWidth={6 + 6 * g} opacity={0.6} /><path d={d} stroke="#241b2a" strokeWidth={(i < 2 ? 7 : 5) + (i < 2 ? 11 : 6) * g} /></g>)}</g>
      <ellipse cx={CX} cy={GY} rx={66 + 50 * g} ry={24 + 12 * g} fill="#1d1422" /><ellipse cx={CX} cy={GY + 8} rx={50 + 40 * g} ry={16 + 8 * g} fill="#4b2c20" />
      <ellipse cx={CX + 180} cy={GY + 66} rx={90 + 220 * g} ry={24 + 16 * g} fill="url(#sh)" opacity={0.8} />
      <path d={`M${CX} ${GY + 20}Q${mx} ${GY - h * 0.5} ${tx} ${ty}`} stroke="#28601f" strokeWidth={44} fill="none" strokeLinecap="round" transform="translate(5 3)" /><path d={`M${CX} ${GY + 20}Q${mx} ${GY - h * 0.5} ${tx} ${ty}`} stroke="#76bd3f" strokeWidth={36} fill="none" strokeLinecap="round" /><path d={`M${CX - 9} ${GY + 14}Q${mx - 9} ${GY - h * 0.5} ${tx - 8} ${ty}`} stroke="#d5f58a" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.7} />
      <Leaf x={l1[0]} y={l1[1]} r={-150 - 30 * (1 - op) + wave(t, 2, 0.1) * 4} s={0.12 + 0.72 * op} f="g2" /><Leaf x={l2[0]} y={l2[1]} r={8 - 50 * (1 - op) + wave(t, 2, 0.2) * 4} s={0.12 + 0.86 * op} f="g1" />
      <Leaf x={tx} y={ty} r={-14 - 60 * (1 - op) + wave(t, 2, 0.3) * 5} s={0.25 + 0.9 * op} f="g1" /><Leaf x={tx} y={ty} r={-138 + 40 * (1 - op) + wave(t, 2, 0.35) * 5} s={0.25 + 0.85 * op} f="g2" />
      {[[-96, 6, -28, 82, 0], [92, 0, 26, 90, 1], [-34, 40, -10, 66, 2], [48, 44, 14, 58, 3], [-150, 34, -14, 48, 4], [150, 40, 16, 44, 5]].map(([x, y, r, s, k]) => <g key={k} transform={`translate(${CX + x * (0.72 + 0.5 * g)} ${GY + y - 16 * g}) rotate(${r * g * 1.25})`}><path d={`M${-s} 8L${-s * 0.6} ${-s * 0.4}L${s * 0.3} ${-s * 0.46}L${s} -4L${s * 0.7} ${s * 0.36}L${-s * 0.6} ${s * 0.38}Z`} fill="#4d4353" stroke="#4d4353" strokeWidth={14} strokeLinejoin="round" transform="translate(0 15)" /><path d={`M${-s} 8L${-s * 0.6} ${-s * 0.4}L${s * 0.3} ${-s * 0.46}L${s} -4L${s * 0.7} ${s * 0.36}L${-s * 0.6} ${s * 0.38}Z`} fill="url(#ch)" stroke="url(#ch)" strokeWidth={14} strokeLinejoin="round" /></g>)}
    </svg></AbsoluteFill>
  );
};
