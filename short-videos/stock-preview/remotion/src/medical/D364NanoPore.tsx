import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Infografik keratan: DNA dwiuntai dibuka helikase, satu untai ditarik turun melalui liang protein; jejak isyarat bertingkat. */
const r = mulberry32(364), CX = 620, MY = 640, BC = ['#c6f24a', '#ff8fb8', '#6fd8ff', '#ffc65a'];
const SEQ = Array.from({length: 24}, () => Math.floor(r() * 4)), SP = 34; // 24 bes setiap loop
const LV = [0.2, 0.75, 0.45, 0.95];
const ION = Array.from({length: 60}, () => ({x: 60 + r() * 1100, y: r() * H, p: r(), s: 5 + r() * 6, k: Math.floor(r() * 2)}));
const seq = (i: number) => SEQ[((i % 24) + 24) % 24];

export const D364NanoPore: React.FC = () => {
  const t = useT(), g = t * 24, k = Math.floor(g), f = g - k;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#efe9ff" /><stop offset="0.58" stopColor="#d9ccff" /><stop offset="0.6" stopColor="#c0adf7" /><stop offset="1" stopColor="#9f86ea" /></linearGradient><linearGradient id="pr"><stop offset="0" stopColor="#4a2fa8" /><stop offset="0.5" stopColor="#8a6cf0" /><stop offset="1" stopColor="#4a2fa8" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#a)" />
      {ION.map((n, i) => { const x = n.x + 22 * wave(t, 1, n.p), y = n.y + 22 * wave(t, 1, n.p + 0.3); return Math.abs(y - MY) < 110 || Math.abs(x - CX) < 90 ? null : <g key={i} transform={`translate(${x} ${y})`} opacity={0.6}><circle r={n.s * 1.6} fill={n.k ? '#fff' : '#7a5ce0'} /><path d={n.k ? `M${-n.s * 0.7} 0h${n.s * 1.4}` : `M${-n.s * 0.7} 0h${n.s * 1.4}M0 ${-n.s * 0.7}v${n.s * 1.4}`} stroke={n.k ? '#7a5ce0' : '#fff'} strokeWidth={3} strokeLinecap="round" /></g>; })}
      {/* membran dwilapis */}
      {Array.from({length: 31}, (_, i) => { const x = 20 + i * 40; if (Math.abs(x - CX) < 130) return null; const b = 5 * wave(t, 2, i * 0.07); return <g key={i} transform={`translate(${x} ${MY + b})`}><path d={`M-8 -62q${5 * wave(t, 3, i * 0.2)} 28 0 56M8 -62q${-5 * wave(t, 3, i * 0.2)} 28 0 56M-8 62q${5 * wave(t, 3, i * 0.3)} -28 0 -56M8 62q${-5 * wave(t, 3, i * 0.3)} -28 0 -56`} stroke="#ffd98a" strokeWidth={6} fill="none" strokeLinecap="round" /><circle cy={-74} r={18} fill="#ff9f5a" /><circle cx={-5} cy={-79} r={6} fill="#ffd9b8" /><circle cy={74} r={18} fill="#ff9f5a" /><circle cx={-5} cy={69} r={6} fill="#ffd9b8" /></g>; })}
      {/* liang belakang */}
      <path d={`M${CX - 122} ${MY - 126}Q${CX} ${MY - 170} ${CX + 122} ${MY - 126}L${CX + 44} ${MY + 10}L${CX + 60} ${MY + 130}Q${CX} ${MY + 158} ${CX - 60} ${MY + 130}L${CX - 44} ${MY + 10}Z`} fill="#2f1c78" />
      {/* untai tunggal menurun */}
      {Array.from({length: 26}, (_, i) => { const y = MY - 330 + (i + f) * SP, id = k - i, x = CX + (y > MY + 130 ? 26 * Math.sin((y - MY - 130) / 60 - TAU * t * 2) * Math.min(1, (y - MY - 130) / 80) : 0); return y > H + 40 ? null : <g key={i} transform={`translate(${x} ${y})`}><rect x={-6} y={-SP / 2 - 2} width={12} height={SP + 4} fill="#f7f3ff" /><rect x={2} y={-11} width={44} height={22} rx={6} fill={BC[seq(id)]} stroke={Math.abs(y - MY) < 20 ? '#fff' : 'none'} strokeWidth={5} /><circle cx={0} r={11} fill="#7a5ce0" /></g>; })}
      {/* dwiuntai di atas helikase */}
      {Array.from({length: 13}, (_, i) => { const y = MY - 330 - (i - f) * SP - SP, id = k + 1 + i, a = i * 0.52 - f * 0.52 + TAU * 0, amp = 62 * Math.min(1, (i - f + 1) / 3), x1 = CX + amp * Math.sin(a), x2 = CX - amp * Math.sin(a); return y < -50 ? null : <g key={i}><path d={`M${x1} ${y}H${(x1 + x2) / 2}`} stroke={BC[seq(id)]} strokeWidth={15} /><path d={`M${x2} ${y}H${(x1 + x2) / 2}`} stroke={BC[seq(id) ^ 1]} strokeWidth={15} /><circle cx={x1} cy={y} r={15 + 3 * Math.cos(a)} fill="#7a5ce0" /><circle cx={x2} cy={y} r={15 - 3 * Math.cos(a)} fill="#4a2fa8" /></g>; })}
      {/* untai kedua terkeluar */}
      <path d={`M${CX - 14} ${MY - 330}C${CX - 150} ${MY - 330} ${CX - 170} ${MY - 420} ${CX - 280} ${MY - 400 + 14 * wave(t, 2)}S${CX - 420} ${MY - 300} ${CX - 530} ${MY - 340 + 20 * wave(t, 2, 0.3)}`} stroke="#4a2fa8" strokeWidth={13} fill="none" strokeLinecap="round" /><path d={`M${CX - 14} ${MY - 330}C${CX - 150} ${MY - 330} ${CX - 170} ${MY - 420} ${CX - 280} ${MY - 400 + 14 * wave(t, 2)}S${CX - 420} ${MY - 300} ${CX - 530} ${MY - 340 + 20 * wave(t, 2, 0.3)}`} stroke="#c6f24a" strokeWidth={22} strokeDasharray="8 26" strokeDashoffset={-t * 34 * 24} fill="none" opacity={0.9} />
      {/* helikase */}
      <g transform={`translate(${CX} ${MY - 316}) rotate(${5 * Math.sin(TAU * f)})`}><path d="M-118 0C-124 -56 -70 -78 -30 -56C-8 -72 60 -74 96 -44C130 -14 118 52 66 58C30 76 -50 74 -84 50C-106 40 -116 22 -118 0Z" fill="#c6f24a" opacity={0.92} /><path d="M-92 -14C-90 -44 -60 -54 -36 -44" stroke="#f4ffce" strokeWidth={12} fill="none" strokeLinecap="round" /><circle cx={52} cy={8} r={20} fill="#8fb82a" /><circle cx={-50} cy={20} r={14} fill="#8fb82a" /></g>
      {/* liang depan: dua sayap */}
      {[-1, 1].map((d) => <g key={d} transform={`translate(${CX} ${MY}) scale(${d} 1)`}><path d="M40 -138Q90 -150 128 -122Q142 -100 128 -76L84 -20Q76 10 92 50L100 112Q96 140 66 140Q44 140 42 118L30 24Q26 0 36 -24Z" fill="url(#pr)" stroke="#2f1c78" strokeWidth={5} /><path d="M108 -108L66 -36M74 26L80 106" stroke="#cbb8ff" strokeWidth={9} strokeLinecap="round" opacity={0.7} /></g>)}
      <circle cx={CX} cy={MY} r={74 + 6 * Math.sin(TAU * f)} fill="none" stroke="#fff" strokeWidth={5} strokeDasharray="12 10" opacity={0.9} />
      {/* graf isyarat */}
      <path d={`M${CX + 80} ${MY}H1240`} stroke="#fff" strokeWidth={5} strokeDasharray="14 12" strokeDashoffset={-t * 26 * 12} />
      <rect x={1240} y={470} width={600} height={340} rx={34} fill="#2f1c78" /><svg x={1262} y={492} width={556} height={296} viewBox="0 0 556 296">{[0.2, 0.45, 0.75, 0.95].map((v, i) => <path key={i} d={`M0 ${260 - v * 220}H556`} stroke="#7a5ce0" strokeWidth={2} strokeDasharray="6 10" />)}{Array.from({length: 15}, (_, i) => { const id = k - i, x = 510 - (i + f) * 42, y = 260 - LV[seq(id)] * 220, yp = 260 - LV[seq(id - 1)] * 220; const n = Array.from({length: 8}, (_, j) => `L${x + j * 6} ${(y + 5 * Math.sin((id * 7 + j) * 2.6)).toFixed(1)}`).join(''); return <g key={i}><path d={`M${x} ${yp}V${y}${n}`} stroke={BC[seq(id)]} strokeWidth={7} fill="none" strokeLinejoin="round" strokeLinecap="round" /></g>; })}<rect x={510} width={60} height={296} fill="#2f1c78" /><circle cx={508} cy={260 - LV[seq(k)] * 220} r={12} fill="#fff" /></svg>
    </svg>
  );
};
