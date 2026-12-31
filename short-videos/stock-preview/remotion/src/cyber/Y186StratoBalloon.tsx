import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tepi angkasa: belon stratosfera lut sinar membawa muatan internet, jaringan pautan ke belon lain dan ke bumi. */
const r0 = mulberry32(186);
const ST = Array.from({length: 140}, () => ({x: r0() * W, y: r0() * 560, s: 0.6 + r0() * 1.6, p: r0(), k: 1 + Math.floor(r0() * 3)}));
const CL = Array.from({length: 24}, (_, i) => ({x: r0() * 2600, y: 838 + (i / 24) * 230, w: 160 + r0() * 330 + i * 9, h: 16 + i * 1.9 + r0() * 16, l: i > 12 ? 2 : 1}));

const Balloon: React.FC<{x: number; y: number; s: number; t: number; p: number}> = ({x, y, s, t, p}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${wave(t, 1, p) * 1.6})`}>
    <path d="M0 -330C170 -330 270 -230 270 -100C270 40 130 150 30 236H-30C-130 150 -270 40 -270 -100C-270 -230 -170 -330 0 -330Z" fill="url(#en)" />
    {[-0.86, -0.6, -0.3, 0, 0.3, 0.6, 0.86].map((k) => <path key={k} d={`M0 -330C${k * 226} -330 ${k * 270} -210 ${k * 270} -100C${k * 270} 40 ${k * 130} 150 ${k * 30} 236`} stroke="#fff" strokeWidth={2.6} fill="none" opacity={0.42} />)}
    <path d="M0 -330C170 -330 270 -230 270 -100C270 40 130 150 30 236C100 120 190 20 196 -110C200 -230 110 -310 0 -330Z" fill="#4b6fb8" opacity={0.28} /><path d="M-214 -150C-206 -240 -130 -296 -60 -304" stroke="#fff" strokeWidth={17} fill="none" strokeLinecap="round" opacity={0.8} /><path d="M-228 -96C-228 -80 -222 -60 -216 -46" stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.65} />
    <path d="M-30 236H30L20 262H-20Z" fill="#d9e2f2" /><path d="M-14 262L-40 420M14 262L40 420M0 262V420" stroke="#dfe8f8" strokeWidth={3} />
    <g transform={`translate(0 420) rotate(${wave(t, 2, p + 0.1) * 2.4})`}><path d="M-52 0H52V56H-52Z" fill="#eef3fb" /><path d="M20 0H52V56H20Z" fill="#a9b8d3" /><circle cx={-22} cy={28} r={13} fill="#22355f" /><circle cx={-22} cy={28} r={6} fill="#6be7ff" opacity={0.6 + 0.4 * wave(t, 5, p)} />{[-1, 1].map((d) => <g key={d} transform={`translate(${d * 52} 20)`}><path d={`M0 0H${d * 26}`} stroke="#c9d6ec" strokeWidth={6} /><path d={`M${d * 26} -34H${d * 146}V26H${d * 26}Z`} fill="#234a9c" stroke="#9fc0ff" strokeWidth={3} />{[1, 2, 3].map((k) => <path key={k} d={`M${d * (26 + k * 30)} -34V26`} stroke="#9fc0ff" strokeWidth={2} />)}<path d={`M${d * 26} -4H${d * 146}`} stroke="#9fc0ff" strokeWidth={2} /></g>)}<path d="M0 56V84M-26 84Q0 116 26 84Z" stroke="#c9d6ec" strokeWidth={6} fill="#eef3fb" /></g>
  </g>
);

export const Y186StratoBalloon: React.FC = () => {
  const t = useT();
  const A: [number, number] = [1290 + wave(t, 1) * 24, 400 + wave(t, 1, 0.25) * 20], B: [number, number] = [620 + wave(t, 1, 0.3) * 16, 300 + wave(t, 1, 0.6) * 12], D: [number, number] = [1780 + wave(t, 1, 0.7) * 10, 230 + wave(t, 1, 0.1) * 10];
  const pa: [number, number] = [A[0], A[1] + 0.92 * 440], pb: [number, number] = [B[0], B[1] + 0.32 * 440], pd: [number, number] = [D[0], D[1] + 0.24 * 440];
  const lk = (p: [number, number], q: [number, number], c: string, w: number, k: string, n = 3) => <g key={k}><path d={`M${p.join(' ')}L${q.join(' ')}`} stroke={c} strokeWidth={w * 3.4} opacity={0.16} /><path d={`M${p.join(' ')}L${q.join(' ')}`} stroke={c} strokeWidth={w} strokeDasharray="3 13" strokeLinecap="round" opacity={0.85} />{Array.from({length: n}, (_, i) => { const u = (t * 3 + i / n) % 1; return <circle key={i} cx={p[0] + (q[0] - p[0]) * u} cy={p[1] + (q[1] - p[1]) * u} r={w * 2} fill="#fff" opacity={Math.sin(Math.PI * u)} />; })}</g>;
  return (
    <AbsoluteFill style={{background: '#050b22'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#020617" /><stop offset=".42" stopColor="#0c2360" /><stop offset=".68" stopColor="#2f79c9" /><stop offset=".77" stopColor="#bfe6f7" /><stop offset=".785" stopColor="#fff6e0" /><stop offset=".81" stopColor="#8fc3e6" /><stop offset="1" stopColor="#2a639c" /></linearGradient>
          <radialGradient id="en" cx=".34" cy=".28" r=".85"><stop offset="0" stopColor="#ffffff" stopOpacity=".95" /><stop offset=".4" stopColor="#d5e4fb" stopOpacity=".72" /><stop offset=".85" stopColor="#8fb2e8" stopOpacity=".62" /><stop offset="1" stopColor="#dcebff" stopOpacity=".85" /></radialGradient><radialGradient id="cl"><stop offset="0" stopColor="#fff" stopOpacity=".95" /><stop offset=".6" stopColor="#eef6ff" stopOpacity=".55" /><stop offset="1" stopColor="#e3f0ff" stopOpacity="0" /></radialGradient><radialGradient id="su"><stop offset="0" stopColor="#fff" /><stop offset=".08" stopColor="#fff7dc" /><stop offset=".2" stopColor="#ffe3a0" stopOpacity=".5" /><stop offset="1" stopColor="#ffd98a" stopOpacity="0" /></radialGradient>
          <linearGradient id="bm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7df3ff" stopOpacity=".5" /><stop offset="1" stopColor="#7df3ff" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#sk)" />{ST.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill="#fff" opacity={(1 - s.y / 560) * (0.6 + 0.35 * wave(t, s.k, s.p))} />)}
        <circle cx={260} cy={790} r={520} fill="url(#su)" opacity={0.9} />
        <path d="M-40 852Q960 816 1960 852V1100H-40Z" fill="#3a7ab4" opacity={0.45} />
        {CL.map((c, i) => { const L = 2600, x = ((c.x - t * L * (c.l > 1 ? 1 : 1)) % L + L) % L - 340; return <ellipse key={i} cx={x} cy={c.y} rx={c.w} ry={c.h} fill="url(#cl)" opacity={0.8} />; })}
        {/* rasuk liputan */}
        <path d={`M${pa[0] - 14} ${pa[1] + 90}L${pa[0] - 420} 1090H${pa[0] + 420}L${pa[0] + 14} ${pa[1] + 90}Z`} fill="url(#bm)" opacity={0.75 + 0.15 * wave(t, 3)} />{[0, 1, 2, 3].map((i) => { const u = (t * 3 + i / 4) % 1, y = pa[1] + 100 + u * 190, w = 20 + u * 300; return <path key={i} d={`M${pa[0] - w} ${y}Q${pa[0]} ${y + w * 0.32} ${pa[0] + w} ${y}`} stroke="#dffcff" strokeWidth={7 - u * 4} fill="none" strokeLinecap="round" opacity={Math.sin(Math.PI * u) * 0.9} />; })}
        {lk(pb, pa, '#7df3ff', 4, 'a')}{lk(pd, pa, '#7df3ff', 4, 'b')}{lk(pb, [180, 940], '#ffd98a', 3, 'c', 2)}
        <Balloon x={D[0]} y={D[1]} s={0.24} t={t} p={0.5} /><Balloon x={B[0]} y={B[1]} s={0.32} t={t} p={0.3} /><Balloon x={A[0]} y={A[1]} s={0.92} t={t} p={0} />
        {Array.from({length: 24}, (_, i) => { const u = (t * (1 + (i % 2)) + i * 0.31) % 1; return <circle key={i} cx={W + 20 - u * (W + 40)} cy={300 + ((i * 113) % 600) + Math.sin(TAU * (u + i * 0.2)) * 22} r={1.6 + (i % 3)} fill="#fff" opacity={0.4 * Math.sin(Math.PI * u)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
