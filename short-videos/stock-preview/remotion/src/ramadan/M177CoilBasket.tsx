import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bakul lingkaran: pilin logaritma bertambah tanpa henti; 4 lingkaran baru setiap loop, corak kerawang berulang setiap 4. */
const CX = 1220, CY = 540, R = 470, Q = 1.17, K = 64, STEP = 4;
const col = (n: number, k: number) => { const a = ((k % 16) + 16) % 16, b = ((n % 4) + 4) % 4, z = Math.abs(a - 8); return z === b * 2 || z === b * 2 + 1 ? '#1f3f7a' : z === ((b + 2) % 4) * 2 ? '#c4502c' : (k + n) % 2 ? '#e9c37c' : '#f3d79a'; };
const FLOOR = (() => { const r = mulberry32(2); return Array.from({length: 60}, () => ({x: r() * W, y: r() * H, l: 60 + r() * 260, o: 0.04 + r() * 0.08, w: 2 + r() * 5})); })();

export const M177CoilBasket: React.FC = () => {
  const t = useT(), g = t * STEP, nodes: React.ReactNode[] = [];
  const rad = (f: number) => 26 * Math.pow(Q, f); // f = nombor lingkaran pecahan
  for (let n = -6 - STEP; n < 20; n++) for (let k = 0; k < K; k++) {
    const f = n + k / K + g, r = rad(f); if (r < 7 || r > R - 8) continue;
    const a = (k / K) * TAU - t * TAU * (STEP / 16) * 0 , th = r * (Q - 1) * 0.94, wd = ((TAU * r) / K) * 0.92, x = CX + Math.cos(a) * r, y = CY + Math.sin(a) * r, o = Math.min(1, (r - 7) / 8) * Math.min(1, (R - 8 - r) / 16);
    const li = 0.5 + 0.5 * Math.cos(a + 2.2), dp = Math.min(1, r / R);
    nodes.push(<g key={`${n}_${k}`} transform={`translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${((a * 180) / Math.PI + 14).toFixed(2)})`} opacity={o}><rect x={-th * 0.56} y={-wd / 2} width={th * 1.12} height={wd} rx={wd * 0.45} fill={col(n, k)} /><rect x={-th * 0.56} y={-wd / 2} width={th * 1.12} height={wd} rx={wd * 0.45} fill="#1c0d03" opacity={0.5 * (1 - li) * (0.4 + dp * 0.6)} /><rect x={-th * 0.3} y={-wd * 0.36} width={th * 0.5} height={wd * 0.2} rx={wd * 0.1} fill="#fff" opacity={0.42 * li} /></g>);
  }
  const line = Array.from({length: 900}, (_, i) => { const f = -6 + (i / 900) * 25 + (g % 1), r = rad(f - 0.5); const a = (f - g) * TAU; return r < R ? `${(CX + Math.cos(a) * r).toFixed(1)} ${(CY + Math.sin(a) * r).toFixed(1)}` : ''; }).filter(Boolean);
  return (
    <AbsoluteFill style={{background: '#2b1a12'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.55" cy="0.4" r="0.9"><stop offset="0" stopColor="#5a3a28" /><stop offset="0.6" stopColor="#352015" /><stop offset="1" stopColor="#180d07" /></radialGradient>
          <radialGradient id="sh"><stop offset="0.82" stopColor="#0a0402" stopOpacity="0.8" /><stop offset="1" stopColor="#0a0402" stopOpacity="0" /></radialGradient>
          <radialGradient id="bowl" cx="0.42" cy="0.4"><stop offset="0" stopColor="#1c0d03" stopOpacity="0.62" /><stop offset="0.55" stopColor="#1c0d03" stopOpacity="0.18" /><stop offset="0.9" stopColor="#1c0d03" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />{Array.from({length: 8}, (_, i) => <path key={i} d={`M0 ${i * 150 + 40}H${W}`} stroke="#120804" strokeWidth={5} opacity={0.6} />)}{FLOOR.map((f, i) => <path key={i} d={`M${f.x} ${f.y}q${f.l / 2} ${f.w} ${f.l} 0`} stroke="#e0a878" strokeWidth={f.w} opacity={f.o} fill="none" />)}
        <circle cx={CX + 26} cy={CY + 36} r={R + 96} fill="url(#sh)" /><circle cx={CX} cy={CY} r={R + 4} fill="#7a4a20" />
        <path d={`M${line.join('L')}`} stroke="#4a2810" strokeWidth={5} fill="none" opacity={0} />
        {nodes}
        <circle cx={CX} cy={CY} r={R} fill="url(#bowl)" /><circle cx={CX} cy={CY} r={13} fill="#7a4a20" /><circle cx={CX} cy={CY} r={8} fill="#d9a95e" />
        {/* bibir kepang */}
        {Array.from({length: 96}, (_, i) => { const a = ((i + t * 8) / 96) * TAU, li = 0.5 + 0.5 * Math.cos(a + 2.2); return <g key={i} transform={`translate(${CX + Math.cos(a) * (R + 14)} ${CY + Math.sin(a) * (R + 14)}) rotate(${(a * 180) / Math.PI + (i % 2 ? 38 : 38)})`}><ellipse rx={29} ry={12.5} fill="#5b3313" /><ellipse rx={26} ry={10} fill={i % 8 < 2 ? '#c4502c' : i % 2 ? '#d9a95e' : '#eec987'} /><ellipse rx={26} ry={10} fill="#1c0d03" opacity={0.45 * (1 - li)} /><path d="M-15 -3H12" stroke="#fff" strokeWidth={2.6} opacity={0.5 * li} strokeLinecap="round" /></g>; })}
        {/* rotan menunggu + jarum tulang */}
        <g transform="translate(330 880)"><ellipse cx={10} cy={22} rx={190} ry={120} fill="#0a0402" opacity={0.4} />{Array.from({length: 7}, (_, i) => <ellipse key={i} rx={180 - i * 14} ry={112 - i * 9} fill="none" stroke={i % 2 ? '#d9a95e' : '#f0cf90'} strokeWidth={9} transform={`rotate(${i * 5 + wave(t, 1) * 1.5})`} />)}<path d="M-60 -122L-40 -70M120 -70L86 -40" stroke="#c4502c" strokeWidth={16} strokeLinecap="round" /></g>
      </svg>
    </AbsoluteFill>
  );
};
