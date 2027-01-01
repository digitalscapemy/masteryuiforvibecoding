import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;

const CY = 470;
export const X0051BlownBauble: React.FC = () => {
  const t = useT();

  const u = mod(t + 0.45), gr = ss(0.06, 0.62, u), out = ss(0.8, 0.98, u), R = 26 + gr * 168 + 5 * wave(t, 6) * (1 - out), heat = 1 - ss(0.4, 0.78, u), bx = 560 + R * 1.02 + out * 1700, by = CY + 6 * wave(t, 12) * (1 - out) - out * 0;
  const c1 = mix('#c2182f', '#ffe08a', heat), c2 = mix('#5c0714', '#ff7a1c', heat), ng = ss(0.9, 0.99, u);
  return (
    <Svg bg="#120c0d">
      <defs><RG id="b" c={['#5c2a14', '#2a1512 .4', '#0c0809']} x={0.38} y={0.55} r={0.75} /><RG id="h" c={['#ffb347 0 .85', '#ff6a1c .4 .3', '#ff6a1c 1 0']} /><LG id="fl" c={['#4fb4ff 0 0', '#6ec6ff .25 .8', '#ffd76a .6 .9', '#ff7a2a 1 .1']} /><LG id="pp" c={['#e9edf0', '#8d979e .5', '#3b4247']} /><RG id="gl" c={[mix(c1, '#ffffff', 0.35 + 0.3 * heat), c1 + ' .5', c2]} x={0.36} y={0.32} r={0.78} /><LG id="bn" c={['#5b3b28', '#2c1a12']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />
      {rg(3, 11, (r, i) => <g key={i} transform={`translate(${1120 + i * 74} ${180 + (i % 2) * 8})`} opacity={0.5}><path d={`M0 0V${60 + r() * 90}`} stroke="#6b4a3a" strokeWidth={4} /><circle cy={90 + r() * 70} r={16 + r() * 22} fill={['#7d1f2c', '#2f5f6a', '#8a6a2a', '#3f6a45'][i % 4]} /></g>)}<rect x={1080} y={166} width={860} height={12} fill="#4b3126" opacity={0.7} />
      <circle cx={600} cy={560} r={720} fill="url(#h)" opacity={0.35 + 0.06 * wave(t, 7)} />
      <rect y={900} width={W} height={180} fill="url(#bn)" /><path d={`M0 900H${W}`} stroke="#8a5a3a" strokeWidth={4} />
      <path d="M560 1000V780Q560 740 600 740H640Q680 740 680 780V1000Z" fill="#39424a" /><rect x={586} y={690} width={68} height={60} rx={8} fill="#77838b" /><rect x={520} y={960} width={200} height={46} rx={8} fill="#242b30" /><path d="M680 900C800 940 820 1020 960 1040" stroke="#b5482c" strokeWidth={16} fill="none" strokeLinecap="round" />
      {[[1, '#ff7a2a', 0.5], [0.72, '#ffb84a', 0.75], [0.42, '#8ad4ff', 0.95]].map(([s, c, o], i) => { const q = s as number, w = 62 * q, tp = 690 - 300 * q * (0.92 + 0.08 * wave(t, 9, i * 0.2)), k = 14 * wave(t, 8, i * 0.3); return <path key={i} d={`M${620 - 24 * q} 692C${620 - w * 1.3} ${600} ${620 - w * 0.7 + k} ${tp + 90} ${620 + k} ${tp}C${620 + w * 0.7 + k} ${tp + 90} ${620 + w * 1.3} 600 ${620 + 24 * q} 692Z`} fill={c as string} opacity={o as number} />; })}
      <g transform={`rotate(${0.3 * wave(t, 12)} 0 ${CY})`}><rect x={-20} y={CY - 13} width={580} height={26} rx={6} fill="url(#pp)" />{seq(5).map((i) => <rect key={i} x={160 + i * 16} y={CY - 15} width={7} height={30} fill="#2a3035" opacity={0.6} />)}<path d={`M0 ${CY - 13 + mod(t * 6) * 26}H540`} stroke="#fff" strokeWidth={3} opacity={Math.sin(mod(t * 6) * Math.PI) * 0.6} /></g>
      <g opacity={ng}><circle cx={570} cy={CY} r={26 * ng} fill="#ffe9a8" /></g>
      {out < 0.999 && <g><path d={`M548 ${CY - 15}C${580 + 10 * gr} ${CY - 15} ${bx - R * 0.9} ${by - R * 0.3} ${bx - R * 0.7} ${by - R * 0.5}V${by + R * 0.5}C${bx - R * 0.9} ${by + R * 0.3} ${580 + 10 * gr} ${CY + 15} 548 ${CY + 15}Z`} fill={c2} opacity={out > 0.02 ? 0 : 0.95} /><circle cx={bx} cy={by} r={R * 2.1} fill="url(#h)" opacity={heat * 0.8} /><circle cx={bx} cy={by} r={R} fill="url(#gl)" />
        <path d={`M${bx - R * 0.7} ${by - R * 0.2}C${bx - R * 0.64} ${by - R * 0.56} ${bx - R * 0.34} ${by - R * 0.78} ${bx - R * 0.02} ${by - R * 0.8}C${bx - R * 0.3} ${by - R * 0.6} ${bx - R * 0.48} ${by - R * 0.4} ${bx - R * 0.7} ${by - R * 0.2}Z`} fill="#fff" opacity={0.75} /><path d={`M${bx + R * 0.2} ${by + R * 0.84}A${R * 0.86} ${R * 0.86} 0 0 0 ${bx + R * 0.8} ${by + R * 0.3}`} stroke="#ffc08a" strokeWidth={R * 0.07} fill="none" strokeLinecap="round" opacity={0.7} /><rect x={bx - R - 12} y={by - 14} width={22} height={28} rx={4} fill="#d9a94a" opacity={ss(0.74, 0.8, u)} /></g>}
      {rg(7, 70, (r, i) => { const p = mod(r() + t * (2 + (i % 3))), a = -Math.PI / 2 + (r() - 0.5) * 1.7, d = p * (260 + r() * 420), x = 620 + Math.cos(a) * d + 30 * Math.sin(p * 9 + i), y = 660 + Math.sin(a) * d + p * p * 180; return <path key={i} d={`M${x} ${y}l${Math.cos(a) * 12} ${Math.sin(a) * 12 + p * 8}`} stroke={p < 0.4 ? '#fff0b0' : '#ff9a3a'} strokeWidth={2 + r() * 2.5} strokeLinecap="round" opacity={(1 - p) * Math.min(1, p * 12)} />; })}
    </Svg>
  );
};
