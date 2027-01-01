import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Line art: garis riak pasir berlapis ditolak oleh alur bola yang bergolek turun, pasir kecil gelongsor. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
/** Lekuk bola golf: titik Fibonacci pada sfera, diputar `a` (radian) ikut arah gerak `dir`, sebagai satu path. */
const dimples = (r: number, a: number, dir = 0, n = 0, tilt = 0.4) => {
  const N = n || (r > 150 ? 300 : r > 45 ? 190 : 90), s = r * (1.72 / Math.sqrt(N)), ca = Math.cos(a), sa = Math.sin(a), cd = Math.cos(dir), sd = Math.sin(dir), f = (v: number) => v.toFixed(r > 60 ? 1 : 2);
  let d = '';
  for (let i = 0; i < N; i++) {
    const y0 = 1 - (2 * (i + 0.5)) / N, q = Math.sqrt(1 - y0 * y0), g = i * 2.399963 + tilt, x0 = q * Math.cos(g), z0 = q * Math.sin(g);
    const u = x0 * ca + z0 * sa, z = -x0 * sa + z0 * ca; if (z < 0.12) continue;
    const x = (u * cd - y0 * sd) * r * 0.985, y = (u * sd + y0 * cd) * r * 0.985, R = s * 0.94, e = R * z, h = Math.hypot(x, y) || 1, ux = x / h, uy = y / h;
    d += `M${f(x - uy * R)} ${f(y + ux * R)}A${f(e)} ${f(R)} ${((Math.atan2(uy, ux) * 180) / Math.PI).toFixed(0)} 1 0 ${f(x + uy * R)} ${f(y - ux * R)}A${f(e)} ${f(R)} ${((Math.atan2(uy, ux) * 180) / Math.PI).toFixed(0)} 1 0 ${f(x - uy * R)} ${f(y + ux * R)}Z`;
  }
  return d;
};
/** Kain bendera berkibar: tiang di x=0, lebar w (negatif = kiri), tinggi h; tri = panji segi tiga. */
const flagD = (w: number, h: number, t: number, k = 2, am = 10, tri = false, ph = 0) => { const P: string[] = [], Q: string[] = []; for (let i = 0; i <= 14; i++) { const u = i / 14, y = am * Math.pow(u, 0.8) * Math.sin(TAU * (k * t - u * 1.15 + ph)), x = w * (u - 0.03 * u * Math.cos(TAU * (k * t - u + ph))); P.push(`${x.toFixed(1)} ${(y + (tri ? u * h * 0.5 : 0)).toFixed(1)}`); Q.unshift(`${x.toFixed(1)} ${(y * 0.9 + h - (tri ? u * h * 0.5 : 0)).toFixed(1)}`); } return `M${P.join('L')}L${Q.join('L')}Z`; };
const Q = (k: number): [number, number] => [lp(1560, 560, k) + 60 * Math.sin(k * 5), lp(360, 940, k ** 1.15)];
const edge = (x: number) => 330 + 50 * Math.sin(x / 330 + 1) - 0.06 * (x - 900);

export const P0091DuneRoll: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.55), k = cl(u / 0.66) ** 1.3, [bx, by] = Q(k), heal = ss(0.8, 0.99, u), o = ss(0, 0.03, u) * (1 - ss(0.74, 0.82, u));
  const gr = A(40, (i) => Q((i / 39) * k));
  const line = (j: number) => { const p: string[] = []; for (let x = -10; x <= 1930; x += 12) { const b = edge(x), y0 = b + 16 + j * 26 + j * j * 0.16, y = y0 + 9 * Math.sin(x / 70 + j * 0.9 + TAU * 0) * (0.5 + 0.5 * Math.sin(x / 400 + j * 0.3)); let d = 0; for (const [gx, gy] of gr) { const dx = x - gx, dy = y0 - gy; if (Math.abs(dy) < 40 && Math.abs(dx) < 110) { const q = Math.exp(-((dx / 44) ** 2) - ((dy / 24) ** 2)); d = Math.max(d, q); } } p.push(`${x} ${(y + 24 * d * (1 - heal)).toFixed(1)}`); } return 'M' + p.join('L'); };
  return (
    <AbsoluteFill style={{background: '#f5ead6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <rect width={W} height={H} fill="#f5ead6" /><circle cx={420} cy={200} r={120} fill="none" stroke="#b5682f" strokeWidth={4} />{A(9, (i) => <path key={i} d={`M${420 - Math.sqrt(Math.max(0, 14400 - (i * 24 - 96) ** 2))} ${200 + i * 24 - 96}H${420 + Math.sqrt(Math.max(0, 14400 - (i * 24 - 96) ** 2))}`} stroke="#b5682f" strokeWidth={2} opacity={0.5} />)}{[0, 0.5].map((p, i) => <path key={i} transform={`translate(${fr(t + p) * 2500 - 290} ${110 + i * 70})`} d="M-150 20Q-150 -20 -100 -18Q-80 -60 -20 -40Q30 -76 80 -30Q140 -34 150 20Z" fill="#f5ead6" stroke="#6b4a2f" strokeWidth={3} />)}
        <path d={`M0 ${edge(0)}${A(81, (i) => `L${i * 24} ${edge(i * 24)}`).join('')}V1080H0Z`} fill="#fbf3e2" />{A(32, (j) => <path key={j} d={line(j)} stroke="#6b4a2f" strokeWidth={1.6 + (j % 4 === 0 ? 1.3 : 0)} fill="none" opacity={0.75} />)}
        <path d={`M0 ${edge(0)}${A(81, (i) => `L${i * 24} ${edge(i * 24)}`).join('')}`} stroke="#3a2a1c" strokeWidth={7} fill="none" /><path d={(() => { const r = mulberry32(4); let d = ''; for (let i = 0; i < 320; i++) { const x = r() * 1930, l = 16 + r() * 34; d += `M${x.toFixed(0)} ${edge(x).toFixed(0)}q${(4 * wave(t, 2, x / 800)).toFixed(1)} ${(-l * 0.6).toFixed(0)} ${((r() - 0.5) * 20 + 9 * wave(t, 2, x / 800)).toFixed(1)} ${(-l).toFixed(0)}`; } return d; })()} stroke="#3f7d4c" strokeWidth={2.6} fill="none" strokeLinecap="round" />
        <path d={`M1250 ${edge(1250)}V60`} stroke="#3a2a1c" strokeWidth={6} /><path d={flagD(190, 100, t, 2, 15)} transform="translate(1253 64)" fill="#f5ead6" stroke="#b5682f" strokeWidth={5} />{A(6, (i) => <path key={i} d={`M${1268} ${80 + i * 15 + 3 * wave(t, 2)}q50 ${12 * wave(t, 2, -0.2)} 160 0`} stroke="#b5682f" strokeWidth={2} fill="none" />)}
        {A(26, (i) => { const q = fr(t * 3 + i * 0.137), v = Math.max(0, k - 0.02 - (i % 6) * 0.03), [x, y] = Q(v), s = i % 2 ? 1 : -1; return k > 0.03 && k < 1 && <circle key={i} cx={x + s * (20 + q * 60)} cy={y + 20 + q * 60} r={3.4 * (1 - q) + 0.8} fill="#6b4a2f" opacity={(1 - q) * 0.8 * o} />; })}
        <g opacity={o}><ellipse cx={bx - 18} cy={by + 40} rx={56} ry={13} fill="#6b4a2f" opacity={0.3} /><circle cx={bx} cy={by} r={46} fill="#fffdf6" stroke="#3a2a1c" strokeWidth={5} /><path d={dimples(44, k * 26, 2.4, 110)} transform={`translate(${bx} ${by})`} fill="none" stroke="#3a2a1c" strokeWidth={1.7} /></g>
      </svg>
    </AbsoluteFill>
  );
};
