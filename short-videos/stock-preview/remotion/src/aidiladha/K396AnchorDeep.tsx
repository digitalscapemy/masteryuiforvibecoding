import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const LD = '#0a1c2c', AX = 1210, r = mulberry32(96);
/** Jalur arus kaca warna: setiap jalur dipotong kepada kepingan. */
const BN = Array.from({length: 9}, (_, k) => ({y: k * 124 - 30, n: Array.from({length: 9}, () => [0.7 + r() * 0.6, r()])}));
const by = (k: number, x: number, t: number) => k * 124 - 30 + 34 * Math.sin(x / 260 + k * 0.9 - TAU * t) + 14 * Math.sin(x / 130 + k * 1.7 - TAU * t * 2);
const Weed: React.FC<{x: number; h: number; t: number; p: number; c: [string, string]; w: number}> = ({x, h, t, p, c, w}) => { const n = 7, pt = Array.from({length: n + 1}, (_, i) => { const u = i / n; return [x + u * u * 80 + wave(t, 1, p - u * 0.5) * 60 * u, 1010 - u * h, w * (1 - u * 0.75)]; }); return <g>{pt.slice(0, -1).map((q, i) => { const e = pt[i + 1]; return <path key={i} d={`M${q[0] - q[2]} ${q[1]}Q${(q[0] + e[0]) / 2 - q[2] * 1.5} ${(q[1] + e[1]) / 2} ${e[0] - e[2]} ${e[1]}L${e[0] + e[2]} ${e[1]}Q${(q[0] + e[0]) / 2 + q[2] * 1.5} ${(q[1] + e[1]) / 2} ${q[0] + q[2]} ${q[1]}Z`} fill={c[i % 2]} stroke={LD} strokeWidth={8} strokeLinejoin="round" />; })}</g>; };
export const K396AnchorDeep: React.FC = () => {
  const t = useT(), pull = wave(t, 1, 0.1) * 1.4;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="k396l" cx="0.3" cy="0" r="1"><stop offset="0" stopColor="#fff9d6" stopOpacity="0.7" /><stop offset="0.6" stopColor="#bff3ff" stopOpacity="0.12" /><stop offset="1" stopColor="#05203a" stopOpacity="0.4" /></radialGradient><pattern id="k396p" width={60} height={44} patternUnits="userSpaceOnUse"><path d="M4 14q13 -9 26 0t26 0M14 36q10 -7 20 0" stroke="#fff" strokeOpacity={0.13} strokeWidth={4} fill="none" /></pattern></defs>
      <rect width={W} height={H} fill="#0f4a78" />
      {BN.map((b, k) => { let x = -340; return <g key={k}>{b.n.map(([w, q], i) => { const x0 = x + wave(t, 1, k * 0.11 + i * 0.05) * 20, x1 = x + w * 300 + wave(t, 1, k * 0.11 + (i + 1) * 0.05) * 20; x += w * 300; const up = (v: number) => `${v.toFixed(1)} ${by(k, v, t).toFixed(1)}`, dn = (v: number) => `${v.toFixed(1)} ${by(k + 1, v, t).toFixed(1)}`, m = [0, 1, 2, 3, 4, 5, 6].map((j) => x0 + ((x1 - x0) * j) / 6), g = 0.5 + 0.5 * wave(t, 1, q), l = 72 - k * 6.4 + (q - 0.5) * 13 + g * 5; return <path key={i} d={`M${m.map(up).join('L')}L${m.reverse().map(dn).join('L')}Z`} fill={`hsl(${176 + k * 5 + q * 22} ${62 + q * 14}% ${l}%)`} stroke={LD} strokeWidth={8} strokeLinejoin="round" />; })}</g>; })}
      {/* sinar serong */}
      {[0, 1, 2].map((i) => <path key={i} d={`M${260 + i * 210 + wave(t, 1, i * 0.3) * 24} -20h${90 + i * 16}L${760 + i * 250} 1080h-${190}Z`} fill="#fffbd6" opacity={0.13} />)}
      {/* dasar laut */}
      {[[-20, 1100, 962, 330], [310, 1100, 940, 300], [610, 1100, 968, 330], [940, 1100, 930, 320], [1260, 1100, 958, 340], [1600, 1100, 936, 340]].map(([x, , y, w], i) => <path key={i} d={`M${x} 1100V${y}Q${x + w / 2} ${y - 46 + (i % 2) * 26} ${x + w} ${y + (i % 2 ? 26 : -26)}V1100Z`} fill={['#e8b04a', '#d9953a', '#f0c566'][i % 3]} stroke={LD} strokeWidth={10} strokeLinejoin="round" />)}
      <Weed x={180} h={420} t={t} p={0} c={['#3f9a4e', '#6fbf5a']} w={26} /><Weed x={300} h={280} t={t} p={0.15} c={['#8fcf52', '#4faa58']} w={22} /><Weed x={1690} h={460} t={t} p={0.4} c={['#3f9a4e', '#7fc45a']} w={27} /><Weed x={1800} h={300} t={t} p={0.55} c={['#a8d65a', '#4faa58']} w={22} />
      {/* rantai tegang ke atas mengikut arus */}
      {Array.from({length: 13}, (_, i) => { const u = i / 12, y = 330 - u * 420, x = AX + 26 + Math.sin(u * 1.7) * 170 + wave(t, 1, 0.1 - u * 0.2) * 24 * u, a = 18 + u * 14; return <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}>{i % 2 ? <rect x={-7} y={-32} width={14} height={64} rx={7} fill="#c9d6df" stroke={LD} strokeWidth={7} /> : <><rect x={-19} y={-34} width={38} height={68} rx={19} fill="none" stroke={LD} strokeWidth={26} /><rect x={-19} y={-34} width={38} height={68} rx={19} fill="none" stroke="#9fb4c4" strokeWidth={12} /></>}</g>; })}
      {/* sauh: kepingan kaca emas/merah */}
      <g transform={`translate(${AX} 900) rotate(${7 + pull})`} stroke={LD} strokeWidth={11} strokeLinejoin="round"><circle cy={-566} r={48} fill="none" stroke={LD} strokeWidth={44} /><circle cy={-566} r={48} fill="none" stroke="#f3b63e" strokeWidth={24} />
        <path d="M-150 -474H150V-424H-150Z" fill="#e2603c" /><path d="M-60 -474V-424M60 -474V-424" /><circle cx={-164} cy={-449} r={32} fill="#f3d060" /><circle cx={164} cy={-449} r={32} fill="#f3d060" />
        {[-516, -424, -330, -236, -142].map((y, i) => <path key={y} d={`M-30 ${y}H30V${y + (i ? 94 : 42)}H-30Z`} fill={['#f3b63e', '#e89a2c', '#f7cf62', '#e89a2c', '#f3b63e'][i]} />)}
        <path d="M-30 -48H30L44 40L0 84L-44 40Z" fill="#e2603c" /><path d="M-44 40L0 84L-20 100C-150 78 -240 -8 -256 -128L-196 -118C-178 -36 -120 20 -44 40Z" fill="#f3b63e" /><path d="M44 40L0 84L20 100C150 78 240 -8 256 -128L196 -118C178 -36 120 20 44 40Z" fill="#e89a2c" /><path d="M-150 22L-190 66M150 22L190 66" fill="none" /><path d="M-300 -92L-240 -222L-160 -108L-226 -124Z" fill="#e2603c" /><path d="M300 -92L240 -222L160 -108L226 -124Z" fill="#c94a30" /></g>
      <path d={`M${AX - 300} 1100Q${AX - 160} 962 ${AX} 970Q${AX + 170} 966 ${AX + 290} 1100Z`} fill="#f0c566" stroke={LD} strokeWidth={10} />
      {/* ikan */}
      {[[0.05, 330, 1.15, '#ff8a4c', '#ffd25a'], [0.38, 520, 0.85, '#ff6f7a', '#ffe08a'], [0.7, 210, 0.95, '#ffb03a', '#fff0b0'], [0.55, 700, 0.75, '#ff8a4c', '#ffd25a']].map(([p, y, s, a, b], i) => { const q = (t + (p as number)) % 1, x = -170 + q * 2260, yy = (y as number) + wave(t, 2, p as number) * 30, f = wave(t, 6, p as number); return <g key={i} transform={`translate(${x} ${yy}) scale(${s}) rotate(${wave(t, 2, (p as number) + 0.25) * 7})`} stroke={LD} strokeWidth={8} strokeLinejoin="round"><path d={`M-70 0L-134 ${-48 + f * 16}L-116 0L-134 ${48 + f * 16}Z`} fill={b as string} /><path d="M-78 0Q-20 -62 40 -46L30 0L40 46Q-20 62 -78 0Z" fill={a as string} /><path d="M40 -46Q92 -34 104 0Q92 34 40 46L30 0Z" fill={b as string} /><path d="M-20 -46L-4 46" fill="none" /><circle cx={66} cy={-8} r={9} fill={LD} stroke="none" /></g>; })}
      {Array.from({length: 12}, (_, i) => { const p = (t * 2 + i / 12) % 1; return <circle key={i} cx={(i % 2 ? 1010 : 1420) + Math.sin(i * 3) * 60 + wave(t, 2, i * 0.2) * 14 + p * 90} cy={900 - p * 940} r={(9 + (i % 3) * 6) * Math.min(1, p * 6)} fill="#e6fbff" fillOpacity={0.65} stroke={LD} strokeWidth={5} />; })}
      <rect width={W} height={H} fill="url(#k396p)" /><rect width={W} height={H} fill="url(#k396l)" /><rect x={9} y={9} width={W - 18} height={H - 18} fill="none" stroke={LD} strokeWidth={26} />
    </svg>
  );
};
