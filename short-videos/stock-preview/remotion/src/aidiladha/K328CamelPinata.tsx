import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const RC = ['#ff3d7f', '#ff8a1f', '#ffd21f', '#23c46b', '#16a9e0', '#8b45e8'];
/** Satu baris jumbai krep: gerigi beralun, warna berselang. */
const Fr: React.FC<{y: number; x0: number; x1: number; c: string; t: number; p: number; h?: number}> = ({y, x0, x1, c, t, p, h = 46}) => { const n = Math.round((x1 - x0) / 20); let d = `M${x0} ${y}H${x1}V${y + h * 0.6}`; for (let i = n - 1; i >= 0; i--) { const x = x0 + (i / n) * (x1 - x0), s = wave(t, 2, p + i * 0.045) * 7; d += `L${(x + 17 + s).toFixed(1)} ${y + h}L${(x + 4 + s).toFixed(1)} ${y + h - 2}L${x.toFixed(1)} ${y + h * 0.5}`; } return <g><path d={d + 'Z'} fill="#3b0b3a" opacity={0.2} transform="translate(0 7)" /><path d={d + 'Z'} fill={c} /></g>; };
const BODY = 'M-300 120C-316 20 -260 -30 -200 -40C-180 -150 -110 -190 -60 -120C-40 -90 -20 -90 0 -120C50 -190 130 -150 146 -40C190 -20 200 20 210 60C240 60 260 20 262 -40C266 -130 290 -210 350 -224C420 -240 490 -206 494 -160C496 -128 450 -120 402 -124C376 -100 372 -40 360 30C346 120 290 170 220 180L200 200H-250Z';
const Leg: React.FC<{x: number; t: number; p: number; k: number}> = ({x, t, p, k}) => <g transform={`translate(${x} 150) rotate(${wave(t, 1, p) * 5})`}><clipPath id={`k328l${k}`}><path d="M-40 -10H40L34 268H-34Z" /></clipPath><path d="M-40 -10H40L34 260H-34Z" fill="#8b45e8" /><g clipPath={`url(#k328l${k})`}>{Array.from({length: 8}, (_, i) => 7 - i).map((i) => <Fr key={i} y={-14 + i * 34} x0={-44} x1={44} c={RC[(i + k) % 6]} t={t} p={i * 0.1 + p} />)}</g></g>;
const r = mulberry32(28), cf = Array.from({length: 60}, () => [r(), r(), r(), r()]);
export const K328CamelPinata: React.FC = () => {
  const t = useT(), sw = wave(t, 2) * 7;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="k328b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd9a0" /><stop offset="1" stopColor="#ffb27a" /></linearGradient><clipPath id="k328c"><path d={BODY} /></clipPath><radialGradient id="k328s"><stop offset="0" stopColor="#8a3a1a" stopOpacity="0.5" /><stop offset="1" stopColor="#8a3a1a" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#k328b)" />
      <path d="M0 900V330H520L560 360V900Z" fill="#f6e8cf" /><path d="M0 330H530L560 362H0Z" fill="#c9603a" />{[90, 330].map((x) => <g key={x}><path d={`M${x} 760V560a70 70 0 0 1 140 0V760Z`} fill="#2f8fa6" /><path d={`M${x + 70} 490V760M${x} 620H${x + 140}`} stroke="#f6e8cf" strokeWidth={10} /></g>)}
      <path d="M560 900V640H1920V900Z" fill="#e8895a" /><path d="M560 640H1920V664H560Z" fill="#fbe0b8" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${620 + i * 150} 900V760a45 45 0 0 1 90 0V900Z`} fill="#c9603a" opacity={0.6} />)}
      <rect y={900} width={W} height={180} fill="#d98f5c" />{Array.from({length: 14}, (_, i) => <path key={i} d={`M${i * 160 - 60} 1080L${i * 120 + 160} 900`} stroke="#b96d3e" strokeWidth={4} opacity={0.5} />)}
      {[[60, '#23c46b'], [500, '#23a85c']].map(([x, c], i) => <g key={i} transform={`translate(${x} 910)`}>{[-50, -22, 0, 24, 52].map((a, k) => <path key={k} transform={`rotate(${a + wave(t, 1, k * 0.1 + i * 0.3) * 4})`} d="M0 0Q40 -120 0 -240Q-40 -120 0 0Z" fill={k % 2 ? (c as string) : '#157a45'} />)}<path d="M-60 -20H60L46 70H-46Z" fill="#16a9e0" /></g>)}
      <ellipse cx={1230 + sw * 12} cy={985} rx={400} ry={40} fill="url(#k328s)" />
      <path d="M560 60Q1230 -40 1920 90" stroke="#8a4a26" strokeWidth={12} fill="none" />
      <g transform={`translate(1230 14) rotate(${sw})`}>
        <path d="M0 0V400" stroke="#8a4a26" strokeWidth={11} /><path d="M0 0V400" stroke="#d9a066" strokeWidth={5} strokeDasharray="12 9" /><path d="M0 330L-90 440M0 330L90 440" stroke="#8a4a26" strokeWidth={8} />
        <g transform="translate(-60 530)">
          <Leg x={-170} t={t} p={0.25} k={1} /><Leg x={210} t={t} p={0.3} k={3} />
          <g transform={`translate(-292 60) rotate(${wave(t, 4, 0.2) * 14})`}><path d="M0 0Q-60 40 -46 130" stroke="#8b45e8" strokeWidth={16} fill="none" strokeLinecap="round" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M-46 126L${-90 + i * 22} ${200 - Math.abs(i - 2) * 8}`} stroke={RC[i]} strokeWidth={14} strokeLinecap="round" />)}</g>
          <path d={BODY} fill="#ff3d7f" /><g clipPath="url(#k328c)">{Array.from({length: 14}, (_, i) => 13 - i).map((i) => <Fr key={i} y={-262 + i * 34} x0={-330} x1={510} c={RC[i % 6]} t={t} p={i * 0.09} h={50} />)}</g>
          <Leg x={-230} t={t} p={0} k={0} /><Leg x={140} t={t} p={0.05} k={2} />
          <path d="M340 -210Q316 -270 352 -282Q376 -256 370 -220Z" fill="#ff8a1f" /><circle cx={416} cy={-186} r={19} fill="#fff" /><circle cx={422} cy={-184} r={10} fill="#2a0a2a" /><path d="M402 -212Q420 -222 438 -208" stroke="#2a0a2a" strokeWidth={8} fill="none" strokeLinecap="round" /><path d="M448 -142Q470 -136 486 -150" stroke="#2a0a2a" strokeWidth={7} fill="none" strokeLinecap="round" />
          <path d="M-150 -30H100L70 120Q-30 160 -120 120Z" fill="#fff3d0" /><path d="M-150 -30H100L94 0H-144ZM-134 60H82L76 88H-128Z" fill="#8b45e8" />{[-110, -60, -10, 40].map((x, i) => <circle key={x} cx={x} cy={30} r={13} fill={RC[i]} />)}{[-120, -70, -20, 30, 70].map((x, i) => <path key={x} d={`M${x} ${124 + (i === 2 ? 16 : 6)}v26`} stroke={RC[(i + 2) % 6]} strokeWidth={13} strokeLinecap="round" />)}
        </g>
      </g>
      {cf.map(([a, b, c, d], i) => { const p = (b + t) % 1, x = 760 + a * 1080 + wave(t, 1, c) * 46; return <rect key={i} x={-9} y={-5} width={18} height={10} rx={2} fill={RC[i % 6]} transform={`translate(${x} ${-20 + p * 1040}) rotate(${p * 360 * (d > 0.5 ? 3 : -2) + c * 360}) scale(1 ${0.4 + 0.6 * Math.abs(wave(t, 5, d))})`} />; })}<circle cx={-40} cy={-40} r={TAU} />
    </svg>
  );
};
