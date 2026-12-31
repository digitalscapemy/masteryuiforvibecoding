import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Lapisan kertas gunung dengan celah di tengah kanan. */
const GX = 1180;
const layer = (seed: number, base: number, amp: number, gap: number, dip: number) => { const r = mulberry32(seed), p: string[] = []; const n = 22; for (let i = 0; i <= n; i++) { const x = -60 + (i / n) * 2040, d = Math.min(1, Math.abs(x - GX) / gap), peak = i % 2 ? 1 : 0.35, y = base - amp * (0.35 + 0.65 * Math.pow(d, 0.8)) * (0.6 + peak * 0.4 + r() * 0.25) + dip * (1 - d) ** 1.5; p.push(`${x.toFixed(0)} ${y.toFixed(0)}`); } return `M-60 1140L${p.join('L')}L1980 1140Z`; };
const LS = [{d: layer(3, 640, 430, 420, 90), c: '#8fb7e8', e: '#c3dcf7'}, {d: layer(8, 740, 470, 470, 130), c: '#5f8fd0', e: '#9cc0ee'}, {d: layer(13, 850, 480, 540, 150), c: '#3b68ad', e: '#6f9ad8'}, {d: layer(21, 960, 450, 620, 170), c: '#234783', e: '#4a73b5'}, {d: layer(34, 1070, 400, 760, 150), c: '#12295a', e: '#2f5190'}];
export const K356MountainGapLight: React.FC = () => {
  const t = useT(), up = wave(t, 1, -0.25) * 34;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="k356s" gradientUnits="userSpaceOnUse" cx={GX} cy={560} r={1300}><stop offset="0" stopColor="#fff6cf" /><stop offset="0.25" stopColor="#ffe08a" /><stop offset="0.6" stopColor="#f9c27a" /><stop offset="1" stopColor="#b9cdf0" /></radialGradient><pattern id="k356p" width={11} height={11} patternUnits="userSpaceOnUse"><path d="M1 3h3M6 8h3M4 5l2 1" stroke="#fff" strokeOpacity={0.12} strokeWidth={1.6} /></pattern><linearGradient id="k356m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="0.5" stopColor="#fff" stopOpacity="0.5" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#k356s)" />
      <g transform={`translate(${GX} ${520 - up})`}>{Array.from({length: 18}, (_, i) => <g key={i} transform={`rotate(${i * 20 + t * 40})`}><path d="M150 0L1500 -92V92Z" fill="#c98a30" opacity={0.12} transform="translate(5 9)" /><path d="M150 0L1500 -92V92Z" fill={i % 2 ? '#fff0b4' : '#ffe59a'} opacity={0.75} /></g>)}<circle r={168} fill="#c98a30" opacity={0.25} cx={6} cy={10} /><circle r={164} fill="#fff8dc" /><circle r={132} fill="#ffe9a4" /><circle r={98} fill="#fffbe9" /></g>
      {LS.map((l, i) => { const x = wave(t, 1, i * 0.12) * (4 + i * 5); return (
        <g key={i}><g transform={`translate(${x} 0)`}><path d={l.d} fill="#0a1a40" opacity={0.2} transform={`translate(${8 + i * 2} ${-14 - i * 2})`} /><path d={l.d} fill={l.e} transform="translate(0 -7)" /><path d={l.d} fill={l.c} /><path d={l.d} fill="url(#k356p)" /></g>
          {i < 4 && <g>{[0, 1, 2].map((k) => <rect key={k} x={((k * 760 + i * 210 + t * 2280) % 2280) - 380} y={560 + i * 92 + k * 26} width={520 - k * 80} height={34} rx={17} fill="#fff" opacity={0.42 - i * 0.06} />)}</g>}</g>); })}
      {/* pokok kertas di hadapan */}
      {[[90, 1040, 1.2], [210, 1064, 0.9], [330, 1070, 1.05], [1640, 1070, 0.95], [1760, 1050, 1.25], [1870, 1066, 1]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${wave(t, 1, i * 0.17) * 2})`}>{[0, 1, 2].map((k) => <g key={k}><path d={`M${-62 + k * 14} ${-20 - k * 54}L0 ${-130 - k * 54}L${62 - k * 14} ${-20 - k * 54}Z`} fill="#050f28" opacity={0.35} transform="translate(5 6)" /><path d={`M${-62 + k * 14} ${-20 - k * 54}L0 ${-130 - k * 54}L${62 - k * 14} ${-20 - k * 54}Z`} fill={['#0c1c40', '#122a58', '#1b3a74'][k]} /></g>)}</g>)}
      {[[520, 250, 0], [610, 300, 0.2], [450, 320, 0.35]].map(([x, y, p], i) => <path key={i} transform={`translate(${x + wave(t, 1, p) * 60} ${y + wave(t, 2, p) * 14}) scale(${1 - i * 0.15})`} d={`M-46 ${-wave(t, 6, p) * 16}Q-20 ${-22 - wave(t, 6, p) * 6} 0 0Q20 ${-22 - wave(t, 6, p) * 6} 46 ${-wave(t, 6, p) * 16}Q20 -4 0 14Q-20 -4 -46 ${-wave(t, 6, p) * 16}Z`} fill="#fff" />)}<rect y={820} width={W} height={260} fill="url(#k356m)" opacity={0.18} /><circle r={TAU} cx={-20} cy={-20} />
    </svg>
  );
};
