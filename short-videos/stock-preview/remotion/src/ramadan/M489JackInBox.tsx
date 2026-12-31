import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Poster sarkas vintaj: engkol berputar, kotak terbuka, sabit atas spring melantun, kemudian ditelan semula. */
const CX = 960, BY = 960, BW = 210, BT = 610;
const NV = '#1d2f52', RD = '#c8402f', CR = '#f6e5c2', GD = '#e3a53a', TL = '#2f7f7a';
const sm = (x: number) => { const q = Math.min(1, Math.max(0, x)); return q * q * (3 - 2 * q); };
const star = (R: number, q: number, n: number) => 'M' + Array.from({length: n * 2}, (_, i) => { const a = (i / (n * 2)) * TAU - Math.PI / 2, k = i % 2 ? R * q : R; return `${(Math.cos(a) * k).toFixed(1)} ${(Math.sin(a) * k).toFixed(1)}`; }).join('L') + 'Z';
const GRN = (() => { const r = mulberry32(5); return Array.from({length: 1100}, () => `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}h${(1 + r() * 3).toFixed(1)}`).join(''); })();
const BIT = (() => { const r = mulberry32(8); return Array.from({length: 32}, (_, i) => ({a: -Math.PI / 2 + (r() - 0.5) * 2.5, v: 260 + r() * 460, s: 10 + r() * 16, k: i % 3, c: [RD, GD, TL, CR][Math.floor(r() * 4)], q: r()})); })();

export const M489JackInBox: React.FC = () => {
  const t = (useT() + 0.36) % 1, f = t - 0.24;
  const e = f < 0 ? 0 : f < 0.4 ? 1 + 0.62 * Math.exp(-f * 11) * Math.cos(f * 62 - 0.35) * (f < 0.02 ? f / 0.02 : 1) - Math.exp(-f * 90) : 1 - sm((f - 0.4) / 0.2);
  const ex = Math.max(0, e), hgt = 330 * ex, sway = f > 0 ? 15 * Math.exp(-f * 6) * Math.sin(f * 48) * Math.min(1, ex) : 0, lid = f < 0 ? 0 : f < 0.4 ? Math.min(1, f / 0.018) * 128 + 10 * Math.exp(-f * 14) * Math.sin(f * 80) : 128 * (1 - sm((f - 0.55) / 0.1));
  const rattle = f < 0 ? 3.4 * wave(t, 30) * sm((t - 0.1) / 0.12) : 0, crank = 360 * (f < 0 ? sm(t / 0.24) * 2 : 2 + sm((f - 0.36) / 0.3) * 2);
  const base = BT + 40, topY = base - hgt, topX = CX + Math.sin((sway * Math.PI) / 180) * hgt * 1.6;
  const at = (q: number) => ({x: CX + (topX - CX) * q * q, y: base + (topY - base) * q}), coils = 9;
  const out = ex > 0.16;
  const spring = (front: boolean) => Array.from({length: coils * 2}, (_, i) => { if ((i % 2 === 0) !== front) return null; const a = at(i / (coils * 2)), b = at((i + 1) / (coils * 2)), s = i % 2 ? 1 : -1, w = 62; return <path key={i} d={`M${a.x + s * w} ${a.y}Q${(a.x + b.x) / 2} ${(a.y + b.y) / 2 + (front ? 24 : -14)} ${b.x - s * w} ${b.y}`} stroke={front ? GD : '#9a6a1c'} strokeWidth={front ? 15 : 12} fill="none" strokeLinecap="round" />; });
  const ray = Array.from({length: 32}, (_, i) => i);
  return (
    <AbsoluteFill style={{background: CR}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="ag" cx=".5" cy=".5" r=".75"><stop offset=".5" stopColor="#7a4a1c" stopOpacity="0" /><stop offset="1" stopColor="#7a4a1c" stopOpacity=".45" /></radialGradient><clipPath id="up"><rect x={0} y={0} width={W} height={BT + 6} /></clipPath>
          <linearGradient id="gm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe6a0" /><stop offset=".5" stopColor="#efb748" /><stop offset="1" stopColor="#b47719" /></linearGradient></defs>
        <rect width={W} height={H} fill={CR} />
        <g transform={`rotate(${22.5 * t} ${CX} 640)`}>{ray.map((i) => i % 2 ? <path key={i} transform={`rotate(${i * 11.25} ${CX} 640)`} d={`M${CX} 640L${CX - 128} -700H${CX + 128}Z`} fill={i % 4 === 1 ? '#efc98a' : '#eab7a0'} opacity={0.75} /> : null)}</g>
        {/* tirai sarkas */}
        {[0, 1].map((k) => <g key={k} transform={k ? `translate(${W} 0) scale(-1 1)` : undefined}><path d={`M0 0H330C${300 + 10 * wave(t, 1)} 220 210 420 96 560C${70 + 8 * wave(t, 1, 0.2)} 700 90 900 ${70 + 10 * wave(t, 1, 0.4)} 1080H0Z`} fill={RD} />{[60, 130, 200, 265].map((x, i) => <path key={x} d={`M${x} 0C${x - 8} 220 ${x * 0.66} 420 ${x * 0.3} 560`} stroke="#8f2418" strokeWidth={13} fill="none" opacity={0.5} />)}<path d="M20 548Q80 590 122 536" stroke={GD} strokeWidth={22} fill="none" strokeLinecap="round" /><path d={`M96 566l-12 70M104 562l8 74M90 566l-30 62`} stroke={GD} strokeWidth={8} strokeLinecap="round" /></g>)}
        {Array.from({length: 12}, (_, i) => <path key={i} d={`M${i * 160} 0H${i * 160 + 160}V46Q${i * 160 + 80} ${126 + 5 * wave(t, 2, i * 0.1)} ${i * 160} 46Z`} fill={i % 2 ? CR : NV} stroke={GD} strokeWidth={5} />)}
        <path d={`M0 ${BY - 10}H${W}V${H}H0Z`} fill={NV} /><path d={`M0 ${BY - 10}H${W}`} stroke={GD} strokeWidth={8} />{Array.from({length: 25}, (_, i) => <path key={i} transform={`translate(${i * 80} ${BY + 50})`} d={star(20, 0.45, 5)} fill={i % 2 ? CR : GD} />)}
        <ellipse cx={CX + 20} cy={BY} rx={320} ry={22} fill="#0d182e" opacity={0.55} />
        {/* serpihan */}
        {f > 0 && f < 0.36 && BIT.map((b, i) => { const q = f / 0.36, d = 1 - (1 - q) ** 2.6; return <g key={i} transform={`translate(${CX + Math.cos(b.a) * b.v * d} ${BT - 20 + Math.sin(b.a) * b.v * d + 430 * q * q}) rotate(${600 * q * (b.q - 0.5)}) scale(${Math.min(1, q * 9) * Math.min(1, (1 - q) * 4)})`}>{b.k === 0 ? <path d={star(b.s, 0.45, 5)} fill={b.c} /> : b.k === 1 ? <circle r={b.s * 0.5} fill={b.c} /> : <path d={`M${-b.s} 0Q${-b.s / 2} ${-b.s} 0 0T${b.s} 0`} stroke={b.c} strokeWidth={6} fill="none" strokeLinecap="round" />}</g>; })}
        <g transform={`translate(${rattle} ${Math.abs(rattle) * -0.5}) rotate(${rattle * 0.25} ${CX} ${BY})`}>
          {/* penutup belakang */}
          <g transform={`translate(${CX - BW} ${BT}) rotate(${-lid})`}><path d={`M-10 -30H${BW * 2 + 10}V4H-10Z`} fill={NV} stroke={GD} strokeWidth={6} /><path d={star(12, 0.5, 5)} transform={`translate(${BW} -13)`} fill={GD} /></g>
          {out && <path d={`M${CX - BW + 10} ${BT}H${CX + BW - 10}V${BT + 40}H${CX - BW + 10}Z`} fill="#0d182e" />}
          {out && <g clipPath="url(#up)">{spring(false)}{spring(true)}
            <g transform={`translate(${topX} ${topY - 118}) rotate(${sway * 1.6 - 8}) scale(${1 - 0.1 * (ex - 1)} ${1 + 0.1 * (ex - 1)})`}><path d="M-70 96Q0 142 70 96L84 126Q0 176 -84 126Z" fill={RD} stroke={NV} strokeWidth={5} />{[-60, -20, 20, 60].map((x, i) => <circle key={i} cx={x} cy={128 - Math.abs(x) * 0.12} r={9} fill={CR} />)}<path d="M24 -128A132 132 0 1 0 126 72A107 107 0 1 1 24 -128Z" fill="url(#gm)" stroke={NV} strokeWidth={8} strokeLinejoin="round" /><path d="M-92 -40Q-112 24 -70 74" stroke="#fff6d8" strokeWidth={13} fill="none" strokeLinecap="round" /><g transform={`translate(52 -18) rotate(${-sway * 3 + 10 * wave(t, 2)}) scale(1.05)`}><path d={star(50, 0.48, 5)} fill={RD} stroke={NV} strokeWidth={7} strokeLinejoin="round" /><circle r={9} fill={CR} /></g></g></g>}
          {/* kotak */}
          <path d={`M${CX - BW} ${BT}H${CX + BW}V${BY}H${CX - BW}Z`} fill={RD} stroke={NV} strokeWidth={8} strokeLinejoin="round" /><path d={`M${CX - BW + 26} ${BT + 28}H${CX + BW - 26}V${BY - 28}H${CX - BW + 26}Z`} fill={TL} stroke={GD} strokeWidth={8} />
          <g transform={`translate(${CX} ${(BT + BY) / 2})`}><path d={star(118, 0.72, 8)} fill={CR} stroke={NV} strokeWidth={6} /><path d={star(80, 0.6, 8)} fill={GD} /><circle r={36} fill={RD} stroke={NV} strokeWidth={5} /><path d={star(22, 0.45, 5)} fill={CR} />{[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b], i) => <path key={i} d={star(20, 0.4, 4)} transform={`translate(${a * 148} ${b * 112})`} fill={GD} />)}</g>
          <path d={`M${CX - BW - 14} ${BT - 4}H${CX + BW + 14}V${BT + 22}H${CX - BW - 14}Z`} fill={NV} stroke={GD} strokeWidth={5} />
          {f < 0 || f > 0.62 ? <g transform={`translate(${CX - BW} ${BT}) rotate(${-lid})`}><path d={`M-14 -34H${BW * 2 + 14}V4H-14Z`} fill={NV} stroke={GD} strokeWidth={6} />{[0.2, 0.5, 0.8].map((q) => <path key={q} d={star(12, 0.5, 5)} transform={`translate(${BW * 2 * q} -15)`} fill={GD} />)}</g> : null}
          <g transform={`translate(${CX + BW} 800)`}><rect x={-4} y={-16} width={58} height={32} rx={6} fill={GD} stroke={NV} strokeWidth={6} /><g transform={`translate(54 0)`}><path d={`M0 0V${86 * Math.cos((crank * Math.PI) / 180)}`} stroke={NV} strokeWidth={34} strokeLinecap="round" /><path d={`M0 0V${86 * Math.cos((crank * Math.PI) / 180)}`} stroke={GD} strokeWidth={20} strokeLinecap="round" /><g transform={`translate(0 ${86 * Math.cos((crank * Math.PI) / 180)})`}><rect x={-6} y={-19} width={76} height={38} rx={19} fill={CR} stroke={NV} strokeWidth={6} /></g></g></g>
        </g>
        <path d={GRN} stroke={CR} strokeWidth={2.4} opacity={0.35} /><rect width={W} height={H} fill="url(#ag)" />
      </svg>
    </AbsoluteFill>
  );
};
