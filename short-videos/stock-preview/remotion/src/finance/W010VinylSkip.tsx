import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Pemain piring hitam dari atas: alur merah pada piring ialah graf yang jatuh ke pusat, lengan jarum mengikut alur lalu melompat. */
const CX = 1250, CY = 540, r = mulberry32(12), REV = 4;
const M = 48, FALL = Array.from({length: M}, (_, i) => 372 - (i / M) * 150 + (i % 2 ? 17 : -17) * (0.5 + r()));
const rad = (a: number) => { const u = (((a / TAU) % 1) + 1) % 1 * M, i = Math.floor(u), f = u - i, A = FALL[i], B = FALL[(i + 1) % M]; return A + (B - A) * f; };
const RED = 'M' + Array.from({length: M + 1}, (_, i) => { const a = (Math.min(i, M - 0.02) / M) * TAU, q = i === M ? FALL[M - 1] : FALL[i]; return `${(q * Math.cos(a)).toFixed(1)} ${(q * Math.sin(a)).toFixed(1)}`; }).join('L');
const RINGS = Array.from({length: 34}, (_, k) => { const R = 168 + k * 8, p = r() * 6; return 'M' + Array.from({length: 121}, (_, i) => { const a = (i / 120) * TAU, q = R + 1.6 * Math.sin(a * 9 + p) + 1.1 * Math.sin(a * 23 + p * 2); return `${(q * Math.cos(a)).toFixed(1)} ${(q * Math.sin(a)).toFixed(1)}`; }).join('L') + 'Z'; });
const GRAIN = Array.from({length: 70}, () => ({y: r() * H, a: 6 + r() * 22, p: r() * 6, w: 1.5 + r() * 4, o: 0.08 + r() * 0.16}));
export const W010VinylSkip: React.FC = () => {
  const t = useT(), rot = t * REV * TAU, PX = 1730, PY = 180;
  // sudut jarum pada piring: tetap di arah kira-kira 40 darjah
  const na = 0.62, local = na - rot, jump = pulse((t * REV + 0.1) % 1, 0.0, 0.03), R = rad(local);
  const nx = CX + R * Math.cos(na), ny = CY + R * Math.sin(na), an = Math.atan2(ny - PY, nx - PX), L = Math.hypot(nx - PX, ny - PY);
  return (
    <AbsoluteFill style={{background: 'linear-gradient(100deg, #9b6b43, #7d5232 60%, #64402a)'}}>
      <svg width={W} height={H}>
        <defs>
          <radialGradient id="w10d"><stop offset="0" stopColor="#2b2c31" /><stop offset=".6" stopColor="#1a1b1f" /><stop offset="1" stopColor="#101114" /></radialGradient>
          <linearGradient id="w10m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f4f1ea" /><stop offset=".5" stopColor="#c9c4ba" /><stop offset="1" stopColor="#8d887e" /></linearGradient>
          <linearGradient id="w10p" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#efe6d6" /><stop offset="1" stopColor="#cdbfa8" /></linearGradient>
          <radialGradient id="w10h"><stop offset="0" stopColor="#fff" stopOpacity=".28" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
          <radialGradient id="w10s"><stop offset=".75" stopColor="#1c0f08" stopOpacity=".55" /><stop offset="1" stopColor="#1c0f08" stopOpacity="0" /></radialGradient>
        </defs>
        {GRAIN.map((g, i) => <path key={i} d={`M-10 ${g.y}Q480 ${g.y + g.a * Math.sin(g.p)} 960 ${g.y + g.a}T1930 ${g.y}`} stroke="#3b2113" strokeWidth={g.w} opacity={g.o} fill="none" />)}
        <rect x={752} y={52} width={1120} height={1000} rx={48} fill="#24130a" opacity={0.4} /><rect x={738} y={36} width={1120} height={1000} rx={44} fill="url(#w10p)" /><rect x={748} y={46} width={1100} height={980} rx={38} fill="none" stroke="#fff" strokeOpacity={0.55} strokeWidth={4} />
        <circle cx={CX + 10} cy={CY + 16} r={492} fill="url(#w10s)" /><circle cx={CX} cy={CY} r={462} fill="#8f8a80" /><circle cx={CX} cy={CY} r={455} fill="url(#w10m)" />
        {Array.from({length: 72}, (_, i) => { const a = (i / 72) * TAU + rot; return <circle key={i} cx={CX + 450 * Math.cos(a)} cy={CY + 450 * Math.sin(a)} r={5} fill="#5d5950" />; })}
        <circle cx={CX} cy={CY} r={440} fill="url(#w10d)" />
        <g transform={`translate(${CX} ${CY}) rotate(${rot * 360 / TAU})`}>
          {RINGS.map((d, i) => <path key={i} d={d} fill="none" stroke={i % 5 === 0 ? '#4a4c54' : '#303238'} strokeWidth={i % 5 === 0 ? 3 : 2} />)}
          <path d={RED} fill="none" stroke="#ff3b30" strokeOpacity={0.25} strokeWidth={22} strokeLinejoin="round" /><path d={RED} fill="none" stroke="#ff5247" strokeWidth={8} strokeLinejoin="round" />
          <circle cx={FALL[0]} r={13} fill="#4fd19a" /><circle cx={FALL[M - 1] * Math.cos(-0.13)} cy={FALL[M - 1] * Math.sin(-0.13)} r={13} fill="#ff3b30" />
          <circle r={146} fill="#c6342d" /><circle r={146} fill="none" stroke="#8d1f1b" strokeWidth={6} /><circle r={104} fill="none" stroke="#f3d9b0" strokeWidth={5} />
          {[34, 26, 40, 20, 12].map((h, i) => <rect key={i} x={-66 + i * 28} y={-40 - h * 0.6} width={18} height={h * 1.2} rx={3} fill="#f3d9b0" />)}
          <path d="M-60 40L-20 56L10 48L62 76" stroke="#f3d9b0" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        {[-0.6, 2.54].map((a) => <path key={a} d={`M${CX} ${CY}L${CX + 436 * Math.cos(a)} ${CY + 436 * Math.sin(a)}A436 436 0 0 1 ${CX + 436 * Math.cos(a + 0.42)} ${CY + 436 * Math.sin(a + 0.42)}Z`} fill="#fff" opacity={0.075} />)}
        <circle cx={CX} cy={CY} r={10} fill="#e9e4d8" />
        <g transform={`translate(12 20)`} opacity={0.35}><path d={`M${PX} ${PY}L${nx} ${ny}`} stroke="#000" strokeWidth={20} strokeLinecap="round" /></g>
        <circle cx={PX} cy={PY} r={78} fill="#a59f93" /><circle cx={PX - 3} cy={PY - 4} r={72} fill="url(#w10m)" /><circle cx={PX} cy={PY} r={36} fill="#3a3a3e" />
        <g transform={`translate(${PX} ${PY}) rotate(${an * 360 / TAU}) translate(0 ${-jump * 10})`}>
          <rect x={-112} y={-24} width={74} height={48} rx={10} fill="#3a3a3e" /><path d={`M-60 0H${L - 70}`} stroke="url(#w10m)" strokeWidth={17} strokeLinecap="round" /><path d={`M-60 0H${L - 70}`} stroke="#e8e3d8" strokeWidth={8} strokeLinecap="round" />
          <path d={`M${L - 82} -22h64a14 14 0 0 1 14 14v16a14 14 0 0 1 -14 14h-64Z`} fill="#26262a" /><rect x={L - 74} y={-16} width={40} height={5} fill="#e3b04b" />
        </g>
        <circle cx={nx} cy={ny} r={18 + 90 * jump} fill="none" stroke="#ffd2a0" strokeWidth={6} opacity={jump} />{Array.from({length: 8}, (_, i) => { const a = i * TAU / 8 + 0.3, q = 30 + 80 * jump; return <path key={i} d={`M${nx + q * Math.cos(a)} ${ny + q * Math.sin(a)}l${26 * Math.cos(a)} ${26 * Math.sin(a)}`} stroke="#ff6a4d" strokeWidth={7} strokeLinecap="round" opacity={jump} />; })}
        <g transform="translate(1735 900)"><rect x={-34} y={-170} width={68} height={240} rx={18} fill="#b8ab95" /><path d="M0 -140V44" stroke="#5d5344" strokeWidth={7} strokeLinecap="round" /><rect x={-26} y={-60 + 40 * wave(t, 1)} width={52} height={30} rx={8} fill="#c6342d" /></g>
        <circle cx={840} cy={945} r={38} fill="url(#w10m)" /><circle cx={840} cy={945} r={12} fill="#ff5247" opacity={0.6 + 0.4 * wave(t, 8)} />
        <ellipse cx={900} cy={160} rx={520} ry={300} fill="url(#w10h)" />
      </svg>
    </AbsoluteFill>
  );
};
