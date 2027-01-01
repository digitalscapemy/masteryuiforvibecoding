// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const pl = (P: number[][], z = 1) => 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const pol = (cx: number, cy: number, r: number, a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const PLN = (() => { const r = mulberry32(27); return rg(34, () => { const x = r() * 1920, y = r() * 1080, n = 3 + Math.floor(r() * 2), q = 130 + r() * 260, a0 = r() * TAU; return [pl(rg(n, (i) => pol(x, y, q * (0.6 + r() * 0.6), a0 + i * TAU / n + r() * 0.5))), ['#d9c49a', '#b9a57c', '#8fa0a8', '#c9a86a', '#a8b4b4', '#e6d6b0'][Math.floor(r() * 6)], r(), 0.25 + r() * 0.3]; }); })();
/** ayam jantan kubis dengan bahagian mesin: satah bergeser. */
export const Z0965CubistRooster: React.FC = () => {
  const t = useT();
  const m = (k, p, am) => `translate(${(am * wave(t, k, p)).toFixed(2)} ${(am * 0.7 * wave(t, k, p + 0.25)).toFixed(2)})`, r1 = (p, am, x, y) => `rotate(${(am * wave(t, 1, p)).toFixed(2)} ${x} ${y})`;
  const Q = ({d, f, p = 0, am = 7, g, s = '#2b2622', w = 4}) => <g transform={m(1, p, am)}><path d={d} fill={f} stroke={s} strokeWidth={w} strokeLinejoin="round" />{g && <path d={g} fill="#fff" opacity={0.28} />}</g>;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" u={[0, 0, W, H]} s={[[0, '#e3d3ac'], [1, '#b8a888']]} /><pattern id="ht" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><path d="M0 2H13" stroke="#2b2622" strokeWidth="2.2" opacity="0.3" /></pattern></defs>
        <rect width={W} height={H} fill="url(#bg)" />{PLN.map(([d, f, p, o], i) => <path key={i} d={d} fill={f} opacity={o} stroke="#6b5f4c" strokeWidth={1.5} transform={m(1, p, 16)} />)}
        <g transform="translate(-20 20)">
          {/* ekor */}<Q d="M500 520L180 210L330 200L560 420Z" f="#a8472c" p={0.1} am={13} g="M500 520L180 210L240 206Z" /><Q d="M520 500L240 130L400 110L600 400Z" f="#2f4f66" p={0.25} am={13} g="M240 130L320 120L560 450Z" /><Q d="M480 560L120 380L230 320L540 470Z" f="#d99a3c" p={0.4} am={13} /><Q d="M490 610L130 560L200 470L520 540Z" f="#5f7f8f" p={0.55} am={13} g="M130 560L165 515L505 575Z" /><Q d="M180 210L330 200L300 280Z" f="url(#ht)" p={0.1} am={13} />
          {/* badan */}<Q d="M470 480L700 420L900 520L880 720L660 830L480 720Z" f="#c9853a" p={0.6} /><Q d="M470 480L700 420L640 640L480 720Z" f="#8a5a30" p={0.65} g="M470 480L580 452L560 680L480 720Z" /><Q d="M700 420L900 520L640 640Z" f="#e6b86a" p={0.7} /><Q d="M640 640L900 520L880 720L660 830Z" f="#a8472c" p={0.75} g="M640 640L770 580L760 780L660 830Z" /><Q d="M520 560L760 520L820 660L600 740Z" f="#5f7f8f" p={0.85} am={12} /><Q d="M520 560L760 520L640 640Z" f="#8fb0b8" p={0.85} am={12} /><Q d="M600 740L820 660L640 640Z" f="#2f4f66" p={0.85} am={12} /><Q d="M560 590L700 566L620 690Z" f="url(#ht)" p={0.85} am={12} />
          <g transform={m(1, 0.85, 12)}><g transform={`translate(676 628) rotate(${t * 360})`}>{rg(12, (i) => <rect key={i} x={-8} y={-68} width={16} height={18} fill="#2b2622" transform={`rotate(${i * 30})`} />)}<circle r={56} fill="#e6b86a" stroke="#2b2622" strokeWidth={5} /><path d="M0 -56A56 56 0 0 1 0 56Z" fill="#c9853a" /><circle r={19} fill="#2b2622" /></g></g>
          {/* leher, kepala */}<g transform={r1(0.2, 5, 820, 520)}><Q d="M760 470L880 230L1010 260L940 560L840 600Z" f="#d99a3c" p={0.3} /><Q d="M880 230L1010 260L900 420Z" f="#f0d08a" p={0.35} /><Q d="M760 470L880 230L900 420L840 600Z" f="#a8672c" p={0.4} g="M760 470L820 350L860 500L840 600Z" /><Q d="M850 250L900 130L1040 150L1060 270L940 320Z" f="#8fb0b8" p={0.5} /><Q d="M900 130L1040 150L960 230Z" f="#d6e2e0" p={0.5} /><Q d="M940 320L1060 270L960 230Z" f="#5f7f8f" p={0.55} /><Q d="M890 140L860 30L930 90L960 10L1000 84L1060 40L1040 150Z" f="#c23a26" p={0.45} am={9} g="M890 140L860 30L930 90L940 142Z" /><Q d="M1050 190L1180 226L1054 262Z" f="#e6b030" p={0.6} /><Q d="M1054 226L1180 226L1054 262Z" f="#b57a14" p={0.6} /><Q d="M1010 280L1050 300L1030 390L986 340Z" f="#c23a26" p={0.35} am={9} /><g transform={m(1, 0.5, 7)}><circle cx={984} cy={204} r={36} fill="#f3ead2" stroke="#2b2622" strokeWidth={5} /><path d="M984 168A36 36 0 0 1 984 240Z" fill="#e6b86a" /><circle cx={984 + 9 * wave(t, 2)} cy={204} r={14} fill="#2b2622" /></g></g>
          {/* kaki */}<Q d="M640 820L700 800L690 950L760 990H620L650 950Z" f="#e6b030" p={0.2} am={4} /><Q d="M780 770L830 740L830 940L900 984H770L796 940Z" f="#b57a14" p={0.3} am={4} /></g>
        {rg(6, (i) => <path key={i} d={`M${1300 + i * 90} 1080L${1420 + i * 60} ${900 - (i % 3) * 60}`} stroke="#6b5f4c" strokeWidth={3} opacity={0.35} />)}<rect width={W} height={H} fill="url(#ht)" opacity={0.16} />
      </svg>
    </AbsoluteFill>
  );
};
