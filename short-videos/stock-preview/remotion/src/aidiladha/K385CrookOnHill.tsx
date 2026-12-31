import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const r = mulberry32(85);
/** Sapuan cat minyak: sapuan pendek berarah pada setiap jalur bukit. */
const strokes = (n: number, x0: number, x1: number, f: (x: number) => number, dep: number, cs: string[], len: number, w: number) => Array.from({length: n}, () => { const x = x0 + r() * (x1 - x0), y0 = f(x), y = y0 + r() ** 1.2 * dep, sl = (f(x + 20) - f(x - 20)) / 40, L = len * (0.6 + r() * 0.8); return {d: `M${x.toFixed(0)} ${y.toFixed(0)}q${(L / 2).toFixed(0)} ${(sl * L * 0.5 - 5).toFixed(1)} ${L.toFixed(0)} ${(sl * L).toFixed(1)}`, c: cs[Math.floor(r() * cs.length)], w: w * (0.6 + r() * 0.8), o: 0.55 + r() * 0.4}; });
const far = (x: number) => 600 - 90 * Math.sin(x / 420 + 0.6) - 40 * Math.sin(x / 170), mid = (x: number) => 720 - 100 * Math.sin(x / 520 + 2.4), hill = (x: number) => 1060 - 330 * Math.exp(-(((x - 560) / 520) ** 2)) - 30 * Math.sin(x / 300);
const SKY = Array.from({length: 150}, () => { const x = r() * 2100 - 150, y = r() * 620, k = y / 620; return {d: `M${x.toFixed(0)} ${y.toFixed(0)}q${60} ${(-14 + r() * 20).toFixed(0)} ${(120 + r() * 100).toFixed(0)} ${(r() * 16 - 8).toFixed(0)}`, c: k < 0.35 ? ['#5f9ac2', '#74aecf', '#4f86b4'][Math.floor(r() * 3)] : k < 0.7 ? ['#a9cbd0', '#c9d9c4', '#8fbccc'][Math.floor(r() * 3)] : ['#f3dca0', '#f7c987', '#f0e2b8'][Math.floor(r() * 3)], w: 26 + r() * 22, o: 0.6 + r() * 0.35}; });
const FAR = strokes(90, -80, 1950, far, 170, ['#7a9a7c', '#8fae84', '#6a8a7a', '#a4b87c'], 120, 22), MID = strokes(130, -80, 1950, mid, 330, ['#6f9a4a', '#8bb04e', '#a9bf58', '#5a8642', '#c9c25c'], 110, 24), HILL = strokes(230, -80, 1950, hill, 340, ['#3f7038', '#558a3f', '#6f9f44', '#2f5a34', '#93a848', '#d0a83c'], 90, 24);
const flock = Array.from({length: 15}, () => [r(), r(), r()]);
const Dr: React.FC<{a: typeof SKY}> = ({a}) => <>{a.map((s, i) => <path key={i} d={s.d} stroke={s.c} strokeWidth={s.w} strokeOpacity={s.o} fill="none" strokeLinecap="round" />)}</>;
export const K385CrookOnHill: React.FC = () => {
  const t = useT(), X = 560, Y = hill(560) + 24, sw = wave(t, 2) * 7, g = 0.85 + 0.15 * wave(t, 5);
  const area = (f: (x: number) => number) => 'M-20 1100' + Array.from({length: 50}, (_, i) => `L${i * 40 - 20} ${f(i * 40 - 20).toFixed(1)}`).join('') + 'V1100Z';
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="k385g"><stop offset="0" stopColor="#fff1b8" stopOpacity="0.95" /><stop offset="0.35" stopColor="#ffd166" stopOpacity="0.4" /><stop offset="1" stopColor="#ffd166" stopOpacity="0" /></radialGradient><clipPath id="k385m"><path d={area(mid)} /></clipPath></defs>
      <rect width={W} height={H} fill="#8fbccc" /><g transform={`translate(${wave(t, 1) * 20} 0)`}><Dr a={SKY} /></g>
      {[[0, 170, 1], [1100, 260, 0.8], [1900, 120, 0.9]].map(([x, y, s], i) => <g key={i} transform={`translate(${((x + t * 2700) % 2700) - 380} ${y}) scale(${s})`}>{[[-120, 20, 90], [-40, -20, 110], [60, -30, 120], [140, 14, 96], [10, 30, 140]].map(([a, b, w], k) => <path key={k} d={`M${a} ${b}q${w * 0.5} -30 ${w} 4`} stroke={k > 2 ? '#e6dcc8' : '#fffaf0'} strokeWidth={54} fill="none" strokeLinecap="round" />)}</g>)}
      <path d={area(far)} fill="#7a9a7c" /><Dr a={FAR} /><path d={area(mid)} fill="#7fa04c" /><Dr a={MID} />
      <g clipPath="url(#k385m)">{[0, 1].map((i) => <ellipse key={i} cx={((i * 1350 + t * 2700) % 2700) - 300} cy={860} rx={330} ry={90} fill="#2f5a3c" opacity={0.3} />)}</g>
      {/* kawanan jauh bergerak perlahan */}
      {flock.map(([a, b, c], i) => { const x = 1180 + a * 600 + wave(t, 1, c) * 26, y = 780 + b * 170, s = 0.55 + b * 0.55, bob = wave(t, 4, c) * 2; return <g key={i} transform={`translate(${x} ${y + bob}) scale(${(c > 0.5 ? 1 : -1) * s} ${s})`}><ellipse cx={4} cy={30} rx={44} ry={8} fill="#2f5a34" opacity={0.45} /><path d="M-22 10V32M-8 12V33M12 12V33M24 8V32" stroke="#4a3a30" strokeWidth={7} strokeLinecap="round" /><path d="M-26 0q20 -26 48 -4" stroke="#efe6d2" strokeWidth={36} fill="none" strokeLinecap="round" /><path d="M-22 -8q18 -16 38 -4" stroke="#fffdf6" strokeWidth={17} fill="none" strokeLinecap="round" /><path d={`M42 ${2 + wave(t, 2, c) * 7}l10 9`} stroke="#4a3a30" strokeWidth={19} strokeLinecap="round" /></g>; })}
      <path d={area(hill)} fill="#4f7f3c" /><Dr a={HILL} />
      {/* tongkat gembala tertancap di puncak */}
      <ellipse cx={X + 60} cy={Y + 8} rx={150} ry={17} fill="#24482c" opacity={0.6} />
      <g transform={`translate(${X} ${Y}) rotate(${3 + wave(t, 1) * 0.6})`}>
        <circle cx={96} cy={-420} r={330} fill="url(#k385g)" opacity={g * 0.75} />
        <path d="M0 16C-6 -160 6 -330 0 -470C-4 -600 120 -640 150 -548C164 -496 120 -470 96 -496" stroke="#3a2414" strokeWidth={33} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M-2 10C-8 -160 4 -330 -2 -470C-6 -594 116 -630 146 -548C158 -502 122 -480 100 -500" stroke="#8a5a30" strokeWidth={20} fill="none" strokeLinecap="round" /><path d="M-6 -20C-12 -170 0 -330 -6 -466C-6 -540 40 -584 86 -584" stroke="#d9a860" strokeWidth={7} fill="none" strokeLinecap="round" /><path d="M-15 -120l30 -8M-13 -240l28 -6M-13 -360l26 -5" stroke="#3a2414" strokeWidth={6} strokeLinecap="round" />
        <g transform={`translate(97 -494) rotate(${sw})`}><path d="M0 0V34" stroke="#3a2414" strokeWidth={6} /><path d="M-26 46L0 28L26 46Z" fill="#7a5420" /><rect x={-23} y={46} width={46} height={62} rx={8} fill="#ffe9a0" stroke="#7a5420" strokeWidth={7} /><path d={`M0 ${100}C-12 92 -10 76 0 ${62 - wave(t, 7) * 4}C10 76 12 92 0 100Z`} fill="#ff9a2c" /><rect x={-28} y={106} width={56} height={11} rx={4} fill="#7a5420" /><path d="M-23 76H23" stroke="#7a5420" strokeWidth={4} opacity={0.6} /></g>
        {/* kain diikat, berkibar */}
        <path d={`M4 -300C-60 ${-320 + wave(t, 2, 0.1) * 14} -120 ${-270 + wave(t, 2, -0.1) * 22} -190 ${-306 + wave(t, 2, -0.3) * 30}L-196 ${-250 + wave(t, 2, -0.3) * 30}C-120 ${-214 + wave(t, 2, -0.1) * 22} -60 ${-262 + wave(t, 2, 0.1) * 14} 2 -262Z`} fill="#b8402c" /><path d={`M0 -288C-60 ${-304 + wave(t, 2, 0.1) * 14} -120 ${-256 + wave(t, 2, -0.1) * 22} -186 ${-290 + wave(t, 2, -0.3) * 30}`} stroke="#e8785c" strokeWidth={13} fill="none" strokeLinecap="round" /><rect x={-15} y={-306} width={30} height={48} rx={9} fill="#8a2c1c" />
      </g>
      {Array.from({length: 40}, (_, i) => { const x = 60 + i * 47, y = hill(x) + 30 + (i * 61) % 180; return <path key={i} d={`M${x} ${y}q${wave(t, 2, i * 0.07) * 9} -24 ${12 + wave(t, 2, i * 0.07) * 18} -${44 + (i % 5) * 9}`} stroke={['#c9c25c', '#93b84e', '#e0b84a'][i % 3]} strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.85} />; })}<circle r={TAU} cx={-20} cy={-20} />
    </svg>
  );
};
