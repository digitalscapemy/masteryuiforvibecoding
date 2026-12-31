import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Pelan biru perentak jantung: denyut elektrik keluar dari peranti, menyusuri wayar ke hujung elektrod dalam ruang jantung. */
const LEAD = 'M640 360C720 250 860 180 980 190C1120 200 1180 300 1200 430C1220 560 1210 660 1260 740C1290 790 1320 800 1352 812';
const LEAD2 = 'M640 392C740 300 860 236 960 244C1060 252 1094 320 1092 400C1090 460 1066 500 1040 512';
const HRT = 'M1130 330C1040 300 960 350 950 460C940 620 1040 800 1180 880C1290 940 1420 930 1480 830C1550 700 1560 540 1500 430C1450 340 1360 310 1290 340C1240 300 1180 310 1130 330Z';
export const D121PacemakerPlan: React.FC = () => {
  const t = useT(), N = 6, u = (t * N) % 1, hit = Math.exp(-(((u - 0.55) / 0.12) ** 2)), fire = Math.exp(-(((u - 0.06) / 0.05) ** 2));
  const dim = (x1: number, y1: number, x2: number, y2: number, k: string) => { const a = Math.atan2(y2 - y1, x2 - x1), c = Math.cos(a), s = Math.sin(a), h = (x: number, y: number, q: number) => `M${x + q * (c * 18 - s * 7)} ${y + q * (s * 18 + c * 7)}L${x} ${y}L${x + q * (c * 18 + s * 7)} ${y + q * (s * 18 - c * 7)}`; return <path key={k} d={`M${x1} ${y1}L${x2} ${y2}${h(x1, y1, 1)}${h(x2, y2, -1)}M${x1 - s * 14} ${y1 + c * 14}L${x1 + s * 14} ${y1 - c * 14}M${x2 - s * 14} ${y2 + c * 14}L${x2 + s * 14} ${y2 - c * 14}`} stroke="#9fd0ff" strokeWidth={2.4} fill="none" opacity={0.8} />; };
  const wire = (d: string, L: number) => <g fill="none" strokeLinecap="round"><path d={d} stroke="#eaf5ff" strokeWidth={15} /><path d={d} stroke="#12508f" strokeWidth={9} /><path d={d} stroke="#bfe0ff" strokeWidth={8} strokeDasharray="2.5 8" opacity={0.75} strokeLinecap="butt" /><path d={d} pathLength={L} stroke="#ffe27a" strokeWidth={13} strokeDasharray={`70 ${L}`} strokeDashoffset={70 - (u / 0.55) * (L + 70)} opacity={u < 0.56 ? 1 : 0} /></g>;
  return (
    <AbsoluteFill style={{background: '#0e447e'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.45" cy="0.45" r="0.8"><stop offset="0" stopColor="#1a62ab" /><stop offset="0.6" stopColor="#0f4a89" /><stop offset="1" stopColor="#08305e" /></radialGradient>
          <pattern id="g1" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" stroke="#7cb8f2" strokeWidth={1} fill="none" opacity={0.2} /></pattern>
          <pattern id="g2" width="120" height="120" patternUnits="userSpaceOnUse"><path d="M120 0H0V120" stroke="#9fd0ff" strokeWidth={1.8} fill="none" opacity={0.3} /></pattern>
          <pattern id="ht" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V14" stroke="#cfe7ff" strokeWidth={2} opacity={0.35} /></pattern>
          <radialGradient id="gl"><stop offset="0" stopColor="#ffe27a" stopOpacity="0.9" /><stop offset="1" stopColor="#ffe27a" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#g1)" /><rect width={W} height={H} fill="url(#g2)" />
        <rect x={42} y={42} width={W - 84} height={H - 84} fill="none" stroke="#cfe7ff" strokeWidth={4} /><rect x={56} y={56} width={W - 112} height={H - 112} fill="none" stroke="#cfe7ff" strokeWidth={1.5} />
        {/* jantung garis: menguncup selepas isyarat tiba */}
        <g transform={`translate(1250 620) scale(${1 - 0.045 * hit}) translate(-1250 -620)`}>
          <path d={HRT} fill="#ffffff" fillOpacity={0.05 + 0.1 * hit} stroke="#eaf5ff" strokeWidth={5} /><path d={HRT} transform="translate(1250 620) scale(0.9) translate(-1250 -620)" fill="none" stroke="#9fd0ff" strokeWidth={2.4} strokeDasharray="12 9" strokeDashoffset={-42 * 6 * t} />
          <path d="M1000 400C1060 380 1120 410 1130 470C1130 530 1060 560 1000 530C970 500 970 430 1000 400ZM1010 590C1090 590 1160 600 1210 640C1280 720 1340 790 1390 850C1240 880 1060 760 1010 590ZM1290 400C1360 370 1450 400 1460 460C1460 520 1380 540 1310 520C1270 490 1260 430 1290 400ZM1290 580C1370 570 1450 570 1490 600C1500 700 1480 800 1430 840C1370 790 1300 680 1290 580Z" fill="url(#ht)" stroke="#cfe7ff" strokeWidth={3} strokeLinejoin="round" />
          <path d="M1150 330V200M1230 318V200M1290 338C1290 260 1330 210 1420 200M1340 326C1350 280 1380 262 1430 256" stroke="#eaf5ff" strokeWidth={5} fill="none" />
        </g>
        {wire(LEAD2, 700)}{wire(LEAD, 1000)}
        {[[1352, 812], [1040, 512]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={30 + 130 * hit} fill="url(#gl)" opacity={hit} />{[0, 1].map((q) => { const k = Math.max(0, Math.min(1, (u - 0.5 - q * 0.1) / 0.36)); return <circle key={q} cx={x} cy={y} r={14 + k * 130} fill="none" stroke="#ffe27a" strokeWidth={4} opacity={k > 0 ? 1 - k : 0} />; })}<path d={`M${x - 12} ${y - 12}l24 24m0 -24l-24 24`} stroke="#ffe27a" strokeWidth={6} strokeLinecap="round" /><circle cx={x} cy={y} r={13} fill="#ffe27a" stroke="#0b3a70" strokeWidth={4} /></g>)}
        {/* peranti: pandangan depan dan sisi */}
        <g transform="translate(410 430)">
          <circle r={250 + 60 * fire} fill="url(#gl)" opacity={0.35 * fire} />
          <path d="M-190 -60C-190 -150 -110 -190 0 -190H130C180 -190 220 -160 220 -110V50C220 160 130 220 20 220C-110 220 -190 120 -190 -60Z" fill="#12508f" stroke="#eaf5ff" strokeWidth={7} />
          <path d="M-190 -60C-190 -150 -110 -190 0 -190H130C180 -190 220 -160 220 -110V-40H-188Z" fill="url(#ht)" stroke="#cfe7ff" strokeWidth={3} />
          <path d="M100 -94H230M100 -58H230" stroke="#eaf5ff" strokeWidth={18} strokeLinecap="round" /><path d="M100 -94H230M100 -58H230" stroke="#12508f" strokeWidth={8} strokeLinecap="round" />
          {[-120, -70, -20, 30].map((x) => <circle key={x} cx={x} cy={-104} r={14} fill="none" stroke="#cfe7ff" strokeWidth={3.5} />)}
          <rect x={-120} y={0} width={130} height={92} rx={10} fill="none" stroke="#eaf5ff" strokeWidth={4} /><path d="M-100 0V-12H-80V0M-30 0V-12H-10V0" stroke="#eaf5ff" strokeWidth={4} fill="none" /><rect x={-108} y={12} width={(0.25 + 0.75 * (0.5 + 0.5 * wave(t, 1))) * 106} height={68} rx={5} fill="#7fe0c2" opacity={0.75} />
          <g transform="translate(110 60)"><rect x={-56} y={-46} width={112} height={92} rx={8} fill="none" stroke="#eaf5ff" strokeWidth={4} />{[-30, -10, 10, 30].map((y) => <path key={y} d={`M-56 ${y}h-16M56 ${y}h16`} stroke="#cfe7ff" strokeWidth={4} />)}<rect x={-30} y={-22} width={60} height={44} fill={fire > 0.3 ? '#ffe27a' : '#2b74bd'} stroke="#cfe7ff" strokeWidth={3} /></g>
          <path d="M-60 160H60" stroke="#9fd0ff" strokeWidth={3} strokeDasharray="8 7" />
          {dim(-190, 270, 220, 270, 'a')}{dim(-246, -190, -246, 220, 'b')}
        </g>
        <g transform="translate(300 860)"><rect x={-90} y={-42} width={320} height={84} rx={36} fill="#12508f" stroke="#eaf5ff" strokeWidth={5} /><path d="M20 -42V42M-90 0H230" stroke="#9fd0ff" strokeWidth={2.4} strokeDasharray="12 7 3 7" />{dim(-90, 74, 230, 74, 'c')}</g>
        <circle cx={1352} cy={812} r={66} fill="none" stroke="#cfe7ff" strokeWidth={3} strokeDasharray="10 7" /><path d="M1408 846L1600 930" stroke="#cfe7ff" strokeWidth={3} />
        {/* pandangan dekat hujung heliks */}
        <g transform="translate(1690 900)"><circle r={106} fill="#0d4079" stroke="#eaf5ff" strokeWidth={5} /><path d="M-84 -34H4M-84 34H4M4 -44V44" stroke="#eaf5ff" strokeWidth={7} /><path d={`M4 0${Array.from({length: 40}, (_, i) => `L${6 + i * 1.8} ${22 * Math.sin(i * 0.8 + 6.283 * 6 * t)}`).join('')}`} stroke="#ffe27a" strokeWidth={6} fill="none" strokeLinejoin="round" /></g>
        <path d={`M1160 990H1240l14 -20l16 20h20l12 26l20 -96l18 110l12 -40h30l18 -24l18 24H1530`} stroke="#ffe27a" strokeWidth={5} fill="none" strokeLinejoin="round" pathLength={100} strokeDasharray="100" strokeDashoffset={100 - 200 * u < 0 ? Math.min(0, 100 - 200 * u) : 100 - 200 * u} opacity={0.9} />
      </svg>
    </AbsoluteFill>
  );
};
