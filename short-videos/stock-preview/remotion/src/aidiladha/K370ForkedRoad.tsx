import {H, mulberry32, TAU, useT, W, wave} from '../lib';

type P3 = [number, number, number];
const iso = (x: number, z: number, y = 0) => [980 + (x - z) * 0.866, 560 + (x + z) * 0.5 - y] as const;
const pl = (p: P3[]) => 'M' + p.map(([x, z, y]) => iso(x, z, y).map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';
const S = (x: number) => { const v = Math.max(0, Math.min(1, x)); return v * v * (3 - 2 * v); };
const A = 430; // separuh sisi pulau
/** Jalan: pangkal di hadapan (x=A), bercabang di tengah; cabang 0 ke belakang kiri (z=A), cabang 1 ke belakang (x=-A). */
const bez = (p: number[][], u: number) => { const v = 1 - u; return [0, 1].map((k) => v ** 3 * p[0][k] + 3 * v * v * u * p[1][k] + 3 * v * u * u * p[2][k] + u ** 3 * p[3][k]); };
const R0 = [[A, 40], [220, 40], [140, 60], [60, 60]], RB = [[60, 60], [-60, 60], [-120, -130], [-A, -190]], RA = [[60, 60], [0, 60], [20, 220], [30, A]];
const strip = (p: number[][], w: number, y: number, a = 0, b = 1) => { const L: P3[] = [], Q: P3[] = []; for (let i = 0; i <= 30; i++) { const u = a + ((b - a) * i) / 30, c = bez(p, u), d = bez(p, Math.min(1, u + 0.01)), e = bez(p, Math.max(0, u - 0.01)), dx = d[0] - e[0], dz = d[1] - e[1], l = Math.hypot(dx, dz) || 1; L.push([c[0] - (dz / l) * w, c[1] + (dx / l) * w, y]); Q.push([c[0] + (dz / l) * w, c[1] - (dx / l) * w, y]); } return pl([...L, ...Q.reverse()]); };
const r = mulberry32(70), tr: {x: number; z: number; s: number; d: number}[] = []; for (let k = 0; k < 900 && tr.length < 46; k++) { const x = (r() - 0.5) * 2 * (A - 36), z = (r() - 0.5) * 2 * (A - 36); let ok = Math.hypot(x - 90, z - 10) > 130 && !tr.some((q) => Math.hypot(q.x - x, q.z - z) < 62); for (const p of [R0, RA, RB]) for (let i = 0; i <= 20; i++) { const c = bez(p, i / 20); if (Math.hypot(c[0] - x, c[1] - z) < 72) ok = false; } if (ok) tr.push({x, z, s: 0.75 + r() * 0.6, d: z > 90 && x < 260 ? 1 : 0}); }
tr.sort((a, b) => a.x + a.z - b.x - b.z);
export const K370ForkedRoad: React.FC = () => {
  const t = useT(), goal = iso(-A + 60, -170), g = 0.7 + 0.3 * wave(t, 2);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="k370b" cx="0.5" cy="0.42" r="0.8"><stop offset="0" stopColor="#1f5a4c" /><stop offset="1" stopColor="#081f1e" /></radialGradient><radialGradient id="k370g"><stop offset="0" stopColor="#fff3bd" stopOpacity="0.95" /><stop offset="0.35" stopColor="#ffd26a" stopOpacity="0.4" /><stop offset="1" stopColor="#ffd26a" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#k370b)" />{Array.from({length: 50}, (_, i) => <circle key={i} cx={(i * 389) % 1920} cy={(i * 211) % 1080} r={1.5 + (i % 3)} fill="#ffe9a8" opacity={0.18 + 0.2 * wave(t, 2, i * 0.17)} />)}
      <g transform={`translate(0 ${wave(t, 1) * 12})`}>
        <ellipse cx={980} cy={1020} rx={600 - wave(t, 1) * 20} ry={46} fill="#031010" opacity={0.6} />
        {/* pulau */}
        <path d={`M${iso(-A, A).join(' ')}L${iso(A, A).join(' ')}L${iso(A, -A).join(' ')}L${[iso(A, -A)[0] - 60, 700].join(' ')}L1200 800L1080 900L980 ${1090 - 60}L860 900L760 830L640 710Z`} fill="#4a2f22" /><path d={`M${iso(A, A).join(' ')}L${iso(A, -A).join(' ')}L${[iso(A, -A)[0] - 60, 700].join(' ')}L1200 800L1080 900L980 1030Z`} fill="#33201a" />{[[700, 740], [820, 830], [1130, 830], [1240, 730]].map(([x, y], i) => <path key={i} d={`M${x} ${y}l40 -20l26 34l-34 30Z`} fill="#6a4634" />)}
        <path d={pl([[-A, -A, 0], [A, -A, 0], [A, A, 0], [-A, A, 0]])} fill="#3f8f5c" /><path d={pl([[-A, A, 0], [A, A, 0], [A, A, -26], [-A, A, -26]])} fill="#2b6a45" /><path d={pl([[A, -A, 0], [A, A, 0], [A, A, -26], [A, -A, -26]])} fill="#1f5238" /><path d={pl([[-A, 130, 0.5], [40, 130, 0.5], [200, A, 0.5], [-A, A, 0.5]])} fill="#26503f" opacity={0.75} />
        {Array.from({length: 8}, (_, i) => <path key={i} d={pl([[-A, -A + i * 108, 1], [A, -A + i * 108, 1], [A, -A + i * 108 + 54, 1], [-A, -A + i * 108 + 54, 1]])} fill="#fff" opacity={0.035} />)}
        {/* jalan */}
        <path d={strip(RA, 44, 1)} fill="#20342f" /><path d={strip(R0, 50, 2)} fill="#c99a4a" /><path d={strip(RB, 48, 2)} fill="#c99a4a" /><path d={strip(RA, 34, 2)} fill="#3d4f48" /><path d={strip(R0, 38, 3)} fill="#ffe3a0" /><path d={strip(RB, 36, 3)} fill="#ffe3a0" />
        {[0.2, 0.42, 0.64, 0.86].map((u) => { const c = bez(RA, u), q = iso(c[0], c[1], 3); return <path key={u} d={`M${q[0] - 14} ${q[1] - 7}l12 7l-6 8l14 6`} stroke="#1a2a26" strokeWidth={4} fill="none" />; })}
        {/* cahaya mengalir di jalan terpilih */}
        {Array.from({length: 9}, (_, i) => { const p = (t * 2 + i / 9) % 1, c = p < 0.42 ? bez(R0, p / 0.42) : bez(RB, (p - 0.42) / 0.58), q = iso(c[0], c[1], 14), k = Math.min(1, Math.sin(p * Math.PI) * 4); return <g key={i} opacity={k}><ellipse cx={q[0]} cy={q[1] + 12} rx={46} ry={24} fill="url(#k370g)" /><circle cx={q[0]} cy={q[1]} r={9} fill="#fffbe6" /></g>; })}
        <circle cx={goal[0]} cy={goal[1] - 90} r={330} fill="url(#k370g)" opacity={g} />
        {/* gerbang cahaya di hujung */}
        <g transform={`translate(${goal[0]} ${goal[1]})`}><path d="M-52 26V-96a52 52 0 0 1 104 -28V-22Z" fill="#c99a4a" transform="translate(9 -4)" /><path d="M-52 26V-96Q-46 -170 6 -168Q54 -160 54 -118V-26Z" fill="#ffe9b0" /><path d="M-34 14V-92Q-28 -146 8 -144Q38 -138 38 -108V-20Z" fill="#fffdf0" /></g>
        {/* papan tanda tanpa tulisan */}
        {(() => { const q = iso(112, -26); return <g transform={`translate(${q[0]} ${q[1]})`}><ellipse cy={4} rx={26} ry={12} fill="#0c2a22" opacity={0.5} /><rect x={-7} y={-150} width={14} height={154} fill="#6a4028" /><path d="M-8 -142H-84L-106 -124L-84 -106H-8Z" fill="#ffd26a" /><path d="M8 -98L70 -86L90 -62L64 -56L8 -66Z" fill="#54655e" /></g>; })()}
        {tr.map((q, i) => { const p = iso(q.x, q.z), sw = wave(t, 1, i * 0.13) * 3; return <g key={i} transform={`translate(${p[0]} ${p[1]}) scale(${q.s})`}><ellipse cx={14} cy={4} rx={30} ry={13} fill="#0c2a22" opacity={0.45} />{q.d ? <g stroke="#6a7a70" strokeWidth={7} fill="none" strokeLinecap="round" transform={`rotate(${sw * 0.4})`}><path d="M0 2V-56M0 -26L-20 -48M0 -34L19 -58M0 -50L-9 -72" /></g> : <g transform={`rotate(${sw * 0.5})`}><rect x={-5} y={-22} width={10} height={24} fill="#6a4028" />{i % 3 ? <><path d="M-32 -16L0 -70L32 -16Q0 -2 -32 -16Z" fill="#2f7a4c" /><path d="M-25 -44L0 -98L25 -44Q0 -32 -25 -44Z" fill="#3f9a5e" /><path d="M0 -98L25 -44Q12 -38 0 -38Z" fill="#256a40" /></> : <><circle cy={-48} r={32} fill="#5fae5c" /><circle cx={-9} cy={-58} r={18} fill="#8ccc74" /></>}</g>}</g>; })}
      </g><circle r={S(1) * TAU} cx={-20} cy={-20} />
    </svg>
  );
};
