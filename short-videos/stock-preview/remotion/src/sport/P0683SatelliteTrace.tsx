import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {clamp, fr, G, hold, lerp, pl, seq, sm, Sv} from './P0601StartCorral';

const r = mulberry32(461), ST = seq(160, () => [r() * W, r() * 760, 0.6 + r() * 1.8, r()]);
const EX = 960, EY = 2050, ER = 1420;
/** bentuk kasut dijejak pada permukaan bumi (koordinat tempatan) */
const SH = [[-330, 60], [-300, -90], [-262, -190], [-200, -168], [-140, -120], [-60, -150], [-20, -196], [60, -110], [170, -40], [300, 0], [372, 46], [340, 90], [120, 110], [-140, 112], [-320, 96], [-330, 60]];
const proj = ([x, y]: number[]) => { const a = x / 900, d = 250 + y * 0.9; return [EX + Math.sin(a) * (ER - d * 0.55), EY - Math.cos(a) * (ER - d * 0.98)]; };
const PT = seq(200, (i) => { const u = (i / 199) * (SH.length - 1), k = Math.min(SH.length - 2, Math.floor(u)); return proj([lerp(SH[k][0], SH[k + 1][0], u - k), lerp(SH[k][1], SH[k + 1][1], u - k)]); });
/** Satelit melukis jejak GPS berbentuk kasut di muka bumi. */
export const P0683SatelliteTrace: React.FC = () => {
  const t = fr(useT() + 0.55), d = clamp(t / 0.72), o = hold(t, 0, 0.02, 0.88, 0.99), n = Math.max(1, Math.floor(d * 199)), nf = d * 199 - Math.floor(d * 199), tip = [lerp(PT[n][0], PT[Math.min(199, n + 1)][0], nf), lerp(PT[n][1], PT[Math.min(199, n + 1)][1], nf)];
  const sat = (k: number) => { const a = -Math.PI / 2 + [-0.34, 0.1, 0.42][k] + 0.1 * Math.sin(TAU * (t + k / 3)); return [EX + Math.cos(a) * 1790, EY + Math.sin(a) * (1790 - k * 20) + 10 * Math.sin(TAU * (2 * t + k * 0.3))]; };
  return (
    <Sv>
      <defs><G id="s" s={[[0, '#050a24'], [0.6, '#12296b'], [1, '#2f5fc4']]} /><radialGradient id="e" gradientUnits="userSpaceOnUse" cx={EX} cy={EY - 180} r={ER + 130}><stop offset={0.7} stopColor="#1c55b4" /><stop offset={0.9} stopColor="#3f8fe0" /><stop offset={0.985} stopColor="#9fe0ff" /></radialGradient><radialGradient id="at" gradientUnits="userSpaceOnUse" cx={EX} cy={EY} r={ER + 130}><stop offset={0.9} stopColor="#8fd8ff" stopOpacity={0.75} /><stop offset={1} stopColor="#8fd8ff" stopOpacity={0} /></radialGradient><clipPath id="c"><circle cx={EX} cy={EY} r={ER} /></clipPath><G id="bd" a={[0, 0, 1, 0]} s={[[0, '#a7b4cc'], [0.4, '#ffffff'], [1, '#7c8aa8']]} /><G id="pn" a={[0, 0, 1, 1]} s={[[0, '#5f8bff'], [1, '#1d2f86']]} /><G id="h" r s={[[0, '#eaffb0', 0.95], [1, '#b6ff3c', 0]]} /></defs>
      <rect width={W} height={H} fill="url(#s)" />{ST.map(([x, y, s, p], i) => <circle key={i} cx={x} cy={y} r={s} fill="#fff" opacity={0.45 + 0.35 * wave(t, 1 + (i % 3), p)} />)}
      <circle cx={EX} cy={EY} r={ER + 130} fill="url(#at)" /><circle cx={EX} cy={EY} r={ER} fill="url(#e)" />
      <g clipPath="url(#c)">{[[[120, 960], [300, 830], [520, 780], [640, 860], [560, 940], [420, 1010], [380, 1120], [80, 1120]], [[1240, 720], [1420, 740], [1600, 830], [1760, 980], [1820, 1120], [1480, 1120], [1420, 980], [1260, 900], [1180, 800]], [[800, 1000], [960, 960], [1060, 1020], [1000, 1120], [760, 1120]]].map((p, i) => <g key={i} transform={`translate(${16 * wave(t, 1)} 0)`}><path d={sm(p, true)} fill="#59c49a" /><path d={sm(p.map(([x, y]) => [x * 0.94 + 50, y * 0.96 + 46]), true)} fill="#7fdcae" opacity={0.6} /></g>)}
        {seq(5, (i) => { const u = fr(t + i / 5), x = lerp(-300, 2220, u); return <ellipse key={i} cx={x} cy={820 + (i % 3) * 90 - 130 * Math.sin(Math.PI * u)} rx={190} ry={24} fill="#fff" opacity={0.5 * Math.sin(Math.PI * u)} />; })}
        <path d={pl(PT, false)} stroke="#0c2c6e" strokeWidth={10} strokeDasharray="2 18" strokeLinecap="round" fill="none" opacity={0.5} />
        <g opacity={o} fill="none" strokeLinejoin="round" strokeLinecap="round"><path d={pl([...PT.slice(0, n + 1), tip], false)} stroke="#b6ff3c" strokeWidth={34} opacity={0.18} /><path d={pl([...PT.slice(0, n + 1), tip], false)} stroke="#b6ff3c" strokeWidth={15} /><path d={pl([...PT.slice(0, n + 1), tip], false)} stroke="#f6ffe0" strokeWidth={5} /></g>
      </g>
      {[0, 1, 2].map((k) => { const s = sat(k); return <g key={k} opacity={o}>{k < 3 && <path d={pl([s, [tip[0] - 16, tip[1]], [tip[0] + 16, tip[1]]])} fill="#dff3ff" opacity={0.2} />}<path d={`M${s[0]} ${s[1]}L${tip[0]} ${tip[1]}`} stroke="#fff" strokeWidth={3} strokeDasharray="10 14" strokeDashoffset={-24 * 12 * t} opacity={0.75} /></g>; })}
      <g opacity={o}><circle cx={tip[0]} cy={tip[1]} r={62 + 8 * wave(t, 8)} fill="url(#h)" /><circle cx={tip[0]} cy={tip[1]} r={14} fill="#fff" />{seq(2, (i) => { const u = fr(t * 8 + i / 2); return <ellipse key={i} cx={tip[0]} cy={tip[1]} rx={20 + 60 * u} ry={10 + 30 * u} fill="none" stroke="#fff" strokeWidth={4 * (1 - u)} />; })}</g>
      {[0, 1, 2].map((k) => { const s = sat(k), a = (Math.atan2(tip[1] - s[1], tip[0] - s[0]) * 180) / Math.PI - 90, z = [1, 0.8, 0.9][k]; return <g key={k} transform={`translate(${s[0]} ${s[1]}) rotate(${a * 0.6}) scale(${z})`}>{[-1, 1].map((e) => <g key={e}><path d={`M${e * 38} -6H${e * 62}V6H${e * 38}Z`} fill="#cfd8ea" /><rect x={e > 0 ? 62 : -182} y={-38} width={120} height={76} rx={5} fill="url(#pn)" stroke="#cfd8ea" strokeWidth={4} />{[1, 2, 3].map((q) => <path key={q} d={`M${(e > 0 ? 62 : -182) + q * 30} -38V38`} stroke="#9fb4ff" strokeWidth={2.5} />)}<path d={`M${e > 0 ? 62 : -182} 0h120`} stroke="#9fb4ff" strokeWidth={2.5} /></g>)}<rect x={-40} y={-52} width={80} height={96} rx={12} fill="url(#bd)" /><rect x={-26} y={-38} width={52} height={22} rx={4} fill="#ffcf57" /><path d="M-34 52Q0 86 34 52Z" fill="#fff" /><path d="M0 60V86" stroke="#cfd8ea" strokeWidth={6} /><circle cy={-64} r={6} fill="#ff5a5a" opacity={fr(t * 6 + k / 3) < 0.5 ? 1 : 0.25} /></g>; })}
    </Sv>
  );
};
