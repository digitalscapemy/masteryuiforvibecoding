import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Vial terbalik di atas picagari: omboh turun menyedut dos, kemudian naik memulang; buih naik dalam vial. */
const r = mulberry32(303);
const BUB = Array.from({length: 11}, () => ({x: -70 + r() * 140, p: r(), k: 1 + Math.floor(r() * 2), s: 4 + r() * 8}));
const CX = 1310;
const BOKEH = Array.from({length: 16}, () => [r() * W, r() * 800, 40 + r() * 130, r()]);

export const D303VialSyringe: React.FC = () => {
  const t = useT(), u = 0.5 - 0.5 * Math.cos(2 * Math.PI * t), e = u * u * (3 - 2 * u);
  const draw = 40 + e * 250; // tinggi cecair dalam picagari
  const lvl = 128 + e * 84; // permukaan cecair dalam vial (dari atas vial terbalik)
  const top = 560; // atas laras
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#eaf4fa" /><stop offset="0.55" stopColor="#c3dbe9" /><stop offset="1" stopColor="#86aac2" /></linearGradient>
        <radialGradient id="bk"><stop offset="0" stopColor="#fff" stopOpacity="0.55" /><stop offset="0.8" stopColor="#fff" stopOpacity="0.32" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        <linearGradient id="gl"><stop offset="0" stopColor="#5d8198" stopOpacity="0.75" /><stop offset="0.07" stopColor="#e9f7ff" stopOpacity="0.75" /><stop offset="0.2" stopColor="#cfe5f1" stopOpacity="0.28" /><stop offset="0.75" stopColor="#dff0f9" stopOpacity="0.2" /><stop offset="0.93" stopColor="#f6fcff" stopOpacity="0.7" /><stop offset="1" stopColor="#52758d" stopOpacity="0.8" /></linearGradient>
        <linearGradient id="lq"><stop offset="0" stopColor="#0e6f96" stopOpacity="0.85" /><stop offset="0.25" stopColor="#59c3de" stopOpacity="0.75" /><stop offset="0.7" stopColor="#7fd9ea" stopOpacity="0.7" /><stop offset="1" stopColor="#0c638a" stopOpacity="0.9" /></linearGradient>
        <linearGradient id="mt"><stop offset="0" stopColor="#5c6b76" /><stop offset="0.2" stopColor="#dfe7ec" /><stop offset="0.45" stopColor="#8b9aa5" /><stop offset="0.7" stopColor="#f7fafb" /><stop offset="1" stopColor="#4c5a65" /></linearGradient>
        <linearGradient id="rb"><stop offset="0" stopColor="#15202a" /><stop offset="0.3" stopColor="#56656f" /><stop offset="1" stopColor="#0f1820" /></linearGradient>
        <linearGradient id="pl"><stop offset="0" stopColor="#b9cad5" /><stop offset="0.35" stopColor="#ffffff" /><stop offset="1" stopColor="#9db2c0" /></linearGradient>
        <linearGradient id="lb"><stop offset="0" stopColor="#cfdbe2" /><stop offset="0.3" stopColor="#fff" /><stop offset="1" stopColor="#b7c8d3" /></linearGradient>
        <linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9e8f0" /><stop offset="1" stopColor="#7d9fb5" /></linearGradient>
        <radialGradient id="sh"><stop offset="0" stopColor="#24485e" stopOpacity="0.55" /><stop offset="1" stopColor="#24485e" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#a)" />
      {BOKEH.map(([x, y, s, p], i) => <circle key={i} cx={x} cy={y + 10 * wave(t, 1, p)} r={s} fill="url(#bk)" opacity={0.28 + 0.14 * wave(t, 1, p + 0.4)} />)}
      <path d={`M0 930H${W}V${H}H0Z`} fill="url(#tb)" /><path d={`M0 930H${W}`} stroke="#fff" strokeWidth={3} opacity={0.8} />
      {/* vial tegak di belakang */}
      {[[980, 0.78, 0.55], [1640, 0.7, 0.5], [820, 0.55, 0.4]].map(([x, s, o], i) => <g key={i} transform={`translate(${x} ${940 + (i === 2 ? -4 : 12)}) scale(${s})`} opacity={o + 0.35}><ellipse cx={30} cy={0} rx={190} ry={26} fill="url(#sh)" /><path d="M-90 0V-210Q-90 -240 -50 -250V-275H50V-250Q90 -240 90 -210V0Q90 8 80 8H-80Q-90 8 -90 0Z" fill="url(#gl)" /><path d="M-84 0V-130H84V0Z" fill="url(#lq)" /><rect x={-88} y={-170} width={176} height={104} fill="url(#lb)" /><rect x={-70} y={-150} width={100} height={12} rx={6} fill="#2f88a8" /><rect x={-70} y={-126} width={64} height={8} rx={4} fill="#9db7c5" /><rect x={-60} y={-318} width={120} height={46} rx={7} fill="url(#mt)" /><rect x={-54} y={-336} width={108} height={22} rx={6} fill={['#f2705a', '#3aa38c', '#e8b24a'][i]} /></g>)}
      <ellipse cx={CX + 40} cy={1010} rx={330} ry={34} fill="url(#sh)" />
      <g transform={`translate(${CX} 0) rotate(${0.6 * wave(t, 1)} 0 900)`}>
        {/* omboh */}
        <g transform={`translate(0 ${draw})`}><rect x={-19} y={top + 40} width={38} height={390} fill="url(#pl)" /><path d={`M-19 ${top + 40}V${top + 430}M19 ${top + 40}V${top + 430}`} stroke="#8ea5b4" strokeWidth={2} /><rect x={-86} y={top + 424} width={172} height={20} rx={10} fill="url(#pl)" stroke="#8ea5b4" strokeWidth={2} /></g>
        {/* cecair laras */}
        <rect x={-54} y={top} width={108} height={draw} fill="url(#lq)" />
        <g transform={`translate(0 ${draw})`}><path d={`M-54 ${top + 6}Q0 ${top - 16} 54 ${top + 6}V${top + 44}H-54Z`} fill="url(#rb)" /><path d={`M-54 ${top + 18}H54M-54 ${top + 32}H54`} stroke="#0a1116" strokeWidth={3} /></g>
        <path d={`M-58 ${top - 6}Q-58 ${top - 34} -20 ${top - 42}V${top - 70}H20V${top - 42}Q58 ${top - 34} 58 ${top - 6}V880H-58Z`} fill="url(#gl)" stroke="#6d8ea3" strokeOpacity={0.6} strokeWidth={2} />
        <path d={`M-18 ${top - 66}V${top - 40}Q-52 ${top - 32} -54 ${top}H54Q52 ${top - 32} 18 ${top - 40}V${top - 66}Z`} fill="url(#lq)" />
        {Array.from({length: 14}, (_, i) => <path key={i} d={`M54 ${top + 14 + i * 21}h${i % 4 ? -20 : -38}`} stroke="#234b62" strokeWidth={3} />)}
        <rect x={-112} y={872} width={224} height={22} rx={11} fill="url(#pl)" stroke="#8ea5b4" strokeWidth={2} />
        <path d={`M-40 ${top + 6}V860`} stroke="#fff" strokeWidth={9} opacity={0.65} strokeLinecap="round" />
        {/* jarum + hab */}
        <rect x={-25} y={top - 112} width={50} height={50} rx={6} fill="#3aa38c" /><path d={`M-14 ${top - 108}v42M0 ${top - 108}v42M14 ${top - 108}v42`} stroke="#23705f" strokeWidth={3} /><rect x={-4} y={330} width={8} height={122} fill="url(#mt)" />
        {/* vial terbalik */}
        <g>
          <path d={`M-108 ${lvl}Q0 ${lvl + 7 * wave(t, 3)} 108 ${lvl}V286Q108 312 58 322V348H-58V322Q-108 312 -108 286Z`} fill="url(#lq)" />
          <ellipse cx={0} cy={lvl} rx={107} ry={11} fill="#c7f3fb" opacity={0.8} />
          {BUB.map((b, i) => { const q = (t * b.k + b.p) % 1, y = 300 - q * (290 - lvl); return <circle key={i} cx={b.x * (0.4 + 0.6 * q) + 5 * wave(t, 4, b.p)} cy={y} r={b.s * Math.min(1, q * 6) * Math.min(1, (1 - q) * 8)} fill="#eaffff" fillOpacity={0.45} stroke="#fff" strokeWidth={2} />; })}
          <rect x={-3.5} y={262} width={7} height={92} fill="url(#mt)" />
          <path d="M-114 60Q-114 44 -98 44H98Q114 44 114 60V288Q114 318 62 328V352H-62V328Q-114 318 -114 288Z" fill="url(#gl)" stroke="#6d8ea3" strokeOpacity={0.55} strokeWidth={2} />
          <rect x={-112} y={104} width={150} height={132} fill="url(#lb)" opacity={0.94} /><rect x={-90} y={124} width={96} height={15} rx={7} fill="#2f88a8" /><rect x={-90} y={154} width={70} height={9} rx={4} fill="#a5bcc9" /><rect x={-90} y={174} width={84} height={9} rx={4} fill="#a5bcc9" /><path d="M-82 200v22M-93 211h22" stroke="#3aa38c" strokeWidth={8} strokeLinecap="round" />
          <path d="M84 64V276" stroke="#fff" strokeWidth={13} opacity={0.6} strokeLinecap="round" />
          <rect x={-70} y={346} width={140} height={46} rx={7} fill="url(#mt)" /><ellipse cx={0} cy={392} rx={32} ry={6} fill="#4b5760" />
        </g>
      </g>
    </svg>
  );
};
