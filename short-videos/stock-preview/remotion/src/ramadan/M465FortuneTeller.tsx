import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Lipatan ramalan kertas (atas): mulut membuka mendatar dan menegak bergilir, lapan muka bercorak berlorek. */
const CX = 960, CY = 540, S = 520;
type V = [number, number, number];
const st = (R: number, q: number, n: number) => 'M' + Array.from({length: n * 2}, (_, i) => { const a = (i / (n * 2)) * TAU - Math.PI / 2, k = i % 2 ? R * q : R; return `${(Math.cos(a) * k).toFixed(1)} ${(Math.sin(a) * k).toFixed(1)}`; }).join('L') + 'Z';
const sm = (x: number) => { const q = Math.min(1, Math.max(0, x)); return q * q * (3 - 2 * q); };
const COL = [[255, 143, 120], [255, 205, 92], [98, 190, 176], [128, 134, 214]], ICO = ['M7 -25A26 26 0 1 0 25 13A21 21 0 1 1 7 -25Z', st(27, 0.46, 5), st(26, 0.76, 8), 'M-20 26V-4C-20 -20 -7 -22 0 -36C7 -22 20 -20 20 -4V26Z'];
const FIB = (() => { const r = mulberry32(30); return Array.from({length: 340}, () => `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}q${(r() * 30 - 15).toFixed(0)} ${(r() * 20 - 10).toFixed(0)} ${(r() * 44 - 22).toFixed(0)} ${(r() * 30 - 15).toFixed(0)}`).join(''); })();
const PROPS = [[210, 230, -18, 0], [1700, 220, 24, 1], [230, 860, 14, 2], [1720, 850, -28, 3]];

export const M465FortuneTeller: React.FC = () => {
  const t = useT();
  // o: -1 = terbuka menegak, 1 = terbuka mendatar; empat pertukaran setiap gelung
  const raw = wave(t, 4, 0.2), o = Math.sign(raw) * sm(Math.abs(raw) * 1.25), rot = 6 * wave(t, 1), amt = Math.abs(o);
  const ax = 0.62 + 0.23 * o, ay = 0.62 - 0.23 * o, C: V = [0, 0, -0.1 - 0.25 * amt];
  const M: V[] = [[ax * 0.7, 0, 0.62], [0, ay * 0.7, 0.62], [-ax * 0.7, 0, 0.62], [0, -ay * 0.7, 0.62]];
  const T: V[] = [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([a, b]): V => [a * (0.12 + 0.8 * ax), b * (0.12 + 0.8 * ay), 0.86]);
  const p = (v: V) => { const k = 1 + v[2] * 0.16; return [CX + v[0] * S * k, CY + v[1] * S * k]; };
  const tri = (a: V, b: V, c: V) => 'M' + [a, b, c].map((v) => p(v).map((n) => n.toFixed(1)).join(' ')).join('L') + 'Z';
  const lit = (a: V, b: V, c: V) => { const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], w = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]; let n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]; if (n[2] < 0) n = n.map((q) => -q); const l = Math.hypot(...n) || 1; return 0.7 + 0.38 * Math.max(0, (n[0] * -0.42 + n[1] * -0.5 + n[2] * 0.76) / l); };
  const sh = (c: number[], k: number) => `rgb(${c.map((v) => Math.round(Math.min(255, v * k))).join(' ')})`;
  const hull = 'M' + [0, 1, 2, 3].flatMap((k) => [M[k], T[k]]).map((v) => p(v).join(' ')).join('L') + 'Z';
  return (
    <AbsoluteFill style={{background: '#f3e7d8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg" cx=".28" cy=".18" r="1"><stop offset="0" stopColor="#fffaf2" /><stop offset=".6" stopColor="#f1e2d0" /><stop offset="1" stopColor="#d9bfa2" /></radialGradient><filter id="bl" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="12" /></filter></defs>
        <rect width={W} height={H} fill="url(#bg)" /><path d={FIB} stroke="#b98f68" strokeWidth={1.6} fill="none" opacity={0.28} />
        <g fill="none" stroke="#c99f7c" strokeWidth={3} strokeDasharray="14 12" opacity={0.4}><circle cx={CX} cy={CY} r={500} /><path d={st(490, 0.76, 8)} transform={`translate(${CX} ${CY}) rotate(${45 * t})`} /></g>
        {/* kertas origami lain di sudut */}
        {PROPS.map(([x, y, a, c], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + 3 * wave(t, 1, i * 0.25)})`}><rect x={-96} y={-96} width={192} height={192} fill="#6b4528" opacity={0.2} transform="translate(12 16)" /><rect x={-96} y={-96} width={192} height={192} fill={sh(COL[c], 1.04)} /><path d="M-96 96L96 -96V96Z" fill={sh(COL[c], 0.88)} /><path d="M-96 -96L96 96M-96 96L96 -96" stroke="#fff" strokeWidth={3} opacity={0.55} strokeDasharray="10 8" /><path d={ICO[c]} transform="scale(2)" fill="#fff" opacity={0.88} /></g>)}
        <path d={hull} fill="#4a2c18" opacity={0.42} filter="url(#bl)" transform={`rotate(${rot} ${CX} ${CY}) translate(34 46)`} />
        <g transform={`rotate(${rot} ${CX} ${CY})`} strokeLinejoin="round">
          {[0, 1, 2, 3].map((k) => {
            const m1 = M[k], m2 = M[(k + 1) % 4], tp = T[k], c = COL[k], l1 = lit(C, m1, tp), l2 = lit(C, tp, m2);
            const cen = (a: V, b: V) => { const A = p(C), B = p(a), D = p(b), x = (A[0] + B[0] + D[0]) / 3, y = (A[1] + B[1] + D[1]) / 3; return {x: x + (((B[0] + D[0]) / 2) - A[0]) * 0.1, y: y + (((B[1] + D[1]) / 2) - A[1]) * 0.1}; }, a = cen(m1, tp), b = cen(tp, m2);
            const s1 = 0.7 + 0.75 * (k % 2 ? ay : ax), s2 = 0.7 + 0.75 * (k % 2 ? ax : ay);
            // muka luar (poket) sedikit terjulur di bawah tepi
            const O1: V = [tp[0] * 1.13, tp[1] * 1.13, 0.2];
            return <g key={k}><path d={tri(m1, O1, m2)} fill={sh(c, 0.6)} /><path d={tri(m1, tp, O1)} fill={sh(c, 0.72)} /><path d={tri(m2, tp, O1)} fill={sh(c, 0.62)} />
              <path d={tri(C, m1, tp)} fill={sh(k % 2 ? [255, 250, 240] : c, l1 * 1.02)} stroke="#fff" strokeOpacity={0.5} strokeWidth={2} /><path d={tri(C, tp, m2)} fill={sh(k % 2 ? c : [255, 250, 240], l2 * 1.02)} stroke="#fff" strokeOpacity={0.5} strokeWidth={2} />
              <path d={ICO[k]} transform={`translate(${a.x} ${a.y}) rotate(${k * 90 + 22}) scale(${s1 * 1.25})`} fill={k % 2 ? sh(c, l1) : '#fff'} opacity={0.92} /><path d={ICO[(k + 2) % 4]} transform={`translate(${b.x} ${b.y}) rotate(${k * 90 + 68}) scale(${s2 * 1.25})`} fill={k % 2 ? '#fff' : sh(c, l2)} opacity={0.92} />
              <path d={`M${p(C).join(' ')}L${p(tp).join(' ')}`} stroke="#000" strokeWidth={3} opacity={0.12} /></g>;
          })}
          {[0, 1, 2, 3].map((k) => <path key={k} d={`M${p(C).join(' ')}L${p(M[k]).join(' ')}`} stroke="#fff" strokeWidth={4} opacity={0.75} />)}
          <circle cx={p(C)[0]} cy={p(C)[1]} r={13} fill="#4a2c18" opacity={0.35} />
        </g>
        {Array.from({length: 14}, (_, i) => { const u = (t * 4 + i / 14 + 0.12) % 1, a = (i / 14) * TAU + 0.2, d = 470 + 120 * u; return <path key={i} d={st(15, 0.45, 5)} transform={`translate(${CX + Math.cos(a) * d * 1.1} ${CY + Math.sin(a) * d * 0.86}) rotate(${u * 160}) scale(${Math.sin(Math.PI * u) * 1.1})`} fill={sh(COL[i % 4], 0.98)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
