import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';
import {fr, G, lerp, pl, seq, sm, Sv} from './P0601StartCorral';

const fld = (cx: number, cy: number, R: number, k: number, e: number) => sm(seq(30, (i) => { const a = (i / 30) * TAU, q = R * (1 + 0.16 * Math.sin(a * 2 + k) + 0.1 * Math.sin(a * 3 + k * 2) + 0.05 * Math.sin(a * 5 + k)); return [cx + Math.cos(a) * q * e, cy + Math.sin(a) * q]; }), true);
const CT = [[380, 260, 1, 1.3, 9], [1520, 820, 2.3, 1.5, 11], [860, 980, 4, 1.7, 6], [1700, 150, 0.4, 1.2, 7], [60, 860, 3, 1.1, 8]].flatMap(([x, y, k, e, n], q) => seq(n, (i) => ({d: fld(x, y, 36 + i * 42, k + i * 0.08, e), w: i % 5 === 4 ? 4.5 : 2, q})));
const RT = [[170, 880], [420, 700], [300, 430], [640, 260], [780, 560], [620, 860]];
/** Kompas dan kawalan orienteering di atas peta kontur. */
export const P0682OrienteerCompass: React.FC = () => {
  const t = useT(), cx = 1260, cy = 540, nd = 38 * Math.sin(TAU * t) + 16 * Math.sin(TAU * 3 * t) + 5 * Math.sin(TAU * 7 * t), leg = fr(t) * 5, li = Math.floor(leg), lf = leg - li;
  return (
    <Sv bg="#fbf4df">
      <defs><G id="gl" a={[0, 0, 1, 1]} s={[[0, '#ffffff', 0.55], [0.4, '#ffffff', 0.06], [1, '#ffffff', 0.25]]} /><G id="rd" s={[[0, '#ff6a55'], [1, '#c02a26']]} /><G id="wh" s={[[0, '#d8dee4'], [1, '#ffffff']]} /><pattern id="mk" width={44} height={30} patternUnits="userSpaceOnUse"><path d="M4 10H22M26 22H42" stroke="#4aa3c9" strokeWidth={4} /></pattern></defs>
      <path d={fld(1520, 820, 430, 2.3, 1.5)} fill="#cfe7b4" /><path d={fld(380, 260, 300, 1, 1.3)} fill="#dceec6" /><path d={fld(860, 980, 210, 4, 1.7)} fill="#ffe3a3" /><path d={fld(1000, 130, 110, 2, 2.2)} fill="#a9dcec" /><path d={fld(1000, 130, 110, 2, 2.2)} fill="url(#mk)" stroke="#2f86ad" strokeWidth={5} />
      {CT.map((c, i) => <path key={i} d={c.d} fill="none" stroke="#c98647" strokeWidth={c.w} opacity={0.75} />)}
      <path d={sm([[1000, 210], [960, 360], [1060, 520], [940, 700], [1040, 860], [980, 1100]])} stroke="#2f86ad" strokeWidth={9} fill="none" /><path d="M-20 600C400 560 700 660 1100 600S1700 420 1940 470" stroke="#22262b" strokeWidth={6} strokeDasharray="34 14" fill="none" />
      {seq(26, (i) => <path key={i} d={`M${fr(i * 0.618) * W} ${fr(i * 0.377) * H}l-9 16h18Z`} fill="#22262b" opacity={0.75} />)}
      {/* laluan kawalan */}
      <path d={pl(RT, false)} stroke="#b0219a" strokeWidth={8} fill="none" opacity={0.3} />
      <path d={pl([...RT.slice(0, li + 1), [lerp(RT[li][0], RT[li + 1][0], lf), lerp(RT[li][1], RT[li + 1][1], lf)]], false)} stroke="#b0219a" strokeWidth={9} fill="none" opacity={Math.min(1, (1 - fr(t)) * 14)} />
      {RT.map(([x, y], i) => i === 0 ? <path key={i} d={`M${x} ${y - 46}L${x + 42} ${y + 26}H${x - 42}Z`} fill="#fbf4df" fillOpacity={0.6} stroke="#b0219a" strokeWidth={9} /> : <g key={i}><circle cx={x} cy={y} r={42} fill="#fbf4df" fillOpacity={0.6} stroke="#b0219a" strokeWidth={9} />{i === 5 && <circle cx={x} cy={y} r={28} fill="none" stroke="#b0219a" strokeWidth={7} />}<circle cx={x} cy={y} r={42 + 44 * fr((leg - i) * 1)} fill="none" stroke="#b0219a" strokeWidth={6} opacity={leg > i && leg < i + 1 ? 1 - lf : 0} /></g>)}
      <circle cx={lerp(RT[li][0], RT[li + 1][0], lf)} cy={lerp(RT[li][1], RT[li + 1][1], lf)} r={15} fill="#fff" stroke="#b0219a" strokeWidth={8} opacity={Math.min(1, fr(t) * 40, (1 - fr(t)) * 14)} />
      {/* panji kawalan: prisma putih-oren */}
      <g transform={`translate(440 ${965}) rotate(${5 * wave(t, 2)} 0 -60)`}>{[[-62, 0], [0, 62]].map(([a, b], i) => <g key={i}><path d={`M${a} ${-44 + (i ? 16 : 0)}L${b} ${-44 + (i ? 0 : 16)}V${66 + (i ? 0 : 16)}L${a} ${66 + (i ? 16 : 0)}Z`} fill="#fff" stroke="#22262b" strokeWidth={4} strokeLinejoin="round" /><path d={`M${a} ${66 + (i ? 16 : 0)}L${b} ${66 + (i ? 0 : 16)}V${-44 + (i ? 0 : 16)}Z`} fill={i ? '#e2661a' : '#ff8a2e'} /></g>)}</g>
      {/* kompas plat */}
      <g transform={`translate(${cx} ${cy}) rotate(-14)`}>
        <rect x={-226} y={-420} width={452} height={800} rx={44} fill="#1b4b5c" opacity={0.2} transform="translate(18 24)" /><rect x={-226} y={-420} width={452} height={800} rx={44} fill="#bfe6ee" fillOpacity={0.5} stroke="#fff" strokeWidth={6} /><path d="M-200 -380V340M200 -380V340" stroke="#22262b" strokeWidth={3} opacity={0.6} />{seq(37, (i) => <path key={i} d={`M-200 ${-380 + i * 20}h${i % 5 ? 12 : 24}M200 ${-380 + i * 20}h${i % 5 ? -12 : -24}`} stroke="#22262b" strokeWidth={3} opacity={0.7} />)}<path d="M0 -390L24 -330H9V-240H-9V-330H-24Z" fill="#d8352a" />
        <circle r={204} cy={110} fill="#22313a" /><g transform={`translate(0 110) rotate(${nd * 0.3})`}><circle r={190} fill="#fbfdfd" />{seq(72, (i) => <path key={i} d={`M0 -186V${i % 9 ? -172 : -154}`} stroke="#22262b" strokeWidth={i % 9 ? 2.5 : 6} transform={`rotate(${i * 5})`} />)}{[-60, -30, 0, 30, 60].map((x) => <path key={x} d={`M${x} ${-Math.sqrt(140 ** 2 - x * x)}V${Math.sqrt(140 ** 2 - x * x)}`} stroke="#d8352a" strokeWidth={3} opacity={0.45} />)}<path d="M0 -146L22 -104H-22Z" fill="none" stroke="#d8352a" strokeWidth={6} /></g>
        <g transform={`translate(0 110) rotate(${nd + 14})`}><path d="M-19 0L0 -134L19 0Z" fill="#22262b" opacity={0.2} transform="translate(7 9)" /><path d="M-19 0L0 -134L19 0Z" fill="url(#rd)" /><path d="M-19 0L0 134L19 0Z" fill="url(#wh)" stroke="#8b98a3" strokeWidth={2} /><circle r={16} fill="#ffcf4d" stroke="#8a6412" strokeWidth={4} /></g>
        <circle r={190} cy={110} fill="url(#gl)" /><path d="M-128 20A156 156 0 0 1 20 -42" stroke="#fff" strokeWidth={14} strokeLinecap="round" fill="none" opacity={0.85} />
      </g>
    </Sv>
  );
};
