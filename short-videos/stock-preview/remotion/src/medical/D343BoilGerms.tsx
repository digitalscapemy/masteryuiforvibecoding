import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Blueprint: periuk/cerek dibelah, buih naik dari dasar, kuman pecah bila sampai zon panas; garis dimensi tanpa angka. */
const r = mulberry32(343), CX = 700, L = '#e8f4ff';
const BB = Array.from({length: 54}, () => ({x: (r() - 0.5) * 500, p: r(), k: 2 + Math.floor(r() * 2), s: 7 + r() * 17}));
const GM = Array.from({length: 12}, (_, i) => ({x: -230 + (i % 6) * 92 + r() * 20, p: (i * 0.39) % 1, s: 19 + r() * 9}));
const ARW = (x1: number, y1: number, x2: number, y2: number) => { const a = Math.atan2(y2 - y1, x2 - x1), h = (X: number, Y: number, b: number) => `M${X} ${Y}L${(X + Math.cos(b - 0.4) * 20).toFixed(1)} ${(Y + Math.sin(b - 0.4) * 20).toFixed(1)}M${X} ${Y}L${(X + Math.cos(b + 0.4) * 20).toFixed(1)} ${(Y + Math.sin(b + 0.4) * 20).toFixed(1)}`; return `M${x1} ${y1}L${x2} ${y2}${h(x1, y1, a)}${h(x2, y2, a + Math.PI)}`; };

export const D343BoilGerms: React.FC = () => {
  const t = useT(), top = 470;
  const surf = Array.from({length: 45}, (_, i) => { const x = -286 + i * 13; return `${i ? 'L' : 'M'}${x} ${(top + 9 * Math.sin(x / 40 + TAU * t * 4) + 8 * Math.sin(x / 21 - TAU * t * 7)).toFixed(1)}`; }).join('');
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} fill="none" stroke={L} strokeLinecap="round" strokeLinejoin="round">
      <defs><radialGradient id="a" cx="0.36" cy="0.5" r="0.9"><stop offset="0" stopColor="#1f63b8" /><stop offset="1" stopColor="#0c3478" /></radialGradient><pattern id="g" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" stroke="#8fc0f0" strokeWidth="1" opacity="0.4" fill="none" /></pattern><pattern id="G" width="200" height="200" patternUnits="userSpaceOnUse"><path d="M200 0H0V200" stroke="#8fc0f0" strokeWidth="2.5" opacity="0.45" fill="none" /></pattern><pattern id="h" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V16" stroke={L} strokeWidth="4" opacity="0.65" /></pattern><radialGradient id="ht" cx="0.5" cy="1" r="0.9"><stop offset="0" stopColor="#ffb56b" stopOpacity="0.55" /><stop offset="1" stopColor="#ffb56b" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#a)" stroke="none" /><rect width={W} height={H} fill="url(#g)" stroke="none" /><rect width={W} height={H} fill="url(#G)" stroke="none" />
      <rect x={28} y={28} width={W - 56} height={H - 56} strokeWidth={4} opacity={0.7} />
      <g transform={`translate(${CX} 0)`}>
        {/* dinding dibelah */}
        <path d="M-320 300V760Q-320 850 -230 850H230Q320 850 320 760V300H286V752Q286 816 222 816H-222Q-286 816 -286 752V300Z" fill="url(#h)" strokeWidth={6} />
        <path d={`${surf}V752Q286 816 222 816H-222Q-286 816 -286 752Z`} fill="#4f9be8" fillOpacity={0.28} stroke="none" /><rect x={-286} y={500} width={572} height={316} fill="url(#ht)" stroke="none" opacity={0.75 + 0.2 * wave(t, 3)} /><path d={surf} strokeWidth={7} />
        {/* penutup bergetar */}
        <g transform={`translate(0 ${-8 - 7 * Math.abs(wave(t, 9))}) rotate(${1.1 * wave(t, 7)} 0 280)`}><path d="M-340 296H340Q330 226 200 206Q0 178 -200 206Q-330 226 -340 296Z" fill="#1a55a4" strokeWidth={6} /><path d="M-300 270Q-250 236 -120 224" strokeWidth={5} opacity={0.6} /><path d="M-52 196V166Q-52 142 -28 142H28Q52 142 52 166V196" fill="#1a55a4" strokeWidth={6} /></g>
        {[-1, 1].map((d) => <path key={d} d={`M${d * 320} 380H${d * 400}Q${d * 424} 380 ${d * 424} 404V456Q${d * 424} 480 ${d * 400} 480H${d * 320}`} strokeWidth={8} />)}
        {/* buih */}
        {BB.map((b, i) => { const q = (t * b.k + b.p) % 1; return <circle key={i} cx={b.x + 9 * Math.sin(TAU * (t * 4 + b.p))} cy={806 - q * (806 - top - 8)} r={b.s * (0.3 + 0.7 * q) * Math.min(1, (1 - q) * 14)} strokeWidth={3.5} fill={L} fillOpacity={0.12} opacity={0.9} />; })}
        {/* kuman: tenggelam lalu pecah */}
        {GM.map((g, i) => { const q = (t * 1 + g.p) % 1, y = top + 34 + q * 250, bu = Math.max(0, (q - 0.68) / 0.24), v = bu > 0 ? 0 : Math.min(1, q * 8), jit = q > 0.4 ? (q - 0.4) * 22 * Math.sin(TAU * t * 30 + i) : 0; return <g key={i} transform={`translate(${g.x + 14 * wave(t, 2, g.p) + jit} ${y})`} stroke="#ffd19a">{v > 0 && <g transform={`rotate(${q * 220}) scale(${v})`} strokeWidth={4.5}><circle r={g.s} fill="#0c3478" /><circle cx={-6} cy={-4} r={4} /><circle cx={7} cy={6} r={3} />{Array.from({length: 8}, (_, k) => <path key={k} d={`M0 ${-g.s}v-13m-5 0h10`} transform={`rotate(${k * 45})`} />)}</g>}{bu > 0 && bu < 1 && Array.from({length: 9}, (_, k) => <path key={k} d={`M0 ${-16 - 44 * bu}v${-15 * (1 - bu)}`} transform={`rotate(${k * 40 + 12})`} strokeWidth={6 * (1 - bu) + 1} opacity={1 - bu} />)}</g>; })}
        {/* api */}
        {Array.from({length: 9}, (_, i) => { const x = -240 + i * 60, h = 46 + 12 * wave(t, 6, i * 0.29) + 7 * wave(t, 11, i * 0.17); return <g key={i} stroke="#ffb56b"><path d={`M${x} 930C${x - 26} 906 ${x - 12} ${930 - h * 0.7} ${x} ${930 - h}C${x + 12} ${930 - h * 0.7} ${x + 26} 906 ${x} 930Z`} strokeWidth={5} fill="#ffb56b" fillOpacity={0.2} /><path d={`M${x} 926q-7 -12 0 -22q7 10 0 22`} strokeWidth={3} /></g>; })}
        <path d="M-300 944H300M-270 944V972M270 944V972M-330 972H330" strokeWidth={7} />
        {/* wap */}
        {[-300, 300].map((x, j) => [0, 1, 2].map((k) => { const q = (t * 3 + k / 3 + j * 0.15) % 1; return <path key={`${j}${k}`} d={`M${x + (j ? 1 : -1) * (46 + 30 * q)} ${276 - 130 * q}q${(j ? 1 : -1) * 22} -26 0 -50t0 -46`} strokeWidth={6} opacity={Math.sin(Math.PI * q) * 0.85} />; }))}
        {/* dimensi */}
        <g strokeWidth={3} opacity={0.75}><path d={ARW(-320, 1010, 320, 1010)} /><path d="M-320 868V1026M320 868V1026" strokeDasharray="8 8" /><path d={ARW(-500, 300, -500, 850)} /><path d="M-334 300H-516M-334 850H-516" strokeDasharray="8 8" /></g>
      </g>
      {/* butiran bulat: kuman dibesarkan */}
      <g transform="translate(1330 330)" strokeWidth={4}><circle r={128} fill="#0c3478" fillOpacity={0.5} /><circle r={142} strokeDasharray="16 12" strokeDashoffset={-t * 28 * 6} opacity={0.7} /><path d={`M-118 60L-${1330 - CX - 200} 250`} strokeDasharray="10 9" /><g stroke="#ffd19a" transform={`rotate(${t * 45})`} strokeWidth={5}><circle r={52 + 5 * wave(t, 3)} /><circle r={30} strokeDasharray="7 9" />{Array.from({length: 8}, (_, k) => <path key={k} d={`M0 ${-54 - 5 * wave(t, 3)}v-28m-11 0h22`} transform={`rotate(${k * 45})`} />)}</g></g>
    </svg>
  );
};
