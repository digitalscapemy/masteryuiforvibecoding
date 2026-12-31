import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Sudut solat di rumah: langsir putih beralun, jalur matahari bergerak atas sejadah hijau. */
const HZ = 640;
// lantai: titik (x -1..1 kiri-kanan, d 0 dekat dinding .. 1 dekat kamera)
const F = (x: number, d: number): [number, number] => { const k = 0.56 + d * 0.75; return [980 + x * 900 * k, HZ + (H + 60 - HZ) * d ** 0.86]; };
const P = (q: [number, number][]) => 'M' + q.map((v) => v.map((n) => n.toFixed(1)).join(' ')).join('L') + 'Z';
export const M432MusallaCorner: React.FC = () => {
  const t = useT(), sun = wave(t, 1) * 0.12;
  const curtain = (side: number) => {
    const N = 14, x0 = side < 0 ? 1090 : 1580, wd = 190, top = 108, bot = 706;
    return Array.from({length: N}, (_, i) => {
      const e = (v: number, u: number) => { const b = v ** 1.6, amp = side < 0 ? 1 : 0.7; return x0 + side * -1 * 0 + (u / N) * wd * (1 + 0.1 * b) + b * amp * (-56 * (0.6 + 0.6 * wave(t, 1, 0.1 + (side > 0 ? 0.2 : 0))) + 15 * wave(t, 3, -v * 0.5 + u * 0.06)); };
      const V = Array.from({length: 13}, (_, k) => k / 12), l = V.map((v) => `${e(v, i).toFixed(1)} ${(top + (bot - top) * v).toFixed(1)}`), r = [...V].reverse().map((v) => `${(e(v, i + 1) + 1).toFixed(1)} ${(top + (bot - top) * v).toFixed(1)}`), s = 0.5 + 0.5 * Math.sin(i * 1.7 + 1.2 * wave(t, 2, i * 0.05));
      return <path key={`${side}${i}`} d={`M${l.join('L')}L${r.join('L')}Z`} fill={`rgb(${Math.round(222 + 33 * s)} ${Math.round(222 + 30 * s)} ${Math.round(204 + 36 * s)})`} opacity={0.9} />;
    });
  };
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="w1" x1="0" x2="1"><stop offset="0" stopColor="#8fa48b" /><stop offset="1" stopColor="#a9bb9f" /></linearGradient>
          <linearGradient id="w2" x1="0" x2="1"><stop offset="0" stopColor="#bccbaf" /><stop offset="1" stopColor="#ccd8bd" /></linearGradient>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#cfeaf2" /><stop offset="1" stopColor="#fff3cf" /></linearGradient>
          <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d3ab7b" /><stop offset="1" stopColor="#b88857" /></linearGradient>
          <linearGradient id="bm" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff6cf" stopOpacity={0.5} /><stop offset="1" stopColor="#fff6cf" stopOpacity={0} /></linearGradient>
          <clipPath id="fc"><path d={`M0 ${H}V${HZ + 190}L700 ${HZ}H${W}V${H}Z`} /></clipPath>
        </defs>
        {/* dua dinding */}
        <path d={`M0 0H700V${HZ}L0 ${HZ + 190}Z`} fill="url(#w1)" /><rect x={700} width={W - 700} height={HZ} fill="url(#w2)" />
        <path d={`M0 ${H}V${HZ + 190}L700 ${HZ}H${W}V${H}Z`} fill="url(#fl)" />
        <g clipPath="url(#fc)"><path d={Array.from({length: 21}, (_, i) => { const a = F(-2 + i * 0.2, 0), b = F(-2 + i * 0.2, 1); return `M${a}L${b}`; }).join('') + [0.12, 0.28, 0.48, 0.72].map((d) => `M${F(-3, d)}L${F(3, d)}`).join('')} stroke="#9c6f43" strokeWidth={3} opacity={0.55} /></g>
        <path d={`M0 ${HZ + 168}L700 ${HZ - 20}H${W}V${HZ}H700L0 ${HZ + 190}Z`} fill="#f0eedd" /><path d={`M700 0V${HZ}`} stroke="#7e937a" strokeWidth={4} />
        {/* tingkap */}
        <rect x={1150} y={120} width={500} height={450} fill="#f5f2e2" /><rect x={1172} y={142} width={456} height={406} fill="url(#sk)" />
        <g transform="translate(1172 142)"><path d="M0 406V330C60 300 90 320 130 306C190 270 240 310 300 296C360 280 410 310 456 300V406Z" fill="#a8c08f" /><path d="M0 406V370C100 340 200 376 300 352C380 338 420 356 456 350V406Z" fill="#7f9f6b" />{[[70, 0], [390, 0.3]].map(([x, p], i) => <g key={i} transform={`translate(${x} 360)`}><path d="M-5 0L-3 -110H4L6 0Z" fill="#7a5a3a" /><g transform={`rotate(${wave(t, 1, p) * 3} 0 -110)`}>{[-150, -110, -70, -30, 0].map((a, k) => <path key={k} d="M0 0C30 -26 70 -20 96 16C62 -2 30 -2 0 8Z" fill={k % 2 ? '#5f8a56' : '#73a066'} transform={`translate(0 -110) rotate(${a})`} />)}</g></g>)}<circle cx={300} cy={80} r={42} fill="#fff9e0" /></g>
        <path d="M1400 142V548M1172 340H1628" stroke="#f5f2e2" strokeWidth={14} /><rect x={1130} y={566} width={540} height={22} rx={4} fill="#fffdf2" /><path d="M1130 588H1670" stroke="#9fae92" strokeWidth={5} opacity={0.6} />
        {/* cahaya tingkap jatuh di lantai */}
        <g clipPath="url(#fc)">{[0, 1].map((i) => [0, 1].map((j) => { const x = -0.12 + i * 0.36 + sun, d0 = 0.2 + j * 0.3, d1 = d0 + 0.26; return <path key={`${i}${j}`} d={P([F(x - d0 * 0.55, d0), F(x + 0.32 - d0 * 0.55, d0), F(x + 0.32 - d1 * 0.55, d1), F(x - d1 * 0.55, d1)])} fill="#fff0bd" opacity={0.65} />; }))}</g>
        {/* sejadah */}
        <path d={P([F(-0.33, 0.24), F(0.2, 0.24), F(0.2, 0.88), F(-0.33, 0.88)])} fill="#5b3a1f" opacity={0.3} transform="translate(8 12)" />
        <path d={P([F(-0.33, 0.24), F(0.2, 0.24), F(0.2, 0.88), F(-0.33, 0.88)])} fill="#2f6b55" /><path d={P([F(-0.3, 0.265), F(0.17, 0.265), F(0.17, 0.84), F(-0.3, 0.84)])} fill="none" stroke="#e8c978" strokeWidth={6} /><path d={P([F(-0.265, 0.3), F(0.135, 0.3), F(0.135, 0.79), F(-0.265, 0.79)])} fill="#24523f" />
        <path d={P([F(-0.22, 0.77), F(-0.22, 0.46), F(-0.19, 0.4), F(-0.12, 0.37), F(-0.065, 0.32), F(-0.01, 0.37), F(0.06, 0.4), F(0.09, 0.46), F(0.09, 0.77)])} fill="#3f8a6c" stroke="#e8c978" strokeWidth={5} strokeLinejoin="round" />
        {(() => { const c = F(-0.065, 0.56); return <g transform={`translate(${c[0]} ${c[1]}) scale(1 0.42)`}>{[96, 58].map((r, k) => <path key={r} d={Array.from({length: 16}, (_, i) => { const a = (i * TAU) / 16, q = i % 2 ? r * 0.7 : r; return `${i ? 'L' : 'M'}${Math.cos(a) * q} ${Math.sin(a) * q}`; }).join('') + 'Z'} fill={k ? '#c9563f' : '#e8c978'} />)}</g>; })()}
        <path d={Array.from({length: 40}, (_, i) => { const a = F(-0.33 + (i / 39) * 0.53, 0.88); return `M${a}l${((i * 7) % 5) - 2} 22`; }).join('') + Array.from({length: 40}, (_, i) => { const a = F(-0.33 + (i / 39) * 0.53, 0.24); return `M${a}l0 -9`; }).join('')} stroke="#f3e6c4" strokeWidth={4} strokeLinecap="round" />
        <g clipPath="url(#fc)">{[0, 1].map((i) => [0, 1].map((j) => { const x = -0.12 + i * 0.36 + sun, d0 = 0.2 + j * 0.3, d1 = d0 + 0.26; return <path key={`${i}${j}`} d={P([F(x - d0 * 0.55, d0), F(x + 0.32 - d0 * 0.55, d0), F(x + 0.32 - d1 * 0.55, d1), F(x - d1 * 0.55, d1)])} fill="#fff0bd" opacity={0.22} />; }))}</g>
        <path d={`M1172 142H1628L${1180 + sun * 700} ${H}H${500 + sun * 700}Z`} fill="url(#bm)" opacity={0.42} />
        {/* rak kecil + pasu + kitab */}
        <g><rect x={740} y={420} width={250} height={18} rx={4} fill="#a87646" /><path d="M770 438V466M960 438V466" stroke="#7d5430" strokeWidth={8} />
          <path d="M764 420V356H786V420Z" fill="#2f6b55" /><path d="M788 420V346H814V420Z" fill="#b3452f" /><path d="M816 420V364H836V420Z" fill="#e0b050" /><path d="M764 372H786M788 366H814" stroke="#f3dfa6" strokeWidth={5} />
          <path d="M890 420C868 396 878 366 898 360V346H922V360C942 366 952 396 930 420Z" fill="#fffaf0" />{[-34, -12, 12, 34].map((a, i) => <path key={a} d="M910 346C894 306 898 272 910 246C922 272 926 306 910 346Z" fill={i % 2 ? '#73a066' : '#5f8a56'} transform={`rotate(${a + wave(t, 2, i * 0.15) * 3} 910 346)`} />)}</g>
        {/* bakul + rehal */}
        <g transform="translate(1540 792)"><ellipse cy={60} rx={130} ry={18} fill="#5b3a1f" opacity={0.3} /><path d="M-96 -40H96L78 60H-78Z" fill="#d9a868" /><path d={[-20, 0, 20, 40].map((y) => `M${-92 + (y + 40) * 0.18} ${y}H${92 - (y + 40) * 0.18}`).join('')} stroke="#a87646" strokeWidth={6} strokeDasharray="16 8" /><path d="M-84 -44C-90 -96 -30 -92 -20 -64C-6 -104 60 -96 84 -44Z" fill="#fffaf0" /><path d="M-60 -52C-50 -72 -30 -70 -20 -50M14 -52C26 -76 50 -72 62 -52" stroke="#d7d2bd" strokeWidth={5} fill="none" /><rect x={-102} y={-50} width={204} height={16} rx={8} fill="#b98448" /></g>
        {/* langsir */}
        <path d="M1060 104H1800" stroke="#8a5f38" strokeWidth={13} strokeLinecap="round" /><circle cx={1056} cy={104} r={15} fill="#8a5f38" /><circle cx={1804} cy={104} r={15} fill="#8a5f38" />
        {curtain(-1)}{curtain(1)}
      </svg>
    </AbsoluteFill>
  );
};
