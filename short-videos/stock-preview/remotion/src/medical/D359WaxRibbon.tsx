import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Mikrotom: blok lilin turun melepasi mata pisau, setiap hirisan tisu bersambung jadi reben dan terapung di tab air. */
const D = [190, -120], EX = 640, EY = 500, L = 168, CUTS = 6;
type P = [number, number];
const pts = (a: P[]) => a.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
/** Laluan reben: turun ikut muka pisau, melengkung, kemudian rata atas air. */
const S1 = 300, R = 190, ANG = 0.9, S2 = S1 + R * ANG;
const path = (s: number): P => {
  const c = Math.cos(ANG), n = Math.sin(ANG);
  if (s < S1) return [EX + s * c, EY + s * n];
  const x1 = EX + S1 * c, y1 = EY + S1 * n;
  if (s < S2) { const q = ANG - (s - S1) / R; return [x1 + R * (n - Math.sin(q)), y1 + R * (Math.cos(q) - c)]; }
  return [x1 + R * n + (s - S2), y1 + R * (1 - c)];
};
const rnd = mulberry32(359);
const outline = (cx: number, cy: number, r: number, k: number, ph: number): P[] => Array.from({length: 26}, (_, i) => { const q = (i / 26) * TAU, m = r * (1 + 0.16 * Math.sin(3 * q + ph) + 0.09 * Math.sin(5 * q + k)); return [cx + Math.cos(q) * m, cy + Math.sin(q) * m * 0.92]; });
const TISSUE = outline(0.5, 0.5, 0.33, 1, 0.6), INNER = outline(0.47, 0.52, 0.17, 2, 2.2), LUMEN = outline(0.45, 0.53, 0.075, 3, 1);
const CELLS = Array.from({length: 26}, () => { const q = rnd() * TAU, r = 0.2 + rnd() * 0.09; return [0.5 + Math.cos(q) * r, 0.5 + Math.sin(q) * r * 0.92] as P; });
const ease = (x: number) => x * x * (3 - 2 * x);
const box = (x: number, y: number, w: number, h: number, f: [string, string, string]) => <g><polygon points={pts([[x, y], [x + D[0], y + D[1]], [x + w + D[0], y + D[1]], [x + w, y]])} fill={f[1]} /><polygon points={pts([[x + w, y], [x + w + D[0], y + D[1]], [x + w + D[0], y + h + D[1]], [x + w, y + h]])} fill={f[2]} /><rect x={x} y={y} width={w} height={h} fill={f[0]} /></g>;

export const D359WaxRibbon: React.FC = () => {
  const t = useT(), c = t * CUTS + 0.3, p = c % 1, cut = p < 0.62;
  const adv = cut ? ease(p / 0.62) : 1, by = cut ? 330 + 230 * ease(p / 0.62) : 560 - 230 * ease((p - 0.62) / 0.38);
  const yw = path(S2 + 1)[1];
  const at = (s: number, v: number): P => { const q = path(Math.max(0, s)), k = Math.max(0, Math.min(1, (s - S2) / 200)); return [q[0] + v * D[0], q[1] + v * D[1] + k * 5 * wave(t, 3, -s / 620 + v * 0.2)]; };
  const face = (u: number, v: number): P => [EX - 6 + v * D[0], by - 84 + u * L + v * D[1]];
  const secs = [];
  for (let i = 11; i >= 0; i--) {
    const s0 = (i - 1 + adv) * L;
    if (s0 + L <= 1) continue;
    const m = (a: P[]) => pts(a.map(([u, v]) => at(s0 + u * L, v)));
    const u0 = Math.max(0, -s0 / L), n = 8, top: P[] = [], bot: P[] = [];
    for (let k = 0; k <= n; k++) { const u = u0 + (1 - u0) * (k / n); top.push([u, 0]); bot.unshift([u, 1]); }
    secs.push(<g key={i}><polygon points={m([...top, ...bot])} fill="#fbe9d8" fillOpacity={0.93} stroke="#e2bfa6" strokeWidth={3} strokeLinejoin="round" /><polygon points={m(TISSUE)} fill="#e58fb0" /><polygon points={m(INNER)} fill="#a85a9c" /><polygon points={m(LUMEN)} fill="#fbe9d8" />{CELLS.map((q, k) => { const [x, y] = at(s0 + q[0] * L, q[1]); return s0 + q[0] * L > 0 ? <circle key={k} cx={x} cy={y} r={4} fill="#7a3f86" /> : null; })}<polyline points={m([[1, 0], [1, 1]])} stroke="#d3a68c" strokeWidth={4} fill="none" /></g>);
  }
  const wheel = c * 360;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d9dcae" /><stop offset="1" stopColor="#a9b478" /></linearGradient>
        <linearGradient id="wt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2f6f73" /><stop offset="1" stopColor="#1c4d55" /></linearGradient>
        <linearGradient id="bl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.35" stopColor="#b9c6cc" /><stop offset="0.6" stopColor="#eef4f6" /><stop offset="1" stopColor="#8b9aa3" /></linearGradient>
        <radialGradient id="wh" cx="0.38" cy="0.32" r="0.75"><stop offset="0" stopColor="#5d7180" /><stop offset="1" stopColor="#2b3a46" /></radialGradient>
        <radialGradient id="lm" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#fbfbe2" stopOpacity="0.75" /><stop offset="1" stopColor="#fbfbe2" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" /><ellipse cx={1330} cy={330} rx={900} ry={520} fill="url(#lm)" />
      <rect y={930} width={W} height={150} fill="#7f8b55" />
      {/* tab air */}
      <polygon points={pts([[760, yw + 26], [1000, yw - 172], [1960, yw - 172], [1960, yw + 26]])} fill="url(#wt)" /><polyline points={pts([[1960, yw - 172], [1000, yw - 172], [760, yw + 26]])} fill="none" stroke="#e9eee9" strokeWidth={12} strokeLinejoin="round" />
      {Array.from({length: 7}, (_, i) => <path key={i} d={`M${980 - i * 26} ${yw - 142 + i * 24}` + Array.from({length: 24}, (_, k) => `L${980 - i * 26 + (k + 1) * 42} ${(yw - 142 + i * 24 + 5 * wave(t, 2, (k + 1) / 8 + i * 0.27)).toFixed(1)}`).join('')} fill="none" stroke="#9fd6d0" strokeWidth={3} opacity={0.3} />)}
      {/* badan mikrotom */}
      {box(-40, 250, 330, 700, ['#3b4c59', '#5a6e7c', '#2d3b46'])}
      <rect x={250} y={360} width={26} height={420} rx={13} fill="#1d2831" />
      {/* lengan + blok lilin */}
      {box(268, by - 44, 150, 88, ['#c7d1d6', '#eef3f5', '#8b9aa3'])}
      {box(404, by - 104, 74, 208, ['#e0a63a', '#f5cd72', '#b97f22'])}
      {box(478, by - 84, EX - 6 - 478, L, ['#f6dcc6', '#fff1e3', '#fbe6d3'])}
      <polygon points={pts(TISSUE.map(([u, v]) => face(u, v)))} fill="#e58fb0" /><polygon points={pts(INNER.map(([u, v]) => face(u, v)))} fill="#a85a9c" /><polygon points={pts(LUMEN.map(([u, v]) => face(u, v)))} fill="#fbe9d8" />
      {/* pisau: muka condong + sisi depan */}
      <polygon points={pts([[EX, EY], [EX + D[0], EY + D[1]], [path(S1)[0] + D[0], path(S1)[1] + D[1]], path(S1)])} fill="url(#bl)" />
      <polygon points={pts([[EX, EY], path(S1), [path(S1)[0], 950], [EX + 30, 950]])} fill="#6f808b" /><polygon points={pts([[EX, EY], [EX + 64, EY + 81], [EX + 12, EY + 170]])} fill="#dfe7ea" />
      <circle cx={EX + 92} cy={800} r={34} fill="#2b3a46" /><path d={`M${EX + 72} 800h40`} stroke="#8b9aa3" strokeWidth={9} strokeLinecap="round" />
      {/* bayang reben atas air + reben */}
      <polygon points={pts([at(S2 + 30, 0), at(2000, 0), at(2000, 1), at(S2 + 30, 1)].map(([x, y]) => [x + 10, y + 20] as P))} fill="#0f353c" opacity={0.45} />
      {secs}
      <path d={`M${EX} ${EY}l${D[0]} ${D[1]}`} stroke="#fff" strokeWidth={5} strokeLinecap="round" />
      {/* dinding depan tab */}
      <rect x={760} y={yw + 26} width={1200} height={950 - yw - 26} fill="#e9eee9" /><rect x={760} y={yw + 26} width={1200} height={12} fill="#fff" /><rect x={760} y={926} width={1200} height={24} fill="#b9c4bd" />
      {/* roda tangan */}
      <ellipse cx={132} cy={664} rx={166} ry={160} fill="#17212a" opacity={0.35} /><circle cx={120} cy={640} r={158} fill="url(#wh)" /><circle cx={120} cy={640} r={128} fill="none" stroke="#1d2831" strokeWidth={8} />
      <g transform={`rotate(${wheel} 120 640)`}>{[0, 1, 2].map((k) => <path key={k} d="M120 640V528" transform={`rotate(${k * 120} 120 640)`} stroke="#8b9aa3" strokeWidth={22} strokeLinecap="round" />)}<circle cx={120} cy={524} r={34} fill="#e0a63a" /><circle cx={120} cy={524} r={18} fill="#f5cd72" /></g>
      <circle cx={120} cy={640} r={36} fill="#c7d1d6" />
    </svg>
  );
};
