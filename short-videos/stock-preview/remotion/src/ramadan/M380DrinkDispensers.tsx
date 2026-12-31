import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Gerai air bazar: enam balang lutsinar berwarna, bilah pengacau berpusing, ais dan hirisan buah timbul, buih naik. */
const N = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const r = mulberry32(380);
const JAR: {c: [string, string, string]; f: number; b: {x: number; p: number; s: number; k: number}[]; fr: {x: number; y: number; p: number; s: number}[]}[] = [
  {c: ['#ff6f8f', '#e0335f', '#a81a45'], f: 0}, {c: ['#ffc04a', '#f58e1c', '#c4610c'], f: 1}, {c: ['#8fe07a', '#45b04e', '#23803a'], f: 2}, {c: ['#b58cf0', '#7f4fcf', '#55309a'], f: 3}, {c: ['#fff0c2', '#f0cf86', '#c99a4c'], f: 4}, {c: ['#6fd8ee', '#1fa3cf', '#0f7099'], f: 5},
].map((q) => ({c: q.c as [string, string, string], f: q.f, b: N(16, () => ({x: (r() - 0.5) * 190, p: r(), s: 3 + r() * 8, k: 1 + Math.floor(r() * 3)})), fr: N(6, (i) => ({x: -84 + (i % 3) * 82 + (r() - 0.5) * 22, y: 14 + Math.floor(i / 3) * 44 + r() * 16, p: r(), s: 0.8 + r() * 0.35}))}));
const Slice: React.FC<{f: number}> = ({f}) => {
  if (f === 0) return <g><path d="M0 26C-30 8 -28 -22 -8 -22C-2 -22 0 -16 0 -14C0 -16 2 -22 8 -22C28 -22 30 8 0 26Z" fill="#ff3b5c" /><path d="M0 18C-18 6 -18 -12 -6 -13L0 -6L6 -13C18 -12 18 6 0 18Z" fill="#ffc2cc" />{N(5, (i) => <circle key={i} cx={[-15, 15, -10, 10, 0][i]} cy={[-6, -6, 8, 8, 16][i]} r={1.8} fill="#ffe08a" />)}</g>;
  if (f === 3) return <g>{N(5, (i) => <g key={i} transform={`translate(${[-13, 11, 0, -6, 15][i]} ${[0, -4, 13, -16, 12][i]})`}><circle r={10} fill="#4a2a86" /><circle cx={-3} cy={-3} r={3} fill="#c4a8f5" /></g>)}</g>;
  if (f === 5) return <g><path d="M0 0C-16 -10 -20 -26 -6 -30C6 -28 8 -14 0 0ZM0 0C16 -8 30 -2 28 10C18 20 6 12 0 0ZM0 0C-10 14 -26 14 -28 4C-24 -8 -10 -6 0 0Z" fill="#3fb86a" /><path d="M0 0L-7 -26M0 0L24 8M0 0L-25 6" stroke="#c8f5c2" strokeWidth={2.4} /></g>;
  if (f === 4) return <g><path d="M-24 6C-24 -20 24 -20 24 6C20 24 -20 24 -24 6Z" fill="#fffdf2" /><path d="M-24 6C-24 -20 24 -20 24 6C10 -4 -10 -4 -24 6Z" fill="#8a5a34" /></g>;
  const c = f === 1 ? ['#ff9a1f', '#ffe2a0', '#ffb84a'] : ['#4fb84a', '#eaf8c8', '#a8dc7a'];
  return <g><circle r={27} fill={c[0]} /><circle r={23} fill={c[1]} />{N(8, (i) => <path key={i} transform={`rotate(${i * 45})`} d="M0 -3L6.4 -18Q0 -23 -6.4 -18Z" fill={c[2]} />)}</g>;
};
const Ice: React.FC = () => <g><path d="M-19 -15L15 -19L20 15L-14 20Z" fill="#fff" opacity={0.42} /><path d="M-19 -15L15 -19L10 -8L-12 -5Z" fill="#fff" opacity={0.5} /><path d="M-12 -5L-14 20" stroke="#fff" strokeWidth={2.4} opacity={0.6} /></g>;

export const M380DrinkDispensers: React.FC = () => {
  const t = useT(), JW = 262, JH = 400, Y = 420;
  return (
    <AbsoluteFill style={{background: '#fff1d6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1f3f5c" /><stop offset="1" stopColor="#3f7a86" /></linearGradient>
          {JAR.map((j, i) => <linearGradient key={i} id={`l${i}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={j.c[0]} /><stop offset="0.55" stopColor={j.c[1]} /><stop offset="1" stopColor={j.c[2]} /></linearGradient>)}
          <linearGradient id="gs" x1="0" x2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.5" /><stop offset="0.12" stopColor="#fff" stopOpacity="0.12" /><stop offset="0.85" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#0f2438" stopOpacity="0.35" /></linearGradient><linearGradient id="mt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fdfdfd" /><stop offset="0.5" stopColor="#c3ccd4" /><stop offset="1" stopColor="#7f8c98" /></linearGradient>
          <linearGradient id="ct" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d98a4a" /><stop offset="1" stopColor="#8a4a24" /></linearGradient><radialGradient id="lp"><stop offset="0" stopColor="#fff0b8" stopOpacity="0.8" /><stop offset="1" stopColor="#ffd98a" stopOpacity="0" /></radialGradient><clipPath id="jc"><rect x={-JW / 2 + 10} y={0} width={JW - 20} height={JH} rx={18} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {N(30, (i) => <circle key={i} cx={(i * 211) % W} cy={230 + ((i * 89) % 420)} r={26 + (i % 4) * 16} fill={['#ffd98a', '#ff9a6a', '#7fd8e0'][i % 3]} opacity={0.1 + 0.07 * wave(t, 1 + (i % 2), i * 0.21)} />)}
        {/* awning */}
        {N(13, (i) => { const x = -28 + i * 152, f = wave(t, 2, i * 0.08) * 7; return <path key={i} d={`M${x} -10H${x + 152}V${150 + f}A76 60 0 0 1 ${x} ${150 + f}Z`} fill={i % 2 ? '#fff6e2' : '#e0474c'} />; })}<rect y={-10} width={W} height={70} fill="#7a1f2c" opacity={0.18} />{N(13, (i) => { const x = -28 + i * 152, f = wave(t, 2, i * 0.08) * 7; return <path key={i} d={`M${x} ${118 + f}V${150 + f}A76 60 0 0 0 ${x + 152} ${150 + f}V${118 + f}A76 60 0 0 1 ${x} ${118 + f}Z`} fill="#7a1f2c" opacity={0.18} />; })}
        {/* mentol dan bulan tergantung */}
        {N(7, (i) => { const x = 150 + i * 270; return <g key={i} transform={`translate(${x} 190) rotate(${wave(t, 2, i * 0.15) * 6})`}><path d={`M0 -20V${46 + (i % 2) * 18}`} stroke="#14283c" strokeWidth={5} /><g transform={`translate(0 ${66 + (i % 2) * 18})`}><circle r={86} fill="url(#lp)" opacity={0.75 + 0.2 * wave(t, 2, i * 0.3)} />{i % 2 ? <path transform="scale(0.34) rotate(-20)" d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" fill="#ffe08a" /> : <g><circle r={20} fill="#fff8d8" /><rect x={-9} y={-34} width={18} height={18} fill="#c3ccd4" /></g>}</g></g>; })}
        {/* kaunter */}
        <rect y={Y + JH + 70} width={W} height={60} fill="url(#ct)" /><rect y={Y + JH + 66} width={W} height={12} fill="#f3b878" /><rect y={Y + JH + 130} width={W} height={130} fill="#6d3820" />{N(11, (i) => <path key={i} d={`M${i * 190 - 20} ${Y + JH + 196}l50 -44l50 44l-50 44z`} fill="none" stroke="#d98a4a" strokeWidth={7} opacity={0.65} />)}
        {JAR.map((j, i) => {
          const x = 178 + i * 313, sp = TAU * t * 5 + i, lv = 66, rise = (b: (typeof j.b)[0]) => { const u = (t * b.k + b.p) % 1; return {u, y: JH - 14 - u * (JH - lv - 20)}; };
          return (
            <g key={i} transform={`translate(${x} ${Y})`}>
              <ellipse cx={8} cy={JH + 72} rx={JW * 0.58} ry={15} fill="#3a1a10" opacity={0.45} />
              <rect x={-JW / 2 - 6} y={JH - 6} width={JW + 12} height={66} rx={12} fill="url(#mt)" /><rect x={-JW / 2 + 16} y={JH + 12} width={JW - 32} height={8} rx={4} fill={j.c[1]} />
              <rect x={-JW / 2} y={-6} width={JW} height={JH + 10} rx={26} fill="#dff3fa" opacity={0.3} />
              <g clipPath="url(#jc)">
                <path d={`M${-JW / 2} ${lv}` + N(15, (k) => `L${-JW / 2 + (k * JW) / 14} ${(lv + Math.sin(TAU * (t * 3 + k / 9) + i) * 5 + Math.sin(TAU * (t * 2 - k / 6)) * 3).toFixed(1)}`).join('') + `V${JH}H${-JW / 2}Z`} fill={`url(#l${i})`} />
                <path d={`M${-JW / 2} ${JH - 90}Q0 ${JH - 150} ${JW / 2} ${JH - 90}V${JH}H${-JW / 2}Z`} fill={j.c[2]} opacity={0.4} />
                {/* pusaran */}
                {N(4, (k) => <path key={k} d={`M${-96 + k * 7} ${150 + k * 58}Q0 ${190 + k * 58 + Math.sin(sp + k) * 16} ${96 - k * 7} ${150 + k * 58}`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.2} strokeDasharray="60 46" strokeDashoffset={-t * 1060 + k * 30} />)}
                {/* pengacau */}
                <rect x={-6} y={-10} width={12} height={JH - 60} fill="url(#mt)" />{[0, 1].map((k) => { const c = Math.cos(sp + k * 1.57), s = Math.sin(sp + k * 1.57); return <g key={k} opacity={0.65 + 0.35 * Math.abs(c)}><path d={`M0 ${JH - 90 - k * 92}L${c * 88} ${JH - 104 - k * 92 + s * 9}V${JH - 64 - k * 92 + s * 9}L0 ${JH - 60 - k * 92}ZM0 ${JH - 90 - k * 92}L${-c * 88} ${JH - 104 - k * 92 - s * 9}V${JH - 64 - k * 92 - s * 9}L0 ${JH - 60 - k * 92}Z`} fill={c > 0 ? '#eef3f6' : '#aab6c0'} /></g>; })}
                {j.b.map((b, k) => { const {u, y} = rise(b); return <g key={k} opacity={Math.min(1, u * 8) * Math.min(1, (1 - u) * 10)}><circle cx={b.x + Math.sin(u * 14 + k) * 8} cy={y} r={b.s} fill="#fff" opacity={0.3} /><circle cx={b.x + Math.sin(u * 14 + k) * 8 - b.s * 0.3} cy={y - b.s * 0.3} r={b.s * 0.35} fill="#fff" opacity={0.9} /></g>; })}
                {j.fr.map((q, k) => <g key={k} transform={`translate(${q.x + wave(t, 1, q.p) * 15} ${lv + q.y + wave(t, 2, q.p) * 7}) rotate(${q.p * 360 + wave(t, 1, q.p + 0.3) * 40}) scale(${q.s})`}>{k % 2 ? <Slice f={j.f} /> : <Ice />}</g>)}
              </g>
              <rect x={-JW / 2} y={-6} width={JW} height={JH + 10} rx={26} fill="url(#gs)" /><rect x={-JW / 2 + 20} y={40} width={20} height={JH - 100} rx={10} fill="#fff" opacity={0.42} /><rect x={-JW / 2 + 48} y={40} width={8} height={JH - 160} rx={4} fill="#fff" opacity={0.3} />
              {/* titisan pengembunan */}
              {N(9, (k) => { const u = (t + k * 0.37 + i * 0.13) % 1; return <ellipse key={k} cx={-96 + ((k * 53 + i * 31) % 200)} cy={120 + ((k * 71) % 190) + u * u * 70} rx={4} ry={6} fill="#fff" opacity={0.6 * Math.sin(u * Math.PI)} />; })}
              <rect x={-JW / 2 - 12} y={-40} width={JW + 24} height={44} rx={14} fill="url(#mt)" /><rect x={-JW / 2 - 12} y={-40} width={JW + 24} height={12} rx={6} fill="#fff" opacity={0.7} /><rect x={-34} y={-66} width={68} height={30} rx={10} fill={j.c[1]} /><rect x={-34} y={-66} width={68} height={9} rx={4} fill={j.c[0]} />
              {/* paip */}
              <rect x={-15} y={JH + 26} width={30} height={22} rx={5} fill="#5d6a76" /><path d={`M-20 ${JH + 20}H20V${JH + 32}H-20Z`} fill={j.c[1]} />{(() => { const u = (t * 5 + i * 0.17) % 1; return <path d={`M0 ${JH + 48 + u * u * 24}c5 8 5 12 0 14c-5 -2 -5 -6 0 -14Z`} fill={j.c[1]} opacity={u < 0.9 ? 1 : 0} />; })()}
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
