import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const CX = 960, CY = 540, N = 14, WH = '#f4f1ea', RD = '#ff3344';
const an = (i: number) => (i / N) * TAU + 0.11, RR = [130, 210, 300, 400, 510, 640, 790, 960];
const dev = (k: number) => [<g key={0}><rect x={-46} y={-38} width={92} height={60} rx={7} /><path d="M-20 40H20M0 22V40" /></g>, <g key={1}><rect x={-26} y={-44} width={52} height={88} rx={10} /><path d="M-8 32H8" /></g>, <g key={2}><rect x={-44} y={-40} width={88} height={24} rx={5} /><rect x={-44} y={-8} width={88} height={24} rx={5} /><path d="M-30 -28h2M-30 4h2M-44 34H44" /></g>, <g key={3}><circle cy={-10} r={30} /><circle cy={-10} r={12} /><path d="M-20 40H20M0 20V40" /></g>][k % 4];
/** Labah-labah botnet line art di tengah sarang peranti: arahan merah mengalir di benang, kaki menekap benang, sarang bergetar. */
export const Y058SpiderBotnet: React.FC = () => {
  const t = useT(), P = (i: number, q: number) => { const v = 1 + 0.012 * wave(t, 3, q / 700 + i * 0.07), a = an(i); return [CX + Math.cos(a) * q * 1.16 * v, CY + Math.sin(a) * q * v]; };
  const NODE = [[0, 640], [1, 480], [2, 380], [4, 400], [5, 500], [6, 640], [7, 600], [8, 480], [9, 400], [11, 390], [12, 470], [13, 620]];
  return (
    <AbsoluteFill style={{background: '#101014'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} fill="none" strokeLinecap="round" strokeLinejoin="round">
        <defs><radialGradient id="bg"><stop offset="0" stopColor="#2c1218" /><stop offset="0.5" stopColor="#15131a" /><stop offset="1" stopColor="#0b0b0f" /></radialGradient><radialGradient id="g"><stop offset="0" stopColor={RD} stopOpacity="0.6" /><stop offset="1" stopColor={RD} stopOpacity="0" /></radialGradient></defs>
        <ellipse cx={CX} cy={CY} rx={1300} ry={900} fill="url(#bg)" />
        {Array.from({length: N}, (_, i) => <path key={i} d={`M${CX} ${CY}L${P(i, 1300).join(' ')}`} stroke={WH} strokeWidth={2.6} opacity={0.5} />)}
        {RR.map((q, k) => <path key={q} d={Array.from({length: N}, (_, i) => { const a = P(i, q), b = P(i + 1, q), m = [(a[0] + b[0]) / 2 * 0.93 + CX * 0.07, (a[1] + b[1]) / 2 * 0.93 + CY * 0.07]; return `M${a[0].toFixed(1)} ${a[1].toFixed(1)}Q${m[0].toFixed(1)} ${m[1].toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)}`; }).join('')} stroke={WH} strokeWidth={k % 2 ? 1.8 : 2.4} opacity={0.42} />)}
        {/* denyut arahan */}
        {NODE.map(([i, q], n) => [0, 0.5].map((o) => { const u = (t * 2 + n * 0.217 + o) % 1, a = P(i, 90 + (q - 150) * u), b = P(i, Math.max(90, 40 + (q - 150) * u)); return <g key={`${n}${o}`} opacity={Math.sin(Math.PI * u) ** 0.4}><path d={`M${b.join(' ')}L${a.join(' ')}`} stroke={RD} strokeWidth={7} /><circle cx={a[0]} cy={a[1]} r={9} fill="#fff" /></g>; }))}
        {NODE.map(([i, q], n) => { const [x, y] = P(i, q), f = Math.max(0, Math.cos(TAU * 2 * (t * 2 + n * 0.217 - 0.04))) ** 5; return <g key={n} transform={`translate(${x} ${y}) scale(${1.05 + 0.12 * f})`}><circle r={120} fill="url(#g)" opacity={0.25 + 0.75 * f} /><circle r={72} fill="#15131a" stroke={f > 0.4 ? RD : WH} strokeWidth={3} strokeDasharray="10 8" strokeDashoffset={t * 108} /><g stroke={f > 0.4 ? RD : WH} strokeWidth={5} transform="scale(0.86)">{dev(n)}</g></g>; })}
        {/* labah-labah */}
        <circle cx={CX} cy={CY} r={330} fill="url(#g)" opacity={0.7 + 0.2 * wave(t, 4)} />
        <g transform={`translate(${CX} ${CY + wave(t, 2) * 5}) rotate(${wave(t, 1) * 3})`}>
          {[-1, 1].map((s) => [[-62, 232, -200], [-22, 270, -78], [22, 268, 78], [60, 214, 206]].map(([y, x, fy], i) => { const l = Math.max(0, wave(t, 4, i * 0.25 + (s > 0 ? 0.5 : 0))) ** 2 * 26, kx = s * (x * 0.62), ky = fy * 0.62 - 66 - l; return <g key={`${s}${i}`}><path d={`M${s * 34} ${y * 0.6}Q${kx * 0.6} ${ky} ${kx} ${ky}L${s * x} ${fy - l}`} stroke="#101014" strokeWidth={20} /><path d={`M${s * 34} ${y * 0.6}Q${kx * 0.6} ${ky} ${kx} ${ky}L${s * x} ${fy - l}`} stroke={RD} strokeWidth={8} /><circle cx={kx} cy={ky} r={7} fill={RD} /></g>; }))}
          <ellipse cy={66} rx={78} ry={96} fill="#101014" stroke={RD} strokeWidth={8} /><path d="M0 0L34 40L0 80L-34 40ZM-20 104L0 128L20 104M-46 60L-66 74M46 60L66 74" stroke={RD} strokeWidth={6} transform="translate(0 6)" /><circle cy={-50} r={48} fill="#101014" stroke={RD} strokeWidth={8} />{[[-18, -62, 9], [18, -62, 9], [-32, -44, 5], [32, -44, 5]].map(([x, y, q], i) => <circle key={i} cx={x} cy={y} r={q} fill={wave(t, 2, i * 0.1) > -0.9 ? '#fff' : RD} />)}<path d={`M-16 -10Q${-22 + 4 * wave(t, 6)} 8 -8 14M16 -10Q${22 - 4 * wave(t, 6)} 8 8 14`} stroke={RD} strokeWidth={6} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
