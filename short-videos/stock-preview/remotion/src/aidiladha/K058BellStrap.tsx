import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Art deco: lima loceng lembu tergantung pada tali kulit, berayun bergilir seperti gelombang dengan gelang bunyi. */
type Pt = [number, number];
const f1 = (n: number) => n.toFixed(1);
/** Lengkung licin (Catmull-Rom) melalui titik. */
const curve = (p: Pt[], closed = true) => {
  const n = p.length, g = (i: number) => (closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
    d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`;
  }
  return closed ? d + 'Z' : d;
};
/** Tiub berlainan tebal sepanjang titik (kaki, leher, tanduk, ekor). */
const tube = (p: Pt[], w: number[]) => {
  const l: Pt[] = [], r: Pt[] = [];
  p.forEach(([x, y], i) => {
    const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], q = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const nx = (-(b[1] - a[1]) / q) * w[i] / 2, ny = ((b[0] - a[0]) / q) * w[i] / 2;
    l.push([x + nx, y + ny]); r.unshift([x - nx, y - ny]);
  });
  return curve([...l, ...r]);
};
const GD = '#d9a441', CR = '#f7e7bf', DG = '#08241f', TL = '#1f6a5c';
const strap = (x: number) => 250 + 74 * Math.sin((x / W) * Math.PI);
export const K058BellStrap: React.FC = () => {
  const t = useT(), B = [{x: 300, s: 0.78}, {x: 610, s: 0.95}, {x: 960, s: 1.2}, {x: 1310, s: 0.95}, {x: 1620, s: 0.78}];
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#15493f" /><stop offset="1" stopColor={DG} /></linearGradient><linearGradient id="cp" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7a3a1a" /><stop offset=".22" stopColor="#e89a5a" /><stop offset=".34" stopColor="#ffe0b4" /><stop offset=".5" stopColor="#d07a3a" /><stop offset=".8" stopColor="#8a4420" /><stop offset="1" stopColor="#c9743a" /></linearGradient><linearGradient id="lt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a8623a" /><stop offset=".5" stopColor="#7a3f22" /><stop offset="1" stopColor="#4a2312" /></linearGradient><radialGradient id="hl"><stop offset="0" stopColor="#ffdf9a" stopOpacity=".35" /><stop offset="1" stopColor="#ffdf9a" stopOpacity="0" /></radialGradient><linearGradient id="gd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe9ad" /><stop offset=".5" stopColor={GD} /><stop offset="1" stopColor="#8a6018" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* kipas deco */}
        {Array.from({length: 33}, (_, i) => { const a = Math.PI + (i / 32) * Math.PI, k = 0.35 + 0.3 * wave(t, 1, -Math.abs(i - 16) / 32); return <path key={i} d={`M960 1080L${f1(960 + Math.cos(a - 0.03) * 1500)} ${f1(1080 + Math.sin(a - 0.03) * 1500)}L${f1(960 + Math.cos(a + 0.03) * 1500)} ${f1(1080 + Math.sin(a + 0.03) * 1500)}Z`} fill={TL} opacity={k * 0.62} />; })}
        {[250, 330, 410, 700, 712].map((r, i) => <path key={r} d={`M${960 - r} 1080A${r} ${r} 0 0 1 ${960 + r} 1080`} stroke={GD} strokeWidth={i === 3 ? 9 : 4} fill="none" opacity={0.75} />)}{[0, 1, 2, 3, 4, 5, 6].map((i) => { const a = Math.PI + ((i + 0.5) / 7) * Math.PI; return <g key={i} transform={`translate(${f1(960 + Math.cos(a) * 555)} ${f1(1080 + Math.sin(a) * 555)}) rotate(${f1((a * 360) / TAU + 90)})`}><path d="M0 -96L40 0L0 96L-40 0Z" fill="none" stroke={GD} strokeWidth={4} /><path d="M0 -58L22 0L0 58L-22 0Z" fill={GD} opacity={0.55 + 0.4 * wave(t, 2, -i / 7)} /></g>; })}
        <path d="M850 1080A110 110 0 0 1 1070 1080Z" fill="url(#gd)" />
        {[0, 1].map((k) => <g key={k} transform={k ? `translate(${W} 0) scale(-1 1)` : undefined}><path d="M44 0V1080M62 0V1080" stroke={GD} strokeWidth={4} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M62 ${1080 - i * 34}H${230 - i * 42}V1080`} stroke={GD} strokeWidth={4} fill="none" />)}</g>)}
        {/* loceng */}
        {B.map((b, i) => { const an = 17 * wave(t, 3, -i / 5), cl = 25 * wave(t, 3, -i / 5 - 0.09), y = strap(b.x) + 26, u = (t * 6 + 6 - (i * 2) / 5) % 1, ring = <g>{[0, 1, 2].map((q) => <path key={q} d={`M${-(170 + q * 26 + u * 40)} ${170 - 60}A${190 + q * 26} ${190 + q * 26} 0 0 0 ${-(150 + q * 26 + u * 40)} ${230}M${170 + q * 26 + u * 40} ${110}A${190 + q * 26} ${190 + q * 26} 0 0 1 ${150 + q * 26 + u * 40} 230`} stroke={CR} strokeWidth={6 - q} fill="none" strokeLinecap="round" opacity={(1 - u) * (0.8 - q * 0.2)} />)}</g>;
          return <g key={i}><circle cx={b.x} cy={y + 190 * b.s} r={250 * b.s} fill="url(#hl)" /><g transform={`translate(${b.x} ${y}) scale(${b.s})`}>{ring}
            <g transform={`rotate(${f1(an)})`}><g transform={`translate(0 196) rotate(${f1(cl - an)})`}><path d="M0 0V74" stroke="#4a2312" strokeWidth={13} /><circle cy={90} r={25} fill="url(#gd)" stroke="#5a3a10" strokeWidth={4} /></g>
              <path d="M-26 -8V26M26 -8V26" stroke="#7a3a1a" strokeWidth={13} /><path d="M-34 24H34" stroke="url(#gd)" strokeWidth={20} strokeLinecap="round" />
              <path d="M-52 32H52C78 36 82 60 84 96C88 160 104 212 134 246H-134C-104 212 -88 160 -84 96C-82 60 -78 36 -52 32Z" fill="url(#cp)" stroke="#4a2312" strokeWidth={5} /><path d="M-134 246C-140 262 -130 270 -118 270H118C130 270 140 262 134 246Z" fill="url(#gd)" stroke="#4a2312" strokeWidth={5} />
              <path d="M-86 96H86M-90 116H90" stroke="#5a2a12" strokeWidth={5} opacity={0.8} />{[-3, -2, -1, 0, 1, 2, 3].map((q) => <path key={q} d={`M${q * 24} 132L${q * 27 + 12} 172L${q * 30} 212L${q * 27 - 12} 172Z`} fill={q % 2 ? '#5a2a12' : 'none'} stroke="#5a2a12" strokeWidth={4} opacity={0.75} />)}<path d="M-46 48C-58 60 -60 84 -62 104" stroke="#fff1d4" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.7} />
            </g></g></g>; })}
        {/* tali kulit */}
        <path d={'M' + Array.from({length: 49}, (_, i) => `${i * 40} ${f1(strap(i * 40) + 14)}`).join('L')} stroke="#04120f" strokeWidth={92} fill="none" opacity={0.4} /><path d={'M' + Array.from({length: 49}, (_, i) => `${i * 40} ${f1(strap(i * 40))}`).join('L')} stroke="url(#lt)" strokeWidth={88} fill="none" /><path d={'M' + Array.from({length: 49}, (_, i) => `${i * 40} ${f1(strap(i * 40))}`).join('L')} stroke="#7a3f22" strokeWidth={80} fill="none" />{[-32, 32].map((d) => <path key={d} d={'M' + Array.from({length: 49}, (_, i) => `${i * 40} ${f1(strap(i * 40) + d)}`).join('L')} stroke={CR} strokeWidth={4} strokeDasharray="17 12" fill="none" opacity={0.85} />)}
        {Array.from({length: 24}, (_, i) => { const x = 40 + i * 80, near = B.some((b) => Math.abs(b.x - x) < 46), y = strap(x); return near ? null : <g key={i} transform={`translate(${x} ${f1(y)})`}><path d="M0 -20L20 0L0 20L-20 0Z" fill="url(#gd)" stroke="#4a2312" strokeWidth={3} /><circle r={6} fill={i % 2 ? '#b8382a' : TL} /></g>; })}
        {B.map((b, i) => <g key={i} transform={`translate(${b.x} ${f1(strap(b.x))}) scale(${b.s})`}><rect x={-46} y={-50} width={92} height={98} rx={12} fill="url(#gd)" stroke="#5a3a10" strokeWidth={5} /><rect x={-26} y={-32} width={52} height={62} rx={6} fill="#5a2a12" /><path d="M0 -32V30" stroke="url(#gd)" strokeWidth={9} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
