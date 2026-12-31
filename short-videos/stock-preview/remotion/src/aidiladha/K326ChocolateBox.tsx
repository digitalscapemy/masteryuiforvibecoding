import {H, pulse, TAU, useT, W, wave} from '../lib';

const SHAPES = [
  'M-46 14C-62 10 -60 -12 -46 -14C-46 -36 -20 -42 -8 -30C2 -44 26 -40 28 -24C36 -38 58 -34 58 -18C58 0 46 8 38 4C38 16 32 24 24 26V44H10V28H-20V44H-34V26C-42 24 -46 20 -46 14Z',
  'M-56 44V6C-56 -8 -42 -14 -34 -8C-30 -34 -8 -34 -2 -10C10 -14 18 -4 24 -8C30 -20 26 -38 38 -44C50 -48 62 -40 60 -30L48 -26C46 -10 40 4 32 10V44H18V16H-30V44Z',
  'M-58 -40Q-30 -44 -24 -26H24Q30 -44 58 -40Q54 -18 32 -14Q34 18 18 38Q0 50 -18 38Q-34 18 -32 -14Q-54 -18 -58 -40Z',
  'M0 -50L13 -17L48 -16L20 6L30 40L0 20L-30 40L-20 6L-48 -16L-13 -17Z'];
const COL = [['#7a4226', '#4a2312', '#a8653f'], ['#f3e2c6', '#cfae85', '#fffaf0'], ['#4b2415', '#260f07', '#7d4629']];
export const K326ChocolateBox: React.FC = () => {
  const t = useT(), sx = -500 + t * 3400;
  const items = Array.from({length: 15}, (_, i) => ({c: i % 5, r: Math.floor(i / 5), k: (i * 7 + Math.floor(i / 5)) % 4, m: (i * 2 + Math.floor(i / 5)) % 3, i}));
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <radialGradient id="k326b" cx="0.35" cy="0.4" r="0.95"><stop offset="0" stopColor="#6d1530" /><stop offset="1" stopColor="#25060f" /></radialGradient>
        <linearGradient id="k326g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe9b4" /><stop offset="0.5" stopColor="#c9963d" /><stop offset="1" stopColor="#f3cf80" /></linearGradient>
        <linearGradient id="k326x" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a1a10" /><stop offset="1" stopColor="#1d0b06" /></linearGradient>
        <linearGradient id="k326s" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="0.5" stopColor="#fff" stopOpacity="0.55" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
        <radialGradient id="k326w"><stop offset="0.4" stopColor="#000" stopOpacity="0.55" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#k326b)" />
      {Array.from({length: 7}, (_, i) => { const a = wave(t, 1, i * 0.17) * 26; return <path key={i} d={`M${-100 + i * 330} 1080C${100 + i * 330 + a} 800 ${-60 + i * 330 - a} 420 ${200 + i * 330} 0H${330 + i * 330}C${90 + i * 330 - a} 420 ${240 + i * 330 + a} 800 ${40 + i * 330} 1080Z`} fill={i % 2 ? '#a92a4c' : '#12030a'} opacity={0.2} />; })}
      <g transform="translate(620 590) rotate(-8)">
        <rect x={-560} y={-360} width={1140} height={760} rx={26} fill="#000" opacity={0.4} transform="translate(26 44)" />
        <rect x={-560} y={-360} width={1140} height={740} rx={22} fill="url(#k326g)" /><rect x={-546} y={-346} width={1112} height={712} rx={16} fill="#5a1226" /><rect x={-522} y={-322} width={1064} height={664} rx={10} fill="url(#k326x)" />
        {items.map((q) => { const x = -416 + q.c * 213, y = -212 + q.r * 221, up = pulse(t, (q.i * 7 % 15 + 0.5) / 15, 0.04), [m, d, l] = COL[q.m]; return (
          <g key={q.i} transform={`translate(${x} ${y})`}>
            <path d={Array.from({length: 40}, (_, k) => { const a = (k / 40) * TAU, R = k % 2 ? 98 : 88; return `${k ? 'L' : 'M'}${Math.cos(a) * R} ${Math.sin(a) * R}`; }).join('') + 'Z'} fill="#e9c98d" /><circle r={82} fill="#8a5a2c" /><circle r={74} fill="#2b1108" />
            <circle cx={8 + up * 30} cy={12 + up * 46} r={84} fill="url(#k326w)" />
            <g transform={`translate(${-up * 8} ${-up * 52}) scale(${1 + up * 0.22}) rotate(${up * wave(t, 5) * 8})`}>
              <circle cy={6} r={72} fill={d} /><circle r={72} fill={m} /><circle r={62} fill="none" stroke={d} strokeWidth={3} strokeOpacity={0.6} strokeDasharray="4 7" />
              <path d={SHAPES[q.k]} fill={d} transform="translate(2 5)" /><path d={SHAPES[q.k]} fill={l} /><path d={SHAPES[q.k]} fill={m} transform="translate(2 3) scale(0.95)" opacity={0.55} />
              <path d="M-54 -34A64 64 0 0 1 -14 -62" stroke="#fff" strokeOpacity={0.65} strokeWidth={8} fill="none" strokeLinecap="round" />
              <clipPath id={`k326c${q.i}`}><circle r={72} /></clipPath><g clipPath={`url(#k326c${q.i})`}><rect x={sx - 620 - x} y={-120} width={110} height={240} fill="url(#k326s)" transform="skewX(-20)" /></g>
            </g>
          </g>); })}
      </g>
      {/* penutup kotak di kanan atas */}
      <g transform="translate(1660 210) rotate(16)"><rect x={-330} y={-250} width={660} height={440} rx={22} fill="#000" opacity={0.35} transform="translate(20 34)" /><rect x={-330} y={-250} width={660} height={440} rx={22} fill="#7d1733" /><rect x={-312} y={-232} width={624} height={404} rx={14} fill="none" stroke="url(#k326g)" strokeWidth={5} /><rect x={-34} y={-250} width={68} height={440} fill="url(#k326g)" /><rect x={-330} y={-60} width={660} height={60} fill="url(#k326g)" /><path d="M0 -30C-60 -140 -170 -110 -130 -40C-110 -10 -40 -16 0 -30C60 -140 170 -110 130 -40C110 -10 40 -16 0 -30Z" fill="url(#k326g)" stroke="#8a5f1d" strokeWidth={4} /><circle cy={-30} r={24} fill="#ffe9b4" stroke="#8a5f1d" strokeWidth={4} /></g>
      {Array.from({length: 16}, (_, i) => { const p = Math.max(0, wave(t, 2, i * 0.23)); return <path key={i} transform={`translate(${1290 + (i * 137) % 600} ${470 + (i * 211) % 560}) scale(${p * (0.6 + (i % 3) * 0.3)})`} d="M0 -26L4 -4L26 0L4 4L0 26L-4 4L-26 0L-4 -4Z" fill="#ffe3a0" opacity={0.8} />; })}
    </svg>
  );
};
