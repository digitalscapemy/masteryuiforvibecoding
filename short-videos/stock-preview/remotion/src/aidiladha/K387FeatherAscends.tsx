import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const r = mulberry32(87), N = 46, dust = Array.from({length: 60}, () => [r(), r(), r(), r()]);
/** Bulu: tangkai melengkung, barb di kedua-dua sisi. */
const barb = Array.from({length: N}, (_, i) => ({u: 0.14 + (i / (N - 1)) * 0.84, j: r(), g: r()}));
export const K387FeatherAscends: React.FC = () => {
  const t = useT(), x = 1180 + wave(t, 1) * 110, y = 500 - wave(t, 1, -0.2) * 120, a = -32 + wave(t, 1, 0.12) * 26, bend = 34 + wave(t, 2, 0.1) * 20;
  const sh = (u: number): [number, number] => [-330 + u * 680, -Math.sin(u * Math.PI * 0.9) * bend * 2.2 + u * u * -30];
  const side = (s: number) => barb.map((b, i) => { const [px, py] = sh(b.u), w = Math.sin(Math.min(1, b.u * 1.12) * Math.PI) ** 0.62 * (s < 0 ? 112 : 78) + 10, sp = b.j > 0.9 ? 13 : 0, fl = wave(t, 2, b.u * 1.2) * 5, ex = px - w * 0.72 - sp, ey = py + s * (w * 0.94) + fl * s, down = b.u < 0.24; return <path key={i} d={`M${px + 11} ${py}Q${px - w * 0.02} ${py + s * w * 0.62} ${ex} ${ey}Q${px - w * 0.36} ${py + s * w * 0.42} ${px - 11} ${py}Z`} fill={down ? '#fffefb' : s < 0 ? `hsl(${44} ${24 + b.g * 14}% ${93 + b.g * 5}%)` : `hsl(${38} ${20 + b.g * 14}% ${86 + b.g * 6}%)`} stroke="#d9cbb0" strokeOpacity={0.5} strokeWidth={1.2} />; });
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="k387b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f3f1ec" /><stop offset="0.5" stopColor="#ebe6db" /><stop offset="1" stopColor="#d6ccba" /></linearGradient><linearGradient id="k387l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fffef6" stopOpacity="0.95" /><stop offset="1" stopColor="#fff6d9" stopOpacity="0.12" /></linearGradient><radialGradient id="k387g"><stop offset="0" stopColor="#fff" stopOpacity="0.95" /><stop offset="1" stopColor="#fff3cf" stopOpacity="0" /></radialGradient><radialGradient id="k387s"><stop offset="0" stopColor="#7a6a4c" stopOpacity="0.4" /><stop offset="1" stopColor="#7a6a4c" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#k387b)" /><path d="M0 890H1920V1080H0Z" fill="#e3dac8" /><path d="M0 886Q960 900 1920 886V896Q960 910 0 896Z" fill="#fff" opacity={0.5} />
      {[[0, 1], [1, 0.6], [2, 0.5]].map(([k, o]) => <path key={k} d={`M${1010 - k * 70 + wave(t, 1, k * 0.3) * 14} -20H${1330 + k * 60}L${1530 + k * 130} 960H${800 - k * 130}Z`} fill="url(#k387l)" opacity={o * (0.55 + 0.12 * wave(t, 2, k * 0.2))} />)}<ellipse cx={1165} cy={950} rx={430} ry={58} fill="#fffdf2" opacity={0.75} />
      <ellipse cx={x} cy={952} rx={210 + (y - 400) * 0.2} ry={22} fill="url(#k387s)" opacity={0.45 + (y - 380) / 520} />
      <g transform={`translate(${x} ${y})`}><circle r={430} fill="url(#k387g)" opacity={0.6} /><g transform={`rotate(${a})`}>
        
        {side(1)}{side(-1)}
        {/* bulu halus di pangkal */}
        {Array.from({length: 26}, (_, i) => { const u = 0.07 + (i / 26) * 0.17, [px, py] = sh(u), s = i % 2 ? 1 : -1, q = wave(t, 2, i * 0.11) * 14; return <path key={i} d={`M${px} ${py}q${-16 + q * 0.4} ${s * 26} ${-44 + q} ${s * (44 + (i * 13) % 34)}`} stroke="#fffdf8" strokeWidth={5} strokeOpacity={0.9} fill="none" strokeLinecap="round" />; })}
        <path d={'M' + Array.from({length: 34}, (_, i) => sh(-0.09 + (i / 33) * 1.08).map((v) => v.toFixed(1)).join(' ')).join('L')} stroke="#c9b48a" strokeWidth={10} fill="none" strokeLinecap="round" /><path d={'M' + Array.from({length: 34}, (_, i) => sh(-0.08 + (i / 33) * 1.06).map((v) => (v - 1.5).toFixed(1)).join(' ')).join('L')} stroke="#fff8e6" strokeWidth={4.5} fill="none" strokeLinecap="round" />
        {barb.filter((b) => b.j > 0.55).map((b, i) => { const [px, py] = sh(b.u), w = Math.sin(Math.min(1, b.u * 1.12) * Math.PI) ** 0.62 * 100; return <path key={i} d={`M${px} ${py}Q${px - w * 0.1} ${py - w * 0.6} ${px - w * 0.7} ${py - w * 0.9}`} stroke="#d9c08a" strokeOpacity={0.45} strokeWidth={2} fill="none" />; })}</g></g>
      {dust.map(([p0, b, c, d], i) => { const p = (t + p0) % 1; return <circle key={i} cx={870 + b * 620 + wave(t, 1, c) * 40} cy={940 - p * 960} r={(1.6 + d * 5) * Math.min(1, Math.sin(p * Math.PI) * 3)} fill={d > 0.6 ? '#f0d79a' : '#fff'} opacity={0.75} />; })}<circle r={TAU} cx={-20} cy={-20} />
    </svg>
  );
};
