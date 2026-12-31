import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Art deco: jam pasir emas berisi syiling; syiling jatuh satu demi satu, kemudian jam dibalikkan. */
const ez = (x: number) => { const c = Math.min(1, Math.max(0, x)); return c * c * c * (c * (c * 6 - 15) + 10); };
const GD = '#d9b35a', GL = '#ffe9a8', DK = '#0b0d10', EM = '#0f4f43';
const half = (s: number) => `M${-190} ${s * 300}C${-196} ${s * 170} ${-150} ${s * 100} ${-26} ${s * 14}H${26}C${150} ${s * 100} ${196} ${s * 170} ${190} ${s * 300}Z`;
const N = 34;
const lay = (n: number) => { let r = 0, c = 0; const o: [number, number][] = []; const w = [7, 6, 6, 5, 4, 3, 2, 1]; for (let i = 0; i < n; i++) { o.push([(c - (w[r] - 1) / 2) * 47, r * 24]); if (++c >= w[r]) { c = 0; r++; } } return o; };
const BOT = lay(N);
const TOPP = (() => { const o: [number, number][] = []; const w = [1, 2, 3, 4, 5, 6, 6, 7]; w.forEach((n, r) => { for (let i = 0; i < n; i++) o.push([(i - (n - 1) / 2) * 44, -52 - r * 27]); }); return o.slice(0, N); })();
const Coin: React.FC<{x: number; y: number; r?: number; s?: number}> = ({x, y, r = 0, s = 1}) => <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r}) scale(${s})`}><path d="M-25 0A25 10 0 0 0 25 0V7A25 10 0 0 1 -25 7Z" fill="#8a5f17" /><ellipse rx={25} ry={10} fill="url(#cn)" /><ellipse rx={16} ry={6} fill="none" stroke="#a47722" strokeWidth={2} /></g>;
export const W453CoinHourglass: React.FC = () => {
  const t = useT(), flip = ez((t - 0.86) / 0.14), run = Math.min(1, t / 0.84), k = run * N, fallen = Math.floor(k), f = k - fallen, jit = mulberry32(3);
  const rays = Array.from({length: 40}, (_, i) => i);
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="gd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7d5a1c" /><stop offset="0.3" stopColor={GL} /><stop offset="0.55" stopColor={GD} /><stop offset="1" stopColor="#6d4c14" /></linearGradient><linearGradient id="gs" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7d5a1c" /><stop offset="0.5" stopColor={GL} /><stop offset="1" stopColor="#7d5a1c" /></linearGradient><linearGradient id="cn" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff0b8" /><stop offset="1" stopColor="#d79c32" /></linearGradient><linearGradient id="gl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#d6fff2" stopOpacity="0.42" /><stop offset="0.25" stopColor="#d6fff2" stopOpacity="0.07" /><stop offset="0.85" stopColor="#d6fff2" stopOpacity="0.07" /><stop offset="1" stopColor="#d6fff2" stopOpacity="0.42" /></linearGradient><radialGradient id="bg"><stop offset="0" stopColor="#1b7a65" /><stop offset="0.5" stopColor={EM} /><stop offset="1" stopColor="#072a25" /></radialGradient><radialGradient id="ha"><stop offset="0" stopColor={GL} stopOpacity="0.6" /><stop offset="1" stopColor={GL} stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill={DK} /><g transform="translate(960 560)">{rays.map((i) => <path key={i} transform={`rotate(${i * 9 + t * 18})`} d="M0 0L1300 -52V52Z" fill={i % 2 ? '#123b34' : '#0b0d10'} />)}<circle r={470} fill="url(#bg)" /><circle r={470} fill="none" stroke={GD} strokeWidth={9} /><circle r={446} fill="none" stroke={GD} strokeWidth={3} />{Array.from({length: 48}, (_, i) => <path key={i} transform={`rotate(${i * 7.5})`} d="M0 -442L9 -414H-9Z" fill={GD} opacity={0.35 + 0.55 * (0.5 + 0.5 * wave(t, 2, -i / 48))} />)}<circle r={420} fill="url(#ha)" opacity={0.45 + 0.1 * wave(t, 2)} /></g>
      {/* bingkai deco */}
      {[-1, 1].map((s) => <g key={s} transform={`translate(960 0) scale(${s} 1)`} fill="none" stroke={GD}>{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${890 - i * 26} 1080V${330 + i * 90}L${890 - i * 26 - 34} ${270 + i * 90}V${i * 14}`} strokeWidth={i ? 4 : 8} opacity={0.95 - i * 0.14} />)}<path d="M760 0V120L700 180H560L520 140V0" strokeWidth={5} /><path d="M930 60h-90v90M930 1020h-150v-80" strokeWidth={6} />{[0, 1, 2].map((i) => <path key={i} d={`M${600 + i * 30} 1080A${120 - i * 30} ${120 - i * 30} 0 0 1 ${840 - i * 30} 1080`} strokeWidth={5} />)}</g>)}
      <path d="M660 1010H1260V1036H660ZM600 1036H1320V1080H600Z" fill="url(#gd)" /><path d="M700 984H1220V1010H700Z" fill={EM} stroke={GD} strokeWidth={4} />
      {/* jam pasir */}
      <g transform={`translate(960 ${580 - 60 * Math.sin(Math.PI * flip)}) rotate(${flip * 180})`}>
        {[-215, 215].map((x) => <g key={x}><path d={`M${x - 13} -330H${x + 13}V330H${x - 13}Z`} fill="url(#gs)" />{[-220, 0, 220].map((y) => <g key={y}><rect x={x - 22} y={y - 14} width={44} height={28} rx={6} fill="url(#gs)" stroke="#6d4c14" strokeWidth={2} /></g>)}</g>)}
        <path d={half(-1)} fill="#06201c" opacity={0.55} /><path d={half(1)} fill="#06201c" opacity={0.55} />
        {/* atas: lapisan tertinggi keluar dahulu; semua turun mengikut leher */}
        {TOPP.map(([x, y], i) => { const id = i, gone = fallen, idx = id - gone; if (idx < 0) return null; const g = Math.max(0, idx - f), i0 = Math.floor(g), ff = g - i0, A = TOPP[i0], B = TOPP[Math.min(N - 1, i0 + 1)]; void x; void y; return idx === 0 && f > 0 ? null : <Coin key={i} x={A[0] + (B[0] - A[0]) * ff} y={A[1] + (B[1] - A[1]) * ff} r={0 * jit()} />; }).reverse()}
        {/* bawah */}
        {BOT.slice(0, fallen).map(([x, y], i) => { const A = TOPP[N - 1 - i], q = flip * flip * (3 - 2 * flip); return <Coin key={i} x={x + (-A[0] - x) * q} y={280 - y + (-A[1] - 280 + y) * q} r={(((i * 37) % 13) - 6) * (1 - q) - 180 * flip} />; })}
        {f > 0 && fallen < N && (() => { const [x, y] = BOT[fallen], yy = 280 - y, u = Math.min(1, f / 0.85); return <Coin x={x * u * u} y={-40 + (yy + 40) * u * u} r={u * 360} s={0.9} />; })()}
        {[0, 1, 2, 3, 4].map((i) => { const u = (t * 20 + i / 5) % 1; return run < 1 && run > 0 ? <circle key={i} cx={((i * 13) % 9) - 4} cy={u * 240} r={2.6} fill={GL} opacity={1 - u} /> : null; })}
        {[-1, 1].map((s) => <g key={s}><path d={half(s)} fill="url(#gl)" stroke="#d6fff2" strokeWidth={5} strokeOpacity={0.7} /><path d={`M-164 ${s * 280}C-168 ${s * 190} -136 ${s * 132} -84 ${s * 84}`} stroke="#fff" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.5 * (1 - flip)} /><path transform="scale(-1 1)" d={`M-164 ${s * 280}C-168 ${s * 190} -136 ${s * 132} -84 ${s * 84}`} stroke="#fff" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.5 * flip} /></g>)}<rect x={-38} y={-15} width={76} height={30} rx={8} fill="url(#gs)" />
        {[-1, 1].map((s) => <g key={s}><path d={`M-262 ${s * 300}H262V${s * 330}H-262Z`} fill="url(#gs)" /><path d={`M-236 ${s * 330}H236L200 ${s * 362}H-200Z`} fill={EM} stroke={GD} strokeWidth={5} /></g>)}
      </g>
    </svg></AbsoluteFill>
  );
};
