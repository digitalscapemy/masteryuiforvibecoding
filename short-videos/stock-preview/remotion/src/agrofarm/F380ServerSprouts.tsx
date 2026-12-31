import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kolaj kertas surreal: rak pelayan dengan tunas tumbuh keluar dari slot, LED berkelip, kepingan foto berhalftone koyak. */
const r0 = mulberry32(380);
const torn = (x: number, y: number, w: number, h: number, seed: number, j = 9) => { const r = mulberry32(seed), p: string[] = [], n = 26; for (let i = 0; i <= n; i++) p.push(`${x + (w * i) / n} ${y + (r() - 0.5) * j}`); for (let i = 1; i <= n; i++) p.push(`${x + w + (r() - 0.5) * j} ${y + (h * i) / n}`); for (let i = 1; i <= n; i++) p.push(`${x + w - (w * i) / n} ${y + h + (r() - 0.5) * j}`); for (let i = 1; i < n; i++) p.push(`${x + (r() - 0.5) * j} ${y + h - (h * i) / n}`); return `M${p.join('L')}Z`; };
const Cut: React.FC<{d: string; f: string; sh?: number}> = ({d, f, sh = 12}) => <g><path d={d} fill="#2a0f0c" opacity={0.3} transform={`translate(${sh * 0.8} ${sh * 1.2})`} /><path d={d} fill="#fbf4e6" stroke="#fbf4e6" strokeWidth={9} strokeLinejoin="round" /><path d={d} fill={f} /></g>;
const LX = 560, RW = 520, SY = 130, SH = 104, NS = 8;
const SPR = [{s: 0, x: 0.2, k: 1, l: 190}, {s: 0, x: 0.55, k: 0, l: 150}, {s: 0, x: 0.84, k: 2, l: 230}, {s: 1, x: 0.98, k: 1, l: 200}, {s: 2, x: 0.02, k: 0, l: 190}, {s: 3, x: 0.99, k: 2, l: 210}, {s: 4, x: 0.02, k: 2, l: 230}, {s: 5, x: 0.98, k: 0, l: 230}, {s: 6, x: 0.03, k: 1, l: 170}, {s: 7, x: 0.97, k: 1, l: 190}];
const GRAIN = Array.from({length: 600}, () => ({x: r0() * W, y: r0() * H, r: 0.7 + r0() * 1.6, l: r0() > 0.5}));
const leafs = (k: number) => k === 0 ? ['#2f7d4f', '#8fd06a'] : k === 1 ? ['#3f8f3a', '#c4e05c'] : ['#1f6f5c', '#6fc79a'];

export const F380ServerSprouts: React.FC = () => {
  const t = useT();
  const sprout = (q: typeof SPR[0], i: number) => {
    const g = 0.5 - 0.5 * Math.cos(TAU * (t + i * 0.13)), gr = 0.42 + 0.58 * g, side = q.s === 0 ? 0 : q.x > 0.5 ? 1 : -1, x = LX + RW * q.x, y = SY + q.s * SH + (q.s === 0 ? 4 : 52), l = q.l * gr, tx = side * l * 0.75, ty = -l * (side ? 0.62 : 1), mx = side * l * 0.65, my = side ? -l * 0.05 : -l * 0.5, [a, b] = leafs(q.k);
    const at = (u: number) => [2 * u * (1 - u) * mx + u * u * tx, 2 * u * (1 - u) * my + u * u * ty];
    return (
      <g key={i} transform={`translate(${x} ${y}) rotate(${wave(t, 2, i * 0.17) * 2})`}>
        <path d={`M8 12Q${mx + 8} ${my + 12} ${tx + 8} ${ty + 12}`} stroke="#2a0f0c" strokeWidth={13} opacity={0.22} fill="none" strokeLinecap="round" /><path d={`M0 0Q${mx} ${my} ${tx} ${ty}`} stroke="#fbf4e6" strokeWidth={19} fill="none" strokeLinecap="round" /><path d={`M0 0Q${mx} ${my} ${tx} ${ty}`} stroke={a} strokeWidth={11} fill="none" strokeLinecap="round" />
        {[0.42, 0.62, 0.82, 1].map((u, k) => { const [px, py] = at(u), s = (0.5 + 0.5 * g) * (1.02 - k * 0.1), top = k === 3; return <g key={k}>{(top ? [-32, 32] : [k % 2 ? 66 : -66]).map((r) => <g key={r} transform={`translate(${px} ${py}) rotate(${r + side * 20 + wave(t, 1, k * 0.2 + i * 0.1) * 5}) scale(${s})`}><path d="M7 10C-36 -30 -28 -86 7 -110C42 -86 46 -30 7 10Z" fill="#2a0f0c" opacity={0.22} /><path d="M0 0C-42 -34 -36 -94 0 -122C36 -94 42 -34 0 0Z" fill={a} stroke="#fbf4e6" strokeWidth={6} /><path d="M0 -4C30 -36 28 -88 0 -112Z" fill={b} /><path d="M0 -4V-104M0 -36L-16 -52M0 -62L-16 -78" stroke="#fbf4e6" strokeWidth={2.6} opacity={0.75} /></g>)}</g>; })}
      </g>
    );
  };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <pattern id="dt" width={16} height={16} patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><circle cx={8} cy={8} r={4.4} fill="#8f2417" /></pattern><pattern id="dg" width={11} height={11} patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><circle cx={5.5} cy={5.5} r={3} fill="#1f2328" opacity={0.5} /></pattern>
        <linearGradient id="mt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#d9dbd6" /><stop offset="0.5" stopColor="#a9ada9" /><stop offset="1" stopColor="#787e7f" /></linearGradient>
        <linearGradient id="sl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a5055" /><stop offset="1" stopColor="#2b3035" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="#d8452f" />
      <path d="M0 0H760L420 1080H0Z" fill="url(#dt)" opacity={0.4} />
      <Cut d={torn(1240, -40, 760, 700, 4, 14)} f="#e9b949" /><g opacity={0.5}>{Array.from({length: 14}, (_, i) => <path key={i} d={`M1262 ${20 + i * 46}H1920`} stroke="#c8902a" strokeWidth={3} />)}</g>
      {/* bulatan matahari kertas berputar jejari */}
      <g transform={`translate(820 420)`}><circle cx={10} cy={16} r={400} fill="#2a0f0c" opacity={0.22} /><circle r={404} fill="#fbf4e6" /><circle r={390} fill="#f2d9b8" /><g transform={`rotate(${t * 30})`}>{Array.from({length: 12}, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M0 0L-52 -386A390 390 0 0 1 52 -386Z" fill="#eec08f" opacity={0.8} />)}</g></g>
      {/* tanah koyak bawah */}
      <Cut d={torn(-40, 950, 2040, 220, 9, 26)} f="#4a2a1f" sh={-8} /><rect x={0} y={970} width={W} height={110} fill="url(#dg)" />
      {/* akar kabel */}
      {[0, 1, 2, 3, 4, 5].map((i) => <g key={i}><path d={`M${LX + 50 + i * 84} 970C${LX + 40 + i * 84} 1020 ${LX - 120 + i * 150} 1000 ${LX - 170 + i * 172} 1090`} stroke="#fbf4e6" strokeWidth={15} fill="none" /><path d={`M${LX + 50 + i * 84} 970C${LX + 40 + i * 84} 1020 ${LX - 120 + i * 150} 1000 ${LX - 170 + i * 172} 1090`} stroke={['#2f7d4f', '#e9b949', '#3a6ea5'][i % 3]} strokeWidth={9} fill="none" strokeDasharray="34 8" strokeDashoffset={-t * 42 * 8} /></g>)}
      {/* rak */}
      <Cut d={torn(LX - 26, SY - 26, RW + 52, NS * SH + 46, 21, 5)} f="url(#mt)" sh={18} /><path d={`M${LX - 20} ${SY - 20}h${RW + 40}v${NS * SH + 34}h${-RW - 40}z`} fill="url(#dg)" opacity={0.35} />
      {Array.from({length: NS}, (_, s) => {
        const y = SY + s * SH;
        return <g key={s}><rect x={LX} y={y} width={RW} height={SH - 14} rx={5} fill="url(#sl)" /><rect x={LX} y={y} width={RW} height={5} fill="#8b9296" /><path d={`M${LX + 6} ${y + 10}V${y + SH - 24}M${LX + RW - 6} ${y + 10}V${y + SH - 24}`} stroke="#c9cdc9" strokeWidth={7} strokeDasharray="8 10" />
          {s % 3 === 1 ? Array.from({length: 7}, (_, k) => <g key={k}><rect x={LX + 30 + k * 44} y={y + 16} width={36} height={58} rx={3} fill="#5c6469" /><path d={`M${LX + 36 + k * 44} ${y + 26}h24M${LX + 36 + k * 44} ${y + 34}h24M${LX + 36 + k * 44} ${y + 42}h24`} stroke="#2b3035" strokeWidth={4} /><circle cx={LX + 48 + k * 44} cy={y + 62} r={4} fill="#9be15d" opacity={wave(t, 4 + (k % 3), k * 0.23) > 0 ? 1 : 0.25} /></g>) : <><path d={Array.from({length: 24}, (_, k) => `M${LX + 34 + k * 12.5} ${y + 20}v50`).join('')} stroke="#171b1e" strokeWidth={6} strokeLinecap="round" /></>}
          {Array.from({length: 8}, (_, k) => <circle key={k} cx={LX + 372 + (k % 4) * 28} cy={y + 30 + Math.floor(k / 4) * 30} r={7} fill={['#9be15d', '#ffd23f', '#9be15d', '#5fd0ff'][k % 4]} opacity={0.25 + 0.75 * (wave(t, 3 + ((k * 3 + s) % 5), k * 0.31 + s * 0.17) > -0.1 ? 1 : 0)} />)}
        </g>;
      })}
      {SPR.map(sprout)}
      {/* rama-rama kertas */}
      {[[1420, 420, 0.1], [330, 330, 0.6]].map(([x, y, p], i) => { const f = 0.35 + 0.65 * Math.abs(wave(t, 8, p)); return <g key={i} transform={`translate(${x + wave(t, 1, p) * 70} ${y + wave(t, 2, p) * 34}) rotate(${wave(t, 1, p) * 14})`}>{[-1, 1].map((d) => <g key={d} transform={`scale(${d * f} 1)`}><path d="M0 0C20 -70 90 -80 84 -26C82 0 40 8 0 4C40 10 66 26 54 52C40 74 10 50 0 8Z" fill={i ? '#3a6ea5' : '#d8452f'} stroke="#fbf4e6" strokeWidth={7} /><circle cx={56} cy={-36} r={10} fill="#e9b949" /></g>)}<path d="M0 -20V40" stroke="#2b3035" strokeWidth={9} strokeLinecap="round" /></g>; })}
      {GRAIN.map((g, i) => <circle key={i} cx={g.x} cy={g.y} r={g.r} fill={g.l ? '#fff' : '#2a0f0c'} opacity={0.2} />)}
    </svg>
  );
};
