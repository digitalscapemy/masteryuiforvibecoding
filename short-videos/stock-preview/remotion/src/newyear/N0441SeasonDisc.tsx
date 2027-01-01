import React from 'react';
import {mulberry32, TAU, useT, wave} from '../lib';
import {ez, fr, LG, RG, Svg} from './N0401Kit';

/** Dinding kertas bertingkap bulat; cakera gergasi 4 musim di belakang berputar 90° empat kali. */
const CX = 760, CY = 540, R = 400, PY = 1400, D = 1500;
const LV = (() => { const r = mulberry32(3); return Array.from({length: 15}, (_, i) => [(r() - 0.5) * 760, r(), 0.6 + r() * 0.8, i]); })();
const SH = '#00000038';
export const N0441SeasonDisc: React.FC = () => {
  const t = fr(useT() + 0.1), q = t * 4, n = Math.floor(q), f = q - n, rot = 90 * (n + ez(f, 0.62, 1));
  const cut = (d: string, c: string, k: string, w = 2) => <g key={k}><path d={d} fill={SH} transform="translate(7 10)" /><path d={d} fill={c} stroke="#fff" strokeOpacity={0.45} strokeWidth={w} /></g>;
  const blob = (x: number, y: number, r: number, c: string, k: string) => cut(Array.from({length: 11}, (_, i) => { const a = (i / 11) * TAU, b = ((i + 1) / 11) * TAU, m = (a + b) / 2; return `${i ? '' : `M${x + r * Math.cos(a)} ${y + r * Math.sin(a)}`}Q${x + r * 1.28 * Math.cos(m)} ${y + r * 1.28 * Math.sin(m)} ${x + r * Math.cos(b)} ${y + r * Math.sin(b)}`; }).join('') + 'Z', c, k);
  const P = [{s: '#cfe6f2', h: ['#f3f9fc', '#ffffff'], tr: '#8fa3b3', l: '#ffffff'}, {s: '#fbd9dd', h: ['#a8d08d', '#86bd6c'], tr: '#7a4e3c', l: '#f58aa4'}, {s: '#6fd0e8', h: ['#58b36a', '#3f9a58'], tr: '#6b4229', l: '#2f8a4a'}, {s: '#fbd08a', h: ['#d98a3c', '#b8602a'], tr: '#5b3320', l: '#dd4a26'}];
  const sec = (k: number) => { const p = P[k]; return <g key={k} transform={`rotate(${-k * 90} 0 0)`} clipPath="url(#sc)"><path d={`M0 0L${-D * 1.5} ${-D * 1.5}H${D * 1.5}Z`} fill={p.s} /><g transform="translate(0 -340)">
    {k === 0 && <circle cx={190} cy={-690} r={58} fill="#fff" />}{k === 1 && cut('M-330 -700q30 -50 80 -20q50 -46 90 4q50 0 46 40h-230q-20 -10 14 -24Z', '#fff', 'c1')}{k === 2 && cut(`M200 -690${Array.from({length: 12}, (_, i) => { const a = (i * TAU) / 12; return `L${200 + 100 * Math.cos(a + 0.13)} ${-690 + 100 * Math.sin(a + 0.13)}L${200 + 66 * Math.cos(a + 0.4)} ${-690 + 66 * Math.sin(a + 0.4)}`; }).join('').slice(1).replace(/^/, 'M').replace('M', 'L')}Z`.replace('M200 -690L', 'M'), '#ffd84a', 'su')}{k === 3 && [0, 1, 2].map((i) => <path key={i} d={`M${120 + i * 80} ${-720 + i * 30}q24 -22 40 0q16 -22 40 0`} stroke="#5b3320" strokeWidth={8} fill="none" />)}
    {cut(`M-700 -330Q-330 -500 0 -390T700 -400V500H-700Z`, p.h[0], 'h0')}{cut(`M-500 -330Q-200 -350 60 -290T480 -330H700V500H-700V-330Z`, p.h[1], 'h1')}
    {cut('M-22 -300L-12 -470Q-40 -500 -90 -540L-78 -552Q-30 -520 -6 -500L-2 -600H14L16 -500Q50 -530 84 -560L96 -546Q50 -500 24 -470L36 -300Z', p.tr, 'tr')}
    {k === 0 ? [[-84, -556, 30], [4, -606, 32], [92, -560, 30]].map(([x, y, r], i) => blob(x, y, r, '#fff', `b${i}`)) : [[-104, -566, 74], [110, -576, 78], [4, -650, 92], [0, -560, 62]].map(([x, y, r], i) => blob(x + 3 * wave(t, 2, i * 0.2), y, r, i % 2 ? p.l : `${p.l}ee`, `b${i}`))}
    {k === 0 && cut('M200 -330a52 52 0 1 1 70 0a40 40 0 1 1 -70 0Z', '#fff', 'sm')}{k === 1 && [-230, -170, 190, 250].map((x, i) => <g key={x}><path d={`M${x} ${-320 + (i % 2) * 14}v-62`} stroke="#4f8a3f" strokeWidth={8} />{cut(`M${x - 22} ${-412 + (i % 2) * 14}l11 16l11 -18l11 18l11 -16v34q-22 22 -44 0Z`, ['#e8455f', '#ffc233'][i % 2], `t${i}`)}</g>)}{k === 2 && cut('M170 -318L230 -408L330 -300Z', '#ff7a4a', 'tt')}{k === 3 && [[210, 46], [286, 34]].map(([x, r]) => <g key={x}>{cut(`M${x - r} -330a${r} ${r * 0.8} 0 1 1 ${2 * r} 0a${r} ${r * 0.8} 0 1 1 ${-2 * r} 0Z`, '#f08a24', `pk${x}`)}<path d={`M${x} ${-330 - r * 0.8}v-16`} stroke="#4f6b2a" strokeWidth={9} /></g>)}</g></g>; };
  return (
    <Svg bg="#f3ead9">
      <defs><LG i="wl" s={['#faf3e5', '#e9dcc2']} v={[0, 0, 1, 1]} /><clipPath id="sc"><path d="M0 0L-3000 -3000H3000Z" /></clipPath><RG i="is" s={["#3b2a1a/0", "#3b2a1a/0@0.84", "#3b2a1a/0.3"]} c={[0.5, 0.54, 0.52]} /><clipPath id="w"><circle cx={CX} cy={CY} r={R} /></clipPath></defs>
      <rect width={1920} height={1080} fill="url(#wl)" />
      <g clipPath="url(#w)"><g transform={`translate(${CX} ${PY}) rotate(${rot})`}>{[0, 1, 2, 3].map(sec)}</g>
        {LV.map(([x, p, s], i) => { const u = fr(p + t * 2), sz = 11 * s, o = Math.sin(Math.PI * u) * (1 - 0.8 * ez(f, 0.6, 0.8) * (1 - ez(f, 0.9, 1))); return <path key={i} d={n === 0 ? `M0 ${-sz}A${sz} ${sz} 0 1 0 .1 ${-sz}Z` : `M0 0Q${sz} ${-sz} ${sz * 2.4} 0Q${sz} ${sz} 0 0Z`} transform={`translate(${CX + x + 50 * Math.sin(TAU * (u + p))} ${130 + 800 * u}) rotate(${360 * u + i * 40})`} fill={['#ffffff', '#f7a9bb', '#fff3b0', '#dd4a26'][n]} opacity={o} />; })}
        <circle cx={CX} cy={CY} r={R} fill="url(#is)" /></g>
      <circle cx={CX} cy={CY} r={R + 9} fill="none" stroke="#3b2a1a" strokeOpacity={0.15} strokeWidth={20} /><circle cx={CX} cy={CY} r={R + 26} fill="none" stroke="#fffaf0" strokeWidth={34} /><circle cx={CX} cy={CY} r={R + 44} fill="none" stroke="#cdb98f" strokeWidth={4} />
      {[0, 1, 2, 3].map((i) => { const a = ((-90 + i * 90) * Math.PI) / 180, on = i === n ? 1 - ez(f, 0.7, 0.95) : i === (n + 1) % 4 ? ez(f, 0.7, 0.95) : 0; return <circle key={i} cx={CX + (R + 26) * Math.cos(a)} cy={CY + (R + 26) * Math.sin(a)} r={13 + 7 * on} fill={['#8fc4dc', '#f58aa4', '#2f8a4a', '#dd4a26'][i]} stroke="#fffaf0" strokeWidth={5} />; })}
      {[0, 1, 2].map((i) => <path key={i} d={`M1920 ${760 + i * 110}Q1700 ${700 + i * 110 + 6 * wave(t, 1, i * 0.3)} 1480 ${870 + i * 90}T1180 1090H1920Z`} fill={['#e6d3a8', '#d9c08a', '#c9a96c'][i]} stroke="#fff" strokeOpacity={0.5} strokeWidth={3} />)}
    </Svg>
  );
};
