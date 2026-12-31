import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kamera meluncur ke hadapan dalam rumah hijau tomato: 5 bahagian setiap loop, rangka kaca dan pokok berulang. */
const VX = 960, VY = 500, FO = 760, BAY = 260, NB = 15, HT = 330;
const p3 = (x: number, y: number, z: number): [number, number] => [VX + (x * FO) / z, VY + (y * FO) / z];
const PL = (() => { const r = mulberry32(71); return Array.from({length: 5 * 2 * 2}, () => ({lv: Array.from({length: 15}, () => ({x: (r() - 0.5) * 120, y: -r() * 440, a: r() * 360, s: 0.75 + r() * 0.6, c: Math.floor(r() * 3)})), to: Array.from({length: 4}, () => ({x: (r() - 0.5) * 100, y: -60 - r() * 330, c: r(), n: 2 + Math.floor(r() * 3)})), p: r()})); })();
const LEAF = 'M0 0C-10 -14 -34 -16 -40 -34C-24 -34 -22 -40 -30 -56C-14 -54 -6 -62 0 -80C6 -62 14 -54 30 -56C22 -40 24 -34 40 -34C34 -16 10 -14 0 0Z';

export const F024GreenhouseTunnel: React.FC = () => {
  const t = useT(), adv = 5 * BAY * t;
  const bays: React.ReactNode[] = [];
  for (let i = NB + 5; i >= 0; i--) {
    const z = 150 + i * BAY - adv; if (z < 95 || z > 150 + NB * BAY) continue;
    const far = Math.min(1, (150 + NB * BAY - z) / 900), near = Math.min(1, (z - 95) / 130), k = FO / z, id = i % 5, haze = Math.min(0.9, z / 4300);
    const arch = (R: number, zz: number) => { const o: string[] = []; for (let q = 0; q <= 26; q++) { const a = Math.PI * (1 + q / 26); const [x, y] = p3(R * Math.cos(a), -40 + R * 0.78 * Math.sin(a), zz); o.push(`${x.toFixed(1)} ${y.toFixed(1)}`); } const b = p3(R, 330, zz), a0 = p3(-R, 330, zz); return `M${a0.join(' ')}L${o.join('L')}L${b.join(' ')}`; };
    bays.push(<g key={'a' + i} fill="none" opacity={far}>
      <path d={arch(780, z)} stroke="#6f9aa3" strokeWidth={22 * k} /><path d={arch(772, z)} stroke="#f4fdff" strokeWidth={11 * k} />
      {/* palang melintang + tali gantung */}
      {(() => { const a = p3(-690, -330, z), b = p3(690, -330, z); return <path d={`M${a.join(' ')}L${b.join(' ')}`} stroke="#dcecef" strokeWidth={8 * k} />; })()}
      {i % 2 === 0 ? (() => { const c = p3(0, -330, z + 60), sw = 6 * wave(t, 2, id * 0.2); return <g transform={`translate(${c[0]} ${c[1]}) scale(${FO / (z + 60)}) rotate(${sw})`}><path d="M0 0V46" stroke="#5b7a82" strokeWidth={5} /><circle cy={78} r={40} fill="#4e6d75" /><circle cy={78} r={33} fill="#cfe6ea" /><g transform={`rotate(${360 * 15 * t} 0 78)`}>{[0, 120, 240].map((a) => <path key={a} d="M0 78C14 70 16 52 4 48C-8 52 -6 70 0 78Z" fill="#4e6d75" transform={`rotate(${a} 0 78)`} />)}</g></g>; })() : null}
    </g>);
    for (const zz of [z + 130, z]) for (const sd of [-1, 1]) {
      if (zz < 120) continue; const kk = FO / zz, P = PL[((id * 2 + (zz === z ? 0 : 1)) * 2 + (sd > 0 ? 1 : 0)) % 20], [x, y] = p3(sd * 330, HT, zz), nr = 1, sw = 2.200 * wave(t, 2, P.p);
      const g = [['#2f7a3c', '#4a9b46', '#7cc05a'], ['#5f9f6c', '#7ab87a', '#a3d391']][zz > 1700 ? 1 : 0];
      bays.push(<g key={i + '-' + zz + sd} transform={`translate(${x} ${y}) scale(${kk})`} opacity={far * nr}>
        <rect x={-64} y={-26} width={128} height={56} rx={9} fill="#fdfdfb" /><rect x={-64} y={4} width={128} height={26} rx={9} fill="#c8d5d2" />
        <path d={`M0 -20C${8 + sw} -160 ${-10 + sw} -300 0 -650`} stroke="#e9f3ec" strokeWidth={3.500} fill="none" /><path d={`M0 -20C${14 + sw} -140 ${-14 + sw} -280 ${sw} -440`} stroke="#4f8a3a" strokeWidth={13} fill="none" strokeLinecap="round" />
        {P.lv.map((l, q) => <g key={q} transform={`translate(${l.x * 0.45 + sw * 2} ${l.y - 40}) rotate(${(l.x > 0 ? 70 : -70) + (l.a - 180) * 0.25 + sw * 2}) scale(${l.s * 1.35})`}><path d={LEAF} fill={g[l.c]} /><path d="M0 0V-70M0 -26L-24 -40M0 -26L24 -40" stroke={g[2]} strokeWidth={2.600} fill="none" /></g>)}
        {P.to.map((o, q) => <g key={q} transform={`translate(${o.x * 0.8 + sw} ${o.y}) rotate(${sw * 3})`}><path d="M0 -26C-2 0 2 26 0 56" stroke="#4f8a3a" strokeWidth={5} fill="none" />{Array.from({length: o.n + 1}, (_, m) => { const c = o.c + m * 0.13; return <g key={m} transform={`translate(${m % 2 ? 17 : -15} ${m * 21})`}><circle r={21} fill={c > 0.86 ? '#9cc24a' : c > 0.66 ? '#f39a2f' : '#d8301f'} /><circle cx={-6} cy={-7} r={7} fill="#fff" opacity={0.5} /><path d="M-9 -17L0 -23L9 -17L2 -14L0 -8L-2 -14Z" fill="#3f7a2c" /></g>; })}</g>)}
        <rect x={-90} y={-520} width={180} height={560} fill="#e8f6ee" opacity={haze * 0.55} style={{mixBlendMode: 'normal'}} visibility="hidden" />
      </g>);
    }
    void near;
  }
  const fl = (x: number) => { const a = p3(x, HT + 30, 96), b = p3(x, HT + 30, 4200); return [a, b]; };
  const quad = (x0: number, x1: number, y = HT + 30) => { const a = p3(x0, y, 96), b = p3(x1, y, 96), c = p3(x1, y, 4200), d = p3(x0, y, 4200); return `M${a.join(' ')}L${b.join(' ')}L${c.join(' ')}L${d.join(' ')}Z`; };
  void fl;
  return (
    <AbsoluteFill style={{background: '#e9f7f2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="f24s" cx="0.5" cy="0.46" r="0.75"><stop offset="0" stopColor="#ffffff" /><stop offset="0.3" stopColor="#e6f7f6" /><stop offset="0.75" stopColor="#a9dbe4" /><stop offset="1" stopColor="#7fc3d6" /></radialGradient>
          <linearGradient id="f24f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#eef6ee" /><stop offset="1" stopColor="#b9c9b6" /></linearGradient>
          <radialGradient id="f24g"><stop offset="0" stopColor="#fffdf0" /><stop offset="0.4" stopColor="#fffbe4" stopOpacity="0.8" /><stop offset="1" stopColor="#fffbe4" stopOpacity="0" /></radialGradient>
          <linearGradient id="f24r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.4" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#f24s)" />
        {/* palang kaca memanjang */}
        {Array.from({length: 13}, (_, q) => { const a = Math.PI * (1 + q / 12), x = 780 * Math.cos(a), y = -40 + 780 * 0.78 * Math.sin(a), n = p3(x, y, 96), f = p3(x, y, 4200); return <path key={q} d={`M${n.join(' ')}L${f.join(' ')}`} stroke="#fff" strokeWidth={5} opacity={0.75} />; })}
        {[-0.9, -0.5, 0.35, 0.8].map((q, i) => { const n = p3(1500 * q, -700, 420), f = p3(1700 * q + 60 * wave(t, 1, i / 4), -700, 1200); return <path key={i} d={`M${n.join(' ')}L${f.join(' ')}L${VX + (f[0] - VX) * 0.3} 700L${n[0] * 0.8 + VX * 0.2} 900Z`} fill="url(#f24r)" opacity={0.5} />; })}
        <path d={quad(-900, 900)} fill="url(#f24f)" /><path d={quad(-150, 150)} fill="#fbfdf7" /><path d={quad(-460, -206)} fill="#8fae86" opacity={0.6} /><path d={quad(206, 460)} fill="#8fae86" opacity={0.6} />
        {/* garis lantai bergerak + rel */}
        {Array.from({length: 34}, (_, i) => { const z = 110 + i * (BAY / 2) - (adv % (BAY / 2)); if (z < 100) return null; const a = p3(-150, HT + 30, z), b = p3(150, HT + 30, z); return <path key={i} d={`M${a.join(' ')}L${b.join(' ')}`} stroke="#b7c9bd" strokeWidth={(9 * FO) / z / 2} opacity={Math.min(1, (4400 - z) / 2500)} />; })}
        {[-110, 110].map((x) => { const a = p3(x, HT + 26, 96), b = p3(x, HT + 26, 4200), c = p3(x + 14, HT + 26, 96); return <path key={x} d={`M${a.join(' ')}L${b.join(' ')}L${c.join(' ')}Z`} fill="#7fa0a6" />; })}
        {bays}
        <circle cx={VX} cy={VY + 14} r={250} fill="url(#f24g)" />
        {Array.from({length: 40}, (_, i) => { const u = (2 * t + i * 0.137) % 1, z = 1500 - 1350 * u, [x, y] = p3(((i * 197) % 560) - 280, ((i * 89) % 420) - 260, z); return <circle key={i} cx={x} cy={y} r={(3.500 * FO) / z / 2} fill="#fffbe0" opacity={0.6 * Math.sin(Math.PI * u) * (0.6 + 0.4 * Math.sin(TAU * (3 * t + i * 0.3)))} />; })}
      </svg>
    </AbsoluteFill>
  );
};
