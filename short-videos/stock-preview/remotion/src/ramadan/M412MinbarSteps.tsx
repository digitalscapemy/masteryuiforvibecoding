import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Mimbar kayu berukir dari sisi, potongan kertas berlapis: anak tangga menyala satu demi satu, tirai pintu beralun. */
const R = mulberry32(570), N = 9, X0 = 930, GY = 930, SW = 68, SHT = 52;
const st = (n: number, a: number, b: number, r0 = 0) => Array.from({length: n * 2}, (_, i) => { const q = (i * Math.PI) / n - Math.PI / 2 + r0, r = i % 2 ? b : a; return `${i ? 'L' : 'M'}${(Math.cos(q) * r).toFixed(1)} ${(Math.sin(q) * r).toFixed(1)}`; }).join('') + 'Z';
const Sh: React.FC<{d: string; c: string; y?: number; o?: number; tr?: string}> = ({d, c, y = 9, o = 0.34, tr}) => <g transform={tr}><path d={d} fill="#0b1712" opacity={o * 0.5} transform={`translate(${y * 0.6} ${y})`} /><path d={d} fill="#0b1712" opacity={o * 0.6} transform={`translate(${y * 0.3} ${y * 0.5})`} /><path d={d} fill={c} /><path d={d} fill="none" stroke="#fff" strokeWidth={1.8} opacity={0.22} /></g>;
const DUST = Array.from({length: 40}, () => ({x: 700 + R() * 1100, y: 120 + R() * 780, r: 1.5 + R() * 3.4, p: R()}));
export const M412MinbarSteps: React.FC = () => {
  const t = useT(), TX = X0 + 96 + N * SW, TY = GY - N * SHT - 12;
  const lit = (i: number) => { const p = (((t * 2 - i * 0.05) % 1) + 1) % 1; return Math.exp(-(((p - 0.12) / 0.09) ** 2)); };
  const hang = `M${X0 + 96} ${GY - 110}` + Array.from({length: N}, (_, i) => `L${X0 + 96 + i * SW} ${GY - 110 - i * SHT}L${X0 + 96 + (i + 1) * SW} ${GY - 110 - (i + 1) * SHT}`).join('');
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1f5a49" /><stop offset="1" stopColor="#10352d" /></linearGradient><linearGradient id="ry" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe9b0" stopOpacity={0.42} /><stop offset="1" stopColor="#ffe9b0" stopOpacity={0} /></linearGradient><clipPath id="tri"><path d={`M${X0 + 110} ${GY - 40}L${TX} ${TY + 40}V${GY - 40}Z`} /></clipPath></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* dinding: tiga gerbang berlapis */}
        {[260, 720, 1180, 1640].map((x, i) => <g key={x}><Sh c="#1a4d3f" y={7} d={`M${x - 190} 930V420C${x - 190} 290 ${x - 80} 250 ${x} 170C${x + 80} 250 ${x + 190} 290 ${x + 190} 420V930Z`} /><Sh c="#235f4e" y={7} d={`M${x - 150} 930V430C${x - 150} 320 ${x - 64} 290 ${x} 226C${x + 64} 290 ${x + 150} 320 ${x + 150} 430V930Z`} /><g transform={`translate(${x} 420) rotate(${(i % 2 ? 1 : -1) * t * 45})`} opacity={0.5}><path d={st(8, 64, 46)} fill="none" stroke="#d9ae5a" strokeWidth={5} /><path d={st(8, 34, 22)} fill="#d9ae5a" /></g></g>)}
        <path d="M0 74H1920" stroke="#d9ae5a" strokeWidth={7} opacity={0.75} /><path d={Array.from({length: 33}, (_, i) => `M${i * 60} 86l30 30l30 -30`).join('')} stroke="#d9ae5a" strokeWidth={5} fill="none" opacity={0.5} />
        {[0, 1, 2].map((i) => <path key={i} d={`M${1000 + i * 210} -20h110L${760 + i * 210} 960h-260Z`} fill="url(#ry)" opacity={0.7 + 0.3 * wave(t, 1, i * 0.3)} />)}
        <rect y={GY} width={W} height={H - GY} fill="#7c2430" /><path d={`M0 ${GY + 12}H${W}M0 ${GY + 132}H${W}`} stroke="#e2b45c" strokeWidth={6} />{Array.from({length: 18}, (_, i) => <path key={i} d={st(8, 38, 25)} transform={`translate(${54 + i * 110} ${GY + 72}) scale(1 0.72)`} fill="#e2b45c" opacity={0.85} />)}
        <ellipse cx={1320} cy={GY + 10} rx={520} ry={16} fill="#0b1712" opacity={0.5} />
        {/* menara khatib */}
        <g><Sh c="#8a4f2a" d={`M${TX} ${GY}V${TY - 250}H${TX + 196}V${GY}Z`} /><Sh c="#2a140b" y={4} d={`M${TX + 26} ${TY + 10}V${TY - 130}C${TX + 26} ${TY - 176} ${TX + 70} ${TY - 190} ${TX + 98} ${TY - 220}C${TX + 126} ${TY - 190} ${TX + 170} ${TY - 176} ${TX + 170} ${TY - 130}V${TY + 10}Z`} /><circle cx={TX + 98} cy={TY - 92} r={62} fill="#ffcf78" opacity={0.28 + 0.08 * wave(t, 3)} /><g transform={`rotate(${wave(t, 2) * 7} ${TX + 98} ${TY - 214})`}><path d={`M${TX + 98} ${TY - 214}V${TY - 124}`} stroke="#d9ae5a" strokeWidth={4} /><path d={`M${TX + 84} ${TY - 124}h28l10 20l-12 32h-24l-12 -32Z`} fill="#ffe7a8" stroke="#d9ae5a" strokeWidth={5} /></g>
          <Sh c="#a8642f" d={`M${TX - 16} ${TY - 250}H${TX + 212}V${TY - 226}H${TX - 16}Z`} /><Sh c="#c9843f" d={`M${TX - 4} ${TY - 250}L${TX + 98} ${TY - 420}L${TX + 200} ${TY - 250}Z`} /><Sh c="#e2b45c" y={5} d={`M${TX + 46} ${TY - 266}L${TX + 98} ${TY - 420}L${TX + 150} ${TY - 266}Z`} /><g transform={`translate(${TX + 100} ${TY - 446})`}><path d="M8 -24A24 24 0 1 0 8 24A18 18 0 1 1 8 -24Z" fill="#ffdf94" /></g>
          <Sh c="#6d3b1f" y={5} d={`M${TX + 22} ${GY - 24}V${TY + 60}H${TX + 174}V${GY - 24}Z`} />{Array.from({length: 4}, (_, i) => <g key={i} transform={`translate(${TX + 98} ${TY + 118 + i * 98})`}><path d={st(8, 44, 31)} fill="#c9843f" /><path d={st(8, 28, 18)} fill="#2f7a63" /><circle r={7} fill="#ffdf94" /></g>)}</g>
        {/* panel sisi segi tiga dengan bintang */}
        <Sh c="#a8642f" d={`M${X0 + 96} ${GY}V${GY - 6}` + Array.from({length: N}, (_, i) => `L${X0 + 96 + i * SW} ${GY - (i + 1) * SHT}H${X0 + 96 + (i + 1) * SW}`).join('') + `V${GY}Z`} />
        <path d={`M${X0 + 110} ${GY - 20}L${TX} ${TY + 34}V${GY - 20}Z`} fill="#6d3b1f" />
        <g clipPath="url(#tri)"><rect x={X0} y={300} width={900} height={700} fill="#7e4624" />{Array.from({length: 9}, (_, i) => Array.from({length: 7}, (_, j) => { const x = X0 + 130 + i * 80, y = GY - 60 - j * 80, g = lit(((i - j * 0.1) * 80) / SW); return <g key={`${i}${j}`} transform={`translate(${x} ${y})`}><path d={st(8, 38, 27)} fill={(i + j) % 2 ? '#c9843f' : '#e2b45c'} /><path d={st(8, 24, 15)} fill={(i + j) % 2 ? '#2f7a63' : '#7c2430'} /><path d={st(8, 24, 15)} fill="#ffe9b0" opacity={g * 0.75} /><path d="M40 -13L53 0L40 13L27 0ZM0 27L13 40L0 53L-13 40Z" fill="#f0d59a" /></g>; }))}</g>
        <path d={`M${X0 + 110} ${GY - 20}L${TX} ${TY + 34}V${GY - 20}Z`} fill="none" stroke="#e2b45c" strokeWidth={6} />
        {/* anak tangga menyala */}
        {Array.from({length: N}, (_, i) => { const x = X0 + 96 + i * SW, y = GY - (i + 1) * SHT, g = lit(i); return <g key={i}><rect x={x - 6} y={y - 9} width={SW + 8} height={15} rx={4} fill="#e2b45c" /><rect x={x} y={y + 6} width={SW} height={9} fill="#3b1d0f" opacity={0.55} /><rect x={x - 6} y={y - 9} width={SW + 8} height={15} rx={4} fill="#fffbe0" opacity={g} /><path d={`M${x} ${y - 9}h${SW}l10 -74h${-SW - 20}Z`} fill="#ffe9a6" opacity={g * 0.45} /></g>; })}
        {/* susur tangan */}
        {Array.from({length: N + 1}, (_, i) => <path key={i} d={`M${X0 + 96 + i * SW} ${GY - 8 - i * SHT}V${GY - 112 - i * SHT}`} stroke="#8a4f2a" strokeWidth={11} />)}<path d={hang} stroke="#0b1712" strokeWidth={22} fill="none" opacity={0.3} transform="translate(5 8)" /><path d={hang} stroke="#c9843f" strokeWidth={22} fill="none" strokeLinejoin="round" /><path d={hang} stroke="#ffdf94" strokeWidth={5} fill="none" />
        {/* pintu depan + tirai */}
        <Sh c="#8a4f2a" d={`M${X0 - 40} ${GY}V${GY - 420}H${X0 + 108}V${GY}Z`} /><Sh c="#c9843f" d={`M${X0 - 60} ${GY - 420}H${X0 + 128}V${GY - 392}H${X0 - 60}Z`} /><Sh c="#a8642f" d={Array.from({length: 5}, (_, i) => `${i ? 'L' : 'M'}${X0 - 52 + i * 36} ${GY - 420}L${X0 - 34 + i * 36} ${GY - 474 - (i === 2 ? 30 : 0)}L${X0 - 16 + i * 36} ${GY - 420}`).join('') + 'Z'} />
        <path d={`M${X0 - 14} ${GY - 6}V${GY - 290}C${X0 - 14} ${GY - 336} ${X0 + 16} ${GY - 344} ${X0 + 34} ${GY - 372}C${X0 + 52} ${GY - 344} ${X0 + 82} ${GY - 336} ${X0 + 82} ${GY - 290}V${GY - 6}Z`} fill="#24100a" />
        {Array.from({length: 7}, (_, i) => { const f = (v: number, u: number) => X0 - 12 + (u / 7) * 92 + v * v * (11 * wave(t, 2, -u * 0.09) + 5 * wave(t, 3, v * 0.3)), top = GY - 302 - 26 * Math.sin((Math.PI * (i + 0.5)) / 7); return <path key={i} d={`M${f(0, i)} ${top}C${f(0.5, i)} ${GY - 200} ${f(0.8, i)} ${GY - 120} ${f(1, i)} ${GY - 34}L${f(1, i + 1)} ${GY - 34}C${f(0.8, i + 1)} ${GY - 120} ${f(0.5, i + 1)} ${GY - 200} ${f(0, i + 1)} ${top}Z`} fill={i % 2 ? '#2f8a6d' : '#23705a'} />; })}<path d={`M${X0 - 8 + 11 * wave(t, 2)} ${GY - 44}L${X0 + 80 + 11 * wave(t, 2, -0.6)} ${GY - 44}`} stroke="#e2b45c" strokeWidth={9} />
        {DUST.map((d, i) => <circle key={i} cx={d.x + 18 * wave(t, 1, d.p)} cy={d.y + 22 * wave(t, 1, d.p + 0.3)} r={d.r} fill="#ffe9b0" opacity={0.3 + 0.28 * wave(t, 2, d.p)} />)}
      </svg>
    </AbsoluteFill>
  );
};
void TAU;
