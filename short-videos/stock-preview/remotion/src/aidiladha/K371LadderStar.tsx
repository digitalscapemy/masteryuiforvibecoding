import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const r = mulberry32(71), st = Array.from({length: 60}, () => [r() * W, r() * 760, r(), r()]), hs = Array.from({length: 70}, () => [r(), r(), r()]);
export const K371LadderStar: React.FC = () => {
  const t = useT(), sx = 760 + wave(t, 1) * 26, sy = 250 + wave(t, 2, 0.1) * 12, bx = 470, by = 880, N = 13, dx = sx - bx - 30, dy = sy + 84 - by, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L;
  const rail = (s: number, u: number) => { const w = 54 - u * 22; return [bx + dx * u + nx * w * s, by + dy * u + ny * w * s] as const; };
  const cur = ((t * 3 * (N + 7)) % (N + 7)) - 3.5;
  const str = 'M0 -118C10 -118 26 -48 40 -38C54 -30 118 -36 120 -24C120 -12 66 18 60 34C56 50 84 108 72 114C60 120 14 82 0 82C-14 82 -60 120 -72 114C-84 108 -56 50 -60 34C-66 18 -120 -12 -120 -24C-118 -36 -54 -30 -40 -38C-26 -48 -10 -118 0 -118Z';
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="k371s" cx="0.4" cy="0.25" r="1"><stop offset="0" stopColor="#4f7fc9" /><stop offset="0.5" stopColor="#2a4a92" /><stop offset="1" stopColor="#141f52" /></radialGradient><radialGradient id="k371g"><stop offset="0" stopColor="#ffe48a" stopOpacity="0.85" /><stop offset="0.4" stopColor="#ffd05a" stopOpacity="0.3" /><stop offset="1" stopColor="#ffd05a" stopOpacity="0" /></radialGradient><linearGradient id="k371h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3f8f7c" /><stop offset="1" stopColor="#174a52" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#k371s)" />
      {/* sapuan berus langit */}
      {Array.from({length: 13}, (_, i) => <path key={i} d={`M${-80} ${60 + i * 62}C400 ${20 + i * 62 + wave(t, 1, i * 0.08) * 20} 900 ${120 + i * 58} 1400 ${50 + i * 64}S1900 ${90 + i * 60} 2000 ${60 + i * 62}`} stroke={i % 2 ? '#8fb4ee' : '#1b2f70'} strokeOpacity={0.13} strokeWidth={30} fill="none" strokeLinecap="round" />)}
      {st.map(([x, y, s, p], i) => <path key={i} transform={`translate(${x} ${y}) scale(${(0.3 + s * 0.6) * (0.8 + 0.25 * wave(t, 2, p))}) rotate(${p * 60})`} d="M0 -20Q3 -3 20 0Q3 3 0 20Q-3 3 -20 0Q-3 -3 0 -20Z" fill={s > 0.7 ? '#ffe9a8' : '#dbe8ff'} opacity={0.85} />)}
      <circle cx={sx} cy={sy} r={430} fill="url(#k371g)" opacity={0.85 + 0.12 * wave(t, 3)} />
      <path d="M0 800C300 720 700 760 1000 830S1600 800 1920 760V1080H0Z" fill="#235f66" /><path d="M0 930C200 820 420 830 620 880S1400 980 1920 880V1080H0Z" fill="url(#k371h)" />{hs.map(([a, b, c], i) => { const x = a * W, y = 890 + 30 * Math.sin(a * 5) + b * 160; return <path key={i} d={`M${x} ${y}q${wave(t, 2, c) * 8} -16 ${8 + wave(t, 2, c) * 14} -${26 + c * 22}`} stroke={c > 0.5 ? '#7fc7a0' : '#2f7a70'} strokeWidth={6} strokeLinecap="round" fill="none" />; })}
      {/* rumah kecil dan pokok */}
      <g transform="translate(1480 860)"><path d="M-70 24V-50L0 -104L70 -50V24Z" fill="#e9d3b0" /><path d="M-88 -42L0 -112L88 -42" stroke="#b8503c" strokeWidth={20} fill="none" strokeLinecap="round" strokeLinejoin="round" /><rect x={-20} y={-30} width={40} height={54} rx={18} fill="#ffd05a" /><path d="M96 26V-30" stroke="#5a3a2a" strokeWidth={12} /><circle cx={98} cy={-64} r={46} fill="#2f7a5c" /><circle cx={84} cy={-78} r={24} fill="#4f9a72" /></g>
      {/* tangga */}
      <g><path d={`M${rail(-1, 0).join(' ')}L${rail(-1, 1).join(' ')}M${rail(1, 0).join(' ')}L${rail(1, 1).join(' ')}`} stroke="#5a3420" strokeWidth={24} strokeLinecap="round" transform="translate(6 6)" opacity={0.5} />
        {Array.from({length: N}, (_, i) => { const u = (i + 0.7) / (N + 0.6), a = rail(-1.12, u), b = rail(1.12, u), g = Math.exp(-(((cur - i - 0.5) / 1.3) ** 2)); return <g key={i}><path d={`M${a.join(' ')}L${b.join(' ')}`} stroke="#8a5630" strokeWidth={19 - u * 6} strokeLinecap="round" /><path d={`M${a.join(' ')}L${b.join(' ')}`} stroke="#ffe48a" strokeOpacity={0.25 + g * 0.75} strokeWidth={9 - u * 3} strokeLinecap="round" transform="translate(0 -3)" />{g > 0.1 && <circle cx={(a[0] + b[0]) / 2} cy={(a[1] + b[1]) / 2 - 10} r={70 * g} fill="url(#k371g)" />}</g>; })}
        {[-1, 1].map((s) => <g key={s}><path d={`M${rail(s, 0).join(' ')}L${rail(s, 1).join(' ')}`} stroke="#b87a44" strokeWidth={20} strokeLinecap="round" /><path d={`M${rail(s, 0.01).join(' ')}L${rail(s, 0.99).join(' ')}`} stroke="#f0bd7c" strokeWidth={6} strokeLinecap="round" transform="translate(-5 0)" /></g>)}</g>
      {/* bintang besar */}
      <g transform={`translate(${sx} ${sy}) rotate(${wave(t, 1, 0.05) * 5}) scale(${1.18 + 0.03 * wave(t, 3)})`}><path d={str} fill="#d98a1e" transform="translate(5 9)" /><path d={str} fill="#ffd05a" /><path d="M0 -92C8 -80 20 -34 34 -22C20 -16 -30 -20 -44 -22C-28 -34 -10 -70 0 -92Z" fill="#fff0b0" opacity={0.85} /><path d="M-60 34C-40 60 -20 70 0 70C20 70 46 60 60 34C40 62 -40 62 -60 34Z" fill="#f0a830" opacity={0.7} /></g>
      {[[430, 930], [560, 950], [350, 960]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><path d="M0 0V-30" stroke="#2f7a5c" strokeWidth={5} />{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Math.cos(a / 57.3) * 10} cy={-34 + Math.sin(a / 57.3) * 10} r={8} fill={i % 2 ? '#ff9f8a' : '#fff'} />)}<circle cy={-34} r={6} fill="#ffd05a" /></g>)}
      {Array.from({length: 14}, (_, i) => { const p = (t + i / 14) % 1; return <circle key={i} cx={sx + Math.sin(i * 7) * 150 * (0.4 + p)} cy={sy + 60 + p * 480} r={(2 + (i % 3) * 2) * Math.sin(p * Math.PI)} fill="#ffe9a8" />; })}<circle r={TAU} cx={-20} cy={-20} />
    </svg>
  );
};
