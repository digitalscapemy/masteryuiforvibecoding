import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Makro rendah: empat kaki unta melangkah di pasir, tapak lebar menekan, debu terangkat dan jejak ditinggalkan. */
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
const GY = 850, A = 230, ST = 0.6, K = 2, STR = (2 * A) / ST, SC = STR * K; // tatal SC px setiap loop
const ease = (q: number) => (1 - Math.cos(q * Math.PI)) / 2;
const foot = (p: number) => { p = ((p % 1) + 1) % 1; if (p < ST) return {x: A - (2 * A * p) / ST, y: 0, r: p > ST - 0.12 ? ((p - ST + 0.12) / 0.12) * 16 : 0, s: Math.min(1, p / 0.08, (ST - p) / 0.08), p}; const q = (p - ST) / (1 - ST); return {x: -A + 2 * A * ease(q), y: -Math.sin(q * Math.PI) * 130, r: 16 * (1 - q) + Math.sin(q * Math.PI) * 26, s: 0, p}; };
const RIP = (() => { const r = mulberry32(9); return Array.from({length: 46}, () => ({x: r() * SC, y: GY + 26 + r() * 200, w: 90 + r() * 220, o: 0.25 + r() * 0.4})); })();
const PEB = (() => { const r = mulberry32(19); return Array.from({length: 70}, () => ({x: r() * SC, y: GY + 20 + r() * 210, r: 3 + r() * 8, c: r()})); })();
export const K052CamelStride: React.FC = () => {
  const t = useT(), off = t * SC;
  const leg = (hx: number, ph: number, front: boolean, far: boolean) => {
    const f = foot(t * K + ph), X = hx + f.x, Y = GY + f.y - (far ? 26 : 0), hip: Pt = [hx + (front ? 10 : -20), -260 + wave(t, K * 2, ph) * 8];
    const b = front ? 1 : -1, kx = (hip[0] + X) / 2 + b * (front ? 26 : 62) + (-f.y / 130) * (b * 40 + (front ? 40 : 0)), ky = 330 + f.y * 0.55, ank: Pt = [X - 6 - f.r * 0.6, Y - 96];
    const c = far ? ['#6b4a34', '#4a3022'] : ['#d9a565', '#a06c3a'];
    return <g>
      {!far && <ellipse cx={X + 14} cy={GY + 8} rx={120 - Math.abs(f.y) * 0.3} ry={18 - Math.abs(f.y) * 0.05} fill="#7a4a20" opacity={0.42} />}
      <path d={tube([hip, [(hip[0] + kx) / 2, 60], [kx, ky], [(kx + ank[0]) / 2, (ky + ank[1]) / 2], ank], [200, 150, 92, 56, 62])} fill={far ? c[0] : `url(#${front ? 'l1' : 'l2'})`} />
      <ellipse cx={kx} cy={ky} rx={50} ry={62} fill={c[0]} /><ellipse cx={kx + 8} cy={ky + 4} rx={26} ry={34} fill={c[1]} opacity={0.6} />
      {!far && Array.from({length: 16}, (_, i) => { const u = i / 16; return <path key={i} d={`M${f1(kx + (ank[0] - kx) * u - 18 + (i % 4) * 11)} ${f1(ky + (ank[1] - ky) * u)}q-3 14 2 26`} stroke="#8a5a2e" strokeWidth={3} fill="none" opacity={0.4} strokeLinecap="round" />; })}
      <g transform={`translate(${f1(X)} ${f1(Y)}) rotate(${f1(f.r)} 40 0)`}><path d={`M-34 -108C-46 -70 -70 -44 -80 -22C-90 4 -60 ${8 + f.s * 6} 0 ${8 + f.s * 6}C64 ${8 + f.s * 6} 118 4 112 -20C104 -46 50 -58 32 -108Z`} fill={c[0]} /><path d={`M-80 -20C-90 6 -60 ${10 + f.s * 6} 0 ${10 + f.s * 6}C64 ${10 + f.s * 6} 118 6 112 -20C70 -6 -30 -4 -80 -20Z`} fill={c[1]} /><path d="M40 -46Q56 -22 52 4" stroke={far ? '#2c1b12' : '#6b4220'} strokeWidth={6} fill="none" /><path d="M78 -26q22 -4 34 8q-10 10 -30 6ZM44 -22q-2 14 4 24" fill="#3a2416" /></g>
      {/* debu & semburan pasir */}
      {!far && f.p < 0.34 && Array.from({length: 13}, (_, i) => { const u = f.p / 0.34, a = Math.PI + 0.25 + (i / 12) * (Math.PI - 0.5), R = u * (90 + (i % 4) * 34); return <circle key={i} cx={f1(X + Math.cos(a) * (60 + R))} cy={f1(GY + 2 + Math.sin(a) * R * 0.5)} r={f1((10 + (i % 3) * 7) * Math.sin(Math.PI * Math.min(1, 0.02 + u)))} fill="#f7d9a3" opacity={0.75 * (1 - u)} />; })}
      {!far && f.y !== 0 && f.y > -110 && f.x < 40 && Array.from({length: 11}, (_, i) => { const u = Math.min(1, -f.y / 110); return <circle key={i} cx={f1(X - 50 + (i % 5) * 22 - u * i * 6)} cy={f1(Y + 14 + u * ((i * 37) % 60))} r={4 + (i % 3) * 2} fill="#e9bf7e" opacity={(1 - u) * 0.95} />; })}
    </g>;
  };
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1c4fa8" /><stop offset=".6" stopColor="#5f9be0" /><stop offset="1" stopColor="#cfe3ee" /></linearGradient><linearGradient id="d1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f3c987" /><stop offset="1" stopColor="#d99a50" /></linearGradient><linearGradient id="gd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7d596" /><stop offset=".4" stopColor="#e6b163" /><stop offset="1" stopColor="#b97a34" /></linearGradient>
          {['l1', 'l2'].map((id) => <linearGradient key={id} id={id} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#eec28a" /><stop offset=".5" stopColor="#d09a5a" /><stop offset="1" stopColor="#8f5d30" /></linearGradient>)}<linearGradient id="tp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a2010" stopOpacity=".5" /><stop offset="1" stopColor="#3a2010" stopOpacity="0" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#sk)" /><circle cx={1500} cy={210} r={92} fill="#fff6d8" /><circle cx={1500} cy={210} r={140 + 8 * wave(t, 1)} fill="#fff6d8" opacity={0.25} />
        {[0, 1].map((k) => <path key={k} transform={`translate(${k * W - t * W} 0)`} d="M0 640C200 560 380 520 560 600C760 680 900 560 1100 520C1300 490 1420 600 1560 640C1700 680 1820 680 1920 640V900H0Z" fill="#e9b978" />)}
        {[0, 1].map((k) => <g key={'b' + k} transform={`translate(${k * W - ((t * 2) % 1) * W} 0)`}><path d="M0 740C260 640 460 660 700 740C900 800 1120 700 1340 680C1560 670 1760 720 1920 740V960H0Z" fill="url(#d1)" /><path d="M700 740C900 800 1120 700 1340 680C1200 740 1080 800 940 860C860 830 780 780 700 740Z" fill="#b9793a" opacity={0.5} /></g>)}
        {leg(1210, 0.75, true, true)}{leg(560, 0.25, false, true)}
        <path d={`M-20 ${GY - 16}Q500 ${GY - 34} 960 ${GY - 18}T1940 ${GY - 22}V1100H-20Z`} fill="url(#gd)" />
        {[-1, 0, 1, 2].map((k) => <g key={k} transform={`translate(${f1(k * SC - (off % SC))} 0)`}>
          {RIP.map((r, i) => <g key={i}><path d={`M${f1(r.x)} ${r.y}q${r.w / 4} -11 ${r.w / 2} 0t${r.w / 2} 0`} stroke="#fff0c9" strokeWidth={5} fill="none" opacity={r.o} strokeLinecap="round" /><path d={`M${f1(r.x)} ${r.y + 7}q${r.w / 4} -11 ${r.w / 2} 0t${r.w / 2} 0`} stroke="#a8692a" strokeWidth={4} fill="none" opacity={r.o * 0.7} strokeLinecap="round" /></g>)}
          {PEB.map((p, i) => <ellipse key={i} cx={p.x} cy={p.y} rx={p.r} ry={p.r * 0.6} fill={p.c > 0.5 ? '#8f5a28' : '#fbe3b4'} />)}
        </g>)}
        {/* tapak tertinggal */}
        {[[560, 0], [1210, 0.5]].flatMap(([hx, ph]) => Array.from({length: 5}, (_, i) => { const land = ((i - 3) - ph), tt = t * K - land; const x = hx + A - (tt * STR); return tt > ST && x > -160 ? <g key={hx + '-' + i} transform={`translate(${f1(x + 10)} ${GY + 12})`}><ellipse rx={98} ry={17} fill="#a8692a" opacity={0.65} /><ellipse cx={-6} cy={4} rx={82} ry={10} fill="#fbe0a8" opacity={0.7} /><path d="M20 -12V10" stroke="#fbe0a8" strokeWidth={6} opacity={0.7} /></g> : null; }))}
        {leg(560, 0, false, false)}{leg(1210, 0.5, true, false)}
        <path d="M-40 -40H1960V60C1500 150 1300 40 900 70C600 90 300 150 -40 50Z" fill="#a06c3a" /><path d="M-40 -40H1960V60C1500 150 1300 40 900 70C600 90 300 150 -40 50Z" fill="url(#tp)" /><path d="M200 78C500 120 700 82 900 72C1200 54 1500 140 1800 90" stroke="#e9bf86" strokeWidth={8} fill="none" opacity={0.5} />
        {Array.from({length: 13}, (_, i) => <g key={i} transform={`translate(${180 + i * 130} ${76 + Math.sin(i * 1.7) * 18}) rotate(${wave(t, K, i * 0.06) * 13})`}><path d="M0 0V42" stroke="#8b1e2e" strokeWidth={8} /><circle cy={46} r={13} fill="#f2b632" /><path d="M-15 54Q0 44 15 54L21 118H-21Z" fill={i % 2 ? '#c9302c' : '#1f6f8f'} /><path d="M-7 58L-9 116M7 58L9 116M0 56V116" stroke="#000" strokeWidth={2} opacity={0.25} /></g>)}
        {Array.from({length: 30}, (_, i) => { const u = (t * 2 + i * 0.618) % 1; return <circle key={i} cx={2000 - u * 2200} cy={500 + ((i * 97) % 420) + Math.sin(TAU * (u * 2 + i)) * 20} r={1.6 + (i % 4)} fill="#ffe9bd" opacity={Math.sin(Math.PI * u) * 0.75} />; })}
      </svg>
    </AbsoluteFill>
  );
};
