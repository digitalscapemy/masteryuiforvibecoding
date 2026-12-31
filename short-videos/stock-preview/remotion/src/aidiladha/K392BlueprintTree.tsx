import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const S = (x: number) => { const v = Math.max(0, Math.min(1, x)); return v * v * (3 - 2 * v); }, X = 700, G = 860;
type B = {d: string; k: number; x: number; y: number}; const r = mulberry32(92), br: B[] = [], tip: [number, number, number][] = [];
const go = (x: number, y: number, a: number, L: number, k: number) => { const x1 = x + Math.cos(a) * L, y1 = y + Math.sin(a) * L; br.push({d: `M${x.toFixed(1)} ${y.toFixed(1)}L${x1.toFixed(1)} ${y1.toFixed(1)}`, k, x: x1, y: y1}); if (k > 4) { tip.push([x1, y1, r()]); return; } for (const s of [-1, 1]) go(x1, y1, a + s * (0.5 - k * 0.035), L * 0.74, k + 1); };
go(X, G, -Math.PI / 2, 210, 0);
const L = {stroke: '#eaf5ff', fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round'} as const, D = {...L, strokeWidth: 2.6, strokeOpacity: 0.7} as const, C = {...L, stroke: '#93c8f5', strokeWidth: 2.6, strokeDasharray: '26 8 4 8', strokeOpacity: 0.75} as const;
export const K392BlueprintTree: React.FC = () => {
  const t = useT(), u = (t + 0.6) % 1, p = Math.min(1, u / 0.52), un = 1 - S((u - 0.9) / 0.09), lv = (k: number) => S((p * 7.4 - k) / 1.1) * un, dim = S((p - 0.7) / 0.3) * un, sw = wave(t, 1) * 0.8;
  const tk = (x: number, y: number) => <path d={`M${x - 11} ${y + 11}L${x + 11} ${y - 11}`} {...L} strokeWidth={4} opacity={dim > 0.95 ? 1 : 0} />;
  const line = (d: string, k: number) => <path d={d} pathLength={1} strokeDasharray="1 1.1" strokeDashoffset={1 - k} {...L} strokeWidth={3.4} strokeOpacity={0.85} />;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="k392b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2b6fa8" /><stop offset="1" stopColor="#123f6e" /></linearGradient><pattern id="k392g" width={48} height={48} patternUnits="userSpaceOnUse"><path d="M48 0H0V48" fill="none" stroke="#bfe2ff" strokeOpacity={0.15} strokeWidth={1.5} /></pattern><pattern id="k392h" width={13} height={13} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V13" stroke="#cfe8ff" strokeOpacity={0.45} strokeWidth={3} /></pattern></defs>
      <rect width={W} height={H} fill="url(#k392b)" /><rect width={W} height={H} fill="url(#k392g)" />
      {/* lipatan kertas pelan */}
      {[480, 960, 1440].map((x) => <g key={x}><rect x={x} width={26} height={H} fill="#fff" opacity={0.05} /><rect x={x - 26} width={26} height={H} fill="#000" opacity={0.07} /></g>)}<rect x={34} y={34} width={W - 68} height={H - 68} {...D} strokeWidth={4} /><path d="M34 540H20M1886 540H1900M960 34V20M960 1046V1060" {...D} />
      <path d={`M130 ${G}H1270`} {...L} strokeWidth={5} /><rect x={130} y={G + 4} width={1140} height={24} fill="url(#k392h)" /><path d={`M${X} 90V1000`} {...C} />
      {/* bulatan ukur kanopi */}
      <circle cx={X} cy={418} r={366} {...C} transform={`rotate(${t * 36} ${X} 418)`} pathLength={460} strokeDasharray="26 8 4 8" /><circle cx={X} cy={418} r={246} {...C} opacity={0.6} /><path d={`M${X} 418L${X + Math.cos(-0.7 + sw * 0.05) * 366} ${418 + Math.sin(-0.7 + sw * 0.05) * 366}`} {...D} opacity={dim} />
      {/* akar unjuran putus-putus */}
      <g opacity={0.75}>{[[-190, 120], [-110, 150], [-30, 170], [60, 160], [140, 140], [220, 100]].map(([dx, dy], i) => <path key={i} d={`M${X} ${G}Q${X + dx * 0.4} ${G + dy * 0.4} ${X + dx} ${G + dy}`} {...D} strokeDasharray="12 10" strokeDashoffset={-t * 22 * 4} />)}</g>
      <g transform={`rotate(${sw} ${X} ${G})`}>
        <path d={`M${X - 34} ${G}C${X - 24} ${G - 60} ${X - 20} ${G - 130} ${X - 17} ${G - 206}M${X + 34} ${G}C${X + 24} ${G - 60} ${X + 20} ${G - 130} ${X + 17} ${G - 206}`} pathLength={1} strokeDasharray="1 1.1" strokeDashoffset={1 - lv(0)} {...L} strokeWidth={5} />
        {[1, 2, 3, 4, 5].map((k) => <path key={k} d={br.filter((b) => b.k === k).map((b) => b.d).join('')} {...L} strokeWidth={9 - k * 1.2} opacity={lv(k - 0.3)} />)}{br.filter((b) => b.k < 5).map((b, i) => <circle key={i} cx={b.x} cy={b.y} r={7 - b.k * 0.8} fill="#1f5a92" stroke="#eaf5ff" strokeWidth={3} opacity={lv(b.k)} />)}
        {tip.map(([x, y, q], i) => { const k = lv(5) * (1 + 0.12 * wave(t, 3, q)); return <g key={i} transform={`translate(${x} ${y}) scale(${k}) rotate(${q * 60 - 30 + wave(t, 2, q) * 8})`}><path d="M0 14C-20 0 -18 -28 0 -42C18 -28 20 0 0 14Z" fill="#9fd2ff" fillOpacity={0.24} stroke="#eaf5ff" strokeWidth={3.4} /><path d="M0 12V-34" stroke="#eaf5ff" strokeWidth={2.4} /></g>; })}
      </g>
      {/* garis dimensi */}
      {line(`M170 ${G}V54`, dim)}{line(`M${X - 366} 940H${X + 366}`, dim)}{tk(170, G)}{tk(170, 54)}{tk(X - 366, 940)}{tk(X + 366, 940)}<path d={`M150 54H${X - 60}M${X - 366} 440V960M${X + 366} 440V960`} {...D} opacity={0.4} />{line(`M1180 ${G}V${G - 208}`, dim)}{tk(1180, G)}{tk(1180, G - 208)}
      {/* butiran daun, keratan batang, sudut dahan */}
      <g transform="translate(1590 250)"><circle r={150} {...D} strokeWidth={4} /><g transform={`rotate(${20 + wave(t, 1) * 6})`}><path d="M0 104C-66 60 -62 -46 0 -108C62 -46 66 60 0 104Z" fill="#9fd2ff" fillOpacity={0.16} {...{stroke: '#eaf5ff', strokeWidth: 5}} /><path d="M0 124V-96M0 60L-40 24M0 60L40 24M0 20L-46 -18M0 20L46 -18M0 -20L-36 -54M0 -20L36 -54" {...L} strokeWidth={3.4} /></g></g><path d={`M1440 260Q1240 250 ${X + 330} 300`} {...D} strokeDasharray="8 9" strokeDashoffset={-t * 17 * 6} />
      <g transform="translate(1590 610)">{[128, 104, 78, 54, 30, 12].map((R, i) => <circle key={R} r={R * (1 + 0.012 * wave(t, 2, i * 0.15))} {...L} strokeWidth={i ? 3 : 6} />)}<path d="M-158 0H158M0 -158V158" {...C} /><path d="M0 0L128 0A128 128 0 0 1 90 90Z" fill="url(#k392h)" /></g>
      <g transform="translate(1590 920)"><path d="M0 70V10L-90 -56M0 10L90 -56" {...L} strokeWidth={8} /><path d={`M-52 -28A64 64 0 0 1 52 -28`} {...D} strokeWidth={4} /><circle cy={10} r={9} fill="#eaf5ff" /></g><circle r={TAU} cx={-20} cy={-20} />
    </svg>
  );
};
