import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {clamp, fr, G, mix, seq, Sv} from './P0601StartCorral';

const r = mulberry32(471), BR = seq(15, (j) => seq(17, (i) => ({x: i * 124 - (j % 2) * 62 - 40, y: j * 74, c: r(), w: 118}))).flat();
/** Ves reflektif tergantung; lampu kereta lalu, jalur memantul terang. */
export const P0686ReflectiveVest: React.FC = () => {
  const t = useT(), u = fr(t * 2 + 0.28), bx = -700 + u * 3300, cx = 1270, lit = (x: number) => Math.exp(-(((x - bx) / 330) ** 2)), sw = 3.2 * wave(t, 2, 0.1), L = lit(cx);
  const BODY = 'M-96 -232C-150 -226 -196 -206 -226 -180C-196 -120 -186 -60 -206 0C-216 110 -214 220 -206 330Q0 352 206 330C214 220 216 110 206 0C186 -60 196 -120 226 -180C196 -206 150 -226 96 -232C80 -150 40 -96 0 -84C-40 -96 -80 -150 -96 -232Z';
  const band = (d: string, w: number, k: number) => <g key={k}><path d={d} stroke="#7c8a1c" strokeWidth={w + 12} fill="none" /><path d={d} stroke="#59616b" strokeWidth={w} fill="none" /><path d={d} stroke="#f7fbff" strokeWidth={w} fill="none" opacity={clamp(L * 1.35)} /><path d={d} stroke="#aab4bf" strokeWidth={w} fill="none" strokeDasharray="3 5" opacity={0.5 - 0.3 * L} /></g>;
  return (
    <Sv bg="#0c0f16">
      <defs><G id="lt" r s={[[0, '#fff3d0', 0.85], [0.4, '#ffe3a0', 0.35], [1, '#ffd98a', 0]]} /><G id="vs" a={[0, 0, 1, 1]} s={[[0, '#dcf53a'], [0.5, '#b7d91e'], [1, '#71890e']]} /><G id="dk" a={[0, 0, 1, 1]} s={[[0, '#0a0c12', 0.35], [1, '#0a0c12', 0.75]]} /><G id="fl" s={[[0, '#1b2029'], [1, '#07090d']]} /><clipPath id="c"><path d={BODY} /></clipPath></defs>
      {BR.map((b, i) => <rect key={i} x={b.x} y={b.y} width={b.w} height={68} rx={4} fill={mix(mix('#232a36', '#2d3340', b.c), '#c9a77c', lit(b.x + 60) * 0.62 * Math.exp(-(((b.y - 520) / 430) ** 2)))} />)}
      <rect y={930} width={W} height={150} fill="url(#fl)" /><ellipse cx={bx} cy={960} rx={560} ry={60} fill="url(#lt)" opacity={0.8} />
      <ellipse cx={bx} cy={560} rx={520} ry={430} fill="url(#lt)" opacity={0.5} />
      {/* bayang ves bergerak berlawanan */}
      <g transform={`translate(${cx + clamp((cx - bx) / 9, -120, 120) + 14} 548) rotate(${sw}) scale(1.03)`} opacity={0.3 + 0.35 * L}><path d={BODY} fill="#05070b" /></g>
      <circle cx={cx} cy={176} r={17} fill="#8b95a1" /><circle cx={cx - 4} cy={171} r={6} fill="#fff" opacity={0.4 + 0.6 * L} />
      <g transform={`rotate(${sw} ${cx} 176)`}>
        <path d={`M${cx} 236V214Q${cx + 34} 206 ${cx + 30} 180Q${cx + 22} 152 ${cx - 6} 160`} stroke="#c3ccd6" strokeWidth={9} fill="none" strokeLinecap="round" /><path d={`M${cx} 234L${cx - 200} 352Q${cx - 216} 374 ${cx - 180} 372H${cx + 180}Q${cx + 216} 374 ${cx + 200} 352Z`} fill="none" stroke="#c3ccd6" strokeWidth={11} strokeLinejoin="round" />
        <g transform={`translate(${cx} 548)`}>
          <path d="M-96 -232C-80 -190 -40 -170 0 -168C40 -170 80 -190 96 -232C80 -150 40 -96 0 -84C-40 -96 -80 -150 -96 -232Z" fill="#5c7010" />
          <path d={BODY} fill="url(#vs)" /><g clipPath="url(#c)">
            {seq(9, (i) => <path key={i} d={`M${-190 + i * 48} -200C${-200 + i * 48 + 10 * wave(t, 2, i * 0.1)} 0 ${-176 + i * 48} 160 ${-190 + i * 48 + 9 * wave(t, 2, i * 0.13)} 350`} stroke={i % 2 ? '#8ba514' : '#ecff6e'} strokeWidth={13} opacity={0.28} fill="none" />)}
            {band('M-230 74Q0 100 230 74', 46, 0)}{band('M-230 206Q0 232 230 206', 46, 1)}{band('M-136 -240C-142 -120 -140 -30 -142 62', 40, 2)}{band('M136 -240C142 -120 140 -30 142 62', 40, 3)}
            <path d={BODY} fill="url(#dk)" opacity={1 - L * 0.9} />
          </g>
          <path d="M0 -84V344" stroke="#4d5c0c" strokeWidth={7} /><path d="M0 -84V344" stroke="#e8edf2" strokeWidth={4} strokeDasharray="5 5" /><rect x={-9} y={-70 } width={18} height={38} rx={5} fill="#d9dfe6" />
          <path d={BODY} fill="none" stroke="#4d5c0c" strokeWidth={6} /><path d={BODY} fill="none" stroke="#f7fbff" strokeWidth={3} strokeDasharray="10 8" opacity={0.25 + 0.6 * L} />
          {/* kilauan */}
          {L > 0.5 && seq(6, (i) => { const q = (L - 0.5) * 2 * (0.6 + 0.4 * wave(t, 12, i * 0.17)), [x, y] = [[-150, 80], [120, 92], [-60, 214], [170, 210], [-140, -100], [140, -150]][i], s = 46 * q; return <path key={i} d={`M${x} ${y - s}L${x + s * 0.12} ${y - s * 0.12}L${x + s} ${y}L${x + s * 0.12} ${y + s * 0.12}L${x} ${y + s}L${x - s * 0.12} ${y + s * 0.12}L${x - s} ${y}L${x - s * 0.12} ${y - s * 0.12}Z`} fill="#fff" />; })}
        </g>
      </g>
      {seq(30, (i) => { const q = fr(t + i * 0.381), x = (i * 211) % W; return <circle key={i} cx={x + 30 * Math.sin(TAU * (q + i * 0.2))} cy={1000 - q * 900} r={2 + (i % 3)} fill="#ffe9bd" opacity={lit(x) * 0.7 * Math.sin(Math.PI * q)} />; })}
      <rect width={W} height={H} fill="#05070c" opacity={0.22 * (1 - Math.exp(-(((u - 0.5) / 0.3) ** 2)))} />
    </Sv>
  );
};
