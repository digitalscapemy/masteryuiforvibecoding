import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kolaj kertas potong: tomato gergasi ditampal tanda harga bertindih satu demi satu, kemudian semuanya ditanggalkan. */
const r = mulberry32(55), X = 720, Y = 580, N = 8;
const torn = (pts: number[][], q: () => number, j = 5) => 'M' + pts.flatMap((p, i) => { const n = pts[(i + 1) % pts.length], k = Math.max(2, Math.round(Math.hypot(n[0] - p[0], n[1] - p[1]) / 22)); return Array.from({length: k}, (_, m) => `${(p[0] + ((n[0] - p[0]) * m) / k + (q() - 0.5) * j).toFixed(1)} ${(p[1] + ((n[1] - p[1]) * m) / k + (q() - 0.5) * j).toFixed(1)}`); }).join('L') + 'Z';
const ov = (rx: number, ry: number, s: number, bump = 0.05) => Array.from({length: 40}, (_, i) => { const a = (i / 40) * TAU, k = 1 + bump * Math.sin(a * 5 + s) - 0.09 * Math.exp(-(((a - 4.71) / 0.35) ** 2)); return [Math.cos(a) * rx * k, Math.sin(a) * ry * k]; });
const TOM = torn(ov(390, 336, 1), r, 7), TOMI = torn(ov(372, 318, 1), r, 7), LEAF = Array.from({length: 6}, (_, i) => ({a: i * 60 + 10, d: torn([[0, 0], [34, -50], [30, -130], [4, -214], [-26, -126], [-30, -50]], r, 5)}));
const TAG = Array.from({length: N}, (_, i) => ({x: [-150, 120, -40, 210, -230, 60, -110, 160][i], y: [40, -40, 150, 110, -90, 10, -20, 170][i], a: [-14, 9, -4, 17, 12, -10, 6, -16][i], c: ['#f7efdc', '#ffcf4a', '#f7efdc', '#8ec7c0', '#f4a261', '#f7efdc', '#ffcf4a', '#f7efdc'][i], d: torn([[-118, -62], [70, -62], [124, 0], [70, 62], [-118, 62]], r, 4)}));
const NEWS = Array.from({length: 5}, (_, i) => ({x: [230, 1500, 1720, 1250, 300][i], y: [230, 190, 820, 950, 960][i], a: [-9, 6, -5, 4, 8][i], w: [520, 640, 460, 560, 600][i], h: [420, 330, 520, 330, 300][i], c: ['#e6dcc2', '#dfe7d2', '#e9dcc0', '#d5e2dd', '#e6dcc2'][i], d: '', k: i})).map((n) => ({...n, d: torn([[-n.w / 2, -n.h / 2], [n.w / 2, -n.h / 2], [n.w / 2, n.h / 2], [-n.w / 2, n.h / 2]], r, 12)}));
const FIB = Array.from({length: 160}, () => ({x: r() * W, y: r() * H, a: r() * 180, l: 8 + r() * 26, o: r()}));

export const W163TomatoTags: React.FC = () => {
  const t = (useT() + 0.6) % 1, bump = TAG.reduce((s, _, i) => { const u = t - 0.05 - i * 0.075; return s + (u > 0.03 && u < 0.14 ? Math.exp(-(u - 0.03) * 60) * Math.cos((u - 0.03) * 190) : 0); }, 0);
  return (
    <AbsoluteFill style={{background: '#e9dfc7'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="gr" width="46" height="46" patternUnits="userSpaceOnUse"><rect width="46" height="46" fill="#3f8a5d" /><path d="M0 23H46M23 0V46" stroke="#5aa577" strokeWidth="9" /></pattern><pattern id="dt" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="11" cy="11" r="4" fill="#b7281f" /></pattern><clipPath id="tc"><path d={TOMI} /></clipPath></defs>
        <rect width={W} height={H} fill="#efe6d0" />{NEWS.map((n) => <g key={n.k} transform={`translate(${n.x} ${n.y}) rotate(${n.a + wave(t, 1, n.k * 0.2) * 0.5})`}><path d={n.d} fill="#5a4423" opacity={0.2} transform="translate(7 11)" /><path d={n.d} fill={n.c} />{Array.from({length: Math.floor(n.h / 26) - 1}, (_, i) => <path key={i} d={`M${-n.w / 2 + 34} ${-n.h / 2 + 34 + i * 26}h${n.w - 78 - ((i * 53) % 110)}`} stroke="#8a7f66" strokeWidth={7} opacity={0.32} />)}</g>)}
        <path d="M-20 860C500 830 1300 850 1940 836V1100H-20Z" fill="#5a4423" opacity={0.25} transform="translate(0 -10)" /><path d="M-20 860C300 846 600 858 960 846S1600 852 1940 836V1100H-20Z" fill="url(#gr)" /><path d="M-20 860C300 846 600 858 960 846S1600 852 1940 836" stroke="#fff8e8" strokeWidth={8} fill="none" />
        <ellipse cx={X + 40} cy={Y + 330} rx={400} ry={48} fill="#12351f" opacity={0.42} />
        <g transform={`translate(${X} ${Y + 330}) scale(${1 + bump * 0.02} ${1 - bump * 0.03}) translate(0 -330)`}>
          <path d={TOM} fill="#5a1a10" opacity={0.3} transform="translate(12 16)" /><path d={TOM} fill="#fff8e8" /><path d={TOMI} fill="#e2402f" /><g clipPath="url(#tc)"><path d="M40 -400C260 -260 330 60 150 400H500V-400Z" fill="#c42f26" /><path d="M40 -400C260 -260 330 60 150 400H500V-400Z" fill="url(#dt)" opacity={0.75} /><path d="M-300 -60C-280 -170 -210 -230 -130 -250L-110 -214C-180 -190 -236 -140 -254 -52Z" fill="#ff8f79" /><path d="M-270 0l40 -6l4 40l-40 6Z" fill="#ff8f79" /></g>
          {/* tanda */}
          {TAG.map((g, i) => { const a = 0.05 + i * 0.075, u = Math.min(1, Math.max(0, (t - a) / 0.03)), off = Math.min(1, Math.max(0, (t - 0.76 - (N - 1 - i) * 0.018) / 0.09)); if (u <= 0 || off >= 1) return null; const e = 1 - (1 - u) ** 3; return <g key={i} transform={`translate(${g.x + off * off * 900} ${g.y - off * 260 - (1 - e) * 60 + off * off * 120}) rotate(${g.a + off * 130 + (1 - e) * 18}) scale(${(1.7 - 0.7 * e)})`} opacity={Math.min(1, u * 3)}><path d={g.d} fill="#3a120a" opacity={0.34} transform={`translate(${7 + (1 - e) * 30 + off * 30} ${10 + (1 - e) * 40 + off * 30})`} /><path d={g.d} fill={g.c} /><path d="M-100 -46H64L104 0L64 46H-100Z" fill="none" stroke={i % 2 ? '#fff8e8' : '#c42f26'} strokeWidth={5} strokeDasharray="13 9" /><circle cx={82} r={13} fill="#efe6d0" stroke="#5a4423" strokeWidth={5} /><rect x={-80} y={-22} width={104 + (i % 3) * 14} height={18} fill="#2b2b2b" opacity={0.85} /><rect x={-80} y={10} width={64} height={11} fill="#2b2b2b" opacity={0.45} />{i % 2 === 0 && <path d="M20 26L36 6L52 26" stroke="#c42f26" strokeWidth={9} fill="none" strokeLinejoin="round" strokeLinecap="round" />}</g>; })}
          {/* kelopak */}
          <g transform="translate(0 -286)">{LEAF.map((l, i) => <g key={i} transform={`rotate(${l.a + wave(t, 1, i / 6) * 3}) scale(1 ${i % 3 === 0 ? 0.72 : 0.95})`}><path d={l.d} fill="#0e2f1a" opacity={0.3} transform="translate(6 8)" /><path d={l.d} fill={i % 2 ? '#3f8a5d' : '#2c6e47'} /><path d="M0 -10V-180" stroke="#8fcf9f" strokeWidth={5} opacity={0.7} /></g>)}<path d="M-18 0C-20 -50 -6 -90 26 -124L52 -104C26 -76 18 -40 20 0Z" fill="#2c6e47" stroke="#fff8e8" strokeWidth={5} /></g>
        </g>
        {FIB.map((f, i) => <path key={i} d={`M${f.x} ${f.y}l${Math.cos(f.a) * f.l} ${Math.sin(f.a) * f.l}`} stroke={f.o > 0.5 ? '#fff' : '#6b5630'} strokeWidth={1.7} opacity={0.18} />)}
      </svg>
    </AbsoluteFill>
  );
};
