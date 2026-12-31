import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Kotak derma pakaian: baju, topi kait, sarung kaki dan selendang jatuh masuk satu demi satu. Grafik bongkah tanpa garis. */
const Tee = () => <g><path d="M-150 -70L-70 -120C-40 -90 40 -90 70 -120L150 -70L112 -4L84 -20V120H-84V-20L-112 -4Z" fill="#1fa7a0" /><path d="M0 -98C30 -96 52 -104 70 -120L150 -70L112 -4L84 -20V120H0Z" fill="#168884" /><path d="M-70 -120C-40 -78 40 -78 70 -120L52 -126C32 -100 -32 -100 -52 -126Z" fill="#fff0d9" /><path d="M-84 24H84V54H-84Z" fill="#ffc94f" /></g>;
const Beanie = () => <g><path d="M-96 40C-100 -100 100 -100 96 40Z" fill="#6a4bb8" /><path d="M0 -66C70 -66 98 -30 96 40H0Z" fill="#543a97" /><path d={[-64, -32, 0, 32, 64].map((x) => `M${x} 40Q${x * 0.8} -20 ${x * 0.3} -60`).join('')} stroke="#8b70d6" strokeWidth={8} fill="none" /><rect x={-106} y={26} width={212} height={48} rx={20} fill="#ffc94f" /><circle cy={-84} r={30} fill="#fff0d9" /></g>;
const Sock = () => <g>{[[-52, '#ffc94f', '#e5a722'], [40, '#ffd676', '#ffc94f']].map(([x, a, b], i) => <g key={i} transform={`translate(${x} ${i * 10}) rotate(${i ? 8 : -6})`}><path d="M-40 -110H40V10C40 40 80 40 96 62C108 92 78 108 40 104C-20 100 -40 80 -40 30Z" fill={a as string} /><path d="M-40 -110H40V-76H-40Z" fill="#e24b56" /><path d="M96 62C108 92 78 108 40 104L58 46C74 48 88 52 96 62Z" fill="#e24b56" /><path d="M-40 -50H40V-34H-40Z" fill={b as string} /></g>)}</g>;
const Pants = () => <g><path d="M-86 -120H86L104 120H26L0 -30L-26 120H-104Z" fill="#2f66b5" /><path d="M0 -120H86L104 120H26L0 -30Z" fill="#234f91" /><rect x={-88} y={-128} width={176} height={28} rx={6} fill="#fff0d9" /><path d="M-60 -70h34M26 -70h34" stroke="#8fb5e8" strokeWidth={8} strokeLinecap="round" /></g>;
const Sweater = () => <g><path d="M-90 -110C-40 -86 40 -86 90 -110L150 70L104 90L84 20V120H-84V20L-104 90L-150 70Z" fill="#e24b56" /><path d="M0 -92C36 -92 66 -98 90 -110L150 70L104 90L84 20V120H0Z" fill="#c03545" /><path d="M-84 -10L-56 -40L-28 -10L0 -40L28 -10L56 -40L84 -10V20L56 -10L28 20L0 -10L-28 20L-56 -10L-84 20Z" fill="#fff0d9" /><path d="M-84 92H84V120H-84Z" fill="#ffc94f" /></g>;
const Scarf = () => <g><path d="M-120 -60C-60 -110 60 -110 120 -60C140 -30 110 0 60 4C20 6 -20 6 -60 4C-110 0 -140 -30 -120 -60Z" fill="#ff9e5e" /><path d="M-70 -44C-30 -66 30 -66 70 -44C50 -26 -50 -26 -70 -44Z" fill="#d97434" /><path d="M20 0L92 -4L112 118H40Z" fill="#ffb27d" /><path d="M34 40h64M38 64h64M42 88h64" stroke="#fff0d9" strokeWidth={9} /><path d="M44 118v22M62 118v22M80 118v22M98 118v22" stroke="#ff9e5e" strokeWidth={9} strokeLinecap="round" /></g>;
const IT = [Tee, Beanie, Pants, Sock, Sweater, Scarf], N = IT.length, BX = 640, RIM = 610;
export const M416ClothesDonation: React.FC = () => {
  const t = useT();
  const dr = IT.map((_, i) => (((t - i / N + 0.12) % 1) + 1) % 1);
  const hit = dr.reduce((s, p) => { const q = (p - 0.21) / 0.1; return q > 0 && q < 1 ? s + Math.sin(q * 9) * Math.exp(-3.4 * q) * (1 - q) : s; }, 0);
  const sq = 0.035 * hit;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="sh" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c9474a" /><stop offset="1" stopColor="#ff8a75" stopOpacity={0} /></linearGradient><clipPath id="in"><path d={`M0 -400H${W}V${RIM + 40}H0Z`} /></clipPath></defs>
        <rect width={W} height={H} fill="#ff8a75" /><circle cx={BX} cy={470} r={455} fill="#ff9d86" /><circle cx={BX} cy={470} r={320} fill="#ffb09a" />
        {[[1190, 190, 46, '#ffc94f', 0], [1640, 770, 60, '#1fa7a0', 0.3], [170, 170, 34, '#fff0d9', 0.6], [1780, 190, 26, '#fff0d9', 0.1]].map(([x, y, r, c, p], i) => <g key={i} transform={`translate(${x} ${(y as number) + wave(t, 1, p as number) * 16}) rotate(${t * 90 * (i % 2 ? 1 : -1)})`}><path d={i % 2 ? Array.from({length: 16}, (_, k) => { const a = (k * TAU) / 16, q = (r as number) * (k % 2 ? 0.7 : 1); return `${k ? 'L' : 'M'}${Math.cos(a) * q} ${Math.sin(a) * q}`; }).join('') + 'Z' : `M0 ${-(r as number)}L${r} 0L0 ${r}L${-(r as number)} 0Z`} fill={c as string} /></g>)}
        <rect y={930} width={W} height={150} fill="#e96a5f" />
        <path d={`M${BX - 330} 940L${BX + 330} ${RIM}L${BX + 960} ${H + 60}H${BX - 170}Z`} fill="url(#sh)" opacity={0.75} />
        <g transform={`translate(${BX} 940) scale(${1 + sq} ${1 - sq}) translate(${-BX} -940)`}>
          {/* belakang kotak */}
          <path d={`M${BX - 300} ${RIM}H${BX + 300}L${BX + 252} ${RIM - 78}H${BX - 252}Z`} fill="#8a5a33" />
          <path d={`M${BX - 252} ${RIM - 78}H${BX + 252}L${BX + 300 + 6 * hit} ${RIM - 190}H${BX - 300 - 6 * hit}Z`} fill="#c98c55" />
          <g clipPath="url(#in)">
            {/* timbunan tetap */}
            <g transform={`translate(${BX} ${RIM + 6 * hit})`}><ellipse cx={-150} cy={12} rx={120} ry={54} fill="#1fa7a0" /><ellipse cx={140} cy={14} rx={136} ry={50} fill="#6a4bb8" /><ellipse cx={0} cy={18} rx={150} ry={58} fill="#fff0d9" /><path d="M-90 2C-40 -26 40 -26 92 4M-70 22C-30 4 30 4 74 24" stroke="#e8cfa9" strokeWidth={8} fill="none" strokeLinecap="round" /></g>
            {IT.map((It, i) => {
              const p = dr[i]; if (p > 0.3) return null;
              const u = p / 0.21, y = u < 1 ? -190 + (RIM - 20 + 190) * (0.35 * u + 0.65 * u * u) : RIM - 20 + ((p - 0.21) / 0.09) * 230, x = BX + [-70, 60, 10, -40, 50, -10][i] + Math.sin(u * 4 + i) * 26, r = (i % 2 ? 1 : -1) * (24 - 24 * Math.min(1, u)) + Math.sin(u * 7 + i) * 7;
              return <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${1.12 + 0.05 * Math.sin(u * 8)} ${1.12 + (u < 1 ? 0.12 * u : -0.1)})`}><It /></g>;
            })}
          </g>
          {/* depan kotak */}
          <path d={`M${BX - 300} ${RIM}H${BX + 300}L${BX + 282} 940H${BX - 282}Z`} fill="#dfa76c" /><path d={`M${BX + 60} ${RIM}H${BX + 300}L${BX + 282} 940H${BX + 60}Z`} fill="#cf935a" />
          <path d={`M${BX - 300} ${RIM}H${BX + 300}L${BX + 340 + 10 * hit} ${RIM + 96}H${BX - 340 - 10 * hit}Z`} fill="#f0c08a" />
          <path d={`M${BX - 300} ${RIM}L${BX - 252} ${RIM - 78}L${BX - 400 - 10 * hit} ${RIM - 44}L${BX - 430 - 10 * hit} ${RIM + 30}Z`} fill="#e6b27a" /><path d={`M${BX + 300} ${RIM}L${BX + 252} ${RIM - 78}L${BX + 400 + 10 * hit} ${RIM - 44}L${BX + 430 + 10 * hit} ${RIM + 30}Z`} fill="#b97f49" />
          <g transform={`translate(${BX} 824) scale(${1 + 0.12 * Math.abs(hit)})`}><path d="M0 74C-120 0 -76 -86 0 -34C76 -86 120 0 0 74Z" fill="#e24b56" /><path d="M0 74C120 0 76 -86 0 -34Z" fill="#c03545" /></g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
