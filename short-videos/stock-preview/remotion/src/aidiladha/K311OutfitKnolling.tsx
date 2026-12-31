import {H, pulse, TAU, useT, W, wave} from '../lib';

const It: React.FC<{x: number; y: number; i: number; t: number; r?: number; children: React.ReactNode}> = ({x, y, i, t, r = 0, children}) => {
  const p = pulse(t, (i * 0.0909 + 0.05) % 1, 0.045);
  return <g transform={`translate(${x} ${y})`}><g transform={`translate(${10 + p * 14} ${14 + p * 22}) rotate(${r + p * 10}) scale(${1 + p * 0.05})`} opacity={0.22} style={{filter: 'brightness(0)'}}>{children}</g><g transform={`rotate(${r + p * 10 * Math.sin(p * 3)}) scale(${1 + p * 0.07})`}>{children}</g></g>;
};
const dash = {fill: 'none', strokeDasharray: '9 7', strokeWidth: 3} as const;
export const K311OutfitKnolling: React.FC = () => {
  const t = useT();
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="k311b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#efe5d3" /><stop offset="1" stopColor="#dccbb0" /></linearGradient><pattern id="k311w" width={8} height={8} patternUnits="userSpaceOnUse"><path d="M0 2H8M2 0V8" stroke="#b9a37f" strokeOpacity={0.25} strokeWidth={1.5} /></pattern></defs>
      <rect width={W} height={H} fill="url(#k311b)" /><rect width={W} height={H} fill="url(#k311w)" />
      <path d="M-60 0L420 0L1240 1080L700 1080Z" fill="#fff" opacity={0.2} /><path d="M560 0L640 0L1460 1080L1380 1080Z" fill="#fff" opacity={0.16} />
      {/* jubah kecil */}
      <It x={300} y={470} i={0} t={t}><path d="M-76 -260L-40 -276Q0 -246 40 -276L76 -260L230 -70L176 -22L98 -110L126 270H-126L-98 -110L-176 -22L-230 -70Z" fill="#8fa98c" /><path d="M-40 -276Q0 -246 40 -276L30 -256Q0 -232 -30 -256Z" fill="#5f7d60" /><path d="M-15 -240H15V-60H-15Z" fill="#fff7e6" />{[-210, -165, -120, -80].map((y) => <circle key={y} cy={y} r={7} fill="#c97845" />)}<path d="M-124 236H124M-206 -52L-162 -10M206 -52L162 -10" stroke="#fff7e6" strokeWidth={8} /><path d="M-98 -110L-108 110M98 -110L108 110" stroke="#5f7d60" strokeWidth={3} opacity={0.7} /></It>
      {/* songkok dari atas */}
      <It x={640} y={250} i={1} t={t} r={-6}><path d="M-120 -56Q0 -96 120 -56V56Q0 96 -120 56Z" fill="#1f2c33" /><path d="M-120 -56Q0 -96 120 -56Q0 -22 -120 -56Z" fill="#36474f" /><path d="M-112 34Q0 70 112 34" stroke="#d9a441" strokeWidth={9} strokeDasharray="16 9" fill="none" /></It>
      {/* sandal */}
      <It x={630} y={835} i={2} t={t} r={4}>{[-62, 62].map((x) => <g key={x} transform={`translate(${x} 0)`}><path d="M-42 -96Q0 -146 42 -96Q50 -20 36 60Q32 126 0 128Q-32 126 -36 60Q-50 -20 -42 -96Z" fill="#a4623a" /><path d="M-30 -88Q0 -124 30 -88Q36 -20 24 56Q20 108 0 110Q-20 108 -24 56Q-36 -20 -30 -88Z" fill="#c98656" /><path d="M-44 -30Q0 -80 44 -30L42 0Q0 -48 -42 0Z" fill="#6f3d22" /><circle cy={-50} r={9} fill="#d9a441" /></g>)}</It>
      {/* gaun kecil */}
      <It x={1620} y={450} i={3} t={t}><path d="M-60 -262Q0 -226 60 -262L112 -236L176 -110L122 -86L82 -150L74 -70L178 250Q0 296 -178 250L-74 -70L-82 -150L-122 -86L-176 -110L-112 -236Z" fill="#c9663f" /><path d="M-74 -70H74L80 -48H-80Z" fill="#fff1d6" /><path d="M-172 232Q0 276 172 232" stroke="#fff1d6" {...dash} strokeWidth={6} />{Array.from({length: 13}, (_, i) => <g key={i} transform={`translate(${-96 + (i % 4) * 62 + (i > 7 ? 14 : 0)} ${10 + Math.floor(i / 4) * 66})`}><circle r={12} fill="#f0b48c" /><circle r={5} fill="#fff1d6" /></g>)}</It>
      {/* tudung berlipat */}
      <It x={1290} y={250} i={4} t={t} r={5}><rect x={-110} y={-84} width={220} height={168} rx={14} fill="#e7b9a0" /><path d="M-110 -10Q0 24 110 -10V70a14 14 0 0 1 -14 14H-96a14 14 0 0 1 -14 -14Z" fill="#d99e81" /><path d="M-110 -10Q0 24 110 -10" stroke="#b9795c" strokeWidth={4} fill="none" /><path d="M-96 66H96" stroke="#fff1d6" {...dash} /></It>
      {/* kasut kecil */}
      <It x={1300} y={835} i={5} t={t} r={-5}>{[-58, 58].map((x) => <g key={x} transform={`translate(${x} 0) scale(${x > 0 ? 1 : -1} 1)`}><path d="M-40 -90Q0 -136 42 -84Q48 0 34 90Q0 118 -34 90Q-46 0 -40 -90Z" fill="#7f3b2a" /><path d="M-24 -20Q0 -46 26 -20Q28 40 20 78Q0 92 -20 78Q-28 40 -24 -20Z" fill="#f3e2c6" /><path d="M-38 6H40" stroke="#7f3b2a" strokeWidth={17} /><circle cx={34} cy={6} r={9} fill="#d9a441" /></g>)}</It>
      {/* beg sandang */}
      <It x={300} y={905} i={6} t={t} r={-3}><path d="M-120 -40C-90 -150 90 -150 120 -40" stroke="#6f3d22" strokeWidth={14} fill="none" /><rect x={-130} y={-56} width={260} height={150} rx={24} fill="#c98656" /><path d="M-130 -20Q0 60 130 -20V-32a24 24 0 0 0 -24 -24H-106a24 24 0 0 0 -24 24Z" fill="#a4623a" /><circle cy={20} r={13} fill="#d9a441" /><path d="M-114 76H114" stroke="#fff1d6" {...dash} /></It>
      {/* cermin mata */}
      <It x={960} y={180} i={7} t={t}><circle cx={-58} r={46} fill="#3e5a50" stroke="#6f3d22" strokeWidth={10} /><circle cx={58} r={46} fill="#3e5a50" stroke="#6f3d22" strokeWidth={10} /><path d="M-14 -8Q0 -20 14 -8M-104 -10L-150 -30M104 -10L150 -30" stroke="#6f3d22" strokeWidth={10} fill="none" strokeLinecap="round" /><path d="M-80 -16L-56 -30M36 -16L60 -30" stroke="#fff" strokeWidth={7} opacity={0.6} strokeLinecap="round" /></It>
      {/* sampul hadiah */}
      <It x={960} y={905} i={8} t={t} r={3}><rect x={-140} y={-78} width={280} height={156} rx={10} fill="#f8ecd2" /><path d="M-140 -70L0 26L140 -70" fill="none" stroke="#cdb488" strokeWidth={5} /><circle cy={20} r={25} fill="#c9663f" /><path d="M-9 20a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" fill="none" stroke="#f0b48c" strokeWidth={4} /></It>
      {/* biri-biri mainan */}
      <It x={1650} y={900} i={9} t={t}><path d="M-50 40V78M-20 44V80M24 44V80M52 40V78" stroke="#3a2f2a" strokeWidth={13} strokeLinecap="round" />{Array.from({length: 10}, (_, i) => <circle key={i} cx={Math.cos((i / 10) * TAU) * 62} cy={Math.sin((i / 10) * TAU) * 34} r={30} fill="#fffaf0" />)}<ellipse rx={64} ry={40} fill="#fffaf0" /><ellipse cx={86} cy={-26} rx={29} ry={35} fill="#3a2f2a" /><circle cx={94} cy={-32} r={5} fill="#fff" /><path d="M70 -46Q36 -52 34 -28Q56 -22 76 -34Z" fill="#3a2f2a" /></It>
      {/* stokin */}
      <It x={1020} y={735} i={10} t={t}>{[0, 1].map((k) => <g key={k} transform={`translate(${-160 + k * 96} ${-6})`}><path d="M-26 -62H26V14Q30 34 60 38Q82 46 66 66Q20 74 -10 60Q-26 48 -26 20Z" fill="#fff7e6" /><path d="M-26 -62H26V-44H-26ZM-26 -30H26V-20H-26Z" fill="#8fa98c" /></g>)}</It>
      <circle cx={960} cy={2000} r={wave(t, 1)} />
    </svg>
  );
};
