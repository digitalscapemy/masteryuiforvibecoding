import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Makro lutsinar condong: cip polimer dengan dua saluran selari berkelok, cecair merah & biru, membran berpori berdenyut di tengah. */
const r = mulberry32(378);
const K = (x: number, y: number, z = 0) => [760 + x * 0.93 + y * -0.42, 560 + x * -0.24 + y * 0.6 - z]; // satah condong
const Pt = (a: number[][], z = 0, c = true) => 'M' + a.map((p) => K(p[0], p[1], z).map((v) => v.toFixed(1)).join(' ')).join('L') + (c ? 'Z' : '');
const line = (f: (u: number) => number[], n = 90) => Array.from({length: n + 1}, (_, i) => f(i / n));
// laluan: masuk -> gelung -> ruang tengah -> keluar
const PA = line((u) => { const x = -560 + u * 1120, m = Math.min(1, Math.max(0, (Math.abs(x) - 190) / 90)); return [x, -26 - 130 * m - (m > 0.98 ? 50 * Math.sin((Math.abs(x) - 280) / 40) * Math.min(1, (Math.abs(x) - 280) / 40) * (Math.abs(x) < 480 ? 1 : 0) : 0)]; }, 220);
const PB = PA.map(([x, y]) => [x, -y]);
const BUB = Array.from({length: 46}, () => ({p: r(), o: (r() - 0.5) * 24, s: 3 + r() * 6, k: 1 + Math.floor(r() * 2)}));
const CELL = Array.from({length: 34}, (_, i) => ({x: -180 + (i % 17) * 22.5, y: i < 17 ? -22 : 22, p: r()}));
const at = (P: number[][], u: number) => { const f = u * (P.length - 1), i = Math.min(P.length - 2, Math.floor(f)), q = f - i; return [P[i][0] + (P[i + 1][0] - P[i][0]) * q, P[i][1] + (P[i + 1][1] - P[i][1]) * q]; };

export const D378OrganChip: React.FC = () => {
  const t = useT(), st = 9 * wave(t, 3), Z = 74;
  const chan = (P: number[][], c: string[], id: number) => <g key={id} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={Pt(P, 16, false)} stroke="#0d3a4f" strokeWidth={50} opacity={0.3} transform="translate(8 20)" /><path d={Pt(P, 30, false)} stroke={c[2]} strokeWidth={50} /><path d={Pt(P, 34, false)} stroke={c[1]} strokeWidth={40} /><path d={Pt(P, 40, false)} stroke={c[0]} strokeWidth={13} opacity={0.75} /><path d={Pt(P, 41, false)} stroke="#fff" strokeWidth={6} opacity={0.8} strokeDasharray="44 120" strokeDashoffset={(id ? 1 : -1) * t * 164 * 5} /></g>;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e2f1f6" /><stop offset="0.55" stopColor="#a5cddb" /><stop offset="1" stopColor="#4f8ba3" /></linearGradient><linearGradient id="tp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.75" /><stop offset="0.45" stopColor="#dff3f8" stopOpacity="0.28" /><stop offset="1" stopColor="#fff" stopOpacity="0.55" /></linearGradient><linearGradient id="sd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e8f7fb" stopOpacity="0.85" /><stop offset="1" stopColor="#6fa9bd" stopOpacity="0.8" /></linearGradient><radialGradient id="sh"><stop offset="0" stopColor="#123f52" stopOpacity="0.6" /><stop offset="1" stopColor="#123f52" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#a)" />{[[1620, 230, 240], [1500, 900, 170], [240, 130, 180]].map(([x, y, s], i) => <circle key={i} cx={x + 14 * wave(t, 1, i * 0.3)} cy={y} r={s} fill="#fff" opacity={0.12} />)}
      <ellipse cx={790} cy={710} rx={800} ry={270} fill="url(#sh)" transform="rotate(-13 790 710)" />
      {/* slaid kaca bawah */}
      <path d={Pt([[-690, -330], [690, -330], [690, 330], [-690, 330]], -16)} fill="#cfe9f1" opacity={0.75} stroke="#fff" strokeWidth={5} />
      {/* blok polimer */}
      <path d={`${Pt([[-620, 270], [620, 270]], 0, false)}L${K(620, 270, Z).join(' ')}L${K(-620, 270, Z).join(' ')}Z`} fill="url(#sd)" /><path d={`${Pt([[620, 270], [620, -270]], 0, false)}L${K(620, -270, Z).join(' ')}L${K(620, 270, Z).join(' ')}Z`} fill="#8fc0d0" opacity={0.8} />
      <path d={Pt([[-620, -270], [620, -270], [620, 270], [-620, 270]], 4)} fill="#bfe0ea" opacity={0.6} />
      {/* kebuk vakum tepi */}
      {[-1, 1].map((d) => <path key={d} d={Pt([[-200, d * (92 + st)], [200, d * (92 + st)], [200, d * 122], [-200, d * 122]], 30)} fill="#fff" opacity={0.55} stroke="#6fa9bd" strokeWidth={3} />)}
      {chan(PA, ['#ff9aa8', '#e8405c', '#8f1530'], 0)}{chan(PB, ['#9fd4ff', '#2f86e0', '#123f8c'], 1)}
      {/* ruang tengah + membran */}
      <path d={Pt([[-215, -54 - st * 0.4], [215, -54 - st * 0.4], [215, 0], [-215, 0]], 38)} fill="#e8405c" /><path d={Pt([[-215, 0], [215, 0], [215, 54 + st * 0.4], [-215, 54 + st * 0.4]], 38)} fill="#2f86e0" />
      <path d={Pt([[-215, -5], [215, -5], [215, 5], [-215, 5]], 44)} fill="#fff" />{Array.from({length: 22}, (_, i) => { const p = K(-205 + i * 19.5 * (1 + 0), 0, 44); return <circle key={i} cx={p[0]} cy={p[1]} r={3} fill="#7a5a86" />; })}
      {CELL.map((c, i) => { const p = K(c.x * (1 + st * 0.004), c.y, 46), w = 12 + st * 0.12; return <g key={i} transform={`translate(${p[0]} ${p[1] + 1.5 * wave(t, 3, c.p)}) rotate(-14)`}><ellipse rx={w} ry={9} fill={c.y < 0 ? '#ffd0d6' : '#d8c8ff'} stroke={c.y < 0 ? '#b8304a' : '#5a3fb0'} strokeWidth={2} /><circle r={3.6} fill={c.y < 0 ? '#b8304a' : '#5a3fb0'} /></g>; })}
      {[PA, PB].map((P, k) => BUB.filter((_, i) => i % 2 === k).map((b, i) => { const q = (t * b.k + b.p) % 1, u = k ? 1 - q : q, p = at(P, u), z = K(p[0], p[1] + b.o * 0.7, 42); return <circle key={`${k}${i}`} cx={z[0]} cy={z[1]} r={b.s * Math.min(1, q * 14, (1 - q) * 14)} fill={k ? '#e2f3ff' : '#ffdbe1'} opacity={0.85} />; }))}
      {/* permukaan atas lutsinar */}
      <path d={Pt([[-620, -270], [620, -270], [620, 270], [-620, 270]], Z)} fill="url(#tp)" stroke="#fff" strokeWidth={6} strokeLinejoin="round" /><path d={Pt([[-560, -270], [-330, -270], [-60, 270], [-330, 270]], Z)} fill="#fff" opacity={0.16} />
      {/* port + tiub */}
      {[[PA[0], '#e8405c', -1], [PA[PA.length - 1], '#e8405c', 1], [PB[0], '#2f86e0', -1], [PB[PB.length - 1], '#2f86e0', 1]].map(([p, c, d], i) => { const P = p as number[], z = K(P[0], P[1], Z), y2 = z[1] - 330 - (i > 1 ? -60 : 0), dd = d as number; const dp = `M${z[0]} ${z[1]}V${z[1] - 90}C${z[0]} ${z[1] - 230} ${z[0] + dd * 60 + 8 * wave(t, 1, i * 0.2)} ${y2} ${z[0] + dd * 190} ${y2 - 210}L${z[0] + dd * 330} -260`; return <g key={i}><ellipse cx={z[0]} cy={z[1]} rx={42} ry={25} fill="#fff" opacity={0.9} /><ellipse cx={z[0]} cy={z[1]} rx={27} ry={16} fill={c as string} /><path d={dp} stroke="#eaf8fc" strokeWidth={34} fill="none" opacity={0.75} /><path d={dp} stroke={c as string} strokeWidth={18} fill="none" /><path d={dp} stroke="#fff" strokeWidth={5} fill="none" opacity={0.7} strokeDasharray="50 90" strokeDashoffset={((i % 2) ^ (i > 1 ? 1 : 0) ? -1 : 1) * t * 140 * 6} transform="translate(-5 0)" /><rect x={z[0] - 22} y={z[1] - 58} width={44} height={56} rx={10} fill="#f6fcfe" stroke="#a5cddb" strokeWidth={3} /></g>; })}
    </svg>
  );
};
void TAU;
