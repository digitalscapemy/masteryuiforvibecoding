import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Vektor bersih: barisan gigi berpendakap bergerak dari herot kepada lurus, wayar jadi tegang, kilauan menyapu. */
const TT = [[118, 1, 0], [128, -26, 12], [140, 22, -13], [168, -18, 9], [168, 24, -10], [140, -28, 14], [128, 20, -11], [118, -8, 6]];
const sm = (a: number, b: number, x: number) => {const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k);};
export const D247BraceAlign: React.FC = () => {
  const t = useT(), c = (t + 0.52) % 1, m = 1 - sm(0.08, 0.52, c) + sm(0.82, 0.99, c); // 1 herot, 0 lurus
  const tot = TT.reduce((a, q) => a + q[0] + 6, 0); let x = 960 - tot / 2;
  const P = TT.map(([w, dy, rot], i) => {const cx = x + w / 2; x += w + 6; const arch = -(((i - 3.5) / 3.5) ** 2) * 46; return {cx: cx + (i % 2 ? 7 : -7) * m, y: 560 + arch + dy * 1.5 * m, rot: rot * m, w, i};});
  const br = P.map((p) => {const a = (p.rot * Math.PI) / 180; return [p.cx - Math.sin(a) * 6, p.y + Math.cos(a) * 6];});
  const wire = 'M' + [[P[0].cx - 120, br[0][1] - 14], ...br, [P[7].cx + 120, br[7][1] - 14]].map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L');
  const shine = -200 + ((c - 0.52) / 0.24) * 2300;
  const tooth = (w: number) => `M${-w / 2} -150C${-w / 2 - 4} -40 ${-w / 2 + 2} 90 ${-w / 2 + 14} 128C${-w / 4} 156 ${w / 4} 156 ${w / 2 - 14} 128C${w / 2 - 2} 90 ${w / 2 + 4} -40 ${w / 2} -150C${w / 4} -196 ${-w / 4} -196 ${-w / 2} -150Z`;
  return (
    <AbsoluteFill style={{background: '#c8f1e6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e3faf3" /><stop offset="1" stopColor="#9fe0d0" /></linearGradient>
          <linearGradient id="to" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#dbe9ee" /><stop offset="0.25" stopColor="#ffffff" /><stop offset="0.75" stopColor="#ffffff" /><stop offset="1" stopColor="#cfe0e8" /></linearGradient>
          <linearGradient id="gu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff9aa8" /><stop offset="1" stopColor="#ef6f86" /></linearGradient>
          <linearGradient id="me" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.5" stopColor="#b9c7d2" /><stop offset="1" stopColor="#7d909f" /></linearGradient>
          <linearGradient id="sh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="0.5" stopColor="#fff" stopOpacity="0.95" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
          <clipPath id="tc">{P.map((p) => <path key={p.i} d={tooth(p.w)} transform={`translate(${p.cx} ${p.y}) rotate(${p.rot})`} />)}</clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 9}, (_, i) => <circle key={i} cx={120 + i * 215} cy={170 + ((i * 131) % 720)} r={40 + ((i * 53) % 90)} fill="#fff" opacity={0.28} transform={`translate(0 ${wave(t, 1, i * 0.17) * 22})`} />)}
        <ellipse cx={960} cy={890} rx={620} ry={30} fill="#3f9c8b" opacity={0.25} />
        {P.map((p) => (
          <g key={p.i} transform={`translate(${p.cx} ${p.y}) rotate(${p.rot})`}>
            <path d={tooth(p.w)} fill="#5fae9f" opacity={0.3} transform="translate(9 14)" /><path d={tooth(p.w)} fill="url(#to)" stroke="#b3cbd6" strokeWidth={4} />
            <path d={`M${-p.w / 2 + 22} -80C${-p.w / 2 + 18} -20 ${-p.w / 2 + 22} 40 ${-p.w / 2 + 28} 74`} stroke="#eaf5f8" strokeWidth={9} fill="none" strokeLinecap="round" />
          </g>
        ))}
        <g clipPath="url(#tc)">{shine > -200 && shine < 2100 && <rect x={shine - 90} y={300} width={180} height={520} fill="url(#sh)" transform={`skewX(-16) translate(160 0)`} />}</g>
        {/* gusi */}
        <path d={`M${P[0].cx - 150} 262H${P[7].cx + 150}V${P[7].y - 60}` + [...P].reverse().map((p) => `Q${p.cx + p.w / 2 + 3} ${p.y - 40} ${p.cx + p.w * 0.36} ${p.y - 96}Q${p.cx} ${p.y - 168} ${p.cx - p.w * 0.36} ${p.y - 96}`).join('') + `Q${P[0].cx - 70} ${P[0].y - 40} ${P[0].cx - 150} ${P[0].y - 60}Z`} fill="url(#gu)" /><path d={`M${P[0].cx - 110} 306H${P[7].cx + 110}`} stroke="#ffc6ce" strokeWidth={14} strokeLinecap="round" opacity={0.8} />
        {/* wayar & braket */}
        <path d={wire} stroke="#6d8292" strokeWidth={15} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={wire} stroke="#eef4f8" strokeWidth={7} fill="none" strokeLinejoin="round" strokeLinecap="round" transform="translate(0 -2)" />
        {P.map((p) => {const [bx, by] = br[p.i], co = ['#19b5a5', '#ff8a5c', '#ffd166', '#5b8def'][p.i % 4], q = 1 + 0.1 * Math.max(0, wave(t, 4, p.i / 8)); return <g key={p.i} transform={`translate(${bx} ${by}) rotate(${p.rot})`}><rect x={-29} y={-29} width={58} height={58} rx={11} fill="url(#me)" stroke="#6d8292" strokeWidth={4} /><rect x={-29} y={-7} width={58} height={14} fill="#5a6e7d" /><path d="M-29 0H29" stroke="#eef4f8" strokeWidth={7} /><circle r={21 * q} fill="none" stroke={co} strokeWidth={8} /><rect x={-24} y={-24} width={14} height={11} rx={4} fill="#fff" /><rect x={10} y={-24} width={14} height={11} rx={4} fill="#fff" /></g>;})}
        {/* kilau apabila lurus */}
        {[[P[2].cx, 470], [P[4].cx + 40, 700], [P[6].cx, 500]].map(([a, b], i) => {const k = Math.max(0, Math.sin(Math.PI * sm(0.56 + i * 0.05, 0.76 + i * 0.05, c))); return <path key={i} d="M0 -46C5 -12 12 -5 46 0C12 5 5 12 0 46C-5 12 -12 5 -46 0C-12 -5 -5 -12 0 -46Z" transform={`translate(${a} ${b}) scale(${k * 1.3}) rotate(${c * 90})`} fill="#fff" stroke="#9fe0d0" strokeWidth={3} />;})}
      </svg>
    </AbsoluteFill>
  );
};
void TAU;
