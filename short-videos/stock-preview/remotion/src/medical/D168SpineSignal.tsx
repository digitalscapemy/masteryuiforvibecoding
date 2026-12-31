import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Filem X-ray: ruas tulang belakang dari belakang, saraf tunjang di tengah menghantar isyarat dan cawangan saraf menyala. */
const N = 11, R = mulberry32(168), CX = 1230;
const GN = Array.from({length: 520}, () => [R() * W, R() * H, R() * 1.8 + 0.4, R()]);
const V = Array.from({length: N}, (_, i) => { const u = i / (N - 1); return {y: 30 + i * 102, x: CX + 26 * Math.sin(u * 3.4 - 0.4), s: 0.72 + 0.34 * u}; });
const sx = (y: number) => CX + 26 * Math.sin((Math.min(1.15, Math.max(-0.1, (y - 30) / 1020))) * 3.4 - 0.4);
export const D168SpineSignal: React.FC = () => {
  const t = useT(), K = 3, h = (y: number) => { const d1 = (((y / 1200 - t * K) % 1) + 1.5) % 1 - 0.5, d2 = (((y / 1200 + t * K + 0.5) % 1) + 1.5) % 1 - 0.5; return [Math.exp(-((d1 / 0.05) ** 2)), Math.exp(-((d2 / 0.05) ** 2))]; };
  const cord = (o: number) => { let d = ''; for (let y = -30; y <= 1110; y += 20) d += `${y > -30 ? 'L' : 'M'}${(sx(y) + o).toFixed(1)} ${y}`; return d; };
  const nerve = (v: typeof V[0], s: number) => `M${sx(v.y + 46)} ${v.y + 30}C${v.x + s * 70} ${v.y + 34} ${v.x + s * 110} ${v.y + 62} ${v.x + s * 190} ${v.y + 78}C${v.x + s * 260} ${v.y + 92} ${v.x + s * 300} ${v.y + 128} ${v.x + s * 372} ${v.y + 140}`;
  return (
    <AbsoluteFill style={{background: '#04090f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.64" cy="0.5" r="0.7"><stop offset="0" stopColor="#1f3d54" /><stop offset="0.5" stopColor="#0f2233" /><stop offset="1" stopColor="#03070c" /></radialGradient>
          <radialGradient id="bn" cx="0.5" cy="0.45" r="0.62"><stop offset="0" stopColor="#b9d9ea" stopOpacity="0.4" /><stop offset="0.7" stopColor="#d4ecf8" stopOpacity="0.6" /><stop offset="1" stopColor="#f2fbff" stopOpacity="0.95" /></radialGradient>
          <linearGradient id="rb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dff2fb" stopOpacity="0.3" /><stop offset="0.5" stopColor="#cfe8f5" stopOpacity="0.1" /><stop offset="1" stopColor="#dff2fb" stopOpacity="0.3" /></linearGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#fff0cc" /><stop offset="0.2" stopColor="#ffb24d" stopOpacity="0.8" /><stop offset="1" stopColor="#ff8a1f" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* rusuk samar */}
        {V.slice(0, 8).map((v, i) => [-1, 1].map((s) => <path key={`${i}${s}`} d={`M${v.x + s * 84 * v.s} ${v.y - 14}C${v.x + s * 300} ${v.y - 60} ${v.x + s * (470 + i * 10)} ${v.y + 60} ${v.x + s * (520 + i * 10)} ${v.y + 210}`} stroke="url(#rb)" strokeWidth={36} fill="none" strokeLinecap="round" />))}
        {/* ruas: badan, taju lintang, taju spina */}
        {V.map((v, i) => { const [a, b] = h(v.y), k = Math.max(a, b); return <g key={i} transform={`translate(${v.x} ${v.y}) scale(${v.s}) rotate(${wave(t, 1, i * 0.07) * 0.8})`}>
          <path d="M-62 -34C-30 -26 30 -26 62 -34C70 -14 70 14 62 36C30 27 -30 27 -62 36C-70 14 -70 -14 -62 -34Z" fill="url(#bn)" /><path d="M-60 -10C-100 -26 -146 -30 -172 -16C-180 0 -168 14 -150 12C-116 10 -90 16 -62 16ZM60 -10C100 -26 146 -30 172 -16C180 0 168 14 150 12C116 10 90 16 62 16Z" fill="url(#bn)" /><path d="M-40 -46C-52 -62 -30 -74 -22 -58L-18 -34ZM40 -46C52 -62 30 -74 22 -58L18 -34Z" fill="#e4f5fd" opacity={0.75} />
          <path d="M-16 -8C-14 24 -12 50 0 66C12 50 14 24 16 -8Z" fill="#f2fbff" opacity={0.5} /><circle cx={-36} cy={2} r={13} fill="none" stroke="#f2fbff" strokeWidth={5} opacity={0.7} /><circle cx={36} cy={2} r={13} fill="none" stroke="#f2fbff" strokeWidth={5} opacity={0.7} /><path d="M-62 -34C-30 -26 30 -26 62 -34C70 -14 70 14 62 36C30 27 -30 27 -62 36C-70 14 -70 -14 -62 -34Z" fill="#ffb24d" opacity={0.42 * k} /></g>; })}
        {/* saraf tunjang */}
        <path d={cord(0)} stroke="#ff9a2e" strokeWidth={34} opacity={0.12} fill="none" /><path d={cord(0)} stroke="#ffb45a" strokeWidth={15} opacity={0.6} fill="none" /><path d={cord(-3)} stroke="#ffe5b4" strokeWidth={4} opacity={0.75} fill="none" />
        {V.map((v, i) => [-1, 1].map((s) => { const k = Math.min(1, h(v.y + 30)[0] + h(v.y - 60)[0] * 0.6), d = nerve(v, s), u = Math.min(1, Math.max(0, (((t * K - (v.y + 30) / 1200) % 1) + 1) % 1) / 0.3); return <g key={`${i}${s}`} fill="none" strokeLinecap="round"><path d={d} stroke="#ff9a2e" strokeWidth={16} opacity={0.1 + 0.26 * k} /><path d={d} stroke="#ffb45a" strokeWidth={5.5} opacity={0.5 + 0.5 * k} /><path d={d} pathLength={100} stroke="#fff3d6" strokeWidth={8} strokeDasharray="13 113" strokeDashoffset={13 - 113 * u} opacity={u < 1 ? 1 - u * 0.4 : 0} /></g>; }))}
        {[0, 1].map((q) => { const y = q === 0 ? ((t * K) % 1) * 1200 : (1 - ((t * K + 0.5) % 1)) * 1200; return [0, 1, 2, 3, 4].map((j) => { const yy = y + (q ? j : -j) * 26; return <circle key={`${q}${j}`} cx={sx(yy)} cy={yy} r={62 - j * 11} fill="url(#gl)" opacity={0.95 - j * 0.18} />; }); })}
        {GN.map((g, i) => <circle key={i} cx={g[0]} cy={g[1]} r={g[2]} fill="#dff2fb" opacity={0.05 + 0.07 * g[3]} />)}
        {/* klip filem */}
        <g opacity={0.8}>{[150, 1770].map((x) => <g key={x}><rect x={x - 34} y={-10} width={68} height={52} rx={8} fill="#5d7686" /><rect x={x - 22} y={30} width={44} height={16} rx={5} fill="#9db6c4" /></g>)}</g><rect x={26} y={26} width={W - 52} height={H - 52} rx={18} fill="none" stroke="#8fb2c6" strokeWidth={3} opacity={0.3} />
        <g transform="translate(170 900)">{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <rect key={i} x={i * 30} y={0} width={24} height={60} rx={3} fill="#e8f6fd" opacity={0.08 + i * 0.1} />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
