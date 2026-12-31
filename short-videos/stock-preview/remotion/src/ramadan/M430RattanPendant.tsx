import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Ruang tamu mid-century: lampu gantung rotan berayun, bayang anyaman bergerak di dinding dan sejadah tergulung di bangku. */
const LX = 1240, LY = 420;
export const M430RattanPendant: React.FC = () => {
  const t = useT(), sw = wave(t, 2) * 6.5, rad = (sw * Math.PI) / 180, tipX = LX - Math.sin(rad) * (LY + 200), tipY = -200 + Math.cos(rad) * (LY + 200);
  const N = 22, spin = (t * TAU) / N * 2;
  // bayang anyaman: jejari + lingkaran dipancar dari mentol
  const wedge = (a: number, w: number, r0: number, r1: number) => `M${tipX + Math.cos(a - w) * r0} ${tipY + Math.sin(a - w) * r0}L${tipX + Math.cos(a - w) * r1} ${tipY + Math.sin(a - w) * r1}L${tipX + Math.cos(a + w) * r1} ${tipY + Math.sin(a + w) * r1}L${tipX + Math.cos(a + w) * r0} ${tipY + Math.sin(a + w) * r0}Z`;
  const Y0 = -74, Y1 = 116, shade = (v: number) => 74 + 176 * Math.sin((0.12 + v * 0.62) * Math.PI * 0.9) ** 1.1;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="pg" gradientUnits="userSpaceOnUse" cx={tipX} cy={tipY} r={1250}><stop offset="0" stopColor="#fff0c4" stopOpacity={0.95} /><stop offset="0.35" stopColor="#ffdf9c" stopOpacity={0.45} /><stop offset="1" stopColor="#ffdf9c" stopOpacity={0} /></radialGradient>
          <radialGradient id="fd" gradientUnits="userSpaceOnUse" cx={tipX} cy={tipY} r={1300}><stop offset="0.1" stopColor="#fff" /><stop offset="1" stopColor="#fff" stopOpacity={0.12} /></radialGradient><mask id="mk"><rect width={W} height={H} fill="url(#fd)" /></mask>
          <clipPath id="wc"><rect width={W} height={850} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="#e6d3b3" /><rect width={W} height={850} fill="#d9c29a" />
        <rect width={W} height={850} fill="url(#pg)" />
        {/* lengkung cat dinding */}
        <path d="M250 850V430C250 250 390 160 560 70C730 160 870 250 870 430V850Z" fill="#c9714a" opacity={0.9} /><path d="M320 850V440C320 300 430 230 560 156C690 230 800 300 800 440V850Z" fill="#d98a5f" opacity={0.75} />
        <g clipPath="url(#wc)" mask="url(#mk)" fill="#7a4526" opacity={0.36} style={{mixBlendMode: 'multiply'}}>
          {Array.from({length: N * 2}, (_, i) => <path key={i} d={wedge((i * TAU) / (N * 2) + spin * 1 + rad, 0.021, 210, 1700)} />)}
          {[300, 400, 525, 680, 870, 1100].map((r, k) => <g key={r}>{Array.from({length: N}, (_, i) => { const a = ((i + (k % 2) * 0.5) * TAU) / N + spin + rad, w = TAU / N / 2 * 0.98, o = r * 0.035; return <path key={i} d={`M${tipX + Math.cos(a - w) * (r - o)} ${tipY + Math.sin(a - w) * (r - o)}A${r} ${r} 0 0 1 ${tipX + Math.cos(a + w) * (r - o)} ${tipY + Math.sin(a + w) * (r - o)}L${tipX + Math.cos(a + w) * (r + o)} ${tipY + Math.sin(a + w) * (r + o)}A${r} ${r} 0 0 0 ${tipX + Math.cos(a - w) * (r + o)} ${tipY + Math.sin(a - w) * (r + o)}Z`} />; })}</g>)}
        </g>
        {/* lantai */}
        <rect y={850} width={W} height={230} fill="#b98456" /><path d={`M0 852H${W}`} stroke="#8d5c38" strokeWidth={8} /><path d={Array.from({length: 13}, (_, i) => `M${960 + (i - 6) * 190} 856L${960 + (i - 6) * 330} ${H}`).join('') + `M0 910H${W}M0 984H${W}`} stroke="#9c6a42" strokeWidth={4} />
        <ellipse cx={1160 - sw * 14} cy={985} rx={640} ry={70} fill="#ffe3a6" opacity={0.35} />
        <ellipse cx={1240} cy={985} rx={560} ry={58} fill="#f3e6cc" /><ellipse cx={1240} cy={985} rx={500} ry={48} fill="none" stroke="#6f7d4a" strokeWidth={10} /><ellipse cx={1240} cy={985} rx={430} ry={38} fill="none" stroke="#c9714a" strokeWidth={8} strokeDasharray="26 18" />
        {/* bangku + sejadah tergulung + teko */}
        <g><path d="M960 832H1560" stroke="#5d3820" strokeWidth={24} strokeLinecap="round" /><path d="M1000 840L968 976M1520 840L1552 976M1080 840L1064 940M1440 840L1456 940" stroke="#5d3820" strokeWidth={15} strokeLinecap="round" /><path d="M966 824H1554" stroke="#9b6540" strokeWidth={6} strokeLinecap="round" />
          <rect x={1010} y={748} width={290} height={72} rx={36} fill="#6f7d4a" /><path d="M1060 748V820M1080 748V820M1220 748V820M1240 748V820" stroke="#f3e6cc" strokeWidth={8} /><path d="M1100 784l22 -22l22 22l-22 22ZM1156 784l22 -22l22 22l-22 22Z" fill="#e0a840" /><circle cx={1300} cy={784} r={36} fill="#8b9a60" /><path d={Array.from({length: 50}, (_, i) => { const a = i * 0.42, r = 4 + i * 0.58; return `${i ? 'L' : 'M'}${1300 + Math.cos(a) * r} ${784 + Math.sin(a) * r}`; }).join('')} stroke="#4b5630" strokeWidth={5} fill="none" /><rect x={1040} y={682} width={250} height={66} rx={33} fill="#b3452f" /><path d="M1084 682V748M1104 682V748M1210 682V748" stroke="#f3e6cc" strokeWidth={8} /><circle cx={1290} cy={715} r={33} fill="#d1654a" /><path d={Array.from({length: 46}, (_, i) => { const a = i * 0.42 + 1, r = 4 + i * 0.57; return `${i ? 'L' : 'M'}${1290 + Math.cos(a) * r} ${715 + Math.sin(a) * r}`; }).join('')} stroke="#76291a" strokeWidth={5} fill="none" />
          <path d="M1420 820C1390 790 1396 752 1432 742H1476C1512 752 1518 790 1488 820Z" fill="#2f5d62" /><path d="M1432 742C1436 726 1472 726 1476 742" fill="#2f5d62" stroke="#1f4145" strokeWidth={5} /><circle cx={1454} cy={724} r={8} fill="#e0a840" /><path d="M1500 768C1524 764 1524 744 1540 738" stroke="#2f5d62" strokeWidth={13} fill="none" strokeLinecap="round" /><path d="M1408 770C1376 756 1380 806 1412 802" stroke="#2f5d62" strokeWidth={10} fill="none" /></g>
        {/* pokok */}
        <g transform="translate(1740 960)">{[-70, -42, -16, 12, 40, 68].map((a, i) => <g key={a} transform={`rotate(${a * 0.8 + wave(t, 1, i * 0.12) * 2.4} 0 -110)`}><path d={`M0 -110V${-330 - (i % 2) * 70}`} stroke="#46562e" strokeWidth={8} /><path d={`M0 ${-300 - (i % 2) * 70}C-62 ${-350 - (i % 2) * 70} -50 ${-460 - (i % 2) * 70} 0 ${-490 - (i % 2) * 70}C50 ${-460 - (i % 2) * 70} 62 ${-350 - (i % 2) * 70} 0 ${-300 - (i % 2) * 70}Z`} fill={['#6f7d4a', '#54653a', '#8b9a60'][i % 3]} /><path d={`M0 ${-300 - (i % 2) * 70}V${-470 - (i % 2) * 70}`} stroke="#3a4826" strokeWidth={4} /></g>)}<path d="M-84 -120H84L66 0H-66Z" fill="#f3e6cc" /><path d="M-78 -82H78L74 -54H-74Z" fill="#c9714a" /><path d="M-54 0L-66 40M54 0L66 40" stroke="#5d3820" strokeWidth={12} strokeLinecap="round" /></g>
        {/* lampu */}
        <g transform={`rotate(${sw} ${LX} -200)`}>
          <path d={`M${LX} -200V${LY - 84}`} stroke="#3a2516" strokeWidth={7} /><path d={`M${LX - 22} ${LY - 100}H${LX + 22}L${LX + 34} ${LY - 70}H${LX - 34}Z`} fill="#3a2516" />
          <g transform={`translate(${LX} ${LY})`}>
            <path d={'M' + Array.from({length: 21}, (_, i) => { const v = i / 20; return `${-shade(v)} ${Y0 + (Y1 - Y0) * v}`; }).join('L') + 'L' + Array.from({length: 21}, (_, i) => { const v = 1 - i / 20; return `${shade(v)} ${Y0 + (Y1 - Y0) * v}`; }).join('L') + 'Z'} fill="#ffe7a8" />
            <circle cy={36} r={50} fill="#fffdf0" /><circle cy={36} r={80} fill="#fffdf0" opacity={0.45} />
            {Array.from({length: N * 2}, (_, i) => { const a = (i * TAU) / (N * 2) + spin; if (Math.cos(a) < -0.02) return null; return <path key={i} d={Array.from({length: 13}, (_, k) => { const v = k / 12, r = shade(v); return `${k ? 'L' : 'M'}${(Math.sin(a) * r).toFixed(1)} ${(Y0 + (Y1 - Y0) * v + Math.cos(a) * r * 0.09).toFixed(1)}`; }).join('')} stroke="#a9682f" strokeWidth={6 * (0.4 + 0.6 * Math.cos(a))} fill="none" />; })}
            {Array.from({length: 9}, (_, k) => { const v = (k + 0.3) / 8.6, r = shade(v), y = Y0 + (Y1 - Y0) * v; return <path key={k} d={`M${-r} ${y}A${r} ${r * 0.09} 0 0 0 ${r} ${y}`} stroke={k % 2 ? '#8a4f22' : '#c08244'} strokeWidth={k === 8 ? 13 : 8} fill="none" strokeDasharray={k === 8 ? undefined : '20 7'} strokeDashoffset={(k % 2) * 13 - t * 54} />; })}
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
