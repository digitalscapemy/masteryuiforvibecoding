import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Art deco: tingkap kedai pajak gadai simetri, tiga bola emas, jam/gitar/cincin/trompet pada alas berpusing. */
const G = '#e8bd62', GD = '#9b6f22', C = 960;
const Rays: React.FC<{n: number; r: number; a: number}> = ({n, r, a}) => <g>{Array.from({length: n}, (_, i) => { const q = a + (i / n) * TAU, d = Math.PI / n / 2; return <path key={i} d={`M0 0L${Math.cos(q - d) * r} ${Math.sin(q - d) * r}L${Math.cos(q + d) * r} ${Math.sin(q + d) * r}Z`} fill={G} opacity={0.12} />; })}</g>;
const Plinth: React.FC<{x: number; y: number; w: number; h: number}> = ({x, y, w, h}) => (
  <g transform={`translate(${x} ${y})`}><rect x={-w / 2} width={w} height={h} fill="#0d2a26" /><rect x={-w / 2 - 14} width={w + 28} height={18} fill={G} /><rect x={-w / 2 - 14} y={18} width={w + 28} height={6} fill={GD} />{[-3, -2, -1, 0, 1, 2, 3].map((i) => <path key={i} d={`M${(i * w) / 8} 40V${h}`} stroke={GD} strokeWidth={4} opacity={0.7} />)}</g>
);

export const W107PawnWindow: React.FC = () => {
  const t = useT(), beam = wave(t, 1), sw = wave(t, 2) * 7;
  const glint = (p: number) => Math.max(0, wave(t, 2, p)) ** 8;
  const Star: React.FC<{x: number; y: number; s: number; p: number}> = ({x, y, s, p}) => { const k = glint(p) * s; return <path d={`M${x} ${y - k}L${x + k * 0.14} ${y - k * 0.14}L${x + k} ${y}L${x + k * 0.14} ${y + k * 0.14}L${x} ${y + k}L${x - k * 0.14} ${y + k * 0.14}L${x - k} ${y}L${x - k * 0.14} ${y - k * 0.14}Z`} fill="#fffbe6" />; };
  return (
    <AbsoluteFill style={{background: '#080d10'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="wl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b1216" /><stop offset="1" stopColor="#141f23" /></linearGradient>
          <radialGradient id="in" cx=".5" cy=".55" r=".75"><stop offset="0" stopColor="#1f7565" /><stop offset=".55" stopColor="#104339" /><stop offset="1" stopColor="#061a17" /></radialGradient>
          <linearGradient id="bm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe7a8" stopOpacity=".55" /><stop offset="1" stopColor="#ffe7a8" stopOpacity="0" /></linearGradient>
          <radialGradient id="bl" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#fff4c9" /><stop offset=".35" stopColor="#f0c467" /><stop offset="1" stopColor="#7c5312" /></radialGradient>
          <linearGradient id="gd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8d6218" /><stop offset=".4" stopColor="#fbe19a" /><stop offset="1" stopColor="#a4751f" /></linearGradient>
          <clipPath id="win"><path d="M330 1000V420L420 330H1500L1590 420V1000Z" /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#wl)" />
        {[0, 1, 2, 3, 4].map((i) => <g key={i}><path d={`M${60 + i * 40} 0V1080M${W - 60 - i * 40} 0V1080`} stroke={GD} strokeWidth={i === 2 ? 8 : 3} opacity={0.5} /></g>)}
        <path d="M290 1020V400L400 290H1520L1630 400V1020" fill="#0a1114" stroke={G} strokeWidth={10} /><path d="M312 1010V410L410 312H1510L1608 410V1010" fill="none" stroke={GD} strokeWidth={4} />
        <g clipPath="url(#win)">
          <rect x={330} y={330} width={1260} height={690} fill="url(#in)" />
          <g transform={`translate(${C} 700)`}><Rays n={24} r={900} a={(t * TAU) / 24} /></g>
          <path d={`M${C - 30} 330H${C + 30}L${C + beam * 420 + 230} 1000H${C + beam * 420 - 230}Z`} fill="url(#bm)" />
          <path d={`M520 330H560L${700 - beam * 200} 1000H${420 - beam * 200}Z`} fill="url(#bm)" opacity={0.6} /><path d={`M1360 330H1400L${1500 - beam * 200} 1000H${1220 - beam * 200}Z`} fill="url(#bm)" opacity={0.6} />
          <rect x={330} y={920} width={1260} height={90} fill="#0a211d" /><rect x={330} y={914} width={1260} height={10} fill={G} />
          <Plinth x={520} y={800} w={210} h={120} /><Plinth x={C} y={740} w={270} h={180} /><Plinth x={1400} y={800} w={210} h={120} /><Plinth x={735} y={860} w={150} h={60} /><Plinth x={1185} y={860} w={150} h={60} />
          {/* gitar */}
          <g transform={`translate(520 800) rotate(${-9 + wave(t, 1, 0.2) * 3})`}>
            <rect x={-10} y={-400} width={20} height={210} fill="#5a3317" /><rect x={-17} y={-442} width={34} height={52} rx={6} fill="#7c4a22" />{[-430, -414, -398].map((y) => <g key={y} fill={G}><circle cx={-23} cy={y} r={5} /><circle cx={23} cy={y} r={5} /></g>)}
            <path d="M0 -222C52 -222 60 -170 46 -138C82 -112 88 0 0 0C-88 0 -82 -112 -46 -138C-60 -170 -52 -222 0 -222Z" fill="#b4602a" stroke={G} strokeWidth={6} /><circle cy={-118} r={26} fill="#2a1409" stroke={G} strokeWidth={5} /><rect x={-28} y={-46} width={56} height={10} fill="#2a1409" />
            {[-6, -2, 2, 6].map((x) => <path key={x} d={`M${x} -430V-42`} stroke="#fdf0c8" strokeWidth={1.6} />)}
          </g>
          {/* jam meja deco */}
          <g transform={`translate(${C} 740)`}>
            <path d="M-120 0V-170L-70 -290H70L120 -170V0Z" fill="#0c1f1c" stroke="url(#gd)" strokeWidth={10} /><circle cy={-170} r={78} fill="#fdf3d4" stroke={G} strokeWidth={9} />
            {Array.from({length: 12}, (_, i) => <path key={i} d="M0 -64V-52" stroke="#2a1c08" strokeWidth={i % 3 ? 4 : 8} transform={`translate(0 -170) rotate(${i * 30})`} />)}
            <g transform="translate(0 -170)"><path d="M0 8V-36" stroke="#2a1c08" strokeWidth={8} strokeLinecap="round" transform={`rotate(${t * 360})`} /><path d="M0 12V-56" stroke="#a4381f" strokeWidth={5} strokeLinecap="round" transform={`rotate(${t * 1080})`} /><circle r={7} fill="#2a1c08" /></g>
            <rect x={-44} y={-78} width={88} height={66} fill="#061210" stroke={GD} strokeWidth={4} /><g transform={`translate(0 -78) rotate(${sw * 2.4})`}><path d="M0 0V44" stroke={G} strokeWidth={4} /><circle cy={48} r={11} fill="url(#bl)" /></g>
          </g>
          {/* cincin */}
          <g transform="translate(735 860)"><path d="M-46 0L-34 -30H34L46 0Z" fill="#7d1f2f" /><g transform={`translate(0 -74) scale(${Math.cos(t * TAU)} 1)`}><circle r={42} fill="none" stroke={G} strokeWidth={13} /></g><path d={`M0 -154L${30 * (0.6 + 0.4 * Math.abs(Math.cos(t * TAU)))} -134L0 -104L${-30 * (0.6 + 0.4 * Math.abs(Math.cos(t * TAU)))} -134Z`} fill="#c9fff3" stroke="#fff" strokeWidth={3} /></g>
          {/* kalung mutiara / arloji */}
          <g transform="translate(1185 860)"><path d="M-40 0L-22 -120H22L40 0Z" fill="#7d1f2f" />{Array.from({length: 13}, (_, i) => { const a = (i / 12) * Math.PI; return <circle key={i} cx={Math.cos(a) * 32} cy={-118 + Math.sin(a) * 62} r={8} fill="#fff6e4" stroke="#b7a27c" strokeWidth={1.5} />; })}<circle cy={-46} r={12} fill="#3fe0bb" stroke={G} strokeWidth={4} /></g>
          {/* trompet */}
          <g transform={`translate(1400 800) rotate(${wave(t, 1, 0.6) * 3})`}>
            <path d="M-110 -120H40C70 -120 90 -150 120 -178V-40C90 -70 70 -98 40 -98H-110Z" fill="url(#gd)" stroke="#6c4710" strokeWidth={3} /><ellipse cx={120} cy={-109} rx={16} ry={70} fill="#7c5312" stroke={G} strokeWidth={5} /><path d="M-70 -108C-96 -108 -96 -50 -66 -50H30C62 -50 62 -108 30 -108" stroke={G} strokeWidth={13} fill="none" />{[-34, -8, 18].map((x, i) => <g key={x}><rect x={x - 9} y={-138} width={18} height={86} rx={6} fill="#f4d385" stroke="#6c4710" strokeWidth={2} /><rect x={x - 11} y={-154 + 9 * Math.max(0, wave(t, 3, i / 3))} width={22} height={9} rx={4} fill="#fffbe6" /></g>)}<path d="M-124 -118V-100" stroke={G} strokeWidth={12} strokeLinecap="round" /><path d="M-10 -40V0" stroke="#5a3d12" strokeWidth={12} />
          </g>
          <Star x={560} y={560} s={54} p={0.1} /><Star x={740} y={735} s={70} p={0.55} /><Star x={1185} y={815} s={48} p={0.3} /><Star x={1490} y={640} s={60} p={0.8} />
          <path d={`M${200 + ((t * 2) % 1) * 1900} 300l120 0L${100 + ((t * 2) % 1) * 1900} 1020h-120Z`} fill="#fff" opacity={0.07} />
        </g>
        {/* tiga bola emas */}
        <g transform={`translate(${C} 0)`}>
          <path d="M-150 80H150M0 0V80M-150 80V140M150 80V140M0 80V190" stroke={G} strokeWidth={10} /><path d="M-190 80L-150 56L-110 80M190 80L150 56L110 80" stroke={GD} strokeWidth={6} fill="none" />
          {[[-150, 178, 0], [150, 178, 0.5], [0, 236, 0.25]].map(([x, y, p]) => <g key={x} transform={`rotate(${wave(t, 1, p) * 2.6} ${x} 80)`}><circle cx={x} cy={y} r={50} fill="url(#bl)" /><path d={`M${x - 26} ${y - 22}q14 -18 36 -14`} stroke="#fff" strokeWidth={7} opacity={0.8} strokeLinecap="round" fill="none" /></g>)}
        </g>
        <rect y={1016} width={W} height={64} fill="#05090b" /><rect y={1016} width={W} height={7} fill={GD} />
        {[330, 1590].map((x) => <g key={x} transform={`translate(${x} 1016)`}><path d="M-60 0L0 -60L60 0" fill="#0a1114" stroke={G} strokeWidth={6} /><path d="M-32 0L0 -32L32 0" fill={GD} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
