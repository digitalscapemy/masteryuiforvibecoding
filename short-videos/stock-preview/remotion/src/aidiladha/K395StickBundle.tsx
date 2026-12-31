import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const S = (x: number) => { const v = Math.max(0, Math.min(1, x)); return v * v * (3 - 2 * v); }, r = mulberry32(95), N = 15;
/** Batang kayu gaya cukilan: kontur hitam, garis urat putih. */
const ST = Array.from({length: N}, (_, i) => { const v = (i / (N - 1)) * 2 - 1, z = Math.sqrt(Math.max(0, 1 - v * v * 0.8)); return {v, z: r() * 0.4 + z, L: 640 + r() * 130, w: 21 + r() * 8, a: r(), s: r() > 0.5 ? 1 : -1, k: i, cut: Array.from({length: 13}, () => [r(), r(), r()])}; }).sort((a, b) => a.z - b.z);
export const K395StickBundle: React.FC = () => {
  const t = useT(), u = (t + 0.55) % 1, g = S((u - 0.06) / 0.3) * (1 - S((u - 0.82) / 0.16)), tie = S((u - 0.32) / 0.16) * (1 - S((u - 0.76) / 0.1)), sq = 1 - tie * 0.12 + 0.012 * wave(t, 4) * tie, X = 720, Y = 540;
  const Stick: React.FC<{s: (typeof ST)[0]}> = ({s}) => { const out = 1 - g, fl = wave(t, 1, s.a) * 14 * out, x = s.v * (150 * sq) + s.v * out * 390, y = (s.a - 0.5) * 60 + out * (s.a - 0.5) * 220 + fl, ang = s.v * 5 * (1 - tie * 0.7) + out * (s.a - 0.5) * 74 + s.v * out * 16, h = s.L / 2, w = s.w; return (
    <g transform={`translate(${x} ${y}) rotate(${ang})`}><path d={`M${-w} ${-h}Q${-w * 0.7} ${-h * 0.3} ${-w * 1.08} 0T${-w * 0.92} ${h}Q0 ${h + 15} ${w} ${h}Q${w * 0.8} ${h * 0.3} ${w * 1.06} 0T${w * 0.94} ${-h}Q0 ${-h - 15} ${-w} ${-h}Z`} fill="#17120f" stroke="#17120f" strokeWidth={9} strokeLinejoin="round" /><path d={`M${-w * 0.78} ${-h + 14}Q${-w * 0.5} ${-h * 0.3} ${-w * 0.84} 0T${-w * 0.7} ${h - 14}H${w * 0.16}Q${w * 0.34} ${h * 0.3} ${w * 0.1} 0T${w * 0.2} ${-h + 14}Z`} fill={s.k % 3 ? '#f3e6cb' : '#e9d3a6'} />
      {s.cut.map(([a, b, c], j) => <path key={j} d={`M${-w * 0.7 + b * w * 0.7} ${-h + 30 + a * (s.L - 60)}q${3 + c * 5} ${14 + c * 20} 0 ${34 + c * 44}`} stroke="#17120f" strokeWidth={3 + c * 2.4} fill="none" strokeLinecap="round" />)}{s.cut.slice(0, 7).map(([a, , c], j) => <path key={`w${j}`} d={`M${w * 0.55} ${-h + 40 + a * (s.L - 90)}v${20 + c * 44}`} stroke="#f3e6cb" strokeWidth={3} strokeLinecap="round" />)}{s.a > 0.5 && <g><path d={`M${s.s * w * 0.5} ${-h * 0.35 + 14}L${s.s * (w + 34)} ${-h * 0.35 - 46}l${s.s * 14} 11L${s.s * w * 0.6} ${-h * 0.35 + 44}Z`} fill="#17120f" stroke="#17120f" strokeWidth={5} strokeLinejoin="round" /><circle cx={s.s * (w + 41)} cy={-h * 0.35 - 42} r={6} fill="#f3e6cb" /></g>}
      <ellipse cy={-h} rx={w * 0.92} ry={13} fill="#f3e6cb" stroke="#17120f" strokeWidth={7} /><ellipse cy={-h} rx={w * 0.4} ry={5.5} fill="none" stroke="#17120f" strokeWidth={3.4} /></g>); };
  const wr = 196 * sq, loops = 5;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <rect width={W} height={H} fill="#f3e6cb" />
      {/* latar cukilan: matahari merah dengan potongan jejari */}
      <circle cx={X} cy={Y} r={452} fill="#c8372a" />{Array.from({length: 72}, (_, i) => <path key={i} transform={`translate(${X} ${Y}) rotate(${i * 5 + t * 10})`} d={`M${330 + (i % 2) * 34} -3.4L${446} ${-6}V6L${330 + (i % 2) * 34} 3.4Z`} fill="#f3e6cb" />)}{Array.from({length: 48}, (_, i) => <path key={i} transform={`translate(${X} ${Y}) rotate(${i * 7.5 - t * 22.5})`} d={`M478 0H${524 + (i % 3) * 22}`} stroke="#17120f" strokeWidth={7} strokeLinecap="round" />)}
      {Array.from({length: 46}, (_, i) => <path key={i} d={`M${1330 + (i * 89) % 560} ${70 + (i * 157) % 940}q30 -7 ${50 + (i % 4) * 20} 0`} stroke="#17120f" strokeOpacity={0.13} strokeWidth={4} fill="none" strokeLinecap="round" />)}
      <path d={`M${X - 330} 958Q${X} 918 ${X + 330} 958Q${X} 996 ${X - 330} 958Z`} fill="#17120f" opacity={0.35 + g * 0.6} />
      <g transform={`translate(${X} ${Y}) rotate(${wave(t, 1, 0.2) * 1.2})`}>
        {/* tali di belakang */}
        {tie > 0.01 && Array.from({length: loops}, (_, i) => { const p = S(tie * loops - i), y = -64 + i * 31; return p > 0 && <path key={i} d={`M${wr} ${y - 8}Q0 ${y - 44} ${-wr} ${y}`} pathLength={1} strokeDasharray={`${p} 2`} stroke="#17120f" strokeWidth={30} fill="none" />; })}
        {ST.map((s) => <Stick key={s.k} s={s} />)}
        {Array.from({length: loops}, (_, i) => { const p = S(tie * loops - i), y = -64 + i * 31; return p > 0 && <g key={i}><path d={`M${-wr} ${y}Q0 ${y + 40} ${wr} ${y + 22}`} pathLength={1} strokeDasharray={`${p} 2`} stroke="#17120f" strokeWidth={33} fill="none" strokeLinecap="round" /><path d={`M${-wr} ${y}Q0 ${y + 40} ${wr} ${y + 22}`} pathLength={1} strokeDasharray={`${p} 2`} stroke="#c8372a" strokeWidth={21} fill="none" strokeLinecap="round" /><path d={`M${-wr} ${y - 3}Q0 ${y + 37} ${wr} ${y + 19}`} pathLength={1} strokeDasharray="0.012 0.03" stroke="#f3e6cb" strokeWidth={12} fill="none" opacity={p > 0.98 ? 1 : 0} /></g>; })}
        {/* simpul */}
        <g transform={`translate(20 26) scale(${S(tie * 1.6 - 0.6)}) rotate(${wave(t, 2) * 3})`}>{[1, 0].map((o) => <g key={o} fill="none" stroke={o ? '#17120f' : '#c8372a'} strokeWidth={o ? 34 : 21} strokeLinecap="round" strokeLinejoin="round"><path d="M0 0C-50 -86 -150 -70 -126 -14C-108 22 -40 14 0 0C50 -86 150 -70 126 -14C108 22 40 14 0 0" /><path d={`M-6 4C-30 60 -60 90 ${-90 + wave(t, 2, 0.1) * 8} 150M6 4C30 60 52 96 ${74 + wave(t, 2, 0.3) * 8} 164`} /></g>)}<circle r={27} fill="#c8372a" stroke="#17120f" strokeWidth={8} /></g>
      </g>
      <rect x={24} y={24} width={W - 48} height={H - 48} fill="none" stroke="#17120f" strokeWidth={13} /><circle r={TAU} cx={-20} cy={-20} />
    </svg>
  );
};
