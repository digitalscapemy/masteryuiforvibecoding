import React from 'react';
import {mulberry32, TAU, useT, W} from '../lib';
import {cl, ez, fr, LG, lerp, row, Svg} from './N0401Kit';

/** Udara: trak jentolak melalui jalan kiri ke kanan, salji tersodok mendedahkan 2028; salji turun menimbus semula. */
const TRE = (() => { const r = mulberry32(19); return Array.from({length: 46}, (_, i) => ({x: r() * 1920, y: i % 2 ? r() * 210 : 870 + r() * 220, s: 34 + r() * 40, c: r()})).sort((a, b) => a.y - b.y); })();
const LU = (() => { const r = mulberry32(4); return Array.from({length: 40}, () => [r(), r(), 10 + r() * 26, r()]); })();
const FL = (() => { const r = mulberry32(6); return Array.from({length: 120}, () => [r() * W, r() * 1080, 2 + r() * 5, 1 + Math.floor(r() * 2), r()]); })();
export const N0426SnowPlowReveal: React.FC = () => {
  const t = fr(useT() + 0.62), u = cl((t - 0.02) / 0.46), x = lerp(-420, 2380, u), cov = ez(t, 0.74, 0.99), sn = ez(t, 0.64, 0.74) * (1 - ez(t, 0.97, 1.0)), T = 300, B = 800;
  return (
    <Svg bg="#eef3f8">
      <defs><LG i="sn" s={['#f8fbfe', '#dfe9f2']} v={[0, 0, 1, 1]} /><LG i="as" s={['#3e444c', '#4b525b@0.5', '#383d45']} /><LG i="tk" s={['#ff9a2e', '#f2760c@0.5', '#c95a04']} /><LG i="bl" s={['#ffd23f', '#e0a400']} v={[0, 0, 1, 0]} /><clipPath id="cv"><rect x={x + 150} y={T} width={3000} height={B - T} /></clipPath></defs>
      <rect width={1920} height={1080} fill="url(#sn)" />
      {Array.from({length: 30}, (_, i) => <ellipse key={i} cx={(i * 331) % 1920} cy={i % 2 ? (i * 53) % 250 : 850 + ((i * 47) % 220)} rx={70 + ((i * 23) % 80)} ry={18} fill="#cfdde9" opacity={0.5} />)}
      <rect y={T} width={1920} height={B - T} fill="url(#as)" />{Array.from({length: 130}, (_, i) => <circle key={i} cx={(i * 733) % 1920} cy={T + 12 + ((i * 197) % 476)} r={1.5 + (i % 3)} fill="#6f7782" opacity={0.6} />)}
      <path d={`M0 ${T + 22}H1920M0 ${B - 22}H1920`} stroke="#f5f1e0" strokeWidth={9} />
      {row('O', '2028', 960, 410, 190, 280, 116).map((g) => <g key={g.i} fill="none"><path d={g.d} stroke="#fdf8e4" strokeWidth={58} /><path d={g.d} stroke="#3e444c" strokeWidth={60} strokeDasharray="3 41" opacity={0.18} /></g>)}
      {[200, 1660].map((x0) => <path key={x0} d={`M${x0 - 90} 550H${x0 + 80}`} stroke="#ffd23f" strokeWidth={15} />)}
      {/* salji asal di depan trak + salji baru */}
      <g clipPath="url(#cv)">{u < 1 && <><rect y={T - 6} width={1920} height={B - T + 12} fill="#edf3f9" />{Array.from({length: 24}, (_, i) => <ellipse key={i} cx={(i * 283) % 1920} cy={T + 40 + ((i * 97) % 420)} rx={90} ry={16} fill="#d5e2ed" opacity={0.7} />)}</>}</g>
      {cov > 0 && <><rect y={T - 6} width={1920} height={B - T + 12} fill="#edf3f9" opacity={cov} />{Array.from({length: 24}, (_, i) => <ellipse key={i} cx={(i * 283) % 1920} cy={T + 40 + ((i * 97) % 420)} rx={90} ry={16} fill="#d5e2ed" opacity={0.7 * cov} />)}</>}
      {[T, B].map((y, k) => <path key={k} d={`M-20 ${y}${Array.from({length: 28}, (_, i) => `q35 ${(k ? 1 : -1) * (20 + ((i * 31) % 26))} 70 0`).join('')}V${y + (k ? -14 : 14)}H-20Z`} fill="#fff" stroke="#c9d9e6" strokeWidth={3} />)}
      {TRE.map((p, i) => <g key={i} transform={`translate(${p.x} ${p.y})`}><ellipse cx={p.s * 0.5} cy={p.s * 0.5} rx={p.s * 1.1} ry={p.s * 0.8} fill="#8fa9bf" opacity={0.35} />{[1, 0.72, 0.44].map((k, j) => <path key={j} d={Array.from({length: 18}, (_, a) => { const q = (a / 18) * TAU, r = p.s * k * (a % 2 ? 0.74 : 1.06); return `${a ? 'L' : 'M'}${(r * Math.cos(q)).toFixed(1)} ${(r * Math.sin(q)).toFixed(1)}`; }).join('') + 'Z'} fill={j === 2 ? '#ffffff' : j ? '#5f8f7c' : p.c > 0.5 ? '#2f5f52' : '#3d6f5f'} />)}</g>)}
      {u > 0 && u < 1 && <g transform={`translate(${x} 550)`}>
        {LU.map(([p, q, s, k], i) => { const v = fr(p + t * 14), d = i % 2 ? 1 : -1; return <circle key={i} cx={210 - 190 * v + 40 * k} cy={d * (150 + 210 * v + 60 * q)} r={s * (1 - v * 0.6)} fill={i % 3 ? '#fff' : '#d9e6f1'} opacity={1 - v * v} />; })}
        <rect x={-330} y={-92} width={440} height={200} rx={24} fill="#12161c" opacity={0.35} transform="translate(16 20)" />
        {[-260, -150, 60].map((a) => [-112, 84].map((b) => <rect key={`${a}${b}`} x={a} y={b} width={74} height={30} rx={8} fill="#17191d" />))}
        <rect x={-330} y={-96} width={270} height={192} rx={14} fill="#8a939e" /><rect x={-314} y={-80} width={238} height={160} rx={8} fill="#c9b892" />{Array.from({length: 14}, (_, i) => <circle key={i} cx={-300 + ((i * 53) % 210)} cy={-66 + ((i * 37) % 134)} r={12} fill={i % 2 ? '#b5a27a' : '#dccda9'} />)}
        <rect x={-54} y={-100} width={170} height={200} rx={22} fill="url(#tk)" /><path d="M56 -84Q92 -60 92 0T56 84L28 74V-74Z" fill="#22303c" /><path d="M60 -70Q84 -46 84 -10L50 -14V-62Z" fill="#6f93ab" /><rect x={-30} y={-80} width={36} height={160} rx={8} fill="#ffb05a" opacity={0.6} />
        {[-50, 50].map((y) => <circle key={y} cx={-14} cy={y} r={13} fill={Math.sin(TAU * (t * 16 + (y > 0 ? 0.5 : 0))) > 0 ? '#fff3b0' : '#c95a04'} />)}<path d="M112 -60H150V60H112" fill="none" stroke="#22262c" strokeWidth={14} />
        <path d="M150 -262Q196 -130 196 0T150 262L176 268Q226 130 226 0T176 -268Z" fill="url(#bl)" stroke="#8a6400" strokeWidth={4} /><path d="M206 -262Q262 -130 262 0T206 262Q300 200 300 0T206 -262Z" fill="#fff" /><path d="M222 -210Q276 -100 274 0T222 210" stroke="#cfdde9" strokeWidth={12} fill="none" /></g>}
      {[0, 1].map((k) => <g key={k} transform={`translate(${fr(t + k * 0.5) * 3000 - 560} ${300 + k * 420})`} fill="#1f3550" opacity={0.1}><ellipse rx={420} ry={130} /><ellipse cx={-120} cy={-90} rx={210} ry={120} /><ellipse cx={170} cy={-70} rx={240} ry={130} /></g>)}
      {FL.map(([a, b, s, k, p], i) => { const v = fr(p + t * 3 * k); return <circle key={i} cx={a + 60 * v} cy={b} r={s * (2.4 - 1.5 * v)} fill="#fff" stroke="#c9d9e6" strokeWidth={1} opacity={sn * Math.sin(Math.PI * v)} />; })}
    </Svg>
  );
};
