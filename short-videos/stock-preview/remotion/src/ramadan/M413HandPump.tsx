import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Risograph dua dakwat (biru + jingga): pam tangan wakaf memancutkan air ke dalam tong. */
const B = '#1f4fd8', O = '#ff6a3d', P = '#f6efe0';
const R = mulberry32(300);
const GRAIN = Array.from({length: 1500}, () => `M${(R() * W).toFixed(0)} ${(R() * H).toFixed(0)}h${(1 + R() * 2.4).toFixed(1)}`).join('');
const TUFT = Array.from({length: 24}, () => ({x: R() * W, y: 880 + R() * 170, s: 0.5 + R() * 0.9}));
const dots = (id: string, c: string, g: number, r: number, a: number) => <pattern id={id} width={g} height={g} patternUnits="userSpaceOnUse" patternTransform={`rotate(${a})`}><circle cx={g / 2} cy={g / 2} r={r} fill={c} /></pattern>;
export const M413HandPump: React.FC = () => {
  const t = useT(), c = wave(t, 4), a = -16 + 26 * c, rod = -c * 26;
  const flow = 0.62 + 0.38 * wave(t, 4, -0.2);
  const lvl = 60 + 8 * wave(t, 4, -0.3);
  const mis = {transform: 'translate(7px,-5px)'};
  const stream = (w: number) => { const top: string[] = [], bot: string[] = []; for (let i = 0; i <= 20; i++) { const s = i / 20, f = 0.62 + 0.38 * wave(t, 4, -0.2 - s * 0.18), x = 940 - s * (108 + 26 * f), y = 470 + s * 26 + s * s * 214; top.push(`${x - w * f} ${y}`); bot.unshift(`${x + w * f} ${y + 3}`); } return `M${top.join('L')}L${bot.join('L')}Z`; };
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {dots('d1', B, 15, 4.2, 30)}{dots('d2', O, 15, 4.6, 60)}{dots('d3', B, 11, 4.4, 15)}{dots('d4', O, 20, 4, 45)}
          <linearGradient id="fd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity={0.9} /><stop offset="1" stopColor="#fff" stopOpacity={0} /></linearGradient><mask id="mk"><rect width={W} height={760} fill="url(#fd)" /></mask>
          <radialGradient id="sg"><stop offset="0.55" stopColor="#fff" /><stop offset="1" stopColor="#fff" stopOpacity={0} /></radialGradient>
        </defs>
        <rect width={W} height={H} fill={P} />
        <rect width={W} height={760} fill="url(#d4)" mask="url(#mk)" opacity={0.55} />
        <g style={{mixBlendMode: 'multiply'}}>
          <circle cx={1660} cy={440} r={190} fill={O} />
          {Array.from({length: 36}, (_, i) => { const q = (i * TAU) / 36, k = 1 + 0.14 * wave(t, 2, i / 6); return <path key={i} d={`M${1660 + Math.cos(q) * 214} ${440 + Math.sin(q) * 214}L${1660 + Math.cos(q) * 256 * k} ${440 + Math.sin(q) * 256 * k}`} stroke={O} strokeWidth={10} strokeLinecap="round" />; })}
          {/* bukit */}
          <path d={`M0 730C260 610 470 660 700 700C980 750 1240 600 1500 640C1700 670 1820 640 ${W} 610V${H}H0Z`} fill="url(#d1)" />
          <path d={`M0 820C300 760 640 800 960 800C1300 800 1600 760 ${W} 790V${H}H0Z`} fill={O} opacity={0.92} />
          <path d={`M0 900C500 870 1200 930 ${W} 880V${H}H0Z`} fill="url(#d3)" opacity={0.6} />
          {/* akasia */}
          <g transform="translate(330 782)"><path d="M-10 6C-6 -70 -14 -110 -60 -150L-48 -158C-14 -130 0 -112 2 -96C10 -130 34 -150 70 -164L76 -152C34 -128 16 -84 14 6Z" fill={B} />{[[-74, -168, 110], [84, -178, 104], [2, -214, 134]].map(([x, y, w], i) => <ellipse key={i} cx={x + wave(t, 1, i * 0.2) * 7} cy={y} rx={w} ry={27} fill={B} />)}</g>
        </g>
        {TUFT.map((f, i) => <path key={i} transform={`translate(${f.x} ${f.y}) scale(${f.s})`} d={[-22, -11, 0, 11, 22].map((q) => `M${q * 0.5} 0Q${q * 0.7} -26 ${q * 1.5 + wave(t, 2, f.x / 900) * 9} -48`).join('')} stroke={B} strokeWidth={7} strokeLinecap="round" fill="none" />)}
        {/* pam */}
        <g>
          <g style={{...mis, mixBlendMode: 'multiply'}} fill="url(#d2)"><rect x={1020} y={380} width={120} height={500} /><rect x={960} y={860} width={240} height={50} /></g>
          <path d="M940 880H1230L1260 936H910Z" fill={B} /><path d="M952 892H1216" stroke={P} strokeWidth={6} />
          <rect x={1024} y={600} width={104} height={284} fill={B} /><rect x={1006} y={846} width={140} height={36} rx={6} fill={B} stroke={P} strokeWidth={5} />
          <rect x={1006} y={384} width={140} height={236} rx={14} fill={B} /><rect x={992} y={596} width={168} height={32} rx={8} fill={B} stroke={P} strokeWidth={5} /><rect x={996} y={368} width={160} height={30} rx={8} fill={B} stroke={P} strokeWidth={5} />
          <path d="M1036 420V580" stroke={P} strokeWidth={12} strokeLinecap="round" opacity={0.9} /><path d="M1060 420V520" stroke={P} strokeWidth={6} strokeLinecap="round" opacity={0.7} />
          <path d="M1010 430H950C916 430 902 448 902 486H950C950 474 956 470 966 470H1010Z" fill={B} /><rect x={892} y={478} width={68} height={16} rx={5} fill={B} stroke={P} strokeWidth={4} />
          {/* rod + lengan */}
          <path d={`M1076 370V${258 + rod}`} stroke={B} strokeWidth={18} /><path d={`M1120 372V236`} stroke={B} strokeWidth={26} />
          <g transform={`rotate(${a} 1120 240)`}><path d="M1076 240L1130 222C1240 214 1360 238 1470 300" stroke={B} strokeWidth={30} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M1150 224C1240 220 1340 240 1440 290" stroke={P} strokeWidth={6} fill="none" strokeLinecap="round" strokeDasharray="60 18" /><path d="M1420 274L1490 312" stroke={O} strokeWidth={40} strokeLinecap="round" /></g>
          <circle cx={1120} cy={240} r={20} fill={O} stroke={B} strokeWidth={9} />
        </g>
        {/* air */}
        <path d={stream(24)} fill={B} /><path d={stream(9)} fill={P} opacity={0.9} />
        {/* tong */}
        <g>
          <path d="M640 688H930L904 936H666Z" fill={P} stroke={B} strokeWidth={14} strokeLinejoin="round" />
          <path d={`M${650 + lvl * 0.02} ${690 + lvl}Q715 ${690 + lvl - 14 * wave(t, 4)} 785 ${690 + lvl}T${922} ${690 + lvl}L904 930H668Z`} fill={B} opacity={0.92} /><path d={`M${650 + lvl * 0.02} ${690 + lvl}Q715 ${690 + lvl - 14 * wave(t, 4)} 785 ${690 + lvl}T${922} ${690 + lvl}L904 930H668Z`} fill="url(#d4)" style={{mixBlendMode: 'screen'}} />
          <path d={stream(20)} fill={B} opacity={0} />
          <path d={`M800 ${700}V${700 + lvl - 6}`} stroke={B} strokeWidth={44 * flow} /><path d={`M800 ${700}V${700 + lvl - 6}`} stroke={P} strokeWidth={14 * flow} />
          <path d="M640 688H930" stroke={B} strokeWidth={16} strokeLinecap="round" /><path d="M646 740H922M652 876H910" stroke={O} strokeWidth={13} style={{mixBlendMode: 'multiply'}} />
          {Array.from({length: 12}, (_, i) => { const p = (t * 8 + i * 0.618) % 1, d = (i % 2 ? 1 : -1) * (24 + ((i * 41) % 80)); return <circle key={i} cx={800 + d * p * 1.3} cy={690 + lvl * 0.4 - 230 * p * (1 - p) * (0.6 + (i % 3) * 0.25)} r={11 * (1 - p) + 2} fill={i % 3 ? B : O} />; })}
        </g>
        <path d={GRAIN} stroke={P} strokeWidth={2.4} opacity={0.75} />
      </svg>
    </AbsoluteFill>
  );
};
void H;
