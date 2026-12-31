import {H, TAU, useT, W, wave} from '../lib';

const N = 320, U = 2.62;
/** Simpulan trefoil polinomial: x=u^3-3u, y=u^4-4u^2, z menentukan atas/bawah. */
export const K359KnotLoosen: React.FC = () => {
  const t = useT(), o = 0.5 - 0.5 * Math.cos(TAU * t), loose = 0.55 + o * 0.62, tw = wave(t, 1) * 0.05, rope = 62;
  const pt = Array.from({length: N + 1}, (_, i) => { const u = -U + (i / N) * 2 * U, a = Math.abs(u), x0 = u * u * u - 3 * u, y0 = u ** 4 - 4 * u * u, z = u ** 5 / 5 - 2 * u, x = x0 * 150 * loose, y = (-y0 - 1.6) * 78 * loose; return {x: x * Math.cos(tw) - y * Math.sin(tw), y: x * Math.sin(tw) + y * Math.cos(tw), z, a, i}; });
  const P = pt, seg: {d: string; z: number; k: number}[] = [], ST = 5;
  for (let i = 0; i < P.length - 1; i += ST) { const q = P.slice(i, Math.min(P.length, i + ST + 2)); seg.push({d: 'M' + q.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join('L'), z: q.reduce((a, b) => a + b.z, 0) / q.length, k: i}); }
  // jalinan: garis pendek serong sepanjang tali
  const ply = (i: number) => { const p = P[i], n = P[Math.min(P.length - 1, i + 1)], m = P[Math.max(0, i - 1)], dx = n.x - m.x, dy = n.y - m.y, d = Math.hypot(dx, dy) || 1, tx = dx / d, ty = dy / d; return `M${(p.x - ty * rope * 0.44 - tx * 20).toFixed(1)} ${(p.y + tx * rope * 0.44 - ty * 20).toFixed(1)}Q${p.x.toFixed(1)} ${p.y.toFixed(1)} ${(p.x + ty * rope * 0.44 + tx * 20).toFixed(1)} ${(p.y - tx * rope * 0.44 + ty * 20).toFixed(1)}`; };
  // titik jalinan berjarak sama
  let acc = 0; const marks: number[] = []; for (let i = 1; i < P.length; i++) { acc += Math.hypot(P[i].x - P[i - 1].x, P[i].y - P[i - 1].y); if (acc > 27) { marks.push(i); acc = 0; } }
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="k359b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2f7be0" /><stop offset="1" stopColor="#123f96" /></linearGradient><radialGradient id="k359g"><stop offset="0" stopColor="#bfe0ff" stopOpacity="0.5" /><stop offset="1" stopColor="#bfe0ff" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#k359b)" />{Array.from({length: 7}, (_, i) => <circle key={i} cx={960} cy={420} r={((i + t) / 7) * 1100} fill="none" stroke="#fff" strokeOpacity={0.11 * (1 - (i + t) / 7)} strokeWidth={34} />)}<circle cx={960} cy={420} r={620} fill="url(#k359g)" opacity={0.5 + o * 0.5} />
      <g transform="translate(960 440)">
        <path d={'M' + P.map((p) => `${(p.x + 26).toFixed(1)} ${(p.y + 46).toFixed(1)}`).join('L')} stroke="#0a2258" strokeOpacity={0.35} strokeWidth={rope} fill="none" strokeLinejoin="round" />
        {seg.sort((a, b) => a.z - b.z).map((s) => <g key={s.k}><path d={s.d} stroke="#0c2a68" strokeWidth={rope + 14} fill="none" strokeLinejoin="round" /><path d={s.d} stroke="#c9d3e6" strokeWidth={rope} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={s.d} stroke="#f3f6fc" strokeWidth={rope * 0.72} fill="none" strokeLinecap="round" strokeLinejoin="round" transform="translate(-3 -6)" /><path d={s.d} stroke="#ffffff" strokeWidth={rope * 0.26} fill="none" strokeLinecap="round" strokeLinejoin="round" transform="translate(-6 -14)" />{marks.filter((m) => m >= s.k && m < s.k + ST).map((m) => <path key={m} d={ply(m)} stroke="#8c9cc0" strokeWidth={5} strokeOpacity={0.75} fill="none" strokeLinecap="round" />)}</g>)}
        {Array.from({length: 14}, (_, i) => { const a = (i / 14) * TAU, d = 330 + 170 * loose; return <path key={i} d={`M${Math.cos(a) * d * 1.2} ${Math.sin(a) * d * 0.8 - 20}l${Math.cos(a) * 60 * o} ${Math.sin(a) * 60 * o}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={o ** 3 * 0.8} />; })}
      </g>
    </svg>
  );
};
