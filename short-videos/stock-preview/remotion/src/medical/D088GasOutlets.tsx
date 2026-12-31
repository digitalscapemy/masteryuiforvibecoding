import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const seg = (t: number, a: number, b: number) => { const k = Math.min(1, Math.max(0, (t - a) / (b - a))); return k * k * (3 - 2 * k); };
/** Naik a..b, tahan, turun c..d. */
const win = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };

/** Panel gas perubatan di kepala katil: empat hos berwarna membawa aliran, jarum dan lampu hidup. */
export const D088GasOutlets: React.FC = () => {
  const t = useT(), C = ['#22b07d', '#f5b82e', '#3f8fe0', '#8c96a5'], D = ['#157a55', '#c08a14', '#2565a8', '#5c6573'];
  return (
    <Sv bg="#f2f6f6">
      <defs><G id="wl" v s="0 #ffffff, 1 #dbe7e8" /><G id="pn" v s="0 #ffffff, .7 #edf3f4, 1 #c5d3d6" /><G id="mt" d="0 0 1 1" s="0 #ffffff, .5 #b4c2c7, 1 #eef3f4" /></defs>
      <rect width={W} height={H} fill="url(#wl)" />{N(5).map((i) => <path key={i} d={`M${i * 480} 0V1080`} stroke="#c9d8da" strokeWidth={3} />)}<rect x={-20} y={318} width={1960} height={290} fill="#8fa6ab" opacity={0.25} /><rect x={-20} y={290} width={1960} height={290} fill="url(#pn)" /><rect x={-20} y={290} width={1960} height={17} fill="#9fd8d0" /><rect x={-20} y={556} width={1960} height={24} fill="#a9bbbf" />{N(9).map((i) => <path key={i} d={`M${80 + i * 220} 568h60`} stroke="#eef3f4" strokeWidth={6} strokeLinecap="round" />)}
      <rect x={-20} y={262} width={1960} height={26} fill="#fff" /><path d="M0 262L-200 -20H2120L1920 262Z" fill="#fffbe0" opacity={0.6 + 0.12 * wave(t, 1)} />
      {C.map((c, i) => { const x = 350 + i * 410, a = 26 * wave(t, 1, i / 4), pth = `M${x} 520C${x} 760 ${x - 190 + a} 700 ${x - 170 + a} 860S${x + 60} 1000 ${x + 30} 1130`; return (
        <g key={i}>
          <path d={pth} stroke="#5c7478" strokeOpacity={0.18} strokeWidth={40} fill="none" transform="translate(20 26)" /><path d={pth} stroke={D[i]} strokeWidth={40} fill="none" /><path d={pth} stroke={c} strokeWidth={31} fill="none" /><path d={pth} stroke="#fff" strokeOpacity={0.35} strokeWidth={7} fill="none" transform="translate(-8 -2)" /><path d={pth} stroke="#fff" strokeWidth={12} strokeLinecap="round" strokeDasharray="1 47" strokeDashoffset={(i === 3 ? 1 : -1) * t * 48 * (10 + i * 2)} fill="none" />
          <rect x={x - 118} y={330} width={236} height={206} rx={26} fill={c} /><rect x={x - 118} y={330} width={236} height={22} rx={11} fill="#fff" opacity={0.35} /><circle cx={x} cy={440} r={76} fill="url(#mt)" /><circle cx={x} cy={440} r={56} fill={D[i]} /><circle cx={x} cy={440} r={42} fill="url(#mt)" /><rect x={x - 27} y={440} width={54} height={100} rx={12} fill="url(#mt)" /><rect x={x - 33} y={520} width={66} height={42} rx={10} fill={D[i]} />
          <g transform={`rotate(${40 * win(mod(t * 2 + i / 4), 0.1, 0.25, 0.55, 0.7)} ${x} 440)`}><rect x={x - 56} y={432} width={112} height={16} rx={8} fill={D[i]} opacity={0.85} /></g><circle cx={x} cy={440} r={13} fill="#fff" />
          <circle cx={x + 90} cy={362} r={11} fill={mix(D[i], '#ffffff', 0.5 + 0.5 * wave(t, 4, i / 4))} />
          <g transform={`translate(${x} 180)`}><path d="M0 60V150" stroke="#a9bbbf" strokeWidth={18} /><circle r={72} fill="url(#mt)" /><circle r={58} fill="#fff" />{N(9).map((q) => <path key={q} transform={`rotate(${-120 + q * 30})`} d="M0 -52v10" stroke="#4d6166" strokeWidth={4} />)}<path d="M-38 22A44 44 0 0 1 -38 -22" stroke={c} strokeWidth={9} fill="none" /><g transform={`rotate(${-20 + 50 * wave(t, 1, i / 4) + 6 * wave(t, 6, i / 3)})`}><path d="M-5 13L0 -44L5 13Z" fill="#e0523f" /></g><circle r={8} fill="#4d6166" /></g>
        </g>); })}
    </Sv>
  );
};
