import {H, TAU, useT, W, wave} from '../lib';

/** Laluan sulaman: sulur tanduk dan daun di kiri kanan belahan kolar. Setiap jahitan ada masa sendiri. */
type St = {x0: number; y0: number; x1: number; y1: number; c: string; w: number};
const G = '#d9a63a', B = '#2b5c9e', T = '#2f8f83', st: St[] = [];
const line = (f: (u: number) => [number, number], n: number, c: string, w = 9) => { for (let i = 0; i < n; i++) { const a = f(i / n), b = f((i + 0.8) / n); st.push({x0: a[0], y0: a[1], x1: b[0], y1: b[1], c, w}); } };
const leaf = (x: number, y: number, a: number, L: number, c: string) => { for (let i = 0; i < 13; i++) { const u = (i + 0.5) / 13, w = Math.sin(u * Math.PI) * L * 0.3, cx = x + Math.cos(a) * u * L, cy = y + Math.sin(a) * u * L, nx = -Math.sin(a), ny = Math.cos(a); st.push({x0: cx - nx * w - Math.cos(a) * 8, y0: cy - ny * w - Math.sin(a) * 8, x1: cx + nx * w, y1: cy + ny * w, c, w: 7.5}); } };
const horn = (x: number, y: number, s: number, r: number) => line((u) => { const a = -0.4 + u * TAU * 1.35, q = r * (1 - u * 0.78); return [x + s * (Math.cos(a) * q - r * 0.8), y + Math.sin(a) * q]; }, 26, G, 11);
for (let k = 0; k < 4; k++) { const y = 330 + k * 190; for (const s of [-1, 1]) { const x = 1330 + s * 150; line((u) => [x + s * Math.sin(u * TAU) * 26, y - 95 + u * 190], 14, B, 8); horn(x + s * 150, y - 20, s, 52); leaf(x + s * 20, y + 62, s > 0 ? 0.35 : Math.PI - 0.35, 96, T); leaf(x + s * 20, y - 70, s > 0 ? -0.6 : Math.PI + 0.6, 70, '#cf5b3f'); } }
export const K312KurtaNeedle: React.FC = () => {
  const t = useT(), m = 0.5 + 0.5 * Math.cos(TAU * t), pr = 0.1 + m * 0.86, idx = Math.min(st.length - 1, Math.floor(pr * st.length)), s = st[idx], fr = (pr * st.length) % 1;
  const nx = s.x0 + (s.x1 - s.x0) * fr, ny = s.y0 + (s.y1 - s.y0) * fr, dip = Math.sin(fr * Math.PI) * 10;
  const by = Object.entries(st.slice(0, idx + 1).reduce<Record<string, string>>((a, q) => { const k = `${q.c}_${q.w}`; a[k] = (a[k] ?? '') + `M${q.x0.toFixed(1)} ${q.y0.toFixed(1)}L${q.x1.toFixed(1)} ${q.y1.toFixed(1)}`; return a; }, {}));
  const holes = st.slice(idx).map((q) => `M${q.x0.toFixed(0)} ${q.y0.toFixed(0)}h.1`).join('');
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="k312f" x1="0" y1="0" x2="1" y2="0.6"><stop offset="0" stopColor="#fbf7ee" /><stop offset="0.5" stopColor="#f1e9d9" /><stop offset="1" stopColor="#ded1ba" /></linearGradient>
        <linearGradient id="k312n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.5" stopColor="#b8c0c8" /><stop offset="1" stopColor="#6c7780" /></linearGradient>
        <pattern id="k312w" width={10} height={10} patternUnits="userSpaceOnUse"><path d="M0 2.5H5M5 7.5H10" stroke="#c4b594" strokeOpacity={0.35} strokeWidth={2} /><path d="M2.5 5V10M7.5 0V5" stroke="#c4b594" strokeOpacity={0.22} strokeWidth={2} /></pattern>
      </defs>
      <rect width={W} height={H} fill="url(#k312f)" />
      {[[120, 0, 60], [420, 60, -70], [740, -40, 80]].map(([x, a, b], i) => <path key={i} d={`M${x} 0C${x + a + wave(t, 1, i * 0.3) * 14} 360 ${x + b} 700 ${x + a * 0.5} 1080H${x + 90}C${x + b + 110} 700 ${x + a + 60} 360 ${x + 70} 0Z`} fill={i % 2 ? '#fff' : '#cdbd9e'} opacity={0.35} />)}
      <rect width={W} height={H} fill="url(#k312w)" />
      {/* kolar dan belahan */}
      <path d="M960 0C980 180 1180 262 1330 262C1480 262 1680 180 1700 0H1610C1590 120 1450 178 1330 178C1210 178 1070 120 1050 0Z" fill="#fffdf7" stroke="#cdbd9e" strokeWidth={4} /><path d="M1050 0C1070 120 1210 178 1330 178C1450 178 1590 120 1610 0Z" fill="#8d7d62" />
      <path d="M1286 250H1374V1080H1286Z" fill="#fffdf7" stroke="#cdbd9e" strokeWidth={4} /><path d="M1300 262V1080M1360 262V1080" stroke="#b7a684" strokeWidth={3} strokeDasharray="13 9" />
      {[330, 520, 710, 900].map((y) => <g key={y} transform={`translate(1330 ${y})`}><circle cx={3} cy={5} r={25} fill="#7a6a4c" opacity={0.35} /><circle r={24} fill="#2b5c9e" /><circle r={16} fill="#3f77c2" /><path d="M-6 -6L6 6M6 -6L-6 6" stroke="#f4d27c" strokeWidth={4} /></g>)}
      <path d={holes} stroke="#a8956d" strokeWidth={5} strokeLinecap="round" opacity={0.55} />
      {by.map(([k, d]) => { const [c, w] = k.split('_'); return <g key={k}><path d={d} transform="translate(3 5)" stroke="#6b5a38" strokeOpacity={0.35} strokeWidth={+w} strokeLinecap="round" /><path d={d} stroke={c} strokeWidth={+w} strokeLinecap="round" /><path d={d} transform="translate(-1.5 -2)" stroke="#fff" strokeOpacity={0.4} strokeWidth={+w * 0.25} strokeLinecap="round" /></g>; })}
      <path d={`M${nx + 230} ${ny - 246 - dip}C${nx + 60} ${ny - 420 + wave(t, 3) * 30} ${nx - 380} ${ny * 0.3 - 40} ${420} ${470 + wave(t, 2) * 30}S180 760 90 1100`} transform="translate(10 18)" stroke="#6b5a38" strokeOpacity={0.2} strokeWidth={8} fill="none" />
      <path d={`M${nx + 230} ${ny - 246 - dip}C${nx + 60} ${ny - 420 + wave(t, 3) * 30} ${nx - 380} ${ny * 0.3 - 40} ${420} ${470 + wave(t, 2) * 30}S180 760 90 1100`} stroke={s.c} strokeWidth={8} fill="none" />
      <g transform={`translate(${nx} ${ny - dip}) rotate(-47)`}><path d="M0 0L60 -9H350Q372 0 350 9H60Z" fill="#6b5a38" opacity={0.25} transform="translate(-10 26)" /><path d="M0 0L60 -9H350Q372 0 350 9H60Z" fill="url(#k312n)" /><rect x={306} y={-3.5} width={40} height={7} rx={3.5} fill="#8d7d62" /></g>
    </svg>
  );
};
