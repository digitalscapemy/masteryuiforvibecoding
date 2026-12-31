import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const r = mulberry32(15), stars = Array.from({length: 46}, () => ({a: r() * TAU, d: 260 + r() * 1000, s: 9 + r() * 22, p: r()}));
const star = 'M0 -10L2.6 -3.2L9.6 -3L4 1.4L6 8.2L0 4.2L-6 8.2L-4 1.4L-9.6 -3L-2.6 -3.2Z';
const puffs = Array.from({length: 15}, (_, i) => ({a: (i / 15) * TAU, k: r()}));
export const K315SheepNightlight: React.FC = () => {
  const t = useT(), g = 0.78 + 0.22 * wave(t, 2), X = 610, Y = 660;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="k315w" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#26315e" /><stop offset="1" stopColor="#141a3a" /></linearGradient>
        <radialGradient id="k315g"><stop offset="0" stopColor="#ffd48a" stopOpacity="0.95" /><stop offset="0.35" stopColor="#f7a95c" stopOpacity="0.42" /><stop offset="1" stopColor="#8a5a8c" stopOpacity="0" /></radialGradient>
        <radialGradient id="k315l" cx="0.5" cy="0.55" r="0.6"><stop offset="0" stopColor="#fffbe8" /><stop offset="0.6" stopColor="#ffe3a8" /><stop offset="1" stopColor="#f3b56c" /></radialGradient>
        <radialGradient id="k315f" cx="0.6" cy="0.35" r="0.8"><stop offset="0" stopColor="#ffdcb0" /><stop offset="1" stopColor="#c98552" /></radialGradient>
        <linearGradient id="k315t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a5a44" /><stop offset="1" stopColor="#3b2433" /></linearGradient>
        <linearGradient id="k315n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c1433" /><stop offset="1" stopColor="#35467f" /></linearGradient>
        <clipPath id="k315c"><rect width={W} height={868} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#k315w)" />
      {Array.from({length: 13}, (_, i) => <rect key={i} x={i * 160} width={80} height={868} fill="#fff" opacity={0.018} />)}
      {/* bayang bintang di dinding berputar mengelilingi lampu */}
      <g clipPath="url(#k315c)"><circle cx={X} cy={Y} r={1150} fill="url(#k315g)" opacity={g} />
        {stars.map((s, i) => { const a = s.a + t * TAU * (s.d > 620 ? 0 : 0) + t * TAU, x = X + Math.cos(a) * s.d, y = Y + Math.sin(a) * s.d * 0.86; return <path key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(a * 57.3).toFixed(1)}) scale(${(s.s / 10) * (0.8 + s.d / 1400)})`} d={star} fill="#ffe2a0" opacity={(0.3 + 0.25 * wave(t, 3, s.p)) * (1.25 - s.d / 1300)} />; })}
      </g>
      {/* tingkap */}
      <g transform="translate(1390 110)"><rect x={-14} y={-14} width={408} height={468} rx={10} fill="#4b4a72" /><rect width={380} height={440} fill="url(#k315n)" />{Array.from({length: 22}, (_, i) => <circle key={i} cx={(i * 83) % 372 + 5} cy={(i * 57) % 330 + 8} r={1.6 + (i % 3)} fill="#fff" opacity={0.5 + 0.4 * wave(t, 2, i * 0.17)} />)}<path d="M0 440V360Q90 300 190 350T380 330V440Z" fill="#1b2650" /><path d="M190 0V440M0 220H380" stroke="#4b4a72" strokeWidth={13} /></g>
      <path d={`M1330 60C${1340 + wave(t, 1) * 12} 300 ${1300 + wave(t, 1, 0.2) * 18} 520 ${1330 + wave(t, 1, 0.3) * 20} 760H1470C1440 520 1450 260 1480 60Z`} fill="#54507f" /><path d={`M1830 60C${1820 + wave(t, 1, 0.5) * 12} 300 ${1860 + wave(t, 1, 0.6) * 14} 520 ${1840 + wave(t, 1, 0.7) * 18} 760H1720C1740 520 1720 260 1690 60Z`} fill="#4a4675" /><rect x={1300} y={44} width={560} height={16} rx={8} fill="#a98a72" />
      <rect y={868} width={W} height={212} fill="url(#k315t)" /><rect y={868} width={W} height={11} fill="#e0a878" opacity={0.6} /><ellipse cx={X} cy={930} rx={640} ry={60} fill="#ffc67a" opacity={0.34 * g} />
      <ellipse cx={X} cy={934} rx={280} ry={24} fill="#22121c" opacity={0.5} />
      <circle cx={X} cy={Y} r={470} fill="url(#k315g)" opacity={g} />
      <g transform={`translate(${X} ${Y})`}>
        {[-120, -64, 60, 116].map((x) => <path key={x} d={`M${x - 19} 130H${x + 19}L${x + 15} 266Q${x} 280 ${x - 15} 266Z`} fill="url(#k315f)" />)}
        {puffs.map((p, i) => <circle key={i} cx={Math.cos(p.a) * 176} cy={Math.sin(p.a) * 112} r={76 + p.k * 14 + wave(t, 2, p.k * 0.2) * 3} fill="url(#k315l)" stroke="#f0a95e" strokeOpacity={0.3} strokeWidth={3} />)}<ellipse rx={200} ry={136} fill="url(#k315l)" /><ellipse rx={200} ry={136} fill="#fffef2" opacity={0.55 * g} />
        {[[-90, -40], [10, -70], [-30, 40], [90, 10], [-130, 40]].map(([x, y], i) => <path key={i} d={`M${x - 20} ${y}a20 20 0 1 1 24 19`} stroke="#eeb064" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.7} />)}
        <g transform={`translate(212 -112) rotate(${wave(t, 1) * 4})`}><path d="M-52 -20Q-150 -26 -150 40Q-90 52 -40 14Z" fill="url(#k315f)" /><ellipse rx={80} ry={98} fill="url(#k315f)" /><path d="M2 -4Q16 8 30 -4M44 -6Q56 4 66 -6" stroke="#5a2f1c" strokeWidth={7} fill="none" strokeLinecap="round" /><path d="M24 40Q38 52 52 38" stroke="#5a2f1c" strokeWidth={6} fill="none" strokeLinecap="round" /><circle cx={6} cy={26} r={15} fill="#ff9d72" opacity={0.5} />{[-46, -8, 32].map((x, i) => <circle key={x} cx={x} cy={-88 - (i === 1 ? 16 : 0)} r={42} fill="url(#k315l)" />)}</g>
      </g>
      <g transform="translate(1080 868)"><ellipse cx={20} cy={8} rx={190} ry={16} fill="#22121c" opacity={0.4} /><path d="M-130 0V-34H170V0Z" fill="#5a7a9e" /><path d="M-130 -30H164V-6H-130Z" fill="#efe2c8" /><path d="M-100 -34V-62H140V-34Z" fill="#c9675a" /><path d="M-100 -58H134V-40H-100Z" fill="#f6ead2" /></g>
    </svg>
  );
};
