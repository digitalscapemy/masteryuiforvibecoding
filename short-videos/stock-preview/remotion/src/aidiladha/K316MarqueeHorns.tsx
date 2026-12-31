import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Garisan papan tanda: muka biri-biri jantan + dua tanduk pilin. Mentol disusun sepanjang garis. */
const pts = (f: (u: number) => number[], n: number) => Array.from({length: n}, (_, i) => f(i / (n - 1)));
const horn = (s: number) => (u: number) => { const a = -Math.PI * 0.62 + u * TAU * 1.22, R = 205 * (1 - u * 0.62); return [s * (190 + Math.cos(a) * R), -70 + Math.sin(a) * R]; };
const face = (u: number) => { const a = -Math.PI / 2 + u * TAU, y = Math.sin(a); return [Math.cos(a) * (y > 0 ? 122 - y * 42 : 122), y * 215 + 100]; };
const HL = pts(horn(-1), 27), HR = pts(horn(1), 27), F = pts(face, 31).slice(0, 30);
const path = (p: number[][], close = false) => 'M' + p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L') + (close ? 'Z' : '');
const r = mulberry32(3), bricks = Array.from({length: 200}, () => r());
const Bulb: React.FC<{x: number; y: number; on: number; R?: number}> = ({x, y, on, R = 13}) => <g transform={`translate(${x} ${y})`}><circle r={R * 3.4} fill="url(#k316g)" opacity={on} /><circle r={R + 4} fill="#5a1712" /><circle r={R} fill={on > 0.5 ? '#fff6c9' : '#e2a24a'} /><circle r={R * 0.62} fill="#fff" opacity={0.25 + on * 0.75} /></g>;

export const K316MarqueeHorns: React.FC = () => {
  const t = useT(), chase = (i: number, n: number, k: number) => { const q = ((i * k) / n - t * 6 + 60) % 1; return 0.18 + 0.82 * Math.pow(0.5 + 0.5 * Math.cos(TAU * q), 1.6); };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <radialGradient id="k316g"><stop offset="0" stopColor="#ffe08a" stopOpacity="0.85" /><stop offset="0.4" stopColor="#ffb347" stopOpacity="0.32" /><stop offset="1" stopColor="#ff8a2a" stopOpacity="0" /></radialGradient>
        <radialGradient id="k316b" cx="0.67" cy="0.48" r="0.8"><stop offset="0" stopColor="#8a4033" /><stop offset="0.5" stopColor="#582824" /><stop offset="1" stopColor="#26121a" /></radialGradient>
        <linearGradient id="k316m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d8402e" /><stop offset="1" stopColor="#9c2119" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#k316b)" />
      {bricks.map((c, i) => { const row = Math.floor(i / 12), x = (i % 12) * 176 - (row % 2) * 88; return <rect key={i} x={x} y={row * 66} width={166} height={56} rx={5} fill={c > 0.6 ? '#c96a50' : c > 0.3 ? '#3a1a1b' : '#8c4636'} opacity={0.12 + c * 0.14} />; })}
      <circle cx={1300} cy={520} r={820} fill="url(#k316g)" opacity={0.34 + 0.05 * wave(t, 6)} />
      <path d="M1310 0V340M1080 0L1130 290M1540 0L1490 290" stroke="#1c0f12" strokeWidth={9} />
      <g transform="translate(1310 540)">
        <g transform="translate(18 26)" opacity={0.55}><path d={path(HL)} stroke="#12080b" strokeWidth={104} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={path(HR)} stroke="#12080b" strokeWidth={104} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={path(F, true)} fill="#12080b" stroke="#12080b" strokeWidth={70} /></g>
        {[HL, HR].map((h, k) => <g key={k}><path d={path(h)} stroke="#f4d9a4" strokeWidth={98} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={path(h)} stroke="#a3611f" strokeWidth={82} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={path(h)} stroke="#d9952f" strokeWidth={72} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>)}
        <path d="M-96 -44Q-260 -30 -268 60Q-170 74 -98 24ZM96 -44Q260 -30 268 60Q170 74 98 24Z" fill="#9c2119" stroke="#f4d9a4" strokeWidth={9} strokeLinejoin="round" />
        <path d={path(F, true)} fill="url(#k316m)" stroke="#f4d9a4" strokeWidth={76} strokeLinejoin="round" /><path d={path(F, true)} fill="url(#k316m)" stroke="#9c2119" strokeWidth={60} strokeLinejoin="round" />
        <path d="M-72 60Q-48 40 -26 62M72 60Q48 40 26 62" stroke="#fff3d0" strokeWidth={13} fill="none" strokeLinecap="round" /><path d="M-34 214Q0 180 34 214Q20 240 0 240Q-20 240 -34 214ZM0 240V262" stroke="#fff3d0" strokeWidth={10} fill="none" strokeLinecap="round" />
        {[HL, HR].map((h) => h.map((p, i) => <Bulb key={`${h === HL}${i}`} x={p[0]} y={p[1]} on={chase(i, 27, 5)} />))}
        {F.map((p, i) => <Bulb key={i} x={p[0]} y={p[1]} on={0.35 + 0.65 * (Math.floor(t * 24 + i + 0.5) % 2 ? 1 : 0)} R={11} />)}
        <g transform="translate(0 -170)">{[-88, -44, 0, 44, 88].map((x, i) => <g key={x}><circle cx={x} cy={Math.abs(x) * 0.22} r={48} fill="#f8e6bf" /><Bulb x={x} y={Math.abs(x) * 0.22} on={0.5 + 0.5 * wave(t, 6, -i * 0.12)} R={15} /></g>)}</g>
      </g>
      <g transform="translate(1310 960)"><rect x={-420} y={-14} width={840} height={56} rx={28} fill="#9c2119" stroke="#f4d9a4" strokeWidth={8} />{Array.from({length: 17}, (_, i) => <Bulb key={i} x={-376 + i * 47} y={14} on={chase(i, 17, 4)} R={10} />)}</g>
    </svg>
  );
};
