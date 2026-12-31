import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const r = mulberry32(58), leaf = Array.from({length: 190}, () => { const a = r() * TAU, d = Math.sqrt(r()); return {x: Math.cos(a) * d * 225, y: Math.sin(a) * d * 205, r: 22 + r() * 34, k: r()}; }).sort((a, b) => a.k - b.k), rk = Array.from({length: 26}, () => [r() * W, r() * H, 5 + r() * 17, r() * 360]), tuft = Array.from({length: 34}, () => [r() * W, r() * H, 0.6 + r() * 0.8, r()]);
const rip = Array.from({length: 26}, (_, i) => { const y = i * 46 - 30; return `M-40 ${y}` + Array.from({length: 13}, (_, k) => `Q${k * 160 + 40} ${y + (k % 2 ? 26 : -26) + Math.sin(i + k) * 9} ${k * 160 + 120} ${y + Math.sin(i * 0.7 + k) * 10}`).join(''); });
const blob = 'M' + Array.from({length: 40}, (_, i) => { const a = (i / 40) * TAU, q = 1 + 0.07 * Math.sin(a * 7) + 0.05 * Math.sin(a * 11 + 1); return `${(Math.cos(a) * 255 * q).toFixed(1)} ${(Math.sin(a) * 235 * q).toFixed(1)}`; }).join('L') + 'Z';
export const K358AcaciaShadow: React.FC = () => {
  const t = useT(), a = t * TAU + 0.55, L = 270 + 90 * Math.cos(2 * a), sx = Math.cos(a), sy = Math.sin(a), X = 720, Y = 530;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="k358b" cx="0.4" cy="0.45" r="0.9"><stop offset="0" stopColor="#e9a467" /><stop offset="1" stopColor="#c06a3c" /></radialGradient><radialGradient id="k358g"><stop offset="0" stopColor="#ffe3b0" stopOpacity="0.5" /><stop offset="1" stopColor="#ffe3b0" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#k358b)" />{rip.map((d, i) => <g key={i}><path d={d} transform={`translate(${sx * 5} ${sy * 5})`} stroke="#8a4524" strokeOpacity={0.35} strokeWidth={6} fill="none" /><path d={d} transform={`translate(${-sx * 3} ${-sy * 3})`} stroke="#ffd29a" strokeOpacity={0.4} strokeWidth={4} fill="none" /></g>)}
      <circle cx={X - sx * 520} cy={Y - sy * 420} r={800} fill="url(#k358g)" />
      {rk.map(([x, y, s, q], i) => <g key={i} transform={`translate(${x} ${y})`}><ellipse cx={sx * s * 1.1} cy={sy * s * 1.1} rx={s * 1.25} ry={s} fill="#5a2814" opacity={0.45} transform={`rotate(${(a * 180) / Math.PI} ${sx * s * 1.1} ${sy * s * 1.1})`} /><path transform={`rotate(${q}) scale(${s / 10})`} d="M-10 2L-6 -8L5 -10L11 -1L6 8L-5 9Z" fill="#b5785a" /><path transform={`rotate(${q}) scale(${s / 10})`} d="M-6 -8L5 -10L2 -2Z" fill="#e0a784" /></g>)}
      {tuft.map(([x, y, s, p], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d={`M0 0l${sx * 34} ${sy * 34}`} stroke="#5a2814" strokeOpacity={0.4} strokeWidth={9} strokeLinecap="round" />{[0, 1, 2, 3, 4, 5, 6].map((k) => <path key={k} transform={`rotate(${k * 51 + wave(t, 2, p) * 6})`} d="M0 0Q5 -12 0 -26Q-5 -12 0 0Z" fill={k % 2 ? '#9a8a3e' : '#c4ad58'} />)}</g>)}
      {/* bayang batang + kanopi */}
      <path d={`M${X} ${Y}L${X + sx * L} ${Y + sy * L}`} stroke="#5a2412" strokeOpacity={0.6} strokeWidth={34} strokeLinecap="round" /><g transform={`translate(${X + sx * L} ${Y + sy * L}) rotate(${(a * 180) / Math.PI}) scale(${0.95 + L / 1500} 1) rotate(${-(a * 180) / Math.PI})`}><path d={blob} fill="#5a2412" opacity={0.6} />{leaf.filter((_, i) => i % 6 === 0).map((l, i) => <circle key={i} cx={l.x * 1.15} cy={l.y * 1.15} r={l.r * 0.7} fill="#5a2412" opacity={0.25} />)}</g>
      {/* kanopi */}
      <g transform={`translate(${X} ${Y}) rotate(${wave(t, 1) * 1.4})`}><path d={blob} fill="#2f4a22" />{leaf.map((l, i) => { const lit = Math.max(0, Math.min(1, 0.5 - (l.x * sx + l.y * sy) / 420)), g = l.k * 0.55 + lit * 0.45; return <circle key={i} cx={l.x + wave(t, 2, l.k) * 3} cy={l.y + wave(t, 2, l.k + 0.25) * 3} r={l.r} fill={`hsl(${84 - g * 22} ${40 + g * 22}% ${22 + g * 34}%)`} />; })}{leaf.filter((_, i) => i % 3 === 0).map((l, i) => <circle key={i} cx={l.x - sx * 9} cy={l.y - sy * 9} r={l.r * 0.3} fill="#dfe08a" opacity={0.55} />)}</g>
      {/* kawanan kecil berteduh mengikut bayang */}
      {[0, 1, 2, 3, 4, 5].map((i) => { const q = a - 0.12 + (i - 2.5) * 0.02, d = L + 30 + (i % 3 - 1) * 62, x = X + Math.cos(q) * d + Math.cos(q + 1.57) * (i - 2.5) * 46, y = Y + Math.sin(q) * d + Math.sin(q + 1.57) * (i - 2.5) * 46; return <g key={i} transform={`translate(${x} ${y}) rotate(${(a * 180) / Math.PI + 90 + wave(t, 3, i * 0.2) * 14})`}><ellipse rx={15} ry={21} fill="#e9dcc4" /><circle cx={-7} cy={-9} r={9} fill="#fff6e4" /><circle cx={7} cy={-7} r={9} fill="#fff6e4" /><circle cx={0} cy={8} r={11} fill="#fff6e4" /><ellipse cy={-24} rx={6.5} ry={9} fill="#4a3226" /></g>; })}
    </svg>
  );
};
