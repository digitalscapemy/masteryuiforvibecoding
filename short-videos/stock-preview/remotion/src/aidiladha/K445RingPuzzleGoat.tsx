import React from 'react';
import {f1, H, Lg, mulberry32, Rg, Svg, TAU, times, useT, Vig, W} from './K401CounterchangeCamels';

/** Teka-teki gelang kayu bercat: lima gelang sepusat berputar arah berlainan sehingga gambar kambing berselerak, kemudian sejajar semula. */
const R = 400, CX = 660, CY = 540;
const RG = [402, 312, 236, 164, 92], TN = [1, -1, 2, -2, 1];
const Art: React.FC = () => (
  <g>
    <circle r={R} fill="url(#gl)" /><circle r={R - 16} fill="none" stroke="#23506a" strokeWidth={5} /><circle r={R - 84} fill="none" stroke="#23506a" strokeWidth={4} /><circle r={R - 98} fill="none" stroke="#23506a" strokeWidth={2} />
    {times(24, (i) => <g key={i} transform={`rotate(${i * 15}) translate(0 ${-R + 51})`}>{i % 2 ? <g fill="#2f6b86"><path d="M0 -24C14 -10 14 8 0 22C-14 8 -14 -10 0 -24Z" /><path d="M-32 14Q-20 -8 -6 16Q-20 22 -32 14ZM32 14Q20 -8 6 16Q20 22 32 14Z" opacity={0.7} /></g> : <g fill="none" stroke="#23506a" strokeWidth={4.5}><path d="M-24 12Q-20 -18 0 -18Q18 -16 14 2Q8 12 0 4" /><circle cx={24} cy={12} r={5} fill="#b8573a" stroke="none" /></g>}</g>)}
    {/* kambing gurun berdiri atas bukit, dilukis berus */}
    <path d="M-262 168Q-180 96 -70 128T130 118T268 160Q160 250 0 262T-262 168Z" fill="#7fb0a4" opacity={0.6} /><path d="M-262 168Q-180 96 -70 128T130 118T268 160" stroke="#23506a" strokeWidth={5} fill="none" />
    <g fill="#2a5a74"><path d="M-128 -8C-132 -54 -92 -66 -40 -60C10 -56 40 -62 66 -84L104 -146Q118 -166 142 -156L182 -128Q190 -118 178 -112L142 -108Q128 -60 100 -22C84 6 40 14 -20 12C-70 14 -118 20 -128 -8Z" /><path d="M-122 -10L-104 60L-116 128H-96L-82 62L-74 8ZM-86 4L-66 66L-70 130H-50L-46 62L-44 6ZM44 6L48 64L40 124H60L70 62L76 -4ZM76 -4L88 60L92 122H112L106 54L104 -28Z" /><path d="M-128 -34Q-152 -40 -156 -16Q-138 -18 -126 -10Z" /><path d="M150 -112Q152 -82 138 -72Q136 -92 138 -108Z" /></g>
    <path d="M122 -158C104 -232 20 -262 -36 -204" stroke="#b8573a" strokeWidth={19} fill="none" strokeLinecap="round" /><path d={times(9, (i) => { const a = -0.5 - i * 0.27, x = 38 + 88 * Math.cos(a), y = -158 + 72 * Math.sin(a); return `M${f1(x - 9 * Math.cos(a))} ${f1(y - 9 * Math.sin(a))}L${f1(x + 9 * Math.cos(a))} ${f1(y + 9 * Math.sin(a))}`; }).join('')} stroke="#f2ead6" strokeWidth={3.5} /><circle cx={142} cy={-136} r={5} fill="#eef0e0" /><path d="M-96 -40Q-40 -28 10 -36T86 -70" stroke="#a9d0c4" strokeWidth={5} fill="none" strokeLinecap="round" />
    {[[-214, 60, 1], [206, 40, -1]].map(([x, y, z]) => <g key={x} transform={`translate(${x} ${y})`}><path d={`M0 90Q${z * 10} 30 0 -40`} stroke="#23506a" strokeWidth={6} fill="none" />{times(5, (k) => <g key={k} transform={`translate(${f1(z * 5)} ${70 - k * 25})`}><path d="M0 0Q18 -22 38 -14Q26 6 0 0ZM0 0Q-18 -22 -38 -14Q-26 6 0 0Z" fill="#2f6b86" /></g>)}<circle cy={-50} r={13} fill="#b8573a" /></g>)}
  </g>);
export const K445RingPuzzleGoat: React.FC = () => {
  const t = useT(), S = t - Math.sin(TAU * t) / TAU, r = mulberry32(4);
  return (
    <Svg bg="#b85f3f">
      <defs><Rg id="bg" cx={0.35} cy={0.42} r={0.9} s={[[0, '#e08a5c'], [0.6, '#c46a45'], [1, '#8f4430']]} /><Rg id="gl" cx={0.5} cy={0.5} r={0.7} s={[[0, '#f6edd2'], [0.7, '#ecdfbd'], [1, '#dccaa0']]} /><Rg id="sh" s={[[0, '#3a120a', 0.6], [0.86, '#3a120a', 0.5], [1, '#3a120a', 0]]} /><Lg id="wd" x2={1} y2={1} s={[[0, '#e2b47a'], [0.5, '#b57d48'], [1, '#7d4f2a']]} /><Lg id="hi" x2={1} y2={1} s={[[0, '#ffffff', 0.85], [0.42, '#ffffff', 0], [0.6, '#4a2a12', 0], [1, '#4a2a12', 0.75]]} /><Lg id="hr" x2={1} y2={1} s={[[0, '#3a1c0a', 0.8], [0.5, '#3a1c0a', 0.35], [1, '#fff0d0', 0.7]]} /><Lg id="gz" x2={1} y2={1} s={[[0, '#ffffff', 0.34], [0.35, '#ffffff', 0.04], [1, '#2a1206', 0.24]]} />{RG.map((q, i) => <clipPath key={i} id={`r${i}`}><circle r={q - (i ? 3 : 0)} /></clipPath>)}</defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {/* tenunan kain terakota */}<path d={times(90, (i) => `M0 ${i * 12 + 4}H${W}`).join('')} stroke="#7a3420" strokeOpacity={0.16} strokeWidth={3} /><path d={times(160, (i) => `M${i * 12 + 4} 0V${H}`).join('')} stroke="#ffd0a8" strokeOpacity={0.09} strokeWidth={3} />{times(70, (i) => <path key={i} d={`M${f1(r() * W)} ${Math.floor(r() * 90) * 12 + 4}h${f1(20 + r() * 60)}`} stroke={i % 2 ? '#ffd9b4' : '#6a2c1a'} strokeOpacity={0.3} strokeWidth={4} strokeLinecap="round" />)}
      <g transform={`translate(${CX} ${CY})`}>
        <circle cx={26} cy={36} r={R * 1.18} fill="url(#sh)" /><circle r={R + 42} fill="url(#wd)" />{times(9, (i) => <circle key={i} r={R + 8 + i * 3.8} fill="none" stroke="#5a3418" strokeOpacity={0.16 + (i % 3) * 0.08} strokeWidth={1.8} strokeDasharray={`${140 + i * 37} ${30 + i * 11}`} />)}<circle r={R + 41} fill="none" stroke="url(#hi)" strokeWidth={4} /><circle r={R + 4} fill="#4a2a14" />
        {RG.map((q, i) => <g key={i}>{i > 0 && <circle r={q + 3} fill="#3a1f0e" />}<g transform={`rotate(${f1(360 * TN[i] * S)})`}><g clipPath={`url(#r${i})`}><Art /></g></g><circle r={q - (i ? 5 : 2)} fill="none" stroke="url(#hi)" strokeWidth={5} />{i < 4 && <circle r={RG[i + 1] + 5} fill="none" stroke="url(#hr)" strokeWidth={4} />}</g>)}
        <circle r={R} fill="url(#gz)" />
        {/* penanda jajaran pada bingkai */}{times(4, (i) => <path key={i} transform={`rotate(${i * 90}) translate(0 ${-R - 22})`} d="M0 10L-10 -8H10Z" fill="#23506a" />)}
      </g>
      <Vig c="#3a140a" o={0.36} />
    </Svg>
  );
};
