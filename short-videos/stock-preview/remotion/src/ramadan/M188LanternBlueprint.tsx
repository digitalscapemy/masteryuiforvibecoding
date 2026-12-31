import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Pelan teknikal fanous: bahagian terpisah menegak dan bercantum, garis ukuran mengikut; pandangan atas berputar di kiri. */
const CX = 1330, L = '#e8f4ff';
const sm = (v: number) => v * v * (3 - 2 * v);
const hex = (r: number, ry: number, rot: number) => Array.from({length: 6}, (_, i) => { const a = (i * TAU) / 6 + rot; return [Math.cos(a) * r, Math.sin(a) * r * ry]; });
const pl = (p: number[][]) => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + 'Z';

export const M188LanternBlueprint: React.FC = () => {
  const t = useT(), e = sm(0.5 + 0.5 * Math.cos(TAU * t)), rot = (t * TAU) / 6 + 0.26, E = 0.2;
  /** Prisma heksagon: r1 bawah, r2 atas, tinggi h; hanya sisi hadapan penuh, belakang putus-putus. */
  const Prism: React.FC<{y: number; h: number; r1: number; r2: number; deco?: 'glass' | 'lattice'}> = ({y, h, r1, r2, deco}) => { const b = hex(r1, E, rot), u = hex(r2, E, rot); return (
    <g transform={`translate(${CX} ${y})`}>
      {b.map((p, i) => { const q = b[(i + 1) % 6], p2 = u[i], q2 = u[(i + 1) % 6], fr = p[1] + q[1] > 0; const at = (a: number, v: number) => { const x0 = p[0] + (q[0] - p[0]) * a, y0 = p[1] + (q[1] - p[1]) * a, x1 = p2[0] + (q2[0] - p2[0]) * a, y1 = p2[1] + (q2[1] - p2[1]) * a - h; return `${(x0 + (x1 - x0) * v).toFixed(1)} ${(y0 + (y1 - y0) * v).toFixed(1)}`; }; return (
        <g key={i} opacity={fr ? 1 : 0.35}><path d={`M${at(0, 0)}L${at(1, 0)}L${at(1, 1)}L${at(0, 1)}Z`} fill={fr ? '#9fd0ff' : 'none'} fillOpacity={0.09} strokeDasharray={fr ? undefined : '8 8'} />
          {fr && deco === 'glass' && <><path d={`M${at(0.14, 0.06)}L${at(0.86, 0.06)}L${at(0.86, 0.62)}Q${at(0.8, 0.84)} ${at(0.5, 0.94)}Q${at(0.2, 0.84)} ${at(0.14, 0.62)}Z`} strokeWidth={2.4} /><path d={`M${at(0.5, 0.22)}L${at(0.72, 0.46)}L${at(0.5, 0.7)}L${at(0.28, 0.46)}ZM${at(0.28, 0.3)}L${at(0.72, 0.3)}L${at(0.72, 0.62)}L${at(0.28, 0.62)}Z`} strokeWidth={2} /></>}
          {fr && deco === 'lattice' && [0.2, 0.5, 0.8].map((a) => <path key={a} d={`M${at(a - 0.13, 0.12)}L${at(a - 0.13, 0.6)}Q${at(a, 1.02)} ${at(a + 0.13, 0.6)}L${at(a + 0.13, 0.12)}Z`} strokeWidth={2.2} />)}</g>); })}
      <path d={pl(u.map((q) => [q[0], q[1] - h]))} fill="#9fd0ff" fillOpacity={0.06} />
    </g>); };
  const g = e * 43, y0 = 930, base = y0, body = y0 - 62 - g, gal = body - 300 - g, roof = gal - 72 - g, ring = roof - 170 - g, flame = body - 6;
  const Dim: React.FC<{a: number; b: number; x: number}> = ({a, b, x}) => <g strokeWidth={2.2}><path d={`M${x} ${a}V${b}`} /><path d={`M${x - 6} ${a - 14}L${x} ${a}L${x + 6} ${a - 14}M${x - 6} ${b + 14}L${x} ${b}L${x + 6} ${b + 14}`} fill="none" /><path d={`M${CX + 210} ${a}H${x + 18}M${CX + 210} ${b}H${x + 18}`} opacity={0.5} strokeDasharray="4 6" /><circle cx={x} cy={(a + b) / 2} r={5} fill={L} /></g>;
  return (
    <AbsoluteFill style={{background: '#123f8c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg" cx="0.65" cy="0.5" r="0.8"><stop offset="0" stopColor="#2563bd" /><stop offset="1" stopColor="#0c2f6e" /></radialGradient><radialGradient id="gl"><stop offset="0" stopColor="#ffe28a" stopOpacity="0.7" /><stop offset="1" stopColor="#ffe28a" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <g stroke={L}>{Array.from({length: 49}, (_, i) => <path key={i} d={`M${i * 40} 0V${H}`} strokeWidth={i % 4 ? 1 : 2} opacity={i % 4 ? 0.09 : 0.16} />)}{Array.from({length: 28}, (_, i) => <path key={`h${i}`} d={`M0 ${i * 40}H${W}`} strokeWidth={i % 4 ? 1 : 2} opacity={i % 4 ? 0.09 : 0.16} />)}</g>
        <g stroke={L} fill="none"><rect x={30} y={30} width={W - 60} height={H - 60} strokeWidth={4} /><rect x={44} y={44} width={W - 88} height={H - 88} strokeWidth={1.8} />{[[30, 30], [W - 30, 30], [30, H - 30], [W - 30, H - 30]].map(([x, y], i) => <path key={i} d={`M${x - 16} ${y}H${x + 16}M${x} ${y - 16}V${y + 16}`} strokeWidth={3} />)}</g>
        {/* pandangan atas */}
        <g transform="translate(330 790)" stroke={L} fill="none" strokeWidth={3}><circle r={176} strokeWidth={1.6} strokeDasharray="12 7 3 7" /><path d="M-206 0H206M0 -206V206" strokeWidth={1.6} strokeDasharray="26 7 5 7" opacity={0.7} /><path d={pl(hex(150, 1, rot))} fill="#9fd0ff" fillOpacity={0.09} /><path d={pl(hex(118, 1, rot))} strokeWidth={2} /><path d={pl(hex(60, 1, rot + TAU / 12))} strokeWidth={2} /><path d={hex(150, 1, rot).map((p) => `M0 0L${p[0]} ${p[1]}`).join('')} strokeWidth={1.8} opacity={0.75} /><circle r={26} /><circle r={9} fill={L} /><path d={`M176 0A176 176 0 0 1 ${Math.cos(TAU / 6) * 176} ${Math.sin(TAU / 6) * 176}`} strokeWidth={6} opacity={0.9} /></g>
        {/* paksi */}
        <path d={`M${CX} 60V1030`} stroke={L} strokeWidth={2} strokeDasharray="30 9 6 9" opacity={0.6} strokeDashoffset={-t * 108} />
        <g stroke={L} fill="none" strokeWidth={3.6} strokeLinejoin="round">
          {/* garis letup antara bahagian */}
          {[[base - 62, body], [body - 300, gal], [gal - 72, roof], [roof - 170, ring]].map(([a, b], i) => <path key={i} d={hex([190, 172, 150, 60][i], E, rot).map((p) => `M${CX + p[0]} ${a + p[1]}V${b + p[1]}`).join('')} strokeWidth={1.8} strokeDasharray="5 7" opacity={0.65 * Math.min(1, e * 3)} />)}
          <Prism y={base} h={30} r1={220} r2={220} /><Prism y={base - 30} h={32} r1={206} r2={176} />
          {/* lilin */}
          <g transform={`translate(${CX} ${flame - e * 20})`}><circle cy={-140} r={120} fill="url(#gl)" stroke="none" opacity={0.75 + 0.15 * wave(t, 4)} /><path d="M-26 0V-90A26 7 0 0 1 26 -90V0A26 7 0 0 1 -26 0Z" /><path d={`M0 -96C-20 -116 -12 -136 ${wave(t, 3) * 5} -164C14 -136 20 -116 0 -96Z`} fill="#ffe28a" stroke="#ffe9ab" /></g>
          <Prism y={body} h={300} r1={176} r2={176} deco="glass" /><Prism y={gal} h={26} r1={206} r2={206} /><Prism y={gal - 26} h={46} r1={150} r2={150} deco="lattice" />
          <g transform={`translate(${CX} ${roof})`}><path d={pl(hex(172, E, rot))} />{hex(172, E, rot).map((p, i) => <path key={i} d={`M${p[0]} ${p[1]}C${p[0] * 1.02} ${p[1] - 90} ${p[0] * 0.3} ${-110} ${p[0] * 0.16} -166`} opacity={p[1] > -4 ? 1 : 0.35} strokeDasharray={p[1] > -4 ? undefined : '8 8'} />)}<path d="M-28 -166A28 7 0 0 0 28 -166A28 7 0 0 0 -28 -166Z" /></g>
          <g transform={`translate(${CX} ${ring})`}><path d="M-22 0V-18H22V0A22 5 0 0 1 -22 0Z" /><circle cy={-50} r={32} /><circle cy={-50} r={22} strokeWidth={2.4} /></g>
          <Dim a={ring - 82} b={roof - 166} x={1700} /><Dim a={roof - 166} b={gal - 72} x={1700} /><Dim a={body - 300} b={body} x={1700} /><Dim a={base - 62} b={base + 40} x={1700} />
          <path d={`M${CX - 220} 1000V1024M${CX + 220} 1000V1024M${CX - 220} 1014H${CX + 220}M${CX - 204} 1007L${CX - 220} 1014L${CX - 204} 1021M${CX + 204} 1007L${CX + 220} 1014L${CX + 204} 1021`} strokeWidth={2.2} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
