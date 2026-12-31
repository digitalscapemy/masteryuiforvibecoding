import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Rajah optik: sinar dari pokok masuk kornea, kanta menebal menipis, fokus beralih dari depan ke tepat di retina. */
const EX = 1190, EY = 540, ER = 370;
export const D155LightToRetina: React.FC = () => {
  const t = useT(), ac = 0.5 - 0.5 * Math.cos(TAU * t), sharp = ac ** 1.5, fx = EX + ER - 24 - (1 - ac) * 190, LX = EX - 236, lw = 44 + 34 * ac, lh = 142 - 12 * ac, CXR = EX - ER - 34;
  const ray = (y0: number, y1: number, c: string, i: number) => { // objek → kornea → kanta → fokus (songsang) → retina
    const cy = EY + y1 * 0.8, ly = EY + y1 * 0.62, ty = EY - (y0 - EY) * 0.42, xe = EX + Math.sqrt(Math.max(0, (ER - 20) ** 2 - (ty - EY) ** 2)), k = (xe - LX) / (fx - LX), ye = ly + (ty - ly) * k; const d = `M330 ${y0}L${CXR + 34 - Math.abs(y1) * 0.0} ${cy}L${LX} ${ly}L${fx} ${ty}L${xe} ${ye}`; return <g key={i} fill="none" strokeLinejoin="round"><path d={d} stroke={c} strokeWidth={5} opacity={0.5} /><path d={d} stroke="#fff" strokeWidth={5} strokeDasharray="16 44" strokeDashoffset={-60 * 14 * t} opacity={0.95} /><circle cx={xe} cy={ye} r={6} fill={c} /></g>; };
  return (
    <AbsoluteFill style={{background: '#13264a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.5" cy="0.5" r="0.8"><stop offset="0" stopColor="#24447c" /><stop offset="0.6" stopColor="#152b55" /><stop offset="1" stopColor="#0a1731" /></radialGradient>
          <radialGradient id="vit" cx="0.45" cy="0.42"><stop offset="0" stopColor="#ffe9d8" /><stop offset="0.75" stopColor="#f9cfb9" /><stop offset="1" stopColor="#e79f8b" /></radialGradient>
          <linearGradient id="ln" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#d5f1ff" stopOpacity="0.95" /><stop offset="0.5" stopColor="#8fcdea" stopOpacity="0.75" /><stop offset="1" stopColor="#e9f9ff" stopOpacity="0.95" /></linearGradient>
          <linearGradient id="co" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#dff5ff" stopOpacity="0.8" /><stop offset="1" stopColor="#8fcdea" stopOpacity="0.25" /></linearGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#fff3b8" stopOpacity="0.95" /><stop offset="1" stopColor="#ffd65a" stopOpacity="0" /></radialGradient>
          <pattern id="gr" width="60" height="60" patternUnits="userSpaceOnUse"><path d="M60 0H0V60" stroke="#8fb4ea" strokeWidth={1.4} fill="none" opacity={0.13} /></pattern>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#gr)" /><path d={`M120 ${EY}H1800`} stroke="#8fb4ea" strokeWidth={2.4} strokeDasharray="22 12 4 12" opacity={0.45} />
        {/* objek: pokok */}
        {(() => { const T = (o: number) => <g opacity={o}><rect x={-13} y={20} width={26} height={150} rx={6} fill="#9a6338" /><path d="M0 90L-46 50M0 70L42 26" stroke="#9a6338" strokeWidth={11} strokeLinecap="round" />{[[0, -80, 82], [-66, -20, 62], [66, -26, 64], [0, 0, 70]].map(([x, y, r], i) => <circle key={i} cx={x + 3 * wave(t, 2, i * 0.2)} cy={y} r={r} fill={['#6cc070', '#55a862', '#4a9a5c', '#7fce7c'][i]} />)}{[[-40, -40], [30, -90], [56, -10], [-10, -20], [-74, -6], [6, -130]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={11} fill="#ff6f5e" />)}<rect x={-110} y={164} width={220} height={14} rx={7} fill="#7fce7c" /></g>;
          return <><g transform={`translate(240 ${EY - 14}) scale(1.12)`}>{T(1)}</g>
            {/* bebola mata */}
            <circle cx={EX + 12} cy={EY + 20} r={ER + 22} fill="#050d1f" opacity={0.4} /><path d={`M${EX + ER - 30} ${EY + 90}C${EX + ER + 90} ${EY + 110} ${EX + ER + 150} ${EY + 170} ${EX + ER + 330} ${EY + 180}V${EY + 270}C${EX + ER + 140} ${EY + 260} ${EX + ER + 40} ${EY + 220} ${EX + ER - 80} ${EY + 190}Z`} fill="#ffd65a" stroke="#c9942a" strokeWidth={7} />{[0, 1, 2].map((i) => <path key={i} d={`M${EX + ER + 6} ${EY + 132 + i * 24}C${EX + ER + 90} ${EY + 150 + i * 22} ${EX + ER + 160} ${EY + 196 + i * 20} ${EX + ER + 330} ${EY + 204 + i * 20}`} stroke="#fff6cf" strokeWidth={6} strokeDasharray="18 36" strokeDashoffset={-54 * 12 * t} fill="none" opacity={0.25 + 0.75 * sharp} />)}
            <circle cx={EX} cy={EY} r={ER + 16} fill="#fff7f0" /><circle cx={EX} cy={EY} r={ER} fill="#b5475a" /><circle cx={EX} cy={EY} r={ER - 14} fill="url(#vit)" />
            {/* imej songsang pada retina */}
            <g transform={`translate(${EX + ER - 74} ${EY + 4}) scale(${0.42 + 0.0 * ac} -0.42)`}>{sharp < 0.97 && [[-60, 0], [60, 0], [0, -50], [0, 50]].map(([x, y], i) => <g key={i} transform={`translate(${x * (1 - sharp)} ${y * (1 - sharp)})`}>{T(0.2)}</g>)}{T(0.15 + 0.85 * sharp)}</g>
            {/* kornea, bilik hadapan, iris, kanta */}
            <path d={`M${EX - 296} ${EY - 232}C${EX - 470} ${EY - 150} ${EX - 470} ${EY + 150} ${EX - 296} ${EY + 232}Z`} fill="url(#co)" stroke="#e9f9ff" strokeWidth={9} />
            {[-1, 1].map((s) => <g key={s}><path d={`M${EX - 300} ${EY + s * 228}L${EX - 270} ${EY + s * (84 - 26 * ac)}Q${EX - 256} ${EY + s * (78 - 26 * ac)} ${EX - 252} ${EY + s * (92 - 26 * ac)}L${EX - 262} ${EY + s * 238}Z`} fill="#3f8f9d" stroke="#1e5560" strokeWidth={5} /><path d={`M${EX - 262} ${EY + s * 246}C${EX - 220} ${EY + s * 236} ${EX - 196} ${EY + s * (206 - 10 * ac)} ${LX + 6} ${EY + s * lh}`} stroke="#d86a72" strokeWidth={24} fill="none" strokeLinecap="round" /><path d={`M${EX - 230} ${EY + s * 226}L${LX} ${EY + s * lh}`} stroke="#ffe3d2" strokeWidth={4} /></g>)}
            <path d={`M${LX} ${EY - lh}C${LX - lw * 1.35} ${EY - lh * 0.55} ${LX - lw * 1.35} ${EY + lh * 0.55} ${LX} ${EY + lh}C${LX + lw * 1.35} ${EY + lh * 0.55} ${LX + lw * 1.35} ${EY - lh * 0.55} ${LX} ${EY - lh}Z`} fill="url(#ln)" stroke="#5aa7c8" strokeWidth={5} /></>; })()}
        {[[EY - 150, -100, '#ffcf4d'], [EY - 150, 60, '#ffcf4d'], [EY + 150, 100, '#ff8f6b'], [EY + 150, -60, '#ff8f6b']].map(([y, k, c], i) => ray(y as number, k as number, c as string, i))}
        <circle cx={EX + ER - 24} cy={EY} r={120} fill="url(#gl)" opacity={0.55 * sharp} />
        <path d={`M${CXR + 22} ${EY - 120}C${CXR - 6} ${EY - 50} ${CXR - 6} ${EY + 10} ${CXR + 8} ${EY + 60}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.85} />
      </svg>
    </AbsoluteFill>
  );
};
