import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kimpal automatik pada rangka bajak: muncung atas rel bergerak kiri → kanan, meninggalkan kumai panas yang menyejuk; padam semasa balik. */
const ss = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
const rnd = mulberry32(279);
const X0 = 420, X1 = 1500, SY = 742, NB = 90;
const SP = Array.from({length: 130}, () => ({p: rnd(), a: -Math.PI * (0.06 + rnd() * 0.88), v: 240 + rnd() * 620, k: 13 + Math.floor(rnd() * 9), w: 1.6 + rnd() * 3.4, u: rnd()}));
const SMK = Array.from({length: 16}, () => ({p: rnd(), dx: rnd() - 0.5, r: 40 + rnd() * 60}));
const SCR = Array.from({length: 150}, () => ({x: rnd() * W, y: rnd() * 280, l: 30 + rnd() * 160, o: rnd() * 0.14}));

export const F279WeldSeam: React.FC = () => {
  const t = (useT() + 0.34) % 1, q = useT();
  const go = Math.min(1, Math.max(0, (t - 0.04) / 0.68)), ret = ss((t - 0.77) / 0.19), hx = X0 + (X1 - X0) * (go - ret), on = ss((t - 0.03) / 0.01) * (1 - ss((t - 0.725) / 0.008));
  const lift = ss((t - 0.74) / 0.05) * (1 - ss((t - 0.95) / 0.05)) * 60;
  const fl = on * (0.8 + 0.1 * wave(q, 47) + 0.1 * wave(q, 71, 0.3)), weave = wave(q, 60) * 5 * on;
  const tip = {x: hx + weave, y: SY - 40 - lift};
  const heat = (x: number) => { const at = 0.04 + ((x - X0) / (X1 - X0)) * 0.68, d = t - at; return d < 0 ? -1 : d; };
  const col = (d: number) => { const k = Math.min(1, d / 0.24); const c = k < 0.12 ? [255, 250, 220] : k < 0.4 ? [255, 190 - (k - 0.12) * 330, 70] : [230 - (k - 0.4) * 240, 90 - (k - 0.4) * 10, 40 + (k - 0.4) * 70]; return `rgb(${c.map((v) => Math.round(v)).join(',')})`; };
  const fade = 1 - ss((t - 0.9) / 0.09); // panel lama diganti panel baru
  return (
    <AbsoluteFill style={{background: '#030817'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="b279" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#071433" /><stop offset="1" stopColor="#030817" /></linearGradient>
          <radialGradient id="g279"><stop offset="0" stopColor="#ffffff" /><stop offset=".07" stopColor="#d9f3ff" stopOpacity=".95" /><stop offset=".25" stopColor="#5cb8ff" stopOpacity=".5" /><stop offset="1" stopColor="#2f6bff" stopOpacity="0" /></radialGradient>
          <radialGradient id="l279" gradientUnits="userSpaceOnUse" cx={hx} cy={SY - 20} r="620"><stop offset="0" stopColor="#bfe6ff" stopOpacity=".95" /><stop offset=".3" stopColor="#4a92e8" stopOpacity=".5" /><stop offset="1" stopColor="#1c3f8c" stopOpacity="0" /></radialGradient>
          <linearGradient id="p279" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a4d73" /><stop offset="1" stopColor="#131d38" /></linearGradient>
          <linearGradient id="v279" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0d1730" /><stop offset="1" stopColor="#293a5e" /></linearGradient>
          <linearGradient id="m279" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#24324f" /><stop offset=".4" stopColor="#93a9cf" /><stop offset="1" stopColor="#1a2540" /></linearGradient>
          <linearGradient id="o279" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7a3b0d" /><stop offset=".35" stopColor="#ff9a3c" /><stop offset="1" stopColor="#8a4210" /></linearGradient>
          <radialGradient id="s279"><stop offset="0" stopColor="#9cc8ff" stopOpacity=".22" /><stop offset="1" stopColor="#9cc8ff" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#b279)" />
        {/* latar: siluet cakera bajak dan rangka bengkel */}
        {[200, 560, 920, 1280, 1640].map((x, i) => <g key={x} transform={`translate(${x} 500)`}><circle r={150} fill="#0b1836" stroke="#1d376e" strokeWidth={4} /><circle r={112} fill="none" stroke="#162b59" strokeWidth={3} /><circle r={34} fill="#0f2147" stroke="#1d376e" strokeWidth={4} />{Array.from({length: 10}, (_, k) => <path key={k} d="M-16 -150L0 -164L16 -150" fill="#0b1836" stroke="#1d376e" strokeWidth={4} transform={`rotate(${k * 36 + i * 9})`} />)}</g>)}
        <circle cx={hx} cy={SY - 40} r={760} fill="url(#g279)" opacity={0.34 * fl} />
        {/* plat menegak + plat mendatar (sambungan T) */}
        <path d="M0 520H1920V742H0Z" fill="url(#v279)" /><path d="M0 520H1920" stroke="#6b86bd" strokeWidth={4} opacity={0.7} />
        {[150, 400, 650, 900, 1150, 1400, 1650, 1880].map((x) => <g key={x}><circle cx={x} cy={596} r={25} fill="#050b1c" stroke="#3f5788" strokeWidth={5} /><path d={`M${x - 17} 612A25 25 0 0 0 ${x + 17} 612`} stroke="#7d9ad0" strokeWidth={3} fill="none" opacity={0.6} /></g>)}
        <path d="M0 742H1920L1920 1080H0Z" fill="url(#p279)" /><g transform="translate(0 770)">{SCR.map((s, i) => <path key={i} d={`M${s.x} ${s.y}l${s.l} ${-s.l * 0.06}`} stroke="#bcd3ff" strokeWidth={2} opacity={s.o} />)}</g>
        <rect y={520} width={W} height={560} fill="url(#l279)" opacity={fl} />
        {/* pantulan arka pada plat bawah */}
        <ellipse cx={hx} cy={880} rx={90} ry={150} fill="url(#g279)" opacity={0.42 * fl} />
        {/* kumai */}
        <path d={`M${X0} ${SY}H${X1}`} stroke="#02050d" strokeWidth={6} />
        <g opacity={fade}>{Array.from({length: NB}, (_, i) => { const x = X0 + ((i + 0.5) / NB) * (X1 - X0), d = heat(x); return d >= 0 && <g key={i}><ellipse cx={x} cy={SY + 1} rx={14} ry={19} fill={col(d)} stroke="#0c1022" strokeWidth={2.5} /><path d={`M${x + 4} ${SY - 14}q8 14 0 29`} stroke={d < 0.1 ? '#fffbe0' : '#a9b7d6'} strokeWidth={2.6} fill="none" opacity={d < 0.24 ? 0.9 : 0.5} /></g>; })}
          {Array.from({length: 24}, (_, i) => { const x = X0 + (i / 23) * (X1 - X0), d = heat(x); return d >= 0 && d < 0.24 && <ellipse key={i} cx={x} cy={SY} rx={54} ry={42} fill="#ff7a22" opacity={0.17 * (1 - d / 0.24)} />; })}</g>
        {/* rel + troli */}
        <rect x={-20} y={150} width={1960} height={44} fill="#16223f" stroke="#43598a" strokeWidth={4} /><path d="M0 162H1920" stroke="#8fa8d8" strokeWidth={3} opacity={0.6} />{Array.from({length: 49}, (_, i) => <path key={i} d={`M${i * 40} 180v12`} stroke="#5c74a8" strokeWidth={5} />)}
        <path d={`M${hx + 20} 130C${hx - 160} ${20 + 20 * Math.sin(hx / 200)} ${hx * 0.5 + 200} 60 ${300} -30`} stroke="#0a1022" strokeWidth={24} fill="none" /><path d={`M${hx + 20} 126C${hx - 160} ${16 + 20 * Math.sin(hx / 200)} ${hx * 0.5 + 200} 56 ${300} -34`} stroke="#ff9a3c" strokeWidth={5} fill="none" opacity={0.8} />
        <g transform={`translate(${hx} 0)`}><rect x={-110} y={112} width={220} height={122} rx={16} fill="#22335a" stroke="#7d9ad0" strokeWidth={4} />{[-68, 68].map((x) => <g key={x} transform={`translate(${x} 172) rotate(${(hx / 26) * 57.3})`}><circle r={28} fill="#0a1022" stroke="#93a9cf" strokeWidth={5} /><path d="M-18 0H18M0 -18V18" stroke="#93a9cf" strokeWidth={5} /></g>)}<rect x={-22} y={128} width={44} height={20} rx={6} fill={on > 0.5 ? '#6dffb0' : '#ff5a4a'} />
          <g transform={`translate(${weave} ${-lift})`}><rect x={-22} y={226} width={44} height={260} fill="url(#m279)" stroke="#0a1022" strokeWidth={4} /><rect x={-46} y={410} width={92} height={96} rx={14} fill="url(#o279)" stroke="#0a1022" strokeWidth={4} /><path d="M-30 506H30L24 606H-24Z" fill="url(#m279)" stroke="#0a1022" strokeWidth={4} /><path d="M-24 606H24L15 672H-15Z" fill="#d18b45" stroke="#0a1022" strokeWidth={4} /><path d="M0 672V700" stroke="#e8f2ff" strokeWidth={6} /></g></g>
        {/* asap */}
        {SMK.map((m, i) => { const z = (q * 3 + m.p) % 1; return <ellipse key={i} cx={hx - 20 + m.dx * 120 * z + z * 60} cy={690 - z * 460} rx={m.r * (0.4 + z)} ry={m.r * (0.4 + z) * 0.8} fill="url(#s279)" opacity={on * Math.sin(z * Math.PI)} />; })}
        {/* arka */}
        {on > 0 && <g><circle cx={tip.x} cy={SY - 16} r={230 + 40 * fl} fill="url(#g279)" opacity={fl} /><path d={`M${tip.x} ${SY - 44}L${tip.x - 13} ${SY + 2}H${tip.x + 13}Z`} fill="#fff" /><path d={Array.from({length: 8}, (_, i) => { const a = (i / 8) * TAU + 0.2, r = (i % 2 ? 120 : 210) * (0.8 + 0.3 * fl); return `M${tip.x} ${SY - 14}L${tip.x + Math.cos(a) * r} ${SY - 14 + Math.sin(a) * r}`; }).join('')} stroke="#dff4ff" strokeWidth={4} opacity={0.55 * fl} /></g>}
        {SP.map((s, i) => { const z = (q * s.k + s.p) % 1, born = t - (z / s.k), L = 0.9 * z; if (on < 0.5 || born < 0.04) return null; const ox = hx - ((X1 - X0) / 0.68) * (z / s.k), x = ox + Math.cos(s.a) * s.v * L, y = SY - 14 + Math.sin(s.a) * s.v * L * 0.75 + 760 * L * L, L2 = Math.max(0, L - 0.045), x2 = ox + Math.cos(s.a) * s.v * L2, y2 = SY - 14 + Math.sin(s.a) * s.v * L2 * 0.75 + 760 * L2 * L2; return y < 1060 && <path key={i} d={`M${x2} ${y2}L${x} ${y}`} stroke={z < 0.35 ? '#fff' : z < 0.7 ? '#ffd98a' : '#ff8a3c'} strokeWidth={s.w} strokeLinecap="round" opacity={1 - z * 0.7} />; })}
      </svg>
    </AbsoluteFill>
  );
};
