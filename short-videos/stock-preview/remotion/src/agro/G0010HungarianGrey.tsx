import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Line art minimal: lembu kelabu Hungary, telaga galah mencedok, dataran puszta. */
const K = '#1c1a19', RD = '#d8402b', BG = '#f6efe0';
const GR = R(5, 120, (r) => [r() * W, 850 + r() * 190, 8 + r() * 26, r()]);
export const G0010HungarianGrey: React.FC = () => {
  const t = useT(), d = gate(t, 0.05, 0.3, 0.45, 0.72), a = -0.36 + d * 0.62, px = 470, py = 470, L1 = 430, L2 = 300, tx = px + Math.cos(a) * L1, ty = py + Math.sin(a) * L1, bx = px - Math.cos(a) * L2, by = py - Math.sin(a) * L2, bk = ty + 300, sway = wave(t, 2) * 6;
  const S = (w: number, c = K) => ({stroke: c, strokeWidth: w, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const});
  const cow = (x: number, y: number, s: number, ph: number, dn: number) => {
    const g = dn * (18 + wave(t, 1, ph) * 7), tl = wave(t, 3, ph) * 24, j = wave(t, 8, ph) * 3 * (dn ? 1 : 0.5);
    return <g transform={`translate(${x} ${y}) scale(${s} ${Math.abs(s)})`}>
      <path d={sm([-210, -250, -100, -262, 20, -256, 120, -296, 190, -270, 200, -190, 150, -120, 40, -100, -110, -98, -200, -130, -226, -190])} fill="#e7e3da" />
      <path d="M-206 -252C-150 -270 -60 -262 20 -258C70 -258 90 -294 130 -298" {...S(7)} /><path d="M-206 -252C-236 -200 -224 -150 -196 -132C-196 -90 -214 -60 -204 0M-172 0C-178 -50 -150 -84 -140 -106C-60 -92 40 -92 96 -104C100 -60 92 -30 96 0M126 0C124 -40 140 -90 152 -124C190 -150 204 -190 200 -220" {...S(7)} /><path d="M-120 -104C-116 -60 -128 -30 -120 0M68 -98C66 -60 62 -30 66 0" {...S(5)} opacity={0.55} />
      <path d={`M-212 -244C-250 -200 -240 -120 ${-246 + tl} -60l-10 30m10 -30l4 32m-4 -32l14 28`} {...S(5)} />
      <g transform={`rotate(${g} 130 -260)`}><path d={sm([120, -300, 190, -330, 226, -310, 262, -250, 274, -210, 248, -196, 210, -214, 180, -240, 150, -210])} fill="#e7e3da" /><path d="M130 -298C150 -318 180 -334 206 -330C236 -310 252 -260 276 -214C270 -196 250 -192 236 -200C210 -214 190 -232 178 -246" {...S(7)} /><path d={`M238 ${-204}q14 ${10 + j} 30 ${4 + j}`} {...S(5)} />
        <path d="M200 -330C190 -390 230 -430 300 -452M186 -328C150 -380 160 -440 210 -490" {...S(9)} /><path d="M276 -446L304 -454M196 -474L212 -492" {...S(12, RD)} /><path d={`M182 -316C150 -330 130 -320 118 -302C140 -296 160 -296 180 -300`} {...S(5)} /><circle cx={222} cy={-286} r={6} fill={K} /></g></g>;
  };
  return (
    <AbsoluteFill style={{background: BG}}><Svg>
      <circle cx={1330} cy={430} r={170} fill={RD} /><path d={`M-40 ${822}Q900 806 1960 822V1100H-40Z`} fill="#efe2c6" />
      <path d="M0 822Q900 806 1920 822" {...S(6)} />{[[120, 60], [190, 90], [250, 50], [1700, 70], [1770, 46]].map(([x, h], i) => <path key={i} d={`M${x} 818V${818 - h}m0 0c-${h * 0.5} 0 -${h * 0.4} -${h} 0 -${h}c${h * 0.4} 0 ${h * 0.5} ${h} 0 ${h}`} {...S(4)} />)}
      {[0, 1, 2].map((i) => { const u = (t + i / 3) % 1; return <path key={i} d={`M${u * 2500 - 400} ${140 + i * 70}c40 -40 110 -40 140 -10c40 -30 110 -10 120 20h130`} {...S(4)} opacity={0.5 * Math.sin(u * Math.PI)} />; })}
      <path d={`M${px} 830V${py + 10}M${px} ${py + 46}L${px - 26} ${py - 24}M${px} ${py + 46}L${px + 26} ${py - 24}`} {...S(16)} /><path d={`M${bx} ${by}L${tx} ${ty}`} {...S(12)} /><circle cx={px} cy={py} r={11} fill={RD} />
      <path d={`M${bx - 30} ${by - 14}l60 ${-16}l10 54l-60 14Z`} fill={K} /><path d={`M${tx} ${ty}C${tx + sway} ${ty + 100} ${tx + sway} ${ty + 180} ${tx} ${bk - 46}`} {...S(4)} />
      <g><path d={`M${tx - 24} ${bk - 46}H${tx + 24}L${tx + 18} ${bk}H${tx - 18}Z`} fill={BG} stroke={K} strokeWidth={6} strokeLinejoin="round" />{d < 0.9 && d > 0.02 && t > 0.45 && [0, 1, 2].map((i) => { const u = (t * 10 + i / 3) % 1; return <circle key={i} cx={tx - 10 + i * 10} cy={bk + u * 120} r={5 * (1 - u)} fill={RD} />; })}</g>
      <path d={`M${px + 300} 880V770H${px + 510}V880Z`} fill={BG} stroke={K} strokeWidth={7} strokeLinejoin="round" /><path d={`M${px + 300} 806h210M${px + 300} 842h210M${px + 350} 770v36M${px + 430} 806v36M${px + 380} 842v38M${px + 470} 842v38`} {...S(4)} /><path d={`M${px + 284} 770h242`} {...S(14)} />
      {cow(1290, 905, 1.35, 0, 0)}{cow(1690, 870, -0.72, 0.3, 1)}{cow(1050, 842, 0.42, 0.6, 1)}
      <path d={GR.map(([x, y, h, p]) => { const s = wave(t, 2, p) * 4; return `M${x} ${y}q${s * 0.4} ${-h * 0.5} ${s} ${-h}M${x + 9} ${y}q3 ${-h * 0.3} ${8 + s} ${-h * 0.7}`; }).join('')} {...S(4)} />
    </Svg></AbsoluteFill>
  );
};
