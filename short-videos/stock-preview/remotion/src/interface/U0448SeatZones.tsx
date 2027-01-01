// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, pulse, useT} from '../lib';

const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const col = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join()})`; };
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

/** kerusi kereta dengan zon haba | zon haba menyala berurutan | studio | sisi | line art | jingga, hitam | kanan */
export const U0448SeatZones: React.FC = () => {
  const t = useT();
  const Z = [[[560, 760], [480, 742], 110, 46, -6], [[700, 745], 0, 120, 46, -4], [[880, 700], 0, 70, 70, 0], [[910, 560], 0, 60, 90, 8], [[936, 420], 0, 58, 84, 8], [[962, 250], 0, 46, 60, 8]];
  const g = (i) => pulse(t, 0.1 + i * 0.15, 0.1);
  return (
    <AbsoluteFill style={{background: '#0a0a0d'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="h" c="#ffb03aee,#ff6a1f88,#ff3a1000" /><RG id="bg" cx="0.4" cy="0.55" r="0.7" c="#1b1512,#0a0a0d" /></defs>
        <rect width={W} height={H} fill="url(#bg)" />{A(13, (i) => <path key={i} d={`M${i * 160} 0V1080M0 ${i * 160}H1920`} stroke="#fff" strokeWidth={1.5} opacity={0.035} />)}
        {Z.map(([[x, y], , rx, ry, r], i) => <ellipse key={i} cx={x - 20} cy={y} rx={rx * 1.7} ry={ry * 1.9} fill="url(#h)" opacity={0.25 + 0.75 * g(i)} transform={`rotate(${r} ${x} ${y})`} />)}
        <g fill="none" stroke="#f4ead9" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round">
          <path d="M430 720Q400 760 430 806Q470 840 560 836L860 826Q940 820 960 760L1040 420Q1060 330 1010 318Q930 306 906 380L830 640Q812 690 760 700L520 704Q450 704 430 720Z" /><path d="M470 742Q620 726 780 726Q846 716 866 650L938 396" opacity={0.6} strokeWidth={4} /><path d="M560 716V820M680 712V826M800 700L812 824" opacity={0.45} strokeWidth={4} /><path d="M846 620L960 650M874 520L988 550M902 420L1014 446" opacity={0.45} strokeWidth={4} />
          <path d="M960 190Q1060 180 1060 236L1048 282Q1040 306 980 300Q930 296 934 262L940 220Q944 194 960 190Z" /><path d="M976 302L970 320M1018 300L1012 320" /><path d="M500 838L470 920M860 830L890 920M420 920H960" /><path d="M400 940H980" strokeWidth={12} opacity={0.5} /><path d="M930 800Q1000 800 1010 850L1006 880H940" /><circle cx={966} cy={846} r={16} />
        </g>
        <g fill="none" stroke="#ff8a3a" strokeWidth={6} strokeLinecap="round">{[520, 620, 720].map((x, j) => <path key={x} d={'M' + A(15, (i) => `${x + 12 * Math.sin(i * 0.7 - TAU * t * 3 + j)} ${690 - i * 8}`).join('L')} opacity={Math.max(g(0), g(1))} />)}{[0, 1, 2, 3].map((j) => <path key={j} d={'M' + A(13, (i) => `${836 - j * -28 - i * 8} ${610 - j * 84 + 10 * Math.sin(i * 0.8 + TAU * t * 3 + j)}`).join('L')} opacity={g(j < 1 ? 2 : j < 2 ? 3 : j < 3 ? 4 : 4)} />)}</g>
        <g transform="translate(330 360)"><circle r={92} fill="none" stroke="#3a2c22" strokeWidth={10} />{A(6, (i) => <path key={i} d="M0 -92A92 92 0 0 1 64 -66" fill="none" stroke={col('#3a2c22', '#ff8a3a', g(i))} strokeWidth={12} strokeLinecap="round" transform={`rotate(${i * 60})`} />)}{[-26, 0, 26].map((x, j) => <path key={x} d={'M' + A(13, (i) => `${x + 8 * Math.sin(i * 0.7 - TAU * t * 3 + j)} ${34 - i * 6}`).join('L')} stroke="#f4ead9" strokeWidth={9} fill="none" strokeLinecap="round" />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
