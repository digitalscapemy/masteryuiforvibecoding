import {H, TAU, useT, W, wave} from '../lib';

const R = 47, SX = R * 1.5, SY = R * Math.sqrt(3);
const hex = (r: number) => 'M' + Array.from({length: 6}, (_, i) => `${(Math.cos((i / 6) * TAU) * r).toFixed(1)} ${(Math.sin((i / 6) * TAU) * r).toFixed(1)}`).join('L') + 'Z';
const HX = hex(R - 3), HI = hex(R - 9);
/** Lajur → julat baris bagi badan (w), kepala (h), kaki (l). */
const cells: {x: number; y: number; k: 'w' | 'h' | 'l' | 'e'; c: number; r: number}[] = [];
const add = (c: number, r0: number, r1: number, k: 'w' | 'h' | 'l' | 'e') => { for (let r = r0; r <= r1; r++) cells.push({x: c * SX, y: (r + (c & 1 ? 0.5 : 0)) * SY, k, c, r}); };
add(-6, 0, 1, 'w'); add(-5, -2, 1, 'w'); add(-4, -2, 2, 'w'); add(-3, -3, 1, 'w'); add(-2, -3, 2, 'w'); add(-1, -3, 1, 'w'); add(0, -3, 2, 'w'); add(1, -3, 1, 'w'); add(2, -2, 2, 'w'); add(3, -3, 0, 'w');
add(-4, 3, 4, 'l'); add(-2, 3, 4, 'l'); add(1, 2, 3, 'l'); add(3, 1, 3, 'l'); add(4, -4, -4, 'w'); add(5, -5, -5, 'w'); add(4, -3, -1, 'h'); add(5, -4, -2, 'h'); add(6, -3, -2, 'h'); add(3, -5, -4, 'h');
const extra = [[-10, -4], [-9, -5], [9, 3], [10, 3], [-11, 3], [10, -5]];
export const K318LedHexSheep: React.FC = () => {
  const t = useT();
  const hue = (x: number, y: number) => { const v = 0.5 + 0.5 * wave(t, 2, -(x + y * 0.6) / 900); return `hsl(${182 + v * 138} 95% ${58 + v * 8}%)`; };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <radialGradient id="k318b" cx="0.4" cy="0.45" r="0.8"><stop offset="0" stopColor="#23204a" /><stop offset="0.6" stopColor="#131230" /><stop offset="1" stopColor="#08081a" /></radialGradient>
        <radialGradient id="k318c"><stop offset="0" stopColor="#25e0ff" stopOpacity="0.5" /><stop offset="1" stopColor="#25e0ff" stopOpacity="0" /></radialGradient><radialGradient id="k318m"><stop offset="0" stopColor="#ff3bd0" stopOpacity="0.5" /><stop offset="1" stopColor="#ff3bd0" stopOpacity="0" /></radialGradient>
        <linearGradient id="k318f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1c1a3c" /><stop offset="1" stopColor="#0a0a1c" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#k318b)" />
      {Array.from({length: 14}, (_, i) => <path key={i} d={`M${i * 148} 0V880`} stroke="#fff" strokeOpacity={0.035} strokeWidth={3} />)}
      <circle cx={700 + wave(t, 2) * 260} cy={420} r={700} fill="url(#k318c)" /><circle cx={760 - wave(t, 2) * 260} cy={480} r={700} fill="url(#k318m)" />
      <rect y={880} width={W} height={200} fill="url(#k318f)" /><rect y={880} width={W} height={5} fill="#6a5bd0" opacity={0.5} />
      <ellipse cx={760} cy={960} rx={680} ry={60} fill="url(#k318c)" opacity={0.6} /><ellipse cx={760 + wave(t, 2) * 200} cy={970} rx={520} ry={50} fill="url(#k318m)" opacity={0.6} />
      <g transform="translate(750 480)">
        {cells.map((c, i) => { const a = c.k === 'h' ? 0.95 : c.k === 'l' ? 0.75 : 1, tw = 0.78 + 0.22 * wave(t, 3, c.c * 0.13 + c.r * 0.21), up = Math.max(0, wave(t, 2, -(c.x - c.y) / 1300)) ** 4; return (
          <g key={i} transform={`translate(${c.x} ${c.y - up * 8})`}><path d={hex(R + 12)} fill={hue(c.x, c.y)} opacity={0.13 * tw} /><path d={HX} fill="#0b0b22" transform="translate(4 7)" opacity={0.7} /><path d={HX} fill={c.k === 'h' ? '#1a1240' : '#e9f7ff'} /><path d={HI} fill={c.k === 'h' ? '#4a1fa8' : hue(c.x, c.y)} opacity={a * tw} /><path d={hex(R - 22)} fill="#fff" opacity={c.k === 'h' ? 0.06 : 0.42 * tw} /></g>); })}
        <g transform={`translate(${5 * SX + 12} ${-2.5 * SY})`}><circle r={13} fill="#fff" /><circle cx={4} r={6} fill="#1a1240" /></g>
        {extra.map(([c, r], i) => <g key={i} transform={`translate(${c * SX} ${(r + (c & 1 ? 0.5 : 0)) * SY})`}><path d={HX} fill="#e9f7ff" opacity={0.25} /><path d={HI} fill={hue(c * SX, r * SY)} opacity={0.4 + 0.4 * wave(t, 3, i / 6)} /></g>)}
      </g>
      <g transform="translate(1640 880)"><rect x={-190} y={-120} width={380} height={26} rx={6} fill="#2b2752" /><path d="M-160 -94V6M160 -94V6" stroke="#2b2752" strokeWidth={14} /><path d="M-70 -120L-50 -210H20L40 -120Z" fill="#3c3670" />{[-46, -20, 0, 22, 46].map((a, i) => <path key={a} transform={`translate(-15 -206) rotate(${a + wave(t, 1, i * 0.1) * 4})`} d="M0 0Q26 -70 0 -150Q-26 -70 0 0Z" fill={i % 2 ? '#2f6f86' : '#245468'} />)}</g>
    </svg>
  );
};
