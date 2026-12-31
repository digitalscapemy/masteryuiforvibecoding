import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Pintu gulung kedai kecil turun menutup perniagaan, lampu padam, kemudian naik semula; kucing menunggu di kaki lima. */
const ss = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
const G = '#0f4a43', GD = '#0a332f', Y = '#f6b93b', C = '#fff1d6', R = '#e2553d';
export const W302ShopShutter: React.FC = () => {
  const t = useT(), s = ss((t - 0.08) / 0.3) * (1 - ss((t - 0.66) / 0.26)), sh = 40 + s * 520, off = Math.max(0, s * 1.4 - 0.4);
  const lines = Array.from({length: 24}, (_, i) => sh - 14 - i * 24).filter((y) => y > 0);
  return (
    <AbsoluteFill style={{background: G}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="w302" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1a6a5e" /><stop offset="1" stopColor="#0c3d38" /></linearGradient><radialGradient id="l302"><stop offset="0" stopColor="#ffe6a0" stopOpacity=".55" /><stop offset="1" stopColor="#ffe6a0" stopOpacity="0" /></radialGradient>
        <linearGradient id="sl302" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f3f0e6" /><stop offset=".5" stopColor="#c8cfc8" /><stop offset="1" stopColor="#8fa09b" /></linearGradient><clipPath id="c302"><rect x={980} y={330} width={720} height={562} /></clipPath></defs>
      <rect width={W} height={H} fill="url(#w302)" />
      {Array.from({length: 15}, (_, r) => Array.from({length: 11}, (_, c) => ((r * 7 + c * 5) % 6 === 0 ? <rect key={`${r}_${c}`} x={c * 180 + (r % 2) * 90 - 60} y={r * 62 + 20} width={120} height={34} rx={4} fill="#fff" opacity={0.045} /> : null)))}
      {/* lampu dinding */}
      <circle cx={300} cy={330} r={330} fill="url(#l302)" opacity={0.75 + 0.1 * wave(t, 3)} /><path d="M300 180V250" stroke={GD} strokeWidth={12} /><path d="M236 318C236 262 270 246 300 246S364 262 364 318Z" fill={Y} /><path d="M252 318H348" stroke={C} strokeWidth={14} strokeLinecap="round" />
      {/* bangunan */}
      <rect x={900} y={0} width={880} height={900} fill="#f4d9a8" /><rect x={900} y={0} width={34} height={900} fill="#fff1d6" /><rect x={1746} y={0} width={34} height={900} fill="#d3ae78" />
      {[1010, 1260, 1510].map((x) => <g key={x}><rect x={x} y={-20} width={160} height={110} fill={GD} stroke={C} strokeWidth={12} /><path d={`M${x + 80} -20V84`} stroke={C} strokeWidth={9} /><rect x={x - 14} y={86} width={188} height={16} fill="#d3ae78" /></g>)}
      <rect x={970} y={320} width={740} height={580} fill={GD} />
      {/* isi kedai */}
      <g clipPath="url(#c302)"><rect x={980} y={330} width={720} height={570} fill="#fbd98a" /><rect x={980} y={330} width={720} height={570} fill="#ffeeb8" opacity={0.6 * (1 - off)} />
        {[430, 540, 650].map((y, r) => <g key={y}><rect x={1000} y={y} width={430} height={12} fill="#a9572f" />{Array.from({length: 7}, (_, i) => { const k = (i + r * 2) % 4, x = 1022 + i * 58; return k === 0 ? <rect key={i} x={x} y={y - 60} width={40} height={60} rx={4} fill={R} /> : k === 1 ? <g key={i}><rect x={x + 6} y={y - 48} width={30} height={48} rx={7} fill="#3b8f7e" /><rect x={x + 13} y={y - 62} width={16} height={16} fill="#24685b" /></g> : k === 2 ? <circle key={i} cx={x + 20} cy={y - 22} r={22} fill="#f08a3c" /> : <path key={i} d={`M${x} ${y}V${y - 42}L${x + 20} ${y - 62}L${x + 40} ${y - 42}V${y}Z`} fill={C} />; })}</g>)}
        <path d="M1010 892V760H1420V892Z" fill="#b5613a" /><rect x={996} y={742} width={440} height={24} rx={4} fill="#7c3c22" /><path d="M1050 742V690H1130L1150 742Z" fill={GD} /><rect x={1060} y={700} width={56} height={22} fill="#9adbc7" />
        <rect x={1480} y={410} width={196} height={490} fill="#24685b" /><rect x={1504} y={436} width={148} height={280} fill="#ffeebb" /><path d="M1504 600L1652 470M1504 660L1652 530" stroke="#fff" strokeWidth={16} opacity={0.7} /><circle cx={1500} cy={756} r={11} fill={Y} />
        <rect x={980} y={330} width={720} height={570} fill="#06201e" opacity={off * 0.85} />
        <path d={`M980 ${330 + sh}H1700V${372 + sh}H980Z`} fill="#000" opacity={0.25} />
        <rect x={980} y={330} width={720} height={sh} fill="url(#sl302)" />{lines.map((y) => <g key={Math.round((sh - y) * 10)}><rect x={980} y={330 + y} width={720} height={6} fill="#6f827d" /><rect x={980} y={336 + y} width={720} height={4} fill="#fff" opacity={0.7} /></g>)}
        <rect x={980} y={330 + sh - 16} width={720} height={20} fill="#51645f" /><rect x={1290} y={330 + sh - 26} width={100} height={18} rx={9} fill={R} />
      </g>
      {/* awning */}
      {Array.from({length: 12}, (_, i) => { const x = 940 + i * 67, d = 7 * wave(t, 2, i * 0.09); return <path key={i} d={`M${x + 14 - i * 2} 220H${x + 79 - i * 2}L${x + 67} ${370 + d}a33.5 33 0 0 1 -67 0Z`} fill={i % 2 ? C : R} />; })}<rect x={944} y={206} width={794} height={24} rx={6} fill="#a43524" />
      <path d="M0 890H1920V1080H0Z" fill="#d7c39b" /><path d="M0 890H1920V912H0Z" fill="#a98f68" />{Array.from({length: 11}, (_, i) => <path key={i} d={`M${i * 200} 912L${i * 240 - 200} 1080`} stroke="#b8a27a" strokeWidth={5} />)}
      {/* pasu dan kucing */}
      <g transform="translate(1810 890)"><path d="M-46 -70H46L34 20H-34Z" fill={R} />{[-40, -20, 0, 20, 40].map((a, i) => <path key={a} transform={`translate(0 -66) rotate(${a + 4 * wave(t, 2, i * 0.13)})`} d="M0 0C-26 -50 -18 -110 0 -140C18 -110 26 -50 0 0Z" fill={i % 2 ? '#2f8b6d' : '#1f6b54'} />)}</g>
      <g transform="translate(760 960)"><ellipse cx={10} cy={6} rx={110} ry={14} fill="#8d7650" opacity={0.5} /><path d={`M70 -10C140 -10 ${150 + 18 * wave(t, 2)} -60 ${132 + 34 * wave(t, 2)} -120`} stroke="#23282b" strokeWidth={20} fill="none" strokeLinecap="round" /><path d="M-60 0C-70 -90 -40 -150 10 -150C70 -140 96 -60 84 0Z" fill="#23282b" /><path d={`M-62 -150L-66 -214L-34 -188H4L36 -214L32 -150C26 -112 -56 -112 -62 -150Z`} fill="#23282b" /><path d="M-40 0V-60M-10 0V-60" stroke="#3b4347" strokeWidth={6} strokeLinecap="round" />{[-36, 6].map((x) => <ellipse key={x} cx={x} cy={-160} rx={8} ry={10 * (1 - Math.exp(-(((t - 0.52) / 0.012) ** 2)))} fill={Y} />)}</g>
      <rect width={W} height={H} fill="#041a1a" opacity={off * 0.22} />
    </svg></AbsoluteFill>
  );
};
