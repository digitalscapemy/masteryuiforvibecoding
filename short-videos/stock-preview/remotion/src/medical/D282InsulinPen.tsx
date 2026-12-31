import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Exploded view: pen insulin terpisah kepada penutup, jarum, kartrij, badan, rod dan dail; dail berpusing, kemudian semua bercantum. */
const sm = (x: number) => {const k = Math.min(1, Math.max(0, x)); return k * k * k * (k * (k * 6 - 15) + 10);};
export const D282InsulinPen: React.FC = () => {
  const t = useT(), c = (t + 0.34) % 1, e = sm((c - 0.05) / 0.27) * (1 - sm((c - 0.64) / 0.27)), dl = t * TAU * 3;
  const part = (base: number, off: number, node: React.ReactNode, y = 0) => <g transform={`translate(${base + off * e} ${y * e})`}>{node}</g>;
  const cyl = (x: number, w: number, h: number, f: string, r2 = 10) => <g><rect x={x} y={-h / 2} width={w} height={h} rx={r2} fill={`url(#${f})`} /></g>;
  return (
    <AbsoluteFill style={{background: '#e9f1f8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.5" cy="0.4" r="0.85"><stop offset="0" stopColor="#ffffff" /><stop offset="0.55" stopColor="#e3edf6" /><stop offset="1" stopColor="#b2c8dd" /></radialGradient>
          <linearGradient id="bl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1f5fae" /><stop offset="0.22" stopColor="#7fbaf5" /><stop offset="0.5" stopColor="#2f7fdc" /><stop offset="1" stopColor="#123f7c" /></linearGradient>
          <linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8d9cab" /><stop offset="0.22" stopColor="#ffffff" /><stop offset="0.55" stopColor="#cdd7e0" /><stop offset="1" stopColor="#728292" /></linearGradient>
          <linearGradient id="gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" stopOpacity="0.95" /><stop offset="0.3" stopColor="#d8ecfa" stopOpacity="0.55" /><stop offset="0.75" stopColor="#bcd9ee" stopOpacity="0.5" /><stop offset="1" stopColor="#7fa7c6" stopOpacity="0.85" /></linearGradient>
          <linearGradient id="or" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c9500f" /><stop offset="0.24" stopColor="#ffb27a" /><stop offset="0.55" stopColor="#f47a2c" /><stop offset="1" stopColor="#a33c08" /></linearGradient>
          <linearGradient id="ms" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6f7f8d" /><stop offset="0.3" stopColor="#f3f7fa" /><stop offset="1" stopColor="#5d6c79" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#3b5c7c" stopOpacity="0.4" /><stop offset="1" stopColor="#3b5c7c" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 7}, (_, i) => <circle key={i} cx={960} cy={470} r={180 + i * 120 + 8 * wave(t, 1, -i * 0.1)} fill="none" stroke="#fff" strokeWidth={3} opacity={0.65} />)}
        <g transform="translate(960 480) rotate(-17)">
          <ellipse cx={0} cy={210} rx={620 + e * 260} ry={34} fill="url(#sh)" />
          <path d={`M${-560 - e * 360} 0H${560 + e * 360}`} stroke="#f47a2c" strokeWidth={4} strokeDasharray="26 12 4 12" strokeDashoffset={-t * 54 * 6} opacity={e * 0.8} />
          {/* jarum */}
          {part(-338, -170, <g><path d="M-128 0H-40" stroke="url(#ms)" strokeWidth={6} /><path d="M-128 0H-40" stroke="#8d9cab" strokeWidth={6} /><path d="M-128 -2H-40" stroke="#fff" strokeWidth={2} /><path d="M-128 0L-146 3" stroke="#8d9cab" strokeWidth={3} strokeLinecap="round" /><path d="M-48 -13L-10 -40H26V40H-10L-48 13Z" fill="url(#or)" />{[-4, 8, 20].map((x) => <path key={x} d={`M${x} -40V40`} stroke="#a33c08" strokeWidth={4} opacity={0.55} />)}</g>)}
          {/* titis */}
          {[0, 1].map((i) => {const u = (t * 3 + i / 2) % 1; return <path key={i} d="M0 -14C6 -4 10 0 10 6A10 10 0 0 1 -10 6C-10 0 -6 -4 0 -14Z" transform={`translate(${-338 - 170 * e - 150} ${8 + u * u * 150}) rotate(17) scale(${Math.min(1, u * 5) * (1 - u) * 1.5 * e})`} fill="#5db4f5" />;})}
          {/* rod */}
          {part(130, 80, <g>{cyl(-250, 330, 26, 'ms', 6)}{Array.from({length: 24}, (_, i) => <path key={i} d={`M${-240 + i * 13} -13l7 26`} stroke="#4c5a66" strokeWidth={3} opacity={0.6} />)}{cyl(-264, 22, 66, 'gr', 6)}</g>)}
          {/* kartrij */}
          {part(-196, -70, <g><path d="M-150 -30H-122V-44Q-122 -58 -106 -58H116Q130 -58 130 -44V44Q130 58 116 58H-106Q-122 58 -122 44V30H-150Z" fill="url(#gl)" stroke="#8fb3cf" strokeWidth={4} /><path d="M-110 -44H64V44H-110Z" fill="#8fd0fa" opacity={0.75} /><rect x={62} y={-46} width={24} height={92} rx={5} fill="#3b4a58" /><rect x={-150} y={-30} width={28} height={60} rx={5} fill="url(#gr)" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${-96 + i * 18} 44V${i % 2 ? 30 : 20}`} stroke="#1f5fae" strokeWidth={4} />)}{[0, 1, 2, 3].map((i) => {const u = (t * 2 + i / 4) % 1; return <circle key={i} cx={-90 + ((i * 47) % 130)} cy={36 - u * 70} r={6 * Math.sin(u * Math.PI)} fill="#fff" opacity={0.8} />;})}<path d="M-100 -40H112" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.9} /></g>)}
          {/* badan */}
          {part(130, 190, <g>{cyl(-196, 330, 132, 'bl', 18)}<rect x={-196} y={-66} width={30} height={132} rx={8} fill="url(#gr)" /><rect x={-70} y={-34} width={104} height={56} rx={12} fill="#123f7c" /><rect x={-62} y={-27} width={88} height={42} rx={8} fill="#f3f8fc" />{Array.from({length: 7}, (_, i) => {const x = ((i * 15 + t * 45 * 7) % 105) - 62; return <path key={i} d={`M${x} ${-20}V${(i % 2) ? 2 : 8}`} stroke="#2f7fdc" strokeWidth={5} opacity={x > -58 && x < 22 ? 1 : 0} />;})}<path d="M-18 22L-10 34H-26Z" fill="#f47a2c" /><path d="M-150 -46H120" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.45} /><path d="M70 -20C54 -36 36 -14 70 16C104 -14 86 -36 70 -20Z" fill="#fff" opacity={0.9} /></g>)}
          {/* dail + butang */}
          {part(300, 300, <g>{cyl(-36, 84, 148, 'gr', 16)}{Array.from({length: 20}, (_, i) => {const a = (i / 20) * TAU + dl, z = Math.cos(a); return z > 0 ? <path key={i} d={`M-28 ${Math.sin(a) * 72}H40`} stroke="#728292" strokeWidth={6 * z + 1} strokeLinecap="round" opacity={0.75} /> : null;})}</g>)}
          {part(360, 390, <g>{cyl(-12, 62, 92, 'or', 20)}<ellipse cx={46} rx={9} ry={34} fill="#ffb27a" /></g>)}
          {/* penutup */}
          {part(-330, -420, <g transform={`translate(0 ${e * 0})`} opacity={1}><path d="M-190 -66H120Q134 -66 134 -52V52Q134 66 120 66H-190Q-232 60 -232 0T-190 -66Z" fill="url(#gl)" opacity={0.62 + 0.38 * e} stroke="#8fb3cf" strokeWidth={4} /><rect x={-60} y={-88} width={176} height={24} rx={11} fill="url(#bl)" /><rect x={92} y={-78} width={30} height={24} fill="url(#bl)" /><path d="M-184 -44H110" stroke="#fff" strokeWidth={11} strokeLinecap="round" opacity={0.85} /></g>, -120)}
        </g>
        {/* putaran dail petunjuk */}
        <g transform={`translate(${960 + 0.956 * (300 + 300 * e) - 0} ${480 - 0.292 * (300 + 300 * e) - 150})`} opacity={0.4 + 0.5 * e}><path d="M-54 14A62 34 0 1 1 54 14" stroke="#2f7fdc" strokeWidth={10} fill="none" strokeLinecap="round" transform={`rotate(${wave(t, 3) * 8})`} /><path d="M38 -4L56 18L76 0" stroke="#2f7fdc" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" transform={`rotate(${wave(t, 3) * 8})`} /></g>
      </svg>
    </AbsoluteFill>
  );
};
