import {H, TAU, useT, W, wave} from '../lib';

const S = (x: number) => { const v = Math.max(0, Math.min(1, x)); return v * v * (3 - 2 * v); };
const VX = 960, VY = 330;
/** Titik lorong: s sisi (-1..1), d jauh (1 dekat .. ) */
const P = (s: number, d: number) => [VX + (s * 760) / d, VY + 760 / d, 1 / d] as const;
const PINS = [[0, 2.1, 0], [-0.24, 2.35, -1], [0.24, 2.35, 1], [-0.48, 2.65, -1], [0, 2.65, 0.4], [0.48, 2.65, 1], [-0.72, 3, -1], [-0.24, 3, -0.5], [0.24, 3, 0.6], [0.72, 3, 1]] as const;
const Pin: React.FC<{bl: number}> = ({bl}) => (
  <g><path d="M-62 0C-104 -96 -92 -190 -46 -250C-34 -270 -40 -286 -46 -306C-56 -372 56 -372 46 -306C40 -286 34 -270 46 -250C92 -190 104 -96 62 0Z" fill="url(#k323p)" />
    {[[-52, -150], [-20, -170], [20, -168], [52, -148], [-62, -106], [62, -104], [-30, -120], [26, -122], [0, -92], [-48, -66], [46, -66]].map(([x, y], i) => <path key={i} d={`M${x - 13} ${y}a13 13 0 1 1 15 13`} stroke="#c9b99b" strokeWidth={6} fill="none" strokeLinecap="round" />)}
    <path d="M-52 -256Q0 -236 52 -256L48 -272Q0 -254 -48 -272Z" fill="#e2503c" /><circle cy={-238} r={11} fill="#f5bd3e" />
    <path d="M-34 -322Q-82 -330 -80 -298Q-54 -290 -32 -304ZM34 -322Q82 -330 80 -298Q54 -290 32 -304Z" fill="#3a2c2a" /><ellipse cy={-306} rx={35} ry={38} fill="#3a2c2a" /><ellipse cx={-13} cy={-312} rx={6} ry={7 * bl} fill="#fff" /><ellipse cx={13} cy={-312} rx={6} ry={7 * bl} fill="#fff" /><path d="M-8 -288Q0 -282 8 -288" stroke="#ff9d8a" strokeWidth={4} fill="none" strokeLinecap="round" /><circle cx={-18} cy={-344} r={16} fill="#fff" /><circle cx={2} cy={-350} r={18} fill="#fff" /><circle cx={21} cy={-343} r={15} fill="#fff" />
  </g>);
export const K323BowlingSheep: React.FC = () => {
  const t = useT(), roll = S((t - 0.12) / 0.3), d = 1.02 / (1 - Math.min(1, (t - 0.1) / 0.32) * 0.61), show = t > 0.1 && t < 0.52, dd = t < 0.42 ? d : 2.615 + (t - 0.42) * 22, hit = 0.372;
  void roll; const [bx, by, bk] = P(Math.sin(Math.max(0, t - 0.1) * 6) * 0.12 * (1 - Math.min(1, t / 0.4)), Math.max(1, dd)), ang = (t - 0.1) * 2600;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="k323w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1f4fa3" /><stop offset="1" stopColor="#3f86da" /></linearGradient><linearGradient id="k323l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c98a4c" /><stop offset="1" stopColor="#f2c68a" /></linearGradient>
        <linearGradient id="k323p" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#e6dccb" /><stop offset="0.3" stopColor="#ffffff" /><stop offset="0.7" stopColor="#f6eee0" /><stop offset="1" stopColor="#bcae97" /></linearGradient><radialGradient id="k323b" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#ff9d7a" /><stop offset="0.5" stopColor="#e2503c" /><stop offset="1" stopColor="#8a1f1c" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#k323w)" />
      {Array.from({length: 16}, (_, i) => <path key={i} transform={`translate(${VX} ${VY + 60}) rotate(${i * 22.5 + t * 22.5})`} d="M-60 -1500L0 0L60 -1500Z" fill="#fff" opacity={0.06} />)}
      <path d={`M0 ${VY + 175}H1920V1080H0Z`} fill="#17305f" />
      <path d={`M${P(-1.12, 3.4)[0]} ${P(0, 3.4)[1]}H${P(1.12, 3.4)[0]}L${P(1.2, 0.95)[0]} 1130H${P(-1.2, 0.95)[0]}Z`} fill="#0d1f42" />
      <path d={`M${P(-0.95, 3.4)[0]} ${P(0, 3.4)[1]}H${P(0.95, 3.4)[0]}L${P(0.95, 0.95)[0]} 1130H${P(-0.95, 0.95)[0]}Z`} fill="url(#k323l)" />
      {Array.from({length: 13}, (_, i) => { const s = -0.95 + (i / 12) * 1.9; return <path key={i} d={`M${P(s, 3.4)[0]} ${P(0, 3.4)[1]}L${P(s, 0.95)[0]} 1130`} stroke="#8a5525" strokeOpacity={0.4} strokeWidth={3} />; })}
      {[-0.5, -0.25, 0, 0.25, 0.5].map((s) => { const [x, y, k] = P(s, 1.75 + Math.abs(s) * 0.8); return <path key={s} d={`M${x} ${y - 70 * k}L${x + 30 * k} ${y}H${x - 30 * k}Z`} fill="#e2503c" />; })}
      <path d={`M${P(-0.5, 3.4)[0]} ${P(0, 3.4)[1]}H${P(-0.2, 3.4)[0]}L${P(-0.1, 0.95)[0]} 1130H${P(-0.7, 0.95)[0]}Z`} fill="#fff" opacity={0.12} />
      <path d={`M${P(-1.3, 3.4)[0]} ${P(0, 3.4)[1]}V210Q${VX} 150 ${P(1.3, 3.4)[0]} 210V${P(0, 3.4)[1]}Z`} fill="#102a58" stroke="#f5bd3e" strokeWidth={14} />
      {Array.from({length: 11}, (_, i) => <circle key={i} cx={VX - 280 + i * 56} cy={193 - Math.sin((i / 10) * Math.PI) * 24} r={8} fill="#fff3b0" opacity={0.4 + 0.6 * (0.5 + 0.5 * wave(t, 10, i * 0.2))} />)}
      {[...PINS].map((p, i) => ({p, i})).sort((a, b) => b.p[1] - a.p[1]).map(({p, i}) => {
        const [x, y, k] = P(p[0], p[1]), h = hit + (p[1] - 2.1) * 0.02 + i * 0.002, f = Math.min(1, Math.max(0, (t - h) / 0.09)), back = S((t - 0.68 - i * 0.018) / 0.1), dir = p[2] || 0.5, fall = f * (1 - back), air = Math.sin(f * Math.PI) * (t < 0.6 ? 1 : 0), bounce = back > 0 && back < 1 ? Math.sin(back * Math.PI) : 0, idle = wave(t, 4, i * 0.1) * 1.3 * (1 - fall);
        return <g key={i}><ellipse cx={x + fall * dir * 170 * k} cy={y + 4} rx={(86 + fall * 90) * k} ry={16 * k} fill="#5b3312" opacity={0.4} /><g transform={`translate(${x + fall * dir * 90 * k} ${y - air * 230 * k - bounce * 90 * k - fall * 40 * k}) scale(${k}) rotate(${fall * dir * 90 + air * dir * 40 + idle})`}><Pin bl={fall > 0.3 ? 0.25 : 1} /></g></g>; })}
      {show && dd < 6 && <g opacity={Math.min(1, (t - 0.1) * 60, (0.52 - t) * 20)}><ellipse cx={bx} cy={by + 4} rx={128 * bk} ry={24 * bk} fill="#5b3312" opacity={0.5} /><g transform={`translate(${bx} ${by - 112 * bk}) scale(${bk})`}><circle r={118} fill="url(#k323b)" /><g transform={`rotate(${ang})`}><circle cx={-22} cy={-52} r={13} fill="#4a0f10" /><circle cx={16} cy={-58} r={13} fill="#4a0f10" /><circle cy={-22} r={15} fill="#4a0f10" /></g><ellipse cx={-42} cy={-56} rx={26} ry={15} fill="#fff" opacity={0.7} transform="rotate(-36 -42 -56)" /></g></g>}
      {Array.from({length: 14}, (_, i) => { const p = Math.max(0, Math.min(1, (t - hit) / 0.18)), a = (i / 14) * TAU; return p > 0 && p < 1 ? <path key={i} transform={`translate(${VX + Math.cos(a) * p * 420} ${470 + Math.sin(a) * p * 250}) scale(${Math.sin(p * Math.PI) * 1.5}) rotate(${p * 180})`} d="M0 -18L5 -5L18 0L5 5L0 18L-5 5L-18 0L-5 -5Z" fill={i % 2 ? '#fff' : '#f5bd3e'} /> : null; })}
    </svg>
  );
};
