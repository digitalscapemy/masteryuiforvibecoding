import React from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';
import {clamp, ease, fr, G, lerp, mix, seq, sm, Sv} from './P0601StartCorral';

const r = mulberry32(731), MK = seq(60, () => [r(), r(), r() * 360]), CF = seq(46, () => [r(), r(), r(), Math.floor(r() * 5)]), CC = ['#ff6f7d', '#ffd23f', '#5fd08a', '#5fb6ff', '#c68bff'];
/** Siput plastisin perlahan-lahan memecah pita penamat; 12 langkah sesaat. */
export const P0719SnailFinish: React.FC = () => {
  const f = Math.floor(useT() * 120), t = fr(f / 120 + 0.62), j = (i: number, a = 3) => (fr(Math.sin(i * 12.9 + (f % 5) * 78.2) * 43758.5) - 0.5) * a, x = lerp(-420, 1560, t), tx = 1120, nose = x + 250, hit = clamp((nose - tx) / 260), st = 14 * Math.sin(TAU * 8 * t);
  const ball = (cx: number, cy: number, s: number, c: string, i: number) => <g key={`${i}${c}`} transform={`translate(${cx + j(i)} ${cy + j(i + 7)})`}><circle r={s} fill={mix(c, '#1b1030', 0.26)} /><circle cx={-s * 0.07} cy={-s * 0.09} r={s * 0.91} fill={c} /><ellipse cx={-s * 0.34} cy={-s * 0.42} rx={s * 0.28} ry={s * 0.17} fill="#fff" opacity={0.42} transform="rotate(-35)" /></g>;
  const tp = hit <= 0 ? `M${tx} 690C${tx + 6} 740 ${tx - 4} 790 ${tx} 860` : '';
  const fl = ease(hit * 1.4);
  return (
    <Sv>
      <defs><G id="s" s={[[0, '#b9ecff'], [1, '#eafbe0']]} /><G id="g" s={[[0, '#a6dd62'], [1, '#62ad45']]} /><G id="bd" s={[[0, '#d9a3ff'], [0.55, '#b06be8'], [1, '#7a3fb3']]} /></defs>
      <rect width={W} height={H} fill="url(#s)" />
      {[[330, 200, 1], [1500, 170, 1.15]].map(([X, Y, s], q) => <g key={q}>{[[-80, 10, 44], [-26, -20, 56], [40, -14, 58], [92, 12, 40]].map(([a, b, c], i) => ball(X + a * s, Y + b * s, c * s, '#ffffff', i + q * 9))}</g>)}
      {/* daun rumput gergasi belakang */}
      {seq(15, (i) => { const X = i * 138 - 20, h = 250 + 200 * fr(i * 0.618), b = 24 * Math.sin(i * 2) + j(i + 60, 7); return <g key={i}><path d={`M${X - 24} 840Q${X - 18} ${840 - h * 0.6} ${X + b} ${840 - h}Q${X + 26} ${840 - h * 0.5} ${X + 26} 840Z`} fill={i % 2 ? '#79c04e' : '#8fd05c'} /><path d={`M${X} 840Q${X} ${840 - h * 0.5} ${X + b} ${840 - h + 14}`} stroke="#4f9a3a" strokeWidth={5} fill="none" opacity={0.6} /></g>; })}
      <path d={sm([[-60, 830], [500, 812], [1200, 826], [1980, 812]]) + 'V1100H-60Z'} fill="url(#g)" />
      <path d="M-20 900C500 880 1400 884 1940 900V1000C1400 990 500 988 -20 1000Z" fill="#8a5f4d" opacity={0.5} /><path d="M-20 894C500 874 1400 878 1940 894V990C1400 980 500 978 -20 990Z" fill="#f0c9a0" />
      {MK.map(([a, b, q], i) => <path key={i} d="M-16 0Q0 -9 16 0" transform={`translate(${a * W} ${840 + b * 230}) rotate(${q})`} stroke={i % 2 ? '#fff' : '#27471c'} strokeWidth={5} strokeLinecap="round" opacity={0.17} fill="none" />)}
      {seq(2, (a) => seq(5, (b) => <rect key={`${a}${b}`} x={tx - 24 + a * 24 + b * -2} y={886 + b * 20} width={24} height={20} fill={(a + b) % 2 ? '#fff' : '#33283d'} />))}
      {/* jejak lendir */}
      <path d={`M-40 952H${x - 170}`} stroke="#fff" strokeWidth={22} strokeLinecap="round" opacity={0.5} />
      {/* tiang belakang + gerbang */}
      {ball(tx + 46, 606, 32, '#ffd23f', 40)}<path d={`M${tx + 46} 884V636`} stroke="#c94a3a" strokeWidth={34} strokeLinecap="round" /><path d={`M${tx + 41} 880V640`} stroke="#ff8a70" strokeWidth={12} strokeLinecap="round" />
      {/* siput */}
      <g transform={`translate(${x} 950)`}>
        <ellipse cx={20} cy={6} rx={270} ry={17} fill="#3a2a1c" opacity={0.25} />
        <path d={`M-250 0C-190 -14 -150 -50 -90 ${-64 + st * 0.3}C0 -84 90 -76 150 -84C176 -110 176 -170 206 -206C232 -234 276 -222 282 -184C288 -130 262 -50 226 -6Q220 2 200 2Z`} fill="#7a3fb3" transform="translate(4 7)" /><path d={`M-250 0C-190 -14 -150 -50 -90 ${-64 + st * 0.3}C0 -84 90 -76 150 -84C176 -110 176 -170 206 -206C232 -234 276 -222 282 -184C288 -130 262 -50 226 -6Q220 2 200 2Z`} fill="url(#bd)" />
        {seq(7, (i) => <path key={i} d={`M${-170 + i * 58} -4Q${-150 + i * 58 + st} -24 ${-130 + i * 58} -4`} stroke="#7a3fb3" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.6} />)}
        {[[214, 0], [258, 0.3]].map(([a, p], i) => { const X = a + 34 + 10 * Math.sin(TAU * (4 * t + p)), Y = -318 - (i ? 0 : 14) + 7 * Math.cos(TAU * (4 * t + p)); return <g key={i}><path d={`M${a} -206Q${a + 8} -262 ${X} ${Y + 20}`} stroke="#b06be8" strokeWidth={17} fill="none" strokeLinecap="round" />{ball(X, Y, 29, '#ffffff', 30 + i)}<circle cx={X + 9 + j(30 + i)} cy={Y} r={12} fill="#2b1a3a" /><circle cx={X + 13 + j(30 + i)} cy={Y - 4} r={4} fill="#fff" /></g>; })}
        <path d="M238 -130Q256 -112 276 -128" stroke="#5b2a88" strokeWidth={8} fill="none" strokeLinecap="round" /><circle cx={230} cy={-144} r={13} fill="#ff9ec4" opacity={0.8} />
        {/* cengkerang lingkar tanah liat */}
        <g transform={`translate(-20 -168) rotate(${st * 0.16})`}>{ball(0, 0, 138, '#a8e04a', 21)}<path d={'M' + seq(60, (i) => { const u = i / 59, a = u * TAU * 2.6 + 0.4, R = 112 * (1 - u * 0.93); return `${(Math.cos(a) * R).toFixed(1)} ${(Math.sin(a) * R).toFixed(1)}`; }).join('L')} stroke="#5f9a24" strokeWidth={25} fill="none" strokeLinecap="round" /><path d={'M' + seq(60, (i) => { const u = i / 59, a = u * TAU * 2.6 + 0.4, R = 112 * (1 - u * 0.93); return `${(Math.cos(a) * R - 4).toFixed(1)} ${(Math.sin(a) * R - 5).toFixed(1)}`; }).join('L')} stroke="#ffd23f" strokeWidth={18} fill="none" strokeLinecap="round" /><path d="M-96 -72A120 120 0 0 1 -30 -116" stroke="#fff" strokeWidth={15} strokeLinecap="round" fill="none" opacity={0.5} /></g>
        {/* pita melekat pada dada selepas kena */}
        {hit > 0 && hit < 1.01 && x < 1700 && <g><path d={`M254 -96C${232 - 60 * fl} ${-74 + j(50, 8)} ${190 - 150 * fl} ${-84 + 20 * Math.sin(TAU * 6 * t)} ${140 - 240 * fl} ${-60 + 26 * Math.sin(TAU * 6 * t + 1)}`} stroke="#ff4f5e" strokeWidth={28} fill="none" strokeLinecap="round" /><path d={`M254 -66C${240 - 40 * fl} ${-40} ${200 - 130 * fl} -46 ${150 - 200 * fl} ${-24 + 20 * Math.sin(TAU * 6 * t + 2)}`} stroke="#ff8f9a" strokeWidth={22} fill="none" strokeLinecap="round" /></g>}
      </g>
      {/* pita sebelum kena: dari tiang depan ke belakang */}
      {hit <= 0 && <g><path d={`M${tx + 46} 790L${tx - 40} 850`} stroke="#c9303f" strokeWidth={34} /><path d={`M${tx + 46} 786L${tx - 40} 846`} stroke="#ff4f5e" strokeWidth={26} /></g>}<path d={tp} opacity={0} />
      {ball(tx - 40, 690, 34, '#ffd23f', 41)}<path d={`M${tx - 40} 1006V724`} stroke="#c94a3a" strokeWidth={38} strokeLinecap="round" /><path d={`M${tx - 46} 1000V730`} stroke="#ff8a70" strokeWidth={13} strokeLinecap="round" />
      {CF.map(([a, b, c, q], i) => { const u = clamp((hit > 0 ? (t - 0.655) : 0) / 0.3 - c * 0.2); if (u <= 0 || u >= 1) return null; const X = tx + (a - 0.5) * 900 * (0.3 + u), Y = 640 - 520 * 4 * u * (1 - u) * (0.5 + b * 0.5) + 330 * u; return <ellipse key={i} cx={X + j(i + 90, 6)} cy={Y} rx={17} ry={11} fill={CC[q]} transform={`rotate(${i * 50 + u * 400} ${X} ${Y})`} opacity={Math.min(1, (1 - u) * 6)} />; })}
      {seq(9, (i) => { const X = i * 226 + 40; return <path key={i} d={`M${X - 30} 1100Q${X - 14} 1020 ${X + 30 + j(i + 70, 8)} ${980 + (i % 3) * 20}Q${X + 30} 1040 ${X + 34} 1100Z`} fill={i % 2 ? '#4f9a3a' : '#5dac44'} />; })}
    </Sv>
  );
};
