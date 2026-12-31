import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kolaj kadbod: lori membawa guni beras zakat melintasi desa; lapisan bergulung satu kala. */
const Sh: React.FC<{children: React.ReactNode; d?: number}> = ({children, d = 12}) => <g><g style={{filter: 'brightness(0)'}} opacity={0.22} transform={`translate(${d * 0.6} ${d})`}>{children}</g>{children}</g>;
const R = mulberry32(141);
const FLECK = Array.from({length: 700}, () => ({x: R() * W, y: R() * H, l: 4 + R() * 12, a: R() * 180, c: R() > 0.5}));
const edge = (d: string) => <g fill="none"><path d={d} stroke="#f3dfb8" strokeWidth={9} /><path d={d} stroke="#a77a47" strokeWidth={9} strokeDasharray="3 7" opacity={0.7} /></g>;
const hill = (P: number, base: number, amp: number, k: number, ph: number) => { const n = 48; let d = ''; for (let i = 0; i <= n * 3; i++) { const x = (i / n) * P, y = base - amp * (0.5 + 0.5 * Math.sin(TAU * (i / n) * k + ph)) - amp * 0.35 * Math.sin(TAU * (i / n) * (k + 1) + ph * 2); d += `${i ? 'L' : 'M'}${x.toFixed(0)} ${y.toFixed(0)}`; } return d; };
const Tree: React.FC<{x: number; y: number; s: number; k: number}> = ({x, y, s, k}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><Sh d={8}><rect x={-9} y={-90} width={18} height={94} fill="#8d5f35" />{k ? <path d="M0 -270L70 -70H-70Z" fill="#4f8a5b" /> : <circle cy={-140} r={74} fill="#6fa35f" />}</Sh>{edge(k ? 'M0 -270L70 -70H-70Z' : 'M74 -140A74 74 0 1 1 -74 -140A74 74 0 1 1 74 -140Z')}</g>
);
const House: React.FC<{x: number; y: number; s: number; c: string; r: string}> = ({x, y, s, c, r}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><Sh d={8}><rect x={-80} y={-110} width={160} height={114} fill={c} /><path d="M-104 -104L0 -196L104 -104Z" fill={r} /></Sh>{edge('M-104 -104L0 -196L104 -104Z')}<path d="M-20 4V-46C-20 -66 0 -72 0 -78C0 -72 20 -66 20 -46V4Z" fill="#6b4425" /><rect x={-64} y={-80} width={28} height={34} fill="#fbeed0" /><rect x={36} y={-80} width={28} height={34} fill="#fbeed0" /></g>
);
const Sack: React.FC<{x: number; y: number; s?: number; m: number}> = ({x, y, s = 1, m}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><Sh d={6}><path d="M-62 0C-76 -40 -70 -84 -40 -104H40C70 -84 76 -40 62 0Z" fill="#f4e6c6" /><path d="M-40 -104C-54 -126 -30 -134 -14 -124C0 -138 22 -134 28 -124C48 -132 54 -118 40 -104Z" fill="#e6d2a6" /></Sh><path d="M-42 -103H42" stroke="#c2452f" strokeWidth={11} strokeLinecap="round" />
    {m === 0 && <path d="M0 -26C-34 -48 -20 -74 0 -58C20 -74 34 -48 0 -26Z" fill="#c2452f" />}{m === 1 && <g stroke="#3f7f5a" strokeWidth={7} strokeLinecap="round" fill="none"><path d="M0 -20V-78M0 -34Q-20 -40 -20 -54M0 -34Q20 -40 20 -54M0 -52Q-18 -58 -18 -72M0 -52Q18 -58 18 -72" /></g>}{m === 2 && <path d={Array.from({length: 16}, (_, i) => { const a = (i * TAU) / 16, q = i % 2 ? 17 : 27; return `${i ? 'L' : 'M'}${Math.cos(a) * q} ${-50 + Math.sin(a) * q}`; }).join('') + 'Z'} fill="#e0a02e" />}
    <path d="M-54 -14C-60 -40 -56 -70 -42 -88" stroke="#fff" strokeWidth={6} fill="none" opacity={0.6} strokeLinecap="round" /></g>
);
const Wheel: React.FC<{x: number; a: number}> = ({x, a}) => (
  <g transform={`translate(${x} 0)`}><Sh d={8}><circle r={78} fill="#4b3a2e" /></Sh><g transform={`rotate(${a})`}><circle r={70} fill="none" stroke="#7a624d" strokeWidth={8} strokeDasharray="12 10" /><circle r={48} fill="#e8cf9c" /><circle r={48} fill="none" stroke="#a77a47" strokeWidth={6} />{[0, 60, 120].map((q) => <rect key={q} x={-46} y={-6} width={92} height={12} fill="#c2452f" transform={`rotate(${q})`} />)}<circle r={16} fill="#f3dfb8" stroke="#a77a47" strokeWidth={5} /></g></g>
);
export const M414ZakatTruck: React.FC = () => {
  const t = useT(), P1 = 1920, bob = wave(t, 8) * 3 + wave(t, 5, 0.2) * 2.4;
  const far = hill(P1, 640, 110, 2, 0.6), mid = hill(P1, 740, 100, 1, 2.4);
  const lp = (k: number) => -P1 * ((t * k) % 1);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#e9cf9f" />
        <path d={Array.from({length: 61}, (_, i) => `M${i * 32} 0V${H}`).join('')} stroke="#d9b97f" strokeWidth={9} opacity={0.4} />
        {/* matahari + awan bertali */}
        <g transform={`translate(1560 210) rotate(${t * 30})`}><Sh><path d={Array.from({length: 48}, (_, i) => { const a = (i * TAU) / 48, q = i % 4 < 2 ? 128 : 100; return `${i ? 'L' : 'M'}${Math.cos(a) * q} ${Math.sin(a) * q}`; }).join('') + 'Z'} fill="#eda63a" /></Sh><circle r={78} fill="#f7c35c" /></g>
        {[[300, 170, 1, 0], [760, 110, 0.72, 0.4], [1180, 240, 0.6, 0.7]].map(([x, y, s, p], i) => <g key={i} transform={`rotate(${wave(t, 1, p) * 2.4} ${x} -300)`}><path d={`M${x} -20V${y - 30 * s}`} stroke="#9a7447" strokeWidth={3} /><g transform={`translate(${x} ${y}) scale(${s})`}><Sh><path d="M-130 40C-160 0 -110 -40 -80 -24C-66 -72 14 -76 30 -34C66 -60 128 -30 112 6C140 14 140 40 116 40Z" fill="#fbf1da" /></Sh>{edge('M-130 40C-160 0 -110 -40 -80 -24C-66 -72 14 -76 30 -34C66 -60 128 -30 112 6C140 14 140 40 116 40Z')}</g></g>)}
        <g transform={`translate(${lp(1)} 0)`}><Sh><path d={far + `V${H}H0Z`} fill="#c9a86a" /></Sh>{edge(far)}{[0, 1, 2].map((k) => <g key={k} transform={`translate(${k * P1} 0)`}><House x={420} y={585} s={0.62} c="#e6b98a" r="#a9563a" /><House x={1240} y={600} s={0.7} c="#d9a56c" r="#7b8f5a" /><Tree x={600} y={610} s={0.62} k={1} /><Tree x={1430} y={600} s={0.6} k={0} /><Tree x={150} y={610} s={0.5} k={1} /></g>)}</g>
        <g transform={`translate(${lp(2)} 0)`}><Sh><path d={mid + `V${H}H0Z`} fill="#8fa764" /></Sh>{edge(mid)}{[0, 1, 2].map((k) => <g key={k} transform={`translate(${k * P1} 0)`}><Tree x={260} y={740} s={1} k={0} /><Tree x={900} y={700} s={1.05} k={1} /><Tree x={1060} y={730} s={0.8} k={0} /><House x={1560} y={750} s={1} c="#eccf9a" r="#c2452f" /></g>)}</g>
        {/* jalan */}
        <Sh><rect y={826} width={W} height={260} fill="#a8794a" /></Sh>{edge(`M0 826H${W}`)}
        <path d={`M0 958H${W + 960}`} transform={`translate(${-320 * ((t * 18) % 1)} 0)`} stroke="#f7e8c6" strokeWidth={18} strokeDasharray="190 130" />
        {/* lori */}
        <ellipse cx={920} cy={940} rx={520} ry={24} fill="#3a2412" opacity={0.35} />
        <g transform={`translate(420 ${860 + bob}) rotate(${wave(t, 5) * 0.5})`}>
          <Sack x={120} y={-108} m={1} s={1.18} /><Sack x={286} y={-108} m={0} s={1.18} /><Sack x={452} y={-108} m={2} s={1.18} /><Sack x={204} y={-222 + wave(t, 8, 0.2) * 2} m={2} s={1.14} /><Sack x={370} y={-222 + wave(t, 8, 0.3) * 2} m={1} s={1.14} /><Sack x={288} y={-330 + wave(t, 8, 0.4) * 3} m={0} s={1.08} />
          <Sh><path d="M20 -170H580V-20H20Z" fill="#3f7f5a" /></Sh>{edge('M20 -170H580V-20H20Z')}
          {[0, 1, 2, 3].map((i) => <rect key={i} x={48 + i * 132} y={-142} width={106} height={92} fill="#5b9a70" />)}{[0, 1, 2, 3].map((i) => <path key={i} d={`M${101 + i * 132} -134l36 38l-36 38l-36 -38Z`} fill="#f0c869" />)}
          <Sh><path d="M590 -20V-300Q590 -326 616 -326H760Q786 -326 800 -300L846 -190L960 -160Q984 -152 984 -126V-20Z" fill="#c2452f" /></Sh>{edge('M590 -20V-300Q590 -326 616 -326H760Q786 -326 800 -300L846 -190L960 -160Q984 -152 984 -126V-20Z')}
          <path d="M636 -286H744L792 -186H636Z" fill="#cfe5e2" /><path d="M660 -200L720 -280M690 -200L742 -270" stroke="#fff" strokeWidth={9} opacity={0.7} />
          <path d="M636 -160H800V-50H636Z" fill="none" stroke="#8f2d1c" strokeWidth={5} /><rect x={660} y={-140} width={36} height={12} rx={6} fill="#f3dfb8" /><circle cx={952} cy={-104} r={22} fill="#fbe7a6" stroke="#8f2d1c" strokeWidth={6} /><rect x={0} y={-30} width={1006} height={30} fill="#6b4a2f" />
          <g transform={`translate(0 ${10 - bob})`}><Wheel x={180} a={360 * 12 * t} /><Wheel x={800} a={360 * 12 * t} /></g>
        </g>
        {/* depan */}
        <g transform={`translate(${-W * ((t * 4) % 1)} 0)`}>{[0, 1].map((k) => <g key={k} transform={`translate(${k * W} 0)`}>{[180, 560, 1130, 1700].map((x, i) => <g key={x} transform={`translate(${x} 1092) scale(${0.8 + (i % 2) * 0.3})`}><Sh><path d="M-90 0C-80 -50 -60 -80 -46 -20C-40 -90 -10 -120 0 -30C14 -110 40 -100 42 -20C60 -70 88 -50 90 0Z" fill="#4f7d4a" /></Sh></g>)}</g>)}</g>
        {FLECK.map((f, i) => <path key={i} d={`M${f.x} ${f.y}l${Math.cos(f.a) * f.l} ${Math.sin(f.a) * f.l}`} stroke={f.c ? '#7d5329' : '#fff3d6'} strokeWidth={1.8} opacity={0.2} />)}
      </svg>
    </AbsoluteFill>
  );
};
