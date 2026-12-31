import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kaca legap: carta kedalaman pesanan, bukit hijau (beli) terhakis dan dinding merah (jual) menolak ke kiri. */
const N = 46, r = mulberry32(37), G = Array.from({length: N}, () => 0.4 + r()), R = Array.from({length: N}, () => 0.4 + r());
const PX = 190, PY = 300, PW = 1540, PH = 640, FL = PY + PH - 60;
export const W030DepthErosion: React.FC = () => {
  const t = useT(), q = 0.5 - 0.5 * Math.cos(TAU * t), mid = 1000 - 330 * q, step = 30;
  const col = (a: number[], dir: number, k: number, n: number) => { let y = 0; const o: number[][] = []; for (let i = 0; i < N; i++) { const chunk = a[i] * (1 + 0.35 * wave(t, n, i * 0.21)) * k * (6 + i * 0.2); y += chunk; const x = mid + dir * (26 + i * step); o.push([x, y]); } return o; };
  const g = col(G, -1, 1.35 - 1.0 * q, 2), d = col(R, 1, 0.55 + 0.95 * q, 3);
  const stair = (p: number[][], dir: number) => { let s = `M${p[0][0]} ${FL}`; for (const [x, y] of p) s += `V${(FL - Math.min(y, PH - 140)).toFixed(1)}H${(x + dir * step).toFixed(1)}`; return s; };
  const gs = stair(g, -1), ds = stair(d, 1);
  return (
    <AbsoluteFill style={{background: 'linear-gradient(130deg, #dff3f1 0%, #eef0f6 50%, #f9e2df 100%)'}}>
      <svg width={W} height={H}>
        <defs>
          <radialGradient id="w30a"><stop offset="0" stopColor="#37c8ae" stopOpacity=".75" /><stop offset="1" stopColor="#37c8ae" stopOpacity="0" /></radialGradient><radialGradient id="w30b"><stop offset="0" stopColor="#ff6b62" stopOpacity=".75" /><stop offset="1" stopColor="#ff6b62" stopOpacity="0" /></radialGradient><radialGradient id="w30c"><stop offset="0" stopColor="#6aa8ff" stopOpacity=".5" /><stop offset="1" stopColor="#6aa8ff" stopOpacity="0" /></radialGradient>
          <linearGradient id="w30g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#12a58d" stopOpacity=".85" /><stop offset="1" stopColor="#12a58d" stopOpacity=".18" /></linearGradient><linearGradient id="w30r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ee4640" stopOpacity=".9" /><stop offset="1" stopColor="#ee4640" stopOpacity=".2" /></linearGradient>
          <linearGradient id="w30p" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".82" /><stop offset=".5" stopColor="#fff" stopOpacity=".42" /><stop offset="1" stopColor="#fff" stopOpacity=".6" /></linearGradient>
          <clipPath id="w30k"><rect x={PX} y={PY} width={PW} height={PH} rx={46} /></clipPath>
        </defs>
        <circle cx={330 + 60 * wave(t, 1)} cy={330 + 40 * wave(t, 1, 0.25)} r={470} fill="url(#w30a)" /><circle cx={1560 - 260 * q} cy={820} r={560} fill="url(#w30b)" /><circle cx={1050} cy={80 + 50 * wave(t, 1, 0.5)} r={420} fill="url(#w30c)" />
        <rect x={PX + 10} y={PY + 40} width={PW - 20} height={PH} rx={50} fill="#5b7590" opacity={0.14} /><rect x={PX - 8} y={PY + 16} width={PW + 16} height={PH + 6} rx={50} fill="#5b7590" opacity={0.1} />
        <rect x={PX} y={PY} width={PW} height={PH} rx={46} fill="url(#w30p)" stroke="#fff" strokeWidth={4} />
        <g clipPath="url(#w30k)">
          {[1, 2, 3, 4].map((i) => <path key={i} d={`M${PX + 40} ${FL - i * 118}H${PX + PW - 40}`} stroke="#8aa0b5" strokeWidth={2} strokeDasharray="6 12" opacity={0.5} />)}
          <path d={`${gs}V${FL}Z`} fill="url(#w30g)" /><path d={gs} fill="none" stroke="#0b8f7a" strokeWidth={6} strokeLinejoin="round" />
          <path d={`${ds}V${FL}Z`} fill="url(#w30r)" /><path d={ds} fill="none" stroke="#d22f2c" strokeWidth={6} strokeLinejoin="round" />
          <path d={`M${PX} ${FL}H${PX + PW}`} stroke="#6f879e" strokeWidth={3} opacity={0.6} />
          {Array.from({length: 26}, (_, i) => { const u = (t * (2 + (i % 2)) + i * 0.137) % 1, a = g[2 + (i * 7) % 30], x = a[0] + 10 - u * 40, y = FL - Math.min(a[1], PH - 140); return <rect key={i} x={x} y={y + u * u * (FL - y)} width={18} height={18} rx={4} fill="#12a58d" opacity={(1 - u) * 0.75 * q} transform={`rotate(${u * 120} ${x + 9} ${y + u * u * (FL - y) + 9})`} />; })}
        </g>
        <path d={`M${mid} ${PY + 90}V${FL}`} stroke="#23364a" strokeWidth={4} strokeDasharray="10 8" /><circle cx={mid} cy={FL} r={15} fill="#fff" stroke="#23364a" strokeWidth={6} />
        <g transform={`translate(${mid} ${PY + 66})`}><rect x={-78} y={-30} width={156} height={60} rx={30} fill="#23364a" /><path d="M-30 -11L-48 0L-30 11" stroke="#ff8d85" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.5 + 0.5 * wave(t, 6)} /><rect x={-14} y={-6} width={66} height={12} rx={6} fill="#fff" opacity={0.85} /></g>
        <path d={`M${PX + 46} ${PY + 3}H${PX + PW - 46}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" />
      </svg>
    </AbsoluteFill>
  );
};
