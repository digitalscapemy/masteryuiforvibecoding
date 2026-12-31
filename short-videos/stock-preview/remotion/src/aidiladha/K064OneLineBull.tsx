import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Satu garisan tanpa putus: dakwat bergerak membentuk lembu jantan, kemudian garisan yang sama ditarik keluar semula. */
type Pt = [number, number];
const f1 = (n: number) => n.toFixed(1);
/** Lengkung licin (Catmull-Rom) melalui titik. */
const curve = (p: Pt[], closed = true) => {
  const n = p.length, g = (i: number) => (closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
    d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`;
  }
  return closed ? d + 'Z' : d;
};
/** Tiub berlainan tebal sepanjang titik (kaki, leher, tanduk, ekor). */
const tube = (p: Pt[], w: number[]) => {
  const l: Pt[] = [], r: Pt[] = [];
  p.forEach(([x, y], i) => {
    const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], q = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const nx = (-(b[1] - a[1]) / q) * w[i] / 2, ny = ((b[0] - a[0]) / q) * w[i] / 2;
    l.push([x + nx, y + ny]); r.unshift([x - nx, y - ny]);
  });
  return curve([...l, ...r]);
};
const S = 1.5, OX = 120, OY = 180;
// satu laluan: masuk dari kiri, ekor, belakang, bonggol, kepala, tanduk, leher, kaki depan, perut, kaki belakang, keluar ke kanan
const P: Pt[] = ([[-160, 470], [-40, 476], [60, 470], [110, 440], [104, 380], [84, 330], [92, 280], [120, 246], [150, 210], [200, 186], [280, 184], [350, 196], [420, 192], [470, 150], [520, 120], [566, 134], [606, 168], [640, 166],
  [662, 140], [690, 112], [730, 96], [752, 58], [748, 100], [724, 130], [704, 150], [738, 152], [790, 132], [778, 164], [742, 178], [768, 212], [800, 244], [820, 274], [810, 304], [776, 304], [744, 288], [716, 268], [704, 300], [688, 344], [650, 366], [636, 390], [634, 430], [640, 470], [660, 474], [664, 462], [612, 460], [606, 410], [590, 360], [560, 350], [540, 400], [536, 440], [546, 474], [520, 476], [506, 460], [508, 400], [500, 350], [440, 356], [360, 360], [300, 346], [270, 330], [262, 380], [276, 420], [270, 474], [240, 476], [236, 440], [222, 400], [196, 350], [170, 330], [158, 380], [140, 410], [150, 474], [180, 478], [300, 482], [500, 484], [760, 482], [980, 476], [1180, 470], [1340, 474]] as Pt[]).map(([x, y]) => [OX + x * S, OY + y * S]);
const DENSE = (() => { const o: Pt[] = []; for (let i = 0; i < P.length - 1; i++) { const g = (k: number) => P[Math.max(0, Math.min(P.length - 1, k))], [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; for (let k = 0; k < 12; k++) { const u = k / 12, f = (q: 0 | 1) => 0.5 * (2 * b[q] + (c[q] - a[q]) * u + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * u * u + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * u ** 3); o.push([f(0), f(1)]); } } o.push(P[P.length - 1]); const L = [0]; for (let i = 1; i < o.length; i++) L.push(L[i - 1] + Math.hypot(o[i][0] - o[i - 1][0], o[i][1] - o[i - 1][1])); const T = L[L.length - 1], n = 1100; let j = 0; return Array.from({length: n}, (_, i): Pt => { const s = (i / (n - 1)) * T; while (j < L.length - 2 && L[j + 1] < s) j++; const u = (s - L[j]) / (L[j + 1] - L[j] || 1); return [o[j][0] + (o[j + 1][0] - o[j][0]) * u, o[j][1] + (o[j + 1][1] - o[j][1]) * u]; }); })();
const ez = (u: number) => u * u * (3 - 2 * u);
export const K064OneLineBull: React.FC = () => {
  const t0 = useT(), t = (t0 + 0.55) % 1, n = DENSE.length;
  const head = t < 0.46 ? ez(t / 0.46) : 1, tail = t > 0.72 ? ez((t - 0.72) / 0.28) : 0, a = Math.floor(tail * (n - 1)), b = Math.floor(head * (n - 1));
  const wob = (p: Pt, i: number): Pt => [p[0] + 2.4 * wave(t0, 2, i / 160), p[1] + 2.8 * wave(t0, 2, i / 120 + 0.3)];
  const pts = DENSE.slice(a, b + 1).map((p, i) => wob(p, i + a)), full = head === 1 && tail === 0;
  // ketebalan berubah macam berus
  const seg: React.ReactNode[] = []; for (let i = 0; i < pts.length - 1; i += 6) { const q = pts.slice(i, i + 8), k = i + a, w = 8 + 5.5 * Math.sin(k / 31) + 3 * Math.sin(k / 11); seg.push(<path key={k} d={'M' + q.map((p) => `${f1(p[0])} ${f1(p[1])}`).join('L')} stroke="#16130f" strokeWidth={f1(w)} fill="none" strokeLinecap="round" strokeLinejoin="round" />); }
  const tip = pts[pts.length - 1], sun = 0.94 + 0.03 * wave(t0, 1), sp = full ? (t - 0.46) / 0.26 : 0;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="pp" cx=".45" cy=".4" r=".9"><stop offset="0" stopColor="#faf4e6" /><stop offset="1" stopColor="#e3d6bd" /></radialGradient><pattern id="fb" width="260" height="260" patternUnits="userSpaceOnUse">{Array.from({length: 120}, (_, i) => <path key={i} d={`M${(i * 71) % 260} ${(i * 127) % 260}q${(i % 11) - 5} ${(i % 5) - 2} ${((i * 7) % 26) - 13} ${(i % 7) - 3}`} stroke={i % 2 ? '#fff' : '#a08a60'} strokeWidth={1} fill="none" opacity={0.32} />)}</pattern></defs>
        <rect width={W} height={H} fill="url(#pp)" />
        <g transform={`translate(760 470) scale(${sun})`}><path d={'M' + Array.from({length: 72}, (_, i) => { const q = (i / 72) * TAU, r = 330 + 7 * Math.sin(i * 1.7) + 5 * Math.sin(i * 0.9 + 1); return `${f1(Math.cos(q) * r)} ${f1(Math.sin(q) * r)}`; }).join('L') + 'Z'} fill="#d43f27" /><path d={'M' + Array.from({length: 60}, (_, i) => { const q = 2.2 + (i / 60) * 2.6, r = 306 + 5 * Math.sin(i * 1.1); return `${f1(Math.cos(q) * r)} ${f1(Math.sin(q) * r)}`; }).join('L')} stroke="#f0785a" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.6} />{Array.from({length: 26}, (_, i) => <circle key={i} cx={Math.cos(i * 2.4) * (30 + i * 11)} cy={Math.sin(i * 2.4) * (30 + i * 11)} r={2 + (i % 4)} fill="#faf4e6" opacity={0.5} />)}</g>
        <g transform="translate(9 12)" opacity={0.12}>{pts.length > 1 && <path d={'M' + pts.map((p) => `${f1(p[0])} ${f1(p[1])}`).join('L')} stroke="#5a3a1c" strokeWidth={9} fill="none" strokeLinejoin="round" />}</g>
        {seg}
        {b > 660 && a < 560 && <><circle cx={OX + 742 * S} cy={OY + 200 * S} r={9} fill="#16130f" /><path d={`M${OX + 800 * S} ${OY + 268 * S}q9 -7 12 4`} stroke="#16130f" strokeWidth={6} fill="none" strokeLinecap="round" /></>}
        {head < 1 && head > 0 && <circle cx={tip[0]} cy={tip[1]} r={11 + 2 * wave(t0, 12)} fill="#16130f" />}
        {full && [0, 0.3, 0.6].map((o, i) => { const u = (sp - o + 0) / 0.4; if (u < 0 || u > 1) return null; const k = Math.floor(u * (n - 1)), p = wob(DENSE[k], k); return <circle key={i} cx={p[0]} cy={p[1]} r={13 * Math.sin(Math.PI * u) + 3} fill="#d43f27" />; })}
        {[[1500, 860, 13], [1560, 900, 6], [1470, 910, 5], [1620, 850, 4], [220, 200, 9], [260, 236, 4]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r * (1 + 0.06 * wave(t0, 1, i * 0.2))} fill="#16130f" opacity={0.75} />)}
        {Array.from({length: 7}, (_, i) => { const u = (t0 + i / 7) % 1; return <path key={i} transform={`translate(${f1(1300 + Math.sin(u * TAU + i) * 90 + i * 60)} ${f1(-30 + u * 1140)}) rotate(${f1(u * 400 + i * 50)}) scale(${0.6 + (i % 3) * 0.2})`} d="M0 -34C26 -18 26 16 0 36C-26 16 -26 -18 0 -34Z" fill={i % 2 ? '#d43f27' : '#16130f'} opacity={0.8} />; })}
        <rect width={W} height={H} fill="url(#fb)" />
      </svg>
    </AbsoluteFill>
  );
};
