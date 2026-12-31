import {H, TAU, useT, W, wave} from '../lib';

const N = 24, REP = 3, PW = 840, PH = 540;
const pen = {stroke: '#3a3a42', strokeWidth: 6, fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round'} as const;
/** Lukisan bingkai k: biri-biri melompat pagar. */
const Draw: React.FC<{k: number}> = ({k}) => {
  const u = k / N, x = -120 + u * (PW + 240), jump = Math.max(0, 1 - ((u - 0.5) / 0.23) ** 2), y = 420 - jump * 210, rot = u > 0.27 && u < 0.73 ? (u - 0.5) * 100 : 0, g = jump > 0 ? 1 : 0, st = Math.sin(u * TAU * 5) * 22 * (1 - g), j = (n: number) => Math.sin(k * 7.3 + n) * 1.8;
  return (
    <g>
      <path d={`M20 474Q${PW * 0.3} ${470 + j(1)} ${PW * 0.55} 474T${PW - 20} 472`} {...pen} strokeWidth={5} />{[90, 200, 650, 790].map((a, i) => <path key={a} d={`M${a} 474l${-8 + j(i)} -20M${a + 7} 474l${3 + j(i + 2)} -26M${a + 14} 474l12 -18`} {...pen} strokeWidth={4} stroke="#6b8f5a" />)}
      <g {...pen} stroke="#c0472f" strokeWidth={9}><path d={`M400 474V${338 + j(3)}M500 474V${340 + j(4)}M372 ${384 + j(5)}H528M372 ${430 + j(6)}H528`} /></g>
      <circle cx={PW - 130} cy={110} r={46} {...pen} strokeWidth={5} />{Array.from({length: 10}, (_, i) => { const a = (i / 10) * TAU + k * 0.08; return <path key={i} d={`M${PW - 130 + Math.cos(a) * 60} ${110 + Math.sin(a) * 60}L${PW - 130 + Math.cos(a) * 82} ${110 + Math.sin(a) * 82}`} {...pen} stroke="#d9962f" strokeWidth={5} />; })}
      <g transform={`translate(${x} ${y}) rotate(${rot})`}>
        <path d={g ? 'M-46 34L-84 58M-26 38L-58 70M36 36L74 50M52 28L94 36' : `M-44 34L${-44 + st} 54M-22 38L${-22 - st} 54M28 38L${28 + st} 54M50 34L${50 - st} 54`} {...pen} strokeWidth={9} />
        <path d={`M-70 ${10 + j(1)}C-98 6 -92 -30 -66 -26C-62 -56 -26 -62 -12 -44C4 -64 40 -58 44 -36C70 -40 78 -8 58 4C64 30 36 42 20 32C4 48 -26 46 -34 34C-52 42 -74 30 -70 10Z`} {...pen} fill="#fffdf6" /><path d={`M-40 -14q10 -12 20 0M-6 -6q10 -12 20 0M-30 14q10 -12 20 0M14 16q8 -10 16 0`} {...pen} strokeWidth={4} />
        <path d="M66 -34C76 -58 112 -52 116 -32C118 -14 104 -2 88 -4C72 -6 62 -18 66 -34Z" {...pen} fill="#3a3a42" /><path d={`M68 -36Q44 ${-46 + jump * 10} 40 ${-26 - jump * 26}Q56 -18 70 -26Z`} {...pen} fill="#6b6b75" /><circle cx={97} cy={-34} r={4.5} fill="#fff" />
      </g>
    </g>
  );
};
export const K329FlipbookSheep: React.FC = () => {
  const t = useT(), f = t * N * REP + 11, k = Math.floor(f) % N, q = f % 1, nx = (k + 1) % N;
  // halaman berengsel di tepi kiri: lebar mengikut cos, tepi bebas melengkung naik
  const a = q * Math.PI, c = Math.cos(a), lift = Math.sin(a) * 150, page = `M0 0Q${PW * c * 0.5} ${-lift * 0.7} ${PW * c} ${-lift}V${PH - lift * 0.75}Q${PW * c * 0.5} ${PH - lift * 0.55} 0 ${PH}Z`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="k329w" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8fb0a8" /><stop offset="1" stopColor="#5d827c" /></linearGradient><linearGradient id="k329p" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#d9ccb0" /><stop offset="0.1" stopColor="#fbf5e6" /><stop offset="1" stopColor="#fffcf2" /></linearGradient><linearGradient id="k329q" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#cfc1a2" /><stop offset="0.6" stopColor="#fdf8ea" /><stop offset="1" stopColor="#e9dfc6" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#k329w)" />
      {Array.from({length: 30}, (_, i) => <path key={i} d={`M${i * 70} 0V1080`} stroke="#fff" strokeOpacity={0.07} strokeWidth={2} />)}{Array.from({length: 17}, (_, i) => <path key={i} d={`M0 ${i * 70}H1920`} stroke="#fff" strokeOpacity={0.07} strokeWidth={2} />)}
      <path d="M0 0H700L240 1080H0Z" fill="#fff" opacity={0.08} />
      <clipPath id="k329c"><rect width={PW} height={PH} /></clipPath>
      <g transform="translate(960 300) rotate(-3)">
        <rect x={-PW - 20} y={-14} width={PW} height={PH + 50} rx={14} fill="#1f3a36" opacity={0.4} transform="translate(22 34)" />{Array.from({length: 6}, (_, i) => <rect key={i} x={-PW - i * 2} y={PH - 6 + i * 4.4} width={PW} height={7} fill={i % 2 ? '#efe5cd' : '#cdbf9f'} />)}<rect x={-PW} width={PW} height={PH} fill="url(#k329q)" /><rect x={-120} width={120} height={PH} fill="#bba980" opacity={0.25} />
        <rect x={-30} y={-14} width={PW + 60} height={PH + 60} rx={14} fill="#1f3a36" opacity={0.4} transform="translate(22 34)" />
        {Array.from({length: 9}, (_, i) => <rect key={i} x={-6 + i} y={PH - 6 + i * 4.4} width={PW + 4} height={7} fill={i % 2 ? '#efe5cd' : '#cdbf9f'} />)}{Array.from({length: 9}, (_, i) => <rect key={i} x={PW - 2 + i} y={4 + i * 4.4} width={5} height={PH} fill={i % 2 ? '#efe5cd' : '#cdbf9f'} />)}
        <rect width={PW} height={PH} fill="url(#k329q)" /><g clipPath="url(#k329c)"><Draw k={nx} /></g>
        <rect width={PW * Math.max(0, c)} height={PH} fill="#3a2f1c" opacity={0.16 * Math.sin(a)} />
        <g><path d={page} fill="url(#k329q)" stroke="#bfae88" strokeWidth={2.5} />{c > 0.02 && <g transform={`matrix(${c} ${-lift / PW} 0 1 0 0)`}><g clipPath="url(#k329c)"><Draw k={k} /></g></g>}</g>
        {c < 0 && <path d={`M${PW * c} ${-lift}L${PW * c * 0.9} ${PH - lift * 0.7}`} stroke="#bfae88" strokeWidth={2} />}
        <rect x={-46} y={-16} width={52} height={PH + 56} rx={8} fill="#c0472f" /><rect x={-46} y={-16} width={16} height={PH + 56} rx={8} fill="#e2674c" />{[90, 280, 470].map((y) => <g key={y}><rect x={-34} y={y} width={26} height={10} rx={5} fill="#f1e8d2" /></g>)}
      </g>
      <g transform={`translate(1330 985) rotate(${-4 + wave(t, 1) * 1.5})`}><path d="M-250 -20H210L290 0L210 20H-250Z" fill="#1f3a36" opacity={0.35} transform="translate(12 22)" /><rect x={-250} y={-20} width={460} height={40} fill="#e8b23c" /><rect x={-250} y={-7} width={460} height={14} fill="#f7d070" /><path d="M210 -20L290 0L210 20Z" fill="#f0d5ae" /><path d="M262 -7L290 0L262 7Z" fill="#3a3a42" /><rect x={-290} y={-20} width={40} height={40} rx={8} fill="#e58f8f" /><rect x={-262} y={-21} width={18} height={42} fill="#b9c2c6" /></g>
      <g transform="translate(860 985) rotate(12)"><rect x={-60} y={-34} width={120} height={68} rx={10} fill="#1f3a36" opacity={0.3} transform="translate(8 12)" /><rect x={-60} y={-34} width={120} height={68} rx={10} fill="#fffcf2" /><rect x={-60} y={-34} width={52} height={68} rx={10} fill="#4b7fb5" /></g>
    </svg>
  );
};
