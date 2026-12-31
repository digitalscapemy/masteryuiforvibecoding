import {H, TAU, useT, W, wave} from '../lib';

type E = {z: number; n: React.ReactNode};
const CX = 1230;
export const K321CakeTurntable: React.FC = () => {
  const t = useT(), rot = t * TAU;
  const ring = (n: number, R: number, y: number, ky: number, f: (x: number, y: number, k: number, i: number, c: number) => React.ReactNode, off = 0): E[] => Array.from({length: n}, (_, i) => { const a = rot + ((i + off) / n) * TAU, c = Math.cos(a); return {z: c, n: <g key={`${R}${y}${i}`}>{f(CX + Math.sin(a) * R, y + c * R * ky, Math.cos(a), i, a)}</g>}; });
  const front = (e: E[]) => e.filter((q) => q.z > -0.05).sort((a, b) => a.z - b.z).map((q) => q.n), back = (e: E[]) => e.filter((q) => q.z <= -0.05).sort((a, b) => a.z - b.z).map((q) => q.n);
  const sheep = (R: number, y: number, n: number, s: number) => ring(n, R, y, 0.2, (x, yy, c) => { const w = Math.max(0.05, c); return <g transform={`translate(${x} ${yy}) scale(${s * w} ${s})`}><path d="M-30 26V54M-10 28V54M14 28V54M32 26V54" stroke="#7a5038" strokeWidth={10} strokeLinecap="round" />{[-40, -20, 4, 28, 40, 26, 0, -26].map((a, i) => <circle key={i} cx={a} cy={i < 4 ? -16 - (i % 3) * 5 : 14} r={22} fill={i < 4 ? '#ffffff' : '#efe6d6'} />)}<circle cx={0} cy={0} r={26} fill="#fff" /><ellipse cx={58} cy={-14} rx={20} ry={24} fill="#7a5038" /><path d="M46 -26Q22 -30 20 -12Q36 -8 50 -16Z" fill="#7a5038" /><circle cx={64} cy={-18} r={4} fill="#fff" /></g>; });
  const blob = (R: number, y: number, n: number, r: number, c1: string, c2: string, ky = 0.2) => ring(n, R, y, ky, (x, yy, c) => <g><circle cx={x} cy={yy} r={r} fill={c2} /><circle cx={x - r * 0.2} cy={yy - r * 0.25} r={r * 0.74} fill={c1} opacity={0.6 + 0.4 * Math.max(0, c)} /></g>);
  const swag = (R: number, y: number, n: number, c: string) => ring(n, R + 3, y, 0.2, (x, yy, k, i, a) => { const a2 = a + TAU / n, x2 = CX + Math.sin(a2) * (R + 3), y2 = y + Math.cos(a2) * R * 0.2; if (Math.cos(a2) < -0.05) return null; return <path d={`M${x} ${yy}Q${(x + x2) / 2} ${(yy + y2) / 2 + 78} ${x2} ${y2}`} stroke={c} strokeWidth={13} fill="none" strokeLinecap="round" opacity={Math.min(1, Math.max(0, k * 6))} />; });
  const tier = (R: number, y0: number, y1: number, g: string, top: string) => <g><path d={`M${CX - R} ${y0}V${y1}A${R} ${R * 0.2} 0 0 0 ${CX + R} ${y1}V${y0}Z`} fill={`url(#${g})`} /><ellipse cx={CX} cy={y0} rx={R} ry={R * 0.2} fill={top} /></g>;
  const b1 = blob(330, 846, 34, 23, '#ffffff', '#e5dccb'), t1 = blob(312, 560, 30, 20, '#ffffff', '#e5dccb'), b2 = blob(222, 558, 24, 18, '#ffd9c7', '#e9a78f'), t2 = blob(204, 330, 20, 18, '#ffffff', '#e5dccb');
  const berries = ring(8, 262, 548, 0.2, (x, y, _c, i) => <g><circle cx={x} cy={y - 16} r={19} fill={i % 2 ? '#d8473a' : '#f0a53a'} /><circle cx={x - 6} cy={y - 23} r={5} fill="#fff" opacity={0.8} /><path d={`M${x} ${y - 34}q10 -16 24 -10q-8 14 -24 10Z`} fill="#4f8a5a" /></g>);
  const slot = ring(40, 392, 934, 0.17, (x, y, c) => <rect x={x - 5 * Math.max(0.1, c)} y={y - 12} width={10 * Math.max(0.1, c)} height={24} rx={4} fill="#9a7a4a" />);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="k321b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d7f0e6" /><stop offset="1" stopColor="#9fd6c4" /></linearGradient>
        <linearGradient id="k321m" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7cc9b2" /><stop offset="0.3" stopColor="#b9ecdb" /><stop offset="0.7" stopColor="#8fd8c2" /><stop offset="1" stopColor="#4f9c87" /></linearGradient>
        <linearGradient id="k321c" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#f3dcc6" /><stop offset="0.3" stopColor="#fffaf0" /><stop offset="0.7" stopColor="#fbeedd" /><stop offset="1" stopColor="#cfae90" /></linearGradient>
        <linearGradient id="k321g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#a87c36" /><stop offset="0.3" stopColor="#ffe9ae" /><stop offset="0.6" stopColor="#d9a94f" /><stop offset="1" stopColor="#7d5820" /></linearGradient>
        <radialGradient id="k321s"><stop offset="0" stopColor="#1f5a4a" stopOpacity="0.5" /><stop offset="1" stopColor="#1f5a4a" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#k321b)" />
      {[[180, 220], [560, 130], [420, 470], [120, 640], [700, 640]].map(([x, y], i) => <circle key={i} cx={x + wave(t, 1, i * 0.2) * 12} cy={y + wave(t, 1, i * 0.2 + 0.25) * 16} r={60 + i * 26} fill="#fff" opacity={0.16} />)}
      <rect y={900} width={W} height={180} fill="#f6e6d2" /><rect y={900} width={W} height={9} fill="#fff" /><ellipse cx={CX + 20} cy={1030} rx={500} ry={48} fill="url(#k321s)" />
      <path d={`M${CX - 90} 950H${CX + 90}L${CX + 170} 1026H${CX - 170}Z`} fill="url(#k321g)" /><ellipse cx={CX} cy={1026} rx={170} ry={20} fill="#8d6426" />
      <path d={`M${CX - 392} 906V936A392 66 0 0 0 ${CX + 392} 936V906Z`} fill="url(#k321g)" />{front(slot)}<ellipse cx={CX} cy={906} rx={392} ry={66} fill="#ffe9ae" /><ellipse cx={CX} cy={904} rx={372} ry={60} fill="#e2b860" />
      {back(b1)}{tier(320, 566, 846, 'k321m', '#c9f2e4')}{front(swag(320, 612, 10, '#fffaf0'))}{front(sheep(322, 742, 7, 1.18))}{front(b1)}
      {back(t1)}{back(berries)}{back(b2)}{tier(212, 336, 558, 'k321c', '#fffaf0')}{front(swag(212, 372, 8, '#ee9d80'))}
      {front(ring(6, 214, 480, 0.2, (x, y, c, i) => <g transform={`translate(${x} ${y}) scale(${Math.max(0.05, c)} 1)`}>{[0, 60, 120, 180, 240, 300].map((q) => <ellipse key={q} transform={`rotate(${q})`} cy={-19} rx={10} ry={15} fill={i % 2 ? '#8fd8c2' : '#ee9d80'} />)}<circle r={9} fill="#f0b53a" /></g>))}
      {front(b2)}{front(t1)}{front(berries)}{back(t2)}
      <g transform={`translate(${CX} 322)`}><ellipse cy={6} rx={96} ry={17} fill="#d9c3a8" opacity={0.8} />{(() => { const c = Math.cos(rot), s = Math.sin(rot), hx = s * 74, hb = c < -0.1; const head = <g transform={`translate(${hx} ${-128 + c * 6})`}><path d={`M${-34 * Math.abs(c) - 6 + s * -10} -12q-34 -4 -36 20q22 10 40 -6ZM${34 * Math.abs(c) + 6 - s * 10} -12q34 -4 36 20q-22 10 -40 -6Z`} fill="#6b4632" /><ellipse rx={36} ry={43} fill="#7a5038" />{c > -0.1 && [-1, 1].map((q) => { const e = Math.sin(rot + q * 0.42); return Math.cos(rot + q * 0.42) > 0 ? <circle key={q} cx={e * 33} cy={-4} r={5.5} fill="#fff" /> : null; })}{[-18, 0, 18].map((q) => <circle key={q} cx={q} cy={-38} r={18} fill="#fff" />)}</g>; return <>{[-0.8, 0.8, 2.3, 3.9].map((q) => <rect key={q} x={Math.sin(rot + q) * 50 - 8} y={-48} width={16} height={54} rx={7} fill="#6b4632" />)}{hb && head}{Array.from({length: 14}, (_, i) => { const a = rot + (i / 14) * TAU; return <circle key={i} cx={Math.sin(a) * 62} cy={-84 + Math.cos(a) * 10 + (i % 2 ? 22 : -20)} r={32} fill={Math.cos(a) > 0 ? '#fffdf8' : '#ece2d2'} />; })}<ellipse cy={-86} rx={66} ry={46} fill="#fffdf8" />{!hb && head}</>; })()}</g>
      {front(t2)}
    </svg>
  );
};
