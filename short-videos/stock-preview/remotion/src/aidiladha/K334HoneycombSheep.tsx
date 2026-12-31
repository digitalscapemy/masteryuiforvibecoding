import {H, TAU, useT, W, wave} from '../lib';

const S = (x: number) => { const v = Math.max(0, Math.min(1, x)); return v * v * (3 - 2 * v); };
/** Bola kertas sarang lebah: helaian separuh bulatan berpusing pada paksi menegak, dari belakang ke hadapan. */
const Ball: React.FC<{rx: number; ry: number; o: number; c: [string, string, string]; n?: number; bump?: number}> = ({rx, ry, o, c, n = 26, bump = 0}) => {
  const seg = Array.from({length: n + 1}, (_, i) => { const a = (-0.5 + i / n) * Math.PI * o; return {x: Math.sin(a), z: Math.cos(a), i}; });
  const edge = (k: number) => 'M0 ' + -ry + Array.from({length: 25}, (_, j) => { const u = (j + 1) / 25, y = -ry * Math.cos(u * Math.PI), b = 1 + bump * Math.abs(Math.sin(u * Math.PI * 6)); return `L${(Math.sin(u * Math.PI) * rx * k * b).toFixed(1)} ${(y * (1 + bump * 0.3)).toFixed(1)}`; }).join('');
  const slab = (a: number, b: number) => edge(a) + edge(b).slice(1).replace(/^0 [-\d.]+/, '').split('L').filter(Boolean).reverse().map((p) => 'L' + p).join('') + 'Z';
  return <g>{seg.slice(0, -1).map((s, i) => { const nx = seg[i + 1]; return <path key={i} d={slab(s.x, nx.x)} fill={i % 2 ? c[0] : c[1]} />; })}{seg.slice(1, -1).map((s) => <path key={s.i} d={edge(s.x)} stroke={c[2]} strokeOpacity={0.45} strokeWidth={2} fill="none" />)}
    {[0.2, 0.35, 0.5, 0.65, 0.8].map((u) => <path key={u} d={seg.slice(0, -1).map((s, i) => { const y = -ry * Math.cos(u * Math.PI), w = Math.sin(u * Math.PI) * rx; return `M${(s.x * w).toFixed(1)} ${y.toFixed(1)}Q${(((s.x + seg[i + 1].x) / 2) * w).toFixed(1)} ${(y + (i % 2 ? 13 : -13)).toFixed(1)} ${(seg[i + 1].x * w).toFixed(1)} ${y.toFixed(1)}`; }).join('')} stroke={c[2]} strokeOpacity={0.5} strokeWidth={2.5} fill="none" />)}</g>;
};
export const K334HoneycombSheep: React.FC = () => {
  const t = useT(), o = (p: number) => 0.42 + 0.58 * (0.5 + 0.5 * Math.cos(TAU * (t - p))) ** 0.45, body = o(0), nod = wave(t, 2) * 4;
  void S;
  const deco = [[250, 330, 100, ['#ffcf5a', '#f7b52e', '#c98412'], 0.15], [520, 210, 74, ['#ff9e8f', '#f27d6d', '#c24f42'], 0.28], [1770, 250, 112, ['#ff9e8f', '#f27d6d', '#c24f42'], 0.2]] as const;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="k334b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#a9dfe0" /><stop offset="1" stopColor="#6fbfc6" /></linearGradient><radialGradient id="k334s"><stop offset="0" stopColor="#1d5a62" stopOpacity="0.5" /><stop offset="1" stopColor="#1d5a62" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#k334b)" /><circle cx={1190} cy={500} r={470} fill="#c9eeec" opacity={0.6} />
      {deco.map(([x, y, r, c, p], i) => <g key={i}><path d={`M${x} 0V${y - r}`} stroke="#fff" strokeWidth={4} /><g transform={`translate(${x} ${y}) rotate(${wave(t, 1, p) * 2})`}><Ball rx={r} ry={r} o={o(p)} c={[...c] as [string, string, string]} n={18} /></g></g>)}
      <rect y={900} width={W} height={180} fill="#fff4e2" /><rect y={900} width={W} height={12} fill="#fff" />{Array.from({length: 25}, (_, i) => <path key={i} d={`M${i * 80} 940a40 40 0 0 0 80 0Z`} fill="#ffd9c4" />)}
      <ellipse cx={1190} cy={940} rx={420 * (0.4 + body * 0.6)} ry={36} fill="url(#k334s)" />
      <g transform="translate(1190 560)">
        {[-130, -70, 80, 140].map((x) => { const k = 0.35 + 0.65 * body; return <g key={x}><path d={`M${x * k - 20} 200H${x * k + 20}V372H${x * k - 20}Z`} fill="#4a5a63" /><path d={`M${x * k + 4} 200H${x * k + 20}V372H${x * k + 4}Z`} fill="#33424a" /></g>; })}
        <g transform={`translate(${-330 * (0.12 + 0.88 * body)} -30) rotate(${wave(t, 3) * 5})`}><Ball rx={62} ry={62} o={body} c={['#ffffff', '#eef3f0', '#a9bcb8']} n={12} bump={0.1} /></g>
        <Ball rx={330} ry={258} o={body} c={['#ffffff', '#eaf1ee', '#9fb6b2']} n={32} bump={0.07} />
        <path d="M0 -258V258" stroke="#c9d6d2" strokeWidth={3} opacity={1 - body * 0.8} />
        <g transform={`translate(${70 + 230 * body} -130) rotate(${nod})`}><path d={`M-40 -50Q-170 -80 -176 14Q-100 42 -34 0Z`} fill="#33424a" transform={`rotate(${wave(t, 2, 0.2) * 7} -40 -30)`} /><ellipse cx={5} cy={8} rx={104} ry={128} fill="#33424a" /><ellipse rx={102} ry={126} fill="#4a5a63" /><path d="M60 -92Q190 -110 186 -20Q110 14 72 -34Z" fill="#5c6e78" transform={`rotate(${-wave(t, 2, 0.2) * 7} 60 -60)`} /><circle cx={-24} cy={-10} r={16} fill="#fff" /><circle cx={44} cy={-10} r={16} fill="#fff" /><circle cx={-20} cy={-8} r={8} fill="#1c262b" /><circle cx={48} cy={-8} r={8} fill="#1c262b" /><path d="M-8 54Q10 72 30 54" stroke="#ffb3a4" strokeWidth={9} fill="none" strokeLinecap="round" /><circle cx={-48} cy={32} r={16} fill="#ff9e8f" opacity={0.6} /><circle cx={70} cy={32} r={16} fill="#ff9e8f" opacity={0.6} /><g transform="translate(6 -112)"><Ball rx={92} ry={56} o={0.3 + body * 0.7} c={['#ffffff', '#eaf1ee', '#9fb6b2']} n={16} bump={0.12} /></g></g>
      </g>
    </svg>
  );
};
