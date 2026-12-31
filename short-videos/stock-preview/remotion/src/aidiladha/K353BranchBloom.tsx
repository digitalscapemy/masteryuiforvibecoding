import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const r = mulberry32(53);
type B = {p: [number, number][]; w: number};
const limb = (x: number, y: number, a: number, L: number, w: number, c: number, n = 16): B => { const p: [number, number][] = [[x, y]]; let q = a; for (let i = 0; i < n; i++) { q += c / n + (r() - 0.5) * 0.2; x += Math.cos(q) * (L / n); y += Math.sin(q) * (L / n); p.push([x, y]); } return {p, w}; };
const main = limb(-60, 860, -0.62, 1180, 46, 0.5, 26), subs = [limb(...main.p[7], -1.35, 420, 20, 0.5), limb(...main.p[12], 0.25, 460, 18, -0.75), limb(...main.p[15], -1.2, 380, 16, 0.75), limb(...main.p[20], 0.35, 330, 12, -0.5), limb(...main.p[21], -1.0, 300, 11, 0.4)];
const all = [main, ...subs];
/** Sapuan berus: poligon dengan lebar menipis dan tepi kasar. */
const brush = (b: B, k: number) => { const L: string[] = [], R: string[] = []; b.p.forEach((q, i) => { const n = b.p[Math.min(i + 1, b.p.length - 1)], m = b.p[Math.max(0, i - 1)], dx = n[0] - m[0], dy = n[1] - m[1], d = Math.hypot(dx, dy) || 1, w = (b.w * (1 - (i / b.p.length) * 0.86) * k) / 2, j = 1 + 0.35 * Math.sin(i * 2.7 + b.w); L.push(`${(q[0] - (dy / d) * w * j).toFixed(1)} ${(q[1] + (dx / d) * w * j).toFixed(1)}`); R.push(`${(q[0] + (dy / d) * w * (2 - j)).toFixed(1)} ${(q[1] - (dx / d) * w * (2 - j)).toFixed(1)}`); }); return `M${L.join('L')}L${R.reverse().join('L')}Z`; };
const fl = all.flatMap((b, k) => b.p.map((q, i) => ({q, i, k})).filter(({i}) => i > (k ? 3 : 9) && (i + k) % (k ? 3 : 4) === 0)).map(({q}, n) => ({x: q[0] + (r() - 0.5) * 26, y: q[1] + (r() - 0.5) * 26, s: 0.75 + r() * 0.7, a: r() * 360, d: q[0] / 1700 * 0.24 + r() * 0.05, n})), pt = Array.from({length: 22}, () => [r(), r(), r(), r()]);
const S = (x: number) => { const v = Math.max(0, Math.min(1, x)); return v * v * (3 - 2 * v); };
export const K353BranchBloom: React.FC = () => {
  const t = useT(), u = (t + 0.45) % 1;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="k353b" cx="0.6" cy="0.35" r="0.9"><stop offset="0" stopColor="#fbf6ea" /><stop offset="1" stopColor="#e3d6bd" /></radialGradient><radialGradient id="k353p" cx="0.5" cy="0.95" r="1"><stop offset="0" stopColor="#c92e55" /><stop offset="0.5" stopColor="#f28aa2" /><stop offset="1" stopColor="#fbd3da" /></radialGradient><radialGradient id="k353s"><stop offset="0" stopColor="#e6b450" stopOpacity="0.92" /><stop offset="0.86" stopColor="#e6b450" stopOpacity="0.85" /><stop offset="1" stopColor="#e6b450" stopOpacity="0" /></radialGradient><radialGradient id="k353w"><stop offset="0" stopColor="#5a5a60" stopOpacity="0.28" /><stop offset="1" stopColor="#5a5a60" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#k353b)" />{Array.from({length: 80}, (_, i) => <path key={i} d={`M${(i * 251) % 1920} ${(i * 173) % 1080}q12 ${(i % 5) - 2} ${18 + (i % 7) * 6} 0`} stroke="#b9a57e" strokeOpacity={0.28} strokeWidth={2} fill="none" />)}
      <circle cx={1500} cy={330} r={128} fill="url(#k353s)" />
      <path d="M700 1080Q900 860 1120 930Q1300 800 1500 900Q1720 820 1920 930V1080Z" fill="url(#k353w)" /><path d="M900 1080Q1200 930 1450 1000T1920 960V1080Z" fill="#6a6a70" opacity={0.13} />{[0, 1, 2].map((i) => <ellipse key={i} cx={1350 + i * 200 + wave(t, 1, i * 0.3) * 60} cy={880 + i * 30} rx={330} ry={20} fill="#fbf6ea" opacity={0.6} />)}
      <g transform={`rotate(${wave(t, 1) * 0.7} 0 900)`}>
        {all.map((b, i) => <g key={i}><path d={brush(b, 1.7)} fill="#2a2a30" opacity={0.1} /><path d={brush(b, 1)} fill="#1c1c22" /><path d={brush(b, 0.34)} fill="#6a6a72" opacity={0.5} transform="translate(-3 -5)" /></g>)}
        {fl.map((f, i) => { const o = S((u - 0.04 - f.d) / 0.16) * (1 - S((u - 0.8 - f.d * 0.5) / 0.1)), sw = wave(t, 2, f.d * 2) * 5; return (
          <g key={i} transform={`translate(${f.x} ${f.y}) rotate(${f.a + sw}) scale(${f.s})`}><circle r={11 + (1 - o) * 5} fill="#9c2444" />{o > 0.01 && [0, 1, 2, 3, 4].map((k) => <g key={k} transform={`rotate(${k * 72}) scale(${0.25 + o * 0.75} ${o})`}><path d="M0 0C-34 -18 -34 -58 -8 -64Q0 -56 8 -64C34 -58 34 -18 0 0Z" fill="url(#k353p)" /><path d="M0 -6V-40" stroke="#b72c50" strokeOpacity={0.4} strokeWidth={2.4} /></g>)}{o > 0.3 && Array.from({length: 9}, (_, k) => <g key={k} transform={`rotate(${k * 40}) scale(${o})`}><path d="M0 0V-27" stroke="#7d1534" strokeWidth={2.4} /><circle cy={-28} r={3.6} fill="#f2b53a" /></g>)}</g>); })}
      </g>
      {pt.map(([a, b, c, d], i) => { const p = (t * (d > 0.5 ? 2 : 1) + b) % 1, k = Math.min(1, Math.sin(p * Math.PI) * 5); return <path key={i} transform={`translate(${280 + a * 1200 + p * 300 + wave(t, 2, c) * 40} ${240 + p * 860}) rotate(${p * 540 + c * 360}) scale(${k * (0.5 + c * 0.45)} ${k * (0.35 + 0.4 * Math.abs(wave(t, 3, c)))})`} d="M0 26C-30 10 -30 -24 -6 -30Q0 -22 6 -30C30 -24 30 10 0 26Z" fill="#ee7f99" />; })}<circle r={TAU} cx={-20} cy={-20} />
    </svg>
  );
};
