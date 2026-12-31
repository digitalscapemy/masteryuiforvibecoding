import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pintu iris mekanikal: sepuluh bilah logam membuka dan menutup di hujung terowong, cahaya sian memancar dari dalam. */
const N = 10, RO = 330, ss = (u: number) => { const x = Math.min(1, Math.max(0, u)); return x * x * x * (x * (6 * x - 15) + 10); };
const R = mulberry32(271), DUST = Array.from({length: 46}, () => ({a: R() * TAU, d: R(), p: R(), r: 2 + R() * 4}));

export const Y271IrisGate: React.FC = () => {
  const t = useT(), X = 1180, Y = 530, op = ss((t - 0.08) / 0.24) - ss((t - 0.56) / 0.24), rot = op * 58, core = 0.8 + 0.2 * wave(t, 3);
  const r = 14 + 236 * op;
  // bilah: segitiga lengkung; tepi dalam menyentuh bulatan r
  const blade = (i: number) => { const a = (i / N) * TAU + (rot * Math.PI) / 180, b = a + TAU / N; const P = (q: number, d: number) => `${(Math.cos(q) * d).toFixed(1)} ${(Math.sin(q) * d).toFixed(1)}`; const sw = 1.5 - 0.62 * op; return `M${P(a, r)}Q${P(a + sw * 0.42, r + (RO - r) * 0.34)} ${P(a + sw, RO + 14)}A${RO + 14} ${RO + 14} 0 0 1 ${P(b + sw, RO + 14)}Q${P(b + sw * 0.42, r + (RO - r) * 0.34)} ${P(b, r)}Z`; };
  return (
    <AbsoluteFill style={{background: '#0a0f16'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" gradientUnits="userSpaceOnUse" cx={X} cy={Y} r="1250"><stop offset="0" stopColor="#4a5d70" /><stop offset="0.4" stopColor="#263441" /><stop offset="1" stopColor="#070b11" /></radialGradient>
          <radialGradient id="cy" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="330"><stop offset="0" stopColor="#f2ffff" /><stop offset="0.35" stopColor="#7af4ff" /><stop offset="0.75" stopColor="#128fb5" /><stop offset="1" stopColor="#06384c" /></radialGradient>
          <linearGradient id="m0" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#f2f7fb" /><stop offset="0.35" stopColor="#8fa3b5" /><stop offset="0.6" stopColor="#c6d3de" /><stop offset="1" stopColor="#4d6072" /></linearGradient><linearGradient id="m1" x1="1" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#b9c8d5" /><stop offset="0.5" stopColor="#64788a" /><stop offset="1" stopColor="#30404f" /></linearGradient>
          <linearGradient id="rg" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#d9e4ec" /><stop offset="0.3" stopColor="#5f7384" /><stop offset="0.55" stopColor="#a9bac8" /><stop offset="1" stopColor="#22303c" /></linearGradient>
          <radialGradient id="sp"><stop offset="0" stopColor="#7af4ff" stopOpacity="0.8" /><stop offset="1" stopColor="#7af4ff" stopOpacity="0" /></radialGradient>
          <linearGradient id="bm" x1="1" x2="0"><stop offset="0" stopColor="#a8fbff" stopOpacity="0.6" /><stop offset="1" stopColor="#a8fbff" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* panel terowong */}
        {[0, 1, 2, 3].map((k) => { const s = 1.62 + k * 0.5; return <g key={k} transform={`translate(${X} ${Y}) scale(${s})`}>{Array.from({length: 12}, (_, i) => <path key={i} transform={`rotate(${i * 30 + k * 15})`} d="M-108 -404A418 418 0 0 1 108 -404L96 -360A372 372 0 0 0 -96 -360Z" fill={k % 2 ? '#33444f' : '#3d505e'} stroke="#0b1118" strokeWidth={4} />)}<circle r={352} fill="none" stroke="#7af4ff" strokeWidth={3} opacity={(0.12 + 0.5 * op) * (1 - k * 0.2) * (0.7 + 0.3 * wave(t, 2, -k * 0.12))} /></g>; })}
        <path d={`M0 1080L${X - 330} ${Y + 390}H${X + 330}L1920 1010V1080Z`} fill="#141d26" /><path d={`M${X - 160} ${Y + 400}L${X - 700} 1080H${X + 520}L${X + 160} ${Y + 400}Z`} fill="#7af4ff" opacity={0.08 + 0.3 * op} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${X - 330 - i * 150} ${Y + 420 + i * 40}H${X + 330 + i * 150}`} stroke="#0a1017" strokeWidth={5 + i} />)}
        <circle cx={X} cy={Y} r={760} fill="url(#sp)" opacity={0.55 * op * core} />
        {/* rangka luar */}
        <g transform={`translate(${X} ${Y})`}>
          <circle r={462} fill="#0c1219" /><circle r={452} fill="url(#rg)" /><circle r={404} fill="#121a23" />
          {Array.from({length: 20}, (_, i) => <g key={i} transform={`rotate(${i * 18})`}><circle cy={-428} r={12} fill="#1b2731" /><circle cx={-1} cy={-430} r={9} fill="#dbe5ec" /></g>)}
          <g transform={`rotate(${rot * 1.4})`}><circle r={394} fill="url(#m1)" />{Array.from({length: 40}, (_, i) => <path key={i} transform={`rotate(${i * 9})`} d="M-11 -394L-8 -410H8L11 -394Z" fill="#8fa3b5" />)}{Array.from({length: 5}, (_, i) => <g key={i} transform={`rotate(${i * 72})`}><path d="M-46 -384A387 387 0 0 1 46 -384L42 -354A357 357 0 0 0 -42 -354Z" fill="#ffb13d" /><path d="M-30 -382l18 26M-6 -386l18 28M18 -386l16 26" stroke="#1b2731" strokeWidth={9} /></g>)}</g>
          <circle r={346} fill="#0a1017" />
          {/* cahaya dalam */}
          <circle r={336} fill="url(#cy)" opacity={core} />{[0, 1, 2, 3, 4].map((i) => { const u = (t * 2 + i / 5) % 1; return <circle key={i} r={18 + 300 * u * u} fill="none" stroke="#fff" strokeWidth={2 + 9 * u} opacity={Math.sin(Math.PI * u) * 0.55} />; })}{Array.from({length: 12}, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M0 -30L-20 -320H20Z" fill="#fff" opacity={0.1} />)}
          {/* bilah */}
          <clipPath id="cl"><circle r={338} /></clipPath>
          <g clipPath="url(#cl)">{Array.from({length: N}, (_, i) => <g key={i}><path d={blade(i)} fill="#05090d" opacity={0.45} transform="translate(5 8)" /><path d={blade(i)} fill={i % 2 ? 'url(#m1)' : 'url(#m0)'} stroke="#1b2731" strokeWidth={4} strokeLinejoin="round" /></g>)}
            <path d={blade(0)} fill="none" /></g>
          <circle r={r + 5} fill="none" stroke="#7af4ff" strokeWidth={5} opacity={0.35 + 0.45 * core} />
          <circle r={340} fill="none" stroke="#0a1017" strokeWidth={12} /><circle r={334} fill="none" stroke="#dbe5ec" strokeWidth={3} opacity={0.6} />
          {/* lampu keadaan */}
          {[45, 135, 225, 315].map((a, i) => <g key={a} transform={`rotate(${a}) translate(0 -486)`}><rect x={-30} y={-18} width={60} height={36} rx={12} fill="#22303c" stroke="#8fa3b5" strokeWidth={4} /><rect x={-19} y={-9} width={38} height={18} rx={8} fill={op > 0.5 ? '#6dffb0' : '#ff6a4d'} opacity={0.75 + 0.25 * wave(t, 4, i * 0.25)} /></g>)}
        </g>
        {/* pancaran ke kiri */}
        <path d={`M${X} ${Y - r * 0.8}L-60 ${Y - 420}V${Y + 460}L${X} ${Y + r * 0.8}Z`} fill="url(#bm)" opacity={0.42 * op * core} />
        {DUST.map((d, i) => { const u = (d.p + t * 2) % 1, l = 60 + 900 * u; return <circle key={i} cx={X + Math.cos(d.a) * l * 1.2} cy={Y + Math.sin(d.a) * l * 0.7} r={d.r * (0.5 + u)} fill="#c9fdff" opacity={Math.sin(Math.PI * u) * op * 0.75} />; })}
      </svg>
    </AbsoluteFill>
  );
};
