import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const N = 9;
/** Bulu pompom sebagai satu path setiap lapisan warna. */
const fluff = (seed: number, R: number, n: number, inner: number) => { const r = mulberry32(seed); let d = ''; for (let i = 0; i < n; i++) { const a = r() * TAU, l = R * (0.86 + r() * 0.2), b = a + (r() - 0.5) * 0.3; d += `M${(Math.cos(a) * R * inner).toFixed(1)} ${(Math.sin(a) * R * inner).toFixed(1)}L${(Math.cos(b) * l).toFixed(1)} ${(Math.sin(b) * l).toFixed(1)}`; } return d; };
const kinds = [{c: ['#c98a1f', '#e5a835', '#f7c860'], sheep: false}, {c: ['#d3c5ae', '#f1e7d5', '#fffdf6'], sheep: true}, {c: ['#34675e', '#4b8b7e', '#73b0a0'], sheep: false}];
const pom = Array.from({length: N}, (_, i) => { const k = kinds[i % 3], R = k.sheep ? 118 : 78; return {...k, R, l: [fluff(i * 7 + 1, R, 210, 0.3), fluff(i * 7 + 2, R * 0.86, 190, 0.15), fluff(i * 7 + 3, R * 0.62, 130, 0.05)]}; });

export const K304PompomGarland: React.FC = () => {
  const t = useT();
  const at = (u: number) => { const x = -60 + u * 2040, lift = wave(t, 1, u * 1.0) * 16; return [x, 250 + 4 * 190 * u * (1 - u) + lift] as const; };
  const string = 'M' + Array.from({length: 61}, (_, i) => at(i / 60).map((v) => v.toFixed(1)).join(' ')).join('L');
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="k304b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f3d9cf" /><stop offset="1" stopColor="#dba89a" /></linearGradient>
        <radialGradient id="k304s"><stop offset="0" stopColor="#7d3d33" stopOpacity="0.42" /><stop offset="0.6" stopColor="#7d3d33" stopOpacity="0.2" /><stop offset="1" stopColor="#7d3d33" stopOpacity="0" /></radialGradient>
        <radialGradient id="k304h" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#6b5a52" /><stop offset="1" stopColor="#372a26" /></radialGradient>
        <pattern id="k304p" width={120} height={120} patternUnits="userSpaceOnUse"><path d="M60 50v20M50 60h20" stroke="#fff" strokeOpacity={0.35} strokeWidth={5} strokeLinecap="round" /><circle r={4} fill="#fff" opacity={0.3} /><circle cx={120} cy={120} r={4} fill="#fff" opacity={0.3} /><circle cx={120} r={4} fill="#fff" opacity={0.3} /><circle cy={120} r={4} fill="#fff" opacity={0.3} /></pattern>
      </defs>
      <rect width={W} height={H} fill="url(#k304b)" /><rect width={W} height={H} fill="url(#k304p)" />
      <path d="M0 0H1000L260 1080H0Z" fill="#fff" opacity={0.12} />
      <rect y={968} width={W} height={112} fill="#fbeee4" /><rect y={968} width={W} height={10} fill="#c98f80" opacity={0.5} /><rect y={1010} width={W} height={6} fill="#e7cbbd" />
      <path d={string} transform="translate(26 40)" stroke="#7d3d33" strokeOpacity={0.25} strokeWidth={8} fill="none" /><path d={string} stroke="#fff6e8" strokeWidth={8} fill="none" /><path d={string} stroke="#c8a67e" strokeWidth={8} strokeDasharray="6 12" fill="none" />
      {pom.map((p, i) => {
        const u = (i + 0.5) / N, [x, y] = at(u), sw = wave(t, 2, -i * 0.11) * 9, L = p.sheep ? 60 : 34;
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${sw})`}>
            <circle cx={30 + sw} cy={L + p.R + 46} r={p.R * 1.25} fill="url(#k304s)" />
            <path d={`M0 0V${L + 10}`} stroke="#fff6e8" strokeWidth={6} /><circle r={9} fill="#c8a67e" />
            <g transform={`translate(0 ${L + p.R}) rotate(${wave(t, 1, i * 0.2) * 7})`}>
              <circle r={p.R * 0.82} fill={p.c[0]} />{p.l.map((d, j) => <path key={j} d={d} transform={`translate(${-j * 5} ${-j * 7})`} stroke={p.c[j]} strokeWidth={5} strokeLinecap="round" fill="none" />)}
              {p.sheep && <g transform="translate(0 20)">
                <path d="M-46 -34Q-112 -50 -122 -6Q-80 14 -42 -10Z" fill="#4c3b35" transform={`rotate(${wave(t, 2, 0.3 + i * 0.1) * 9} -46 -20)`} /><path d="M46 -34Q112 -50 122 -6Q80 14 42 -10Z" fill="#4c3b35" transform={`rotate(${-wave(t, 2, 0.3 + i * 0.1) * 9} 46 -20)`} />
                <ellipse rx={52} ry={64} fill="url(#k304h)" /><circle cx={-20} cy={-8} r={8.5} fill="#fff" /><circle cx={20} cy={-8} r={8.5} fill="#fff" /><circle cx={-18 + sw * 0.25} cy={-7} r={5} fill="#1c1210" /><circle cx={22 + sw * 0.25} cy={-7} r={5} fill="#1c1210" />
                <path d="M-10 26Q0 36 10 26" stroke="#f0a894" strokeWidth={5} fill="none" strokeLinecap="round" /><circle cx={-32} cy={16} r={9} fill="#e78a78" opacity={0.5} /><circle cx={32} cy={16} r={9} fill="#e78a78" opacity={0.5} />
              </g>}
            </g>
          </g>
        );
      })}
    </svg>
  );
};
