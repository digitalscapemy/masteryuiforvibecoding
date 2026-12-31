import {H, TAU, useT, W, wave} from '../lib';

const S = (x: number) => { const v = Math.max(0, Math.min(1, x)); return v * v * (3 - 2 * v); };
/** Titik pilin krim dari bawah ke atas. */
const N = 44, swirl = Array.from({length: N}, (_, i) => { const u = i / (N - 1), a = u * TAU * 3.6 - 0.6, R = 208 * (1 - u * 0.86); return {x: Math.cos(a) * R, z: Math.sin(a), y: -u * 270 + Math.sin(a) * R * 0.2, r: 62 - u * 22}; });
export const K322CupcakeWool: React.FC = () => {
  const t = useT(), u = (t + 0.6) % 1, g = S(u / 0.42) * (1 - S((u - 0.86) / 0.14)), n = g * N, i0 = Math.min(N - 1, Math.floor(n)), tip = swirl[i0], face = S((u - 0.45) / 0.07) * (1 - S((u - 0.8) / 0.06)), away = S((u - 0.42) / 0.1) * (1 - S((u - 0.9) / 0.1));
  const X = 1220, Y = 640, blink = 1 - Math.exp(-(((u - 0.7) / 0.012) ** 2)), nx = X + tip.x * (1 - away) + away * 430, ny = Y + tip.y - 40 - away * 170;
  const sq = 1 + 0.02 * wave(t, 6) * (1 - away);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <radialGradient id="k322b" cx="0.62" cy="0.45" r="0.9"><stop offset="0" stopColor="#ffd9e0" /><stop offset="1" stopColor="#f1a0b3" /></radialGradient>
        <radialGradient id="k322c" cx="0.36" cy="0.28" r="0.8"><stop offset="0" stopColor="#ffffff" /><stop offset="0.6" stopColor="#fdf1e6" /><stop offset="1" stopColor="#dcc0b0" /></radialGradient>
        <linearGradient id="k322w" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7a4128" /><stop offset="0.35" stopColor="#b56a40" /><stop offset="1" stopColor="#5b2c1a" /></linearGradient>
        <radialGradient id="k322f" cx="0.4" cy="0.3" r="0.8"><stop offset="0" stopColor="#a4694a" /><stop offset="1" stopColor="#6a3b27" /></radialGradient>
        <linearGradient id="k322g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#69c7c0" /><stop offset="0.4" stopColor="#b7efe9" /><stop offset="1" stopColor="#3b9a94" /></linearGradient>
        <linearGradient id="k322m" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#9aa4ab" /><stop offset="0.35" stopColor="#ffffff" /><stop offset="1" stopColor="#7b868d" /></linearGradient>
        <radialGradient id="k322s"><stop offset="0" stopColor="#8a3348" stopOpacity="0.55" /><stop offset="1" stopColor="#8a3348" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#k322b)" /><rect y={890} width={W} height={190} fill="#fbe9dc" /><rect y={890} width={W} height={12} fill="#fff" />
      <ellipse cx={X + 20} cy={988} rx={370} ry={48} fill="url(#k322s)" />
      {/* balang gula bintang */}
      <g transform="translate(290 890)"><ellipse cy={18} rx={190} ry={24} fill="url(#k322s)" /><path d="M-130 16V-190Q-130 -220 -100 -220H100Q130 -220 130 -190V16Q130 40 100 40H-100Q-130 40 -130 16Z" fill="#fff" opacity={0.5} /><path d="M-116 16V-90Q0 -120 116 -90V16Q116 28 96 28H-96Q-116 28 -116 16Z" fill="#f7c65b" />{Array.from({length: 34}, (_, i) => <circle key={i} cx={-98 + (i * 47) % 196} cy={-78 + (i * 29) % 92} r={12} fill={['#ff7f94', '#6fcbc4', '#fff', '#f3a83a'][i % 4]} />)}<rect x={-126} y={-262} width={252} height={48} rx={12} fill="#e2607a" /><path d="M-104 -190V0" stroke="#fff" strokeWidth={12} opacity={0.7} strokeLinecap="round" /></g>
      <g transform={`translate(${X} ${Y})`}>
        <path d="M-236 20L-172 330Q0 366 172 330L236 20Z" fill="url(#k322w)" />{Array.from({length: 13}, (_, i) => { const p = -1 + (i + 0.5) / 6.5; return <path key={i} d={`M${p * 232} 28L${p * 170} ${345 - p * p * 14}`} stroke="#3f1c0f" strokeOpacity={0.45} strokeWidth={9} />; })}
        <path d="M-250 20C-262 -40 -170 -80 0 -80C170 -80 262 -40 250 20C240 60 180 44 150 56C110 76 80 48 40 62C0 76 -40 50 -80 62C-120 76 -160 46 -190 56C-220 62 -246 50 -250 20Z" fill="#c9824f" /><path d="M-220 -8C-200 -46 -110 -62 0 -62" stroke="#e6ab78" strokeWidth={16} fill="none" strokeLinecap="round" />
        <g transform={`scale(${sq} ${2 - sq})`}>
          {[...swirl.slice(0, i0 + 1)].map((s, i) => ({...s, i})).sort((a, b) => (Math.floor(a.i / 12.4) - Math.floor(b.i / 12.4)) || a.z - b.z).map((s) => { const k = Math.min(1, n - s.i + 0.15); return <g key={s.i} transform={`translate(${s.x} ${s.y - 46})`}><circle r={s.r * k} fill="url(#k322c)" /><path d={`M${-s.r * 0.5 * k} ${s.r * 0.36 * k}Q0 ${s.r * 0.78 * k} ${s.r * 0.6 * k} ${s.r * 0.26 * k}`} stroke="#d6b5a4" strokeOpacity={0.5} strokeWidth={5} fill="none" strokeLinecap="round" /></g>; })}
          {face > 0.01 && <g transform={`translate(0 ${-92}) scale(${face})`}><path d="M-84 -26Q-176 -42 -174 24Q-110 40 -74 12ZM84 -26Q176 -42 174 24Q110 40 74 12Z" fill="url(#k322f)" transform={`rotate(${wave(t, 3) * 2})`} /><ellipse rx={98} ry={110} fill="url(#k322f)" /><ellipse cx={-36} cy={-12} rx={15} ry={19 * blink} fill="#241009" /><ellipse cx={36} cy={-12} rx={15} ry={19 * blink} fill="#241009" /><circle cx={-31} cy={-20} r={6 * blink} fill="#fff" /><circle cx={41} cy={-20} r={6 * blink} fill="#fff" /><circle cx={-60} cy={24} r={16} fill="#ff8c8c" opacity={0.55} /><circle cx={60} cy={24} r={16} fill="#ff8c8c" opacity={0.55} /><path d="M-18 38Q0 56 18 38" stroke="#ffd3c0" strokeWidth={8} fill="none" strokeLinecap="round" />{[-60, -22, 20, 58].map((x, i) => <circle key={x} cx={x} cy={-98 - (i === 1 || i === 2 ? 18 : 0)} r={38} fill="url(#k322c)" />)}</g>}
        </g>
      </g>
      <g transform={`translate(${nx} ${ny}) rotate(${14 + away * 16 + wave(t, 6) * 3 * (1 - away)})`}><path d="M-16 0L-54 -112H54L16 0L6 -14L0 0L-6 -14Z" fill="url(#k322m)" /><path d="M-60 -106H60L132 -420Q0 -470 -132 -420Z" fill="url(#k322g)" /><path d="M-132 -420Q-60 -520 -30 -560H30Q60 -520 132 -420Q0 -470 -132 -420Z" fill="#58b7b0" /><path d="M-34 -546Q0 -528 34 -546" stroke="#e2607a" strokeWidth={22} fill="none" strokeLinecap="round" /><path d="M-60 -106H60L64 -128H-64Z" fill="#e2607a" /><path d="M-66 -190L-98 -390" stroke="#fff" strokeOpacity={0.7} strokeWidth={14} strokeLinecap="round" /></g>
    </svg>
  );
};
