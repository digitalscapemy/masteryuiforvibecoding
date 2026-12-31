import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Gouache buku cerita: belon penderia bertambat naik turun atas ladang anggur berbukit, win memutar tali, kamera menghantar denyut. */
const r0 = mulberry32(367);
const h1 = (x: number) => 640 + 46 * Math.sin(x / 300 + 0.6) + 18 * Math.sin(x / 110), h2 = (x: number) => 760 + 58 * Math.sin(x / 360 + 3.2) + 12 * Math.sin(x / 120), h3 = (x: number) => 900 + 34 * Math.sin(x / 330 + 1);
const area = (f: (x: number) => number) => 'M' + Array.from({length: 49}, (_, i) => `${i * 40} ${f(i * 40).toFixed(1)}`).join('L') + `L${W} ${H}L0 ${H}Z`;
/** sapuan berus kering */
const dab = (n: number, f: (x: number) => number, d0: number, d1: number, l: number) => { let d = ''; for (let i = 0; i < n; i++) { const x = r0() * W, y = f(x) + d0 + r0() * (d1 - d0), q = l * (0.5 + r0()); d += `M${x.toFixed(0)} ${y.toFixed(0)}q${(q / 2).toFixed(0)} ${(-4 + r0() * 8).toFixed(1)} ${q.toFixed(0)} ${(-3 + r0() * 6).toFixed(1)}`; } return d; };
const D1 = dab(130, h1, 10, 110, 90), D2 = dab(160, h2, 10, 130, 100), DS = dab(150, () => 0, 0, 560, 190), D3 = dab(150, h3, 14, 170, 90);
const VINE = Array.from({length: 4}, (_, j) => Array.from({length: 27}, (_, i) => ({x: i * 76 - 30 + j * 22, d: 36 + j * 34, s: 0.56 + j * 0.17, p: r0(), k: Math.floor(r0() * 3)})));

export const F367SensorBalloon: React.FC = () => {
  const t = useT(), up = wave(t, 1), bx = 720 + wave(t, 1, 0.25) * 46, by = 320 - up * 62, rot = -4 + wave(t, 1, 0.1) * 4 + wave(t, 2) * 1.2, wx = 1190, wy = h3(1190) - 26;
  const ax = bx + 22, ay = by + 236, mx = (ax + wx) / 2 - 60 + wave(t, 2, 0.3) * 16, my = (ay + wy) / 2 + 60;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7cc0c4" /><stop offset="0.55" stopColor="#c5e0cf" /><stop offset="0.8" stopColor="#f8e6c0" /></linearGradient>
        <radialGradient id="bs" cx="0.36" cy="0.26" r="0.85"><stop offset="0" stopColor="#fff" stopOpacity="0.55" /><stop offset="0.45" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#3b1f3a" stopOpacity="0.42" /></radialGradient>
        <clipPath id="bc"><path d="M-330 0C-326 -120 -160 -172 0 -170C190 -168 330 -90 380 0C330 90 190 168 0 170C-160 172 -326 120 -330 0Z" /></clipPath>
        <filter id="gr" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={7} /><feColorMatrix values="0 0 0 0 0.25  0 0 0 0 0.18  0 0 0 0 0.12  0 0 0 0.7 -0.3" /></filter>
      </defs>
      <rect width={W} height={H} fill="url(#sk)" /><path d={DS} stroke="#fffbe8" strokeWidth={15} fill="none" strokeLinecap="round" opacity={0.13} />
      {[[1450, 190, 1.15, 0.1], [240, 170, 0.8, 0.5], [1150, 420, 0.6, 0.8], [1740, 430, 0.7, 0.3]].map(([x, y, s, p], i) => <g key={i} transform={`translate(${x + wave(t, 1, p) * 46} ${y}) scale(${s})`}><path d="M-190 40C-236 28 -214 -30 -160 -26C-150 -84 -60 -104 -26 -54C20 -104 116 -76 118 -16C176 -26 210 24 166 40C60 54 -90 52 -190 40Z" fill="#fff7e2" /><path d="M-180 38C-120 14 60 26 168 34C60 54 -90 52 -180 38Z" fill="#e9cfae" opacity={0.8} /><path d="M-120 -10q40 -30 80 -10M20 -34q44 -22 74 10" stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" /></g>)}
      <path d={area(h1)} fill="#86b08a" /><path d={D1} stroke="#a9cc9c" strokeWidth={11} fill="none" strokeLinecap="round" opacity={0.6} />
      {[120, 210, 330, 1010, 1100, 1560, 1690, 1800].map((x, i) => <g key={x} transform={`translate(${x} ${h1(x) + 8}) scale(${0.7 + (i % 3) * 0.18})`}><path d="M-3 0V-20H4V0Z" fill="#5a4030" /><path d="M0 -14C-28 -24 -26 -86 0 -118C26 -86 28 -24 0 -14Z" fill="#3f7a5c" /><path d="M-6 -26C-18 -40 -14 -78 -2 -98" stroke="#7fb285" strokeWidth={7} fill="none" strokeLinecap="round" /></g>)}
      {/* rumah ladang kecil */}
      <g transform={`translate(1390 ${h1(1390) + 14})`}><path d="M-60 0V-56H60V0Z" fill="#fff1d6" /><path d="M-76 -54L0 -104L76 -54Z" fill="#d6603c" /><path d="M-12 0V-34H14V0Z" fill="#8a4a34" /><path d="M-46 -40h20v18h-20zM30 -40h20v18h-20z" fill="#5d9aa8" /></g>
      <path d={area(h2)} fill="#a8b956" /><path d={D2} stroke="#cbd27a" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.6} />
      {/* barisan anggur */}
      {VINE.map((row, j) => <g key={j}><path d={'M' + Array.from({length: 49}, (_, i) => `${i * 40} ${(h2(i * 40) + 36 + j * 34 - 34 * (0.56 + j * 0.17)).toFixed(1)}`).join('L')} stroke="#6b4a34" strokeWidth={2.6} fill="none" />{row.map((v, i) => { const y = h2(v.x) + v.d; return <g key={i} transform={`translate(${v.x} ${y}) scale(${v.s}) rotate(${wave(t, 2, -v.x / 1400 + v.p * 0.1) * 3})`}><path d="M-3 6V-40H4V6Z" fill="#5d3d2a" /><path d="M-36 -34C-42 -62 -14 -76 0 -64C14 -78 42 -62 36 -36C24 -20 -24 -20 -36 -34Z" fill={['#4f8540', '#5f9646', '#457a44'][v.k]} /><path d="M-24 -46q14 -16 28 -6" stroke="#a6cc6a" strokeWidth={7} fill="none" strokeLinecap="round" />{[[-14, -20], [-6, -18], [-10, -10], [15, -22], [22, -18], [18, -10]].map(([a, b], q) => <circle key={q} cx={a} cy={b} r={5.4} fill={q % 2 ? '#7a3f82' : '#5f2f70'} />)}</g>; })}</g>)}
      <path d={area(h3)} fill="#c98a4e" /><path d={D3} stroke="#e6b274" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.6} />
      {/* bayang belon atas ladang */}
      <ellipse cx={bx + 60} cy={h2(bx) + 90} rx={230 - up * 22} ry={30} fill="#3f3a22" opacity={0.26 - up * 0.05} />
      {/* denyut data turun */}
      {[0, 1, 2, 3].map((k) => { const u = (t * 3 + k / 4) % 1, y = by + 262 + u * 330, w = 24 + u * 190; return <path key={k} d={`M${bx - w} ${y}Q${bx} ${y + 26 + u * 26} ${bx + w} ${y}`} stroke="#fff3cf" strokeWidth={8 - u * 3} fill="none" strokeLinecap="round" opacity={Math.sin(Math.PI * u) * 0.9} />; })}
      {/* tali tambat */}
      <path d={`M${ax} ${ay}Q${mx} ${my} ${wx} ${wy - 34}`} stroke="#4a3228" strokeWidth={5} fill="none" />
      {[0, 1, 2, 3, 4].map((k) => { const u = (((k + 0.5) / 5 + up * 0.03) % 1), v = 1 - u, x = v * v * ax + 2 * v * u * mx + u * u * wx, y = v * v * ay + 2 * v * u * my + u * u * (wy - 34), f = wave(t, 5, k * 0.21) * 8; return <path key={k} d={`M${x} ${y}q${26} ${f - 6} 46 ${f + 8}q-22 10 -44 14z`} fill={k % 2 ? '#e8643e' : '#fff1d6'} />; })}
      {/* belon */}
      <g transform={`translate(${bx} ${by}) rotate(${rot})`}>
        {[[-1, '#d6603c'], [1, '#b94a30']].map(([d, c]) => <path key={d} d={`M-220 ${(d as number) * 70}L-352 ${(d as number) * 176}Q-404 ${(d as number) * 168} -392 ${(d as number) * 104}L-312 ${(d as number) * 24}Z`} fill={c as string} />)}<path d="M-240 -12L-420 -24Q-436 0 -420 24L-240 14Z" fill="#c9553a" />
        <path d="M-330 0C-326 -120 -160 -172 0 -170C190 -168 330 -90 380 0C330 90 190 168 0 170C-160 172 -326 120 -330 0Z" fill="#fff1d6" />
        <g clipPath="url(#bc)">{[-112, -36, 40, 116].map((y, i) => <path key={y} d={`M-340 ${y * 0.2}C-200 ${y * 1.36} 200 ${y * 1.36} 390 ${y * 0.14}L390 ${y * 0.14 + 6}C200 ${y * 1.36 + 44} -200 ${y * 1.36 + 44} -340 ${y * 0.2 + 6}Z`} fill={i % 2 ? '#f0a53c' : '#e8643e'} />)}<path d="M-230 -110C-150 -150 0 -160 110 -146" stroke="#fff" strokeWidth={20} fill="none" strokeLinecap="round" opacity={0.65} /><path d={Array.from({length: 26}, (_, i) => `M${-280 + i * 24} ${60 + ((i * 37) % 80)}q30 6 56 -4`).join('')} stroke="#8f3d2a" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.2} /></g>
        <path d="M-330 0C-326 -120 -160 -172 0 -170C190 -168 330 -90 380 0C330 90 190 168 0 170C-160 172 -326 120 -330 0Z" fill="url(#bs)" />
        <path d="M-90 158L-26 206M110 156L58 206M10 170V206" stroke="#4a3228" strokeWidth={5} /><path d="M-40 204H76L66 252H-30Z" fill="#3f6d78" /><path d="M-40 204H76L74 216H-37Z" fill="#7fb0b4" /><circle cx={18} cy={254} r={17} fill="#2a2430" /><circle cx={18} cy={254} r={8} fill="#8fe6e0" /><path d="M76 210L128 196L132 218L78 232Z" fill="#294a78" /><path d="M-40 210L-92 196L-96 218L-42 232Z" fill="#294a78" /><circle cx={56} cy={232} r={6} fill={wave(t, 5) > 0 ? '#ff6a4a' : '#7a3a30'} />
      </g>
      {/* win dan treler */}
      <g transform={`translate(${wx} ${wy})`}><ellipse cx={10} cy={64} rx={170} ry={16} fill="#6b4024" opacity={0.45} /><path d="M-120 20H130L140 44H-126Z" fill="#3f6d78" /><path d="M-120 20H130L132 28H-122Z" fill="#8fc0c0" /><path d="M-44 20L-10 -36H10L44 20Z" fill="#294f5c" /><g transform={`translate(0 -34) rotate(${up * 420})`}><circle r={38} fill="#e8643e" /><circle r={27} fill="#fff1d6" />{[0, 60, 120].map((a) => <path key={a} d="M-27 0H27" stroke="#e8643e" strokeWidth={8} transform={`rotate(${a})`} />)}<circle r={8} fill="#4a3228" /></g>{[-76, 82].map((x) => <g key={x} transform={`translate(${x} 46)`}><circle r={25} fill="#3a2c30" /><circle r={11} fill="#f0a53c" /></g>)}<path d="M140 34L206 52" stroke="#4a3228" strokeWidth={9} strokeLinecap="round" /></g>
      {Array.from({length: 60}, (_, i) => { const x = i * 33 - 10, y = 1088, h = 40 + ((i * 29) % 46), s = wave(t, 2, -x / 1300) * 11; return <path key={i} d={`M${x} ${y}q${s * 0.3} ${-h * 0.6} ${s + ((i % 3) - 1) * 9} ${-h}`} stroke={['#7f8f3c', '#5f7a38', '#b3b558'][i % 3]} strokeWidth={8} fill="none" strokeLinecap="round" />; })}
      <rect width={W} height={H} filter="url(#gr)" opacity={0.28} />
    </svg>
  );
};
void TAU;
