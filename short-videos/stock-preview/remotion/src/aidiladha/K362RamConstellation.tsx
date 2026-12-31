import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const r = mulberry32(62), bg = Array.from({length: 420}, () => { const a = r() * TAU, d = Math.sqrt(r()) * 1500; return [Math.cos(a) * d, Math.sin(a) * d, 0.7 + r() ** 3 * 3.4, r(), r()]; });
// titik bintang buruj biri-biri jantan (kepala kanan, badan kiri)
const P: [number, number, number][] = [[-330, 40, 8], [-250, -70, 7], [-90, -96, 9], [60, -70, 7], [160, -110, 10], [250, -170, 12], [340, -130, 9], [372, -40, 8], [310, 0, 7], [240, -40, 7], [180, 70, 8], [60, 110, 6], [-120, 120, 7], [-280, 120, 8], [-250, 260, 7], [-270, 350, 6], [-120, 250, 6], [-110, 350, 6], [100, 240, 6], [90, 350, 6], [200, 230, 7], [220, 350, 7]];
const HN: [number, number, number][] = Array.from({length: 9}, (_, i) => { const u = i / 8, a = -0.6 - u * 5.6, R = 118 * (1 - u * 0.7); return [205 + Math.cos(a) * R, -190 + Math.sin(a) * R, 8 - u * 3]; });
const E: [number, number][] = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 4], [9, 10], [10, 11], [11, 12], [12, 13], [13, 0], [13, 14], [14, 15], [12, 16], [16, 17], [11, 18], [18, 19], [10, 20], [20, 21]];
const S = (x: number) => { const v = Math.max(0, Math.min(1, x)); return v * v * (3 - 2 * v); };
export const K362RamConstellation: React.FC = () => {
  const t = useT(), u = (t + 0.6) % 1, fade = 1 - S((u - 0.9) / 0.09), m = Math.min(1, u / 0.5);
  const seg = (a: [number, number, number], b: [number, number, number], q: number, k: number) => q > 0 ? <path key={k} d={`M${a[0]} ${a[1]}L${a[0] + (b[0] - a[0]) * q} ${a[1] + (b[1] - a[1]) * q}`} stroke="#a9c8ff" strokeWidth={3.5} strokeOpacity={0.8} strokeLinecap="round" /> : null;
  const Star: React.FC<{p: [number, number, number]; k: number; i: number}> = ({p, k, i}) => <g transform={`translate(${p[0]} ${p[1]})`}><circle r={p[2] * 5.5} fill="url(#k362g)" opacity={0.3 + k * 0.6} /><path transform={`scale(${(p[2] / 8) * (0.75 + 0.25 * wave(t, 3, i * 0.17) + k * 0.3)})`} d="M0 -26L4 -5L26 0L4 5L0 26L-4 5L-26 0L-4 -5Z" fill="#fff" /></g>;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="k362s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#070b2a" /><stop offset="0.65" stopColor="#1c2a68" /><stop offset="1" stopColor="#5a5aa0" /></linearGradient><radialGradient id="k362g"><stop offset="0" stopColor="#dbe8ff" /><stop offset="0.3" stopColor="#8fb4ff" stopOpacity="0.5" /><stop offset="1" stopColor="#8fb4ff" stopOpacity="0" /></radialGradient><radialGradient id="k362m"><stop offset="0" stopColor="#b58ae6" stopOpacity="0.5" /><stop offset="1" stopColor="#5a7ae0" stopOpacity="0" /></radialGradient><radialGradient id="k362h"><stop offset="0" stopColor="#ffb35c" stopOpacity="0.5" /><stop offset="1" stopColor="#ffb35c" stopOpacity="0" /></radialGradient><linearGradient id="k362f" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7fa6ff" stopOpacity="0.22" /><stop offset="1" stopColor="#c69aff" stopOpacity="0.08" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#k362s)" />
      <g transform="translate(960 1000)">{bg.map(([x, y, s, p, c], i) => { const a = p > 0.985 ? 0 : t * TAU * 0; const q = Math.atan2(y, x) + a, d = Math.hypot(x, y); return <circle key={i} cx={Math.cos(q) * d} cy={Math.sin(q) * d} r={s} fill={c > 0.8 ? '#ffe3b8' : c > 0.6 ? '#b9ccff' : '#fff'} opacity={0.35 + 0.45 * (0.5 + 0.5 * wave(t, 1 + Math.floor(p * 4), p))} />; })}</g>
      <g transform="translate(700 420) rotate(-28)">{[0, 1, 2, 3, 4, 5, 6].map((i) => <ellipse key={i} cx={-900 + i * 300 + wave(t, 1, i * 0.14) * 30} cy={(i % 2) * 40} rx={330} ry={120 + (i % 3) * 26} fill="url(#k362m)" opacity={0.55} />)}</g>
      <g transform={`translate(1280 ${425 + wave(t, 1) * 8}) scale(0.98) rotate(${wave(t, 1, 0.2) * 1.4})`}>
        <g opacity={fade}><path d="M-330 40L-250 -70L-90 -96L60 -70L160 -110L250 -170L340 -130L372 -40L310 0L240 -40L180 70L200 230L220 350L190 350L160 240L60 110L-120 120L-110 350L-140 350L-150 240L-280 120L-240 260L-256 350L-290 350L-280 240Z" fill="url(#k362f)" opacity={S((m - 0.8) / 0.2)} />
          {E.map(([a, b], i) => seg(P[a], P[b], S((m * (E.length + 6) - i) / 1.4), i))}{HN.slice(0, -1).map((p, i) => seg(p, HN[i + 1], S((m * (E.length + 6) - 14 - i * 1.4) / 1.4), 100 + i))}</g>
        {P.map((p, i) => <Star key={i} p={p} i={i} k={S((m * (E.length + 6) - i) / 2) * fade} />)}{HN.map((p, i) => <Star key={i} p={p} i={i + 30} k={S((m * (E.length + 6) - 14 - i * 1.4) / 2) * fade} />)}
      </g>
      {(() => { const p = ((t + 0.1) % 1) / 0.09; return p < 1 ? <path d={`M${300 + p * 520} ${130 + p * 200}l-190 -73`} stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={Math.sin(p * Math.PI)} /> : null; })()}
      <path d="M0 900L180 780L300 850L470 720L640 860L760 800L940 910L1130 820L1300 900L1480 790L1650 880L1800 800L1920 860V1080H0Z" fill="#232b63" /><path d="M0 980L220 880L400 950L600 860L820 970L1050 900L1280 985L1500 900L1720 970L1920 910V1080H0Z" fill="#141a45" />
      {/* khemah kecil dan api */}
      <g transform="translate(330 985)"><path d="M-90 40L0 -58L90 40Z" fill="#0b0f2c" /><path d="M-26 40L0 -30L26 40Z" fill="#ffbf6a" opacity={0.85 + 0.15 * wave(t, 5)} /><circle cy={14} r={170} fill="url(#k362h)" /></g><path d="M0 1040Q500 990 1000 1030T1920 1010V1080H0Z" fill="#080b26" />
    </svg>
  );
};
