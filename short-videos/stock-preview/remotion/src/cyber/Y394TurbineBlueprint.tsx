import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Blueprint keratan penjana turbin stim: rotor berputar, stim mengalir, galas merah bergetar melebihi had. */
const LN = '#cfe6ff', L2 = '#7fb2e6', RD = '#ff6a5c', CY = 440;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
// peringkat bilah: x, separuh tinggi
const STG = [...Array.from({length: 7}, (_, i) => ({x: 640 - i * 38, h: 74 + i * 12})), ...Array.from({length: 7}, (_, i) => ({x: 760 + i * 42, h: 84 + i * 20}))];
export const Y394TurbineBlueprint: React.FC = () => {
  const t = useT(), al = ss(0.28, 0.42, t) * (1 - ss(0.7, 0.86, t)), vb = al * (7 * wave(t, 47) + 4 * wave(t, 71)), sp = t * 12;
  return (
    <AbsoluteFill style={{background: '#0f3f7a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg" cx="0.5" cy="0.4" r="0.85"><stop offset="0" stopColor="#1a5a9f" /><stop offset="1" stopColor="#0a2d5c" /></radialGradient><pattern id="g1" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="#8fc0f0" strokeWidth="1" opacity="0.2" /></pattern><pattern id="g2" width="150" height="150" patternUnits="userSpaceOnUse"><path d="M150 0H0V150" fill="none" stroke="#8fc0f0" strokeWidth="2" opacity="0.3" /></pattern><pattern id="hh" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V14" stroke={L2} strokeWidth="3" /></pattern><pattern id="h2" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><path d="M0 0V10" stroke={L2} strokeWidth="2" opacity="0.8" /></pattern><radialGradient id="rg"><stop offset="0" stopColor="#ff5a4c" stopOpacity="0.7" /><stop offset="1" stopColor="#ff5a4c" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#g1)" /><rect width={W} height={H} fill="url(#g2)" />
        <g fill="none" stroke={LN} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
          {/* tapak */}
          <path d="M210 700H1770V742H210Z" fill="url(#hh)" /><path d="M150 742H1830" strokeWidth={7} />
          {/* sarung HP */}
          <path d={`M680 ${CY - 100}L400 ${CY - 182}V${CY - 214}L690 ${CY - 134}Z`} fill="url(#hh)" /><path d={`M680 ${CY + 100}L400 ${CY + 182}V${CY + 214}L690 ${CY + 134}Z`} fill="url(#hh)" /><path d={`M400 ${CY - 214}V${CY - 40}M400 ${CY + 40}V${CY + 214}`} strokeWidth={10} />
          {/* sarung LP */}
          <path d={`M724 ${CY - 108}L1030 ${CY - 236}V${CY - 272}L714 ${CY - 142}Z`} fill="url(#hh)" /><path d={`M724 ${CY + 108}L1030 ${CY + 236}V${CY + 272}L714 ${CY + 142}Z`} fill="url(#hh)" /><path d={`M1030 ${CY - 272}V${CY - 40}M1030 ${CY + 40}V${CY + 272}`} strokeWidth={10} />
          {/* paip stim masuk/keluar */}
          <path d={`M678 ${CY - 132}V130H470M726 ${CY - 136}V84H470`} /><path d={`M428 ${CY + 206}V700M500 ${CY + 188}V700M960 ${CY + 244}V700M1018 ${CY + 268}V700`} />
          {/* tiang galas */}
          {[300, 1110].map((x) => <g key={x}><path d={`M${x - 46} 700L${x - 32} ${CY + 40}H${x + 32}L${x + 46} 700Z`} fill="url(#h2)" /><path d={`M${x - 42} ${CY - 44}H${x + 42}V${CY + 44}H${x - 42}Z`} fill="#12498a" /><path d={`M${x - 42} ${CY - 24}H${x + 42}M${x - 42} ${CY + 24}H${x + 42}`} /></g>)}
          {/* penjana */}
          <path d={`M1240 ${CY - 210}H1640Q1664 ${CY - 210} 1664 ${CY - 186}V${CY + 186}Q1664 ${CY + 210} 1640 ${CY + 210}H1240Q1216 ${CY + 210} 1216 ${CY + 186}V${CY - 186}Q1216 ${CY - 210} 1240 ${CY - 210}Z`} strokeWidth={7} /><path d={`M1262 ${CY - 188}H1618V${CY - 116}H1262ZM1262 ${CY + 116}H1618V${CY + 188}H1262Z`} fill="url(#h2)" />{Array.from({length: 11}, (_, i) => <path key={i} d={`M${1284 + i * 31} ${CY - 188}V${CY - 116}M${1284 + i * 31} ${CY + 116}V${CY + 188}`} strokeWidth={2.5} />)}<path d={`M1250 ${CY - 210}V700M1630 ${CY - 210}`} opacity={0} /><path d={`M1260 ${CY + 210}L1246 700M1620 ${CY + 210}L1634 700`} strokeWidth={6} /><path d={`M1340 ${CY - 210}V${CY - 256}H1540V${CY - 210}M1370 ${CY - 256}V${CY - 296}M1440 ${CY - 256}V${CY - 296}M1510 ${CY - 256}V${CY - 296}`} />
        </g>
        {/* aliran stim */}
        {[`M480 107H702V${CY - 96}`, `M690 ${CY - 60}L420 ${CY - 130}`, `M690 ${CY + 60}L420 ${CY + 130}`, `M720 ${CY - 60}L1010 ${CY - 176}`, `M720 ${CY + 60}L1010 ${CY + 176}`, `M464 ${CY + 150}V690`, `M989 ${CY + 210}V690`].map((d, i) => <path key={i} d={d} fill="none" stroke="#ffffff" strokeWidth={7} strokeDasharray="4 28" strokeLinecap="round" strokeDashoffset={-t * 32 * 26} opacity={0.75} />)}
        {/* medan magnet penjana */}
        {[0, 1, 2].map((i) => <path key={i} d={`M1370 ${CY - 296 - 12}C1370 ${CY - 340 - i * 14} 1510 ${CY - 340 - i * 14} 1510 ${CY - 308}`} fill="none" stroke="#ffe08a" strokeWidth={4} strokeDasharray="12 12" strokeDashoffset={-t * 24 * 14} opacity={0.9 - i * 0.2} />)}
        {/* rotor */}
        <g transform={`translate(0 ${vb})`} stroke={LN} strokeWidth={4} strokeLinejoin="round">
          <path d={`M210 ${CY - 20}H1730V${CY + 20}H210Z`} fill="#2a6cb4" />{Array.from({length: 38}, (_, i) => <path key={i} d={`M${214 + (((i + sp) % 38) * 40)} ${CY - 18}l-14 36`} stroke={L2} strokeWidth={3} opacity={0.65} />)}
          <path d={`M660 ${CY - 48}L390 ${CY - 60}V${CY + 60}L660 ${CY + 48}ZM742 ${CY - 48}L1030 ${CY - 58}V${CY + 58}L742 ${CY + 48}Z`} fill="#1d5a9e" />
          {STG.map((s, i) => <g key={i}>{Array.from({length: 7}, (_, k) => { const a = ((k + sp) / 7) % 1, y = s.h * Math.cos(Math.PI * a), w = 13 * Math.sin(Math.PI * a) + 3; return <path key={k} d={`M${s.x - w} ${CY + y}L${s.x} ${CY + y - 7}L${s.x + w} ${CY + y}L${s.x} ${CY + y + 7}Z`} fill="#9fd0ff" stroke="none" opacity={0.35 + 0.65 * Math.sin(Math.PI * a)} />; })}<rect x={s.x - 13} y={CY - s.h} width={26} height={s.h * 2} fill="none" /></g>)}
          {/* pemutar penjana */}
          <rect x={1272} y={CY - 100} width={336} height={200} rx={12} fill="#1d5a9e" strokeWidth={5} />{Array.from({length: 9}, (_, k) => { const a = ((k + sp) / 9) % 1, y = 96 * Math.cos(Math.PI * a), h = 15 * Math.sin(Math.PI * a); return <rect key={k} x={1284} y={CY + y - h / 2} width={312} height={Math.max(0.5, h)} fill={k % 3 ? '#4d90d6' : '#ffe08a'} stroke="none" opacity={0.3 + 0.7 * Math.sin(Math.PI * a)} />; })}
          <path d={`M1160 ${CY - 52}H1196V${CY + 52}H1160Z`} fill="url(#hh)" /><path d={`M1690 ${CY - 44}H1724V${CY + 44}H1690Z`} fill="url(#hh)" />
        </g>
        {/* galas bermasalah merah */}
        <circle cx={1110} cy={CY} r={230} fill="url(#rg)" opacity={al * (0.65 + 0.35 * wave(t, 12))} /><g transform={`translate(${al * 3 * wave(t, 59)} ${vb})`} opacity={al}><rect x={1064} y={CY - 48} width={92} height={96} fill="#ff6a5c" fillOpacity={0.55} stroke={RD} strokeWidth={8} /></g>{al > 0.03 && [0, 1, 2].map((i) => { const k = (t * 8 + i / 3) % 1; return <circle key={i} cx={1110} cy={CY} r={70 + k * 120} fill="none" stroke={RD} strokeWidth={6 * (1 - k) + 1} strokeDasharray="20 14" opacity={al * (1 - k)} />; })}
        {/* dimensi dan jejak getaran tanpa teks */}
        <g fill="none" stroke={L2} strokeWidth={3}><path d="M210 790H1770M210 772V808M1770 772V808M1030 778V802M400 778V802M1216 778V802" />{[[210, 1], [1770, -1]].map(([x, d]) => <path key={x} d={`M${x + d * 20} 780L${x} 790L${x + d * 20} 800`} />)}<path d={`M150 ${CY}H1800`} strokeDasharray="40 10 8 10" stroke="#ffe08a" opacity={0.65} /></g>
        <path d={'M' + Array.from({length: 261}, (_, i) => { const x = 210 + i * 6, u = i / 260, e = al * Math.exp(-(((u - 0.577) / 0.16) ** 2)); return `${x} ${(890 + 12 * Math.sin(6.283 * (u * 16 - t * 6)) + 58 * e * Math.sin(6.283 * (u * 44 - t * 18))).toFixed(1)}`; }).join('L')} fill="none" stroke={al > 0.4 ? RD : LN} strokeWidth={5} strokeLinejoin="round" />
        <path d="M40 40H1880V1040H40Z" fill="none" stroke={LN} strokeWidth={4} opacity={0.8} /><path d="M54 54H1866V1026H54Z" fill="none" stroke={LN} strokeWidth={1.5} opacity={0.6} />
      </svg>
    </AbsoluteFill>
  );
};
