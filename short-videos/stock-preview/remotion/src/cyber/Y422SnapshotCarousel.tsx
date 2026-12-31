import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Kaca buram: karusel 8 snapshot titik pulih berputar satu langkah demi satu; kad depan menyala hijau. */
const N = 8, sm = (x: number) => { const c = Math.max(0, Math.min(1, x)); return c * c * c * (c * (6 * c - 15) + 10); };
const HUE = ['#7fb6ff', '#a79bff', '#7fe0e6', '#ffb7c9', '#8fc4ff', '#ffd59a', '#9fe6c8', '#c6a8ff'];
export const Y422SnapshotCarousel: React.FC = () => {
  const t = useT(), e = t * 4, stp = Math.floor(e) + sm(((e % 1) - 0.35) / 0.65), rot = (stp * 2 * TAU) / N;
  const C = Array.from({length: N}, (_, i) => { const a = (i / N) * TAU - rot, z = Math.cos(a), x = Math.sin(a); return {o: Math.cos(a - 0.06), i, x: 960 + x * 700, z, s: 0.52 + 0.24 * (z + 1), y: 560 + z * 74, sk: Math.cos(a), sx: x}; }).sort((p, q) => p.o - q.o);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#dfe9fb'}}>
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f3f7ff" /><stop offset="0.5" stopColor="#d5e3fb" /><stop offset="1" stopColor="#b6c9f2" /></linearGradient>
        {[['a', '#8fb8ff'], ['b', '#ffc6dc'], ['c', '#9ff0dc']].map(([k, c]) => <radialGradient key={k} id={`o${k}`}><stop offset="0" stopColor={c} stopOpacity="0.95" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient>)}
        <linearGradient id="gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.92" /><stop offset="0.5" stopColor="#fff" stopOpacity="0.5" /><stop offset="1" stopColor="#dbe7ff" stopOpacity="0.66" /></linearGradient>
        <radialGradient id="gr"><stop offset="0" stopColor="#35d69a" stopOpacity="0.55" /><stop offset="1" stopColor="#35d69a" stopOpacity="0" /></radialGradient>
        <radialGradient id="sh"><stop offset="0" stopColor="#4760a8" stopOpacity="0.45" /><stop offset="1" stopColor="#4760a8" stopOpacity="0" /></radialGradient>
        {HUE.map((h, i) => <linearGradient key={i} id={`h${i}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={h} /><stop offset="1" stopColor="#fff" /></linearGradient>)}
      </defs>
      <rect width={W} height={H} fill="url(#bg)" />
      <circle cx={360 + 60 * wave(t, 1)} cy={330} r={460} fill="url(#oa)" opacity={0.7} /><circle cx={1580} cy={260 + 50 * wave(t, 1, 0.3)} r={430} fill="url(#ob)" opacity={0.75} /><circle cx={1180 + 60 * wave(t, 1, 0.6)} cy={930} r={440} fill="url(#oc)" opacity={0.6} />
      <ellipse cx={960} cy={860} rx={860} ry={130} fill="none" stroke="#fff" strokeWidth={5} /><ellipse cx={960} cy={860} rx={780} ry={112} fill="#fff" opacity={0.35} /><ellipse cx={960} cy={860} rx={860} ry={130} fill="none" stroke="#7fa2ef" strokeWidth={5} strokeDasharray="4 40" strokeDashoffset={-44 * 8 * t} strokeLinecap="round" />
      {C.map((c) => {
        const w = 250, h = 330, sc = c.s, near = Math.max(0, (c.z - 0.9) / 0.1), sq = 0.34 + 0.66 * Math.abs(c.sk), k = 26 * -c.sx * Math.max(-1, Math.min(1, c.sk * 5)), hu = `url(#h${c.i})`;
        return (
          <g key={c.i}>
            <ellipse cx={c.x} cy={c.y + 300 * sc + 26} rx={270 * sc * sq} ry={34 * sc} fill="url(#sh)" />
            {near > 0 && <circle cx={c.x} cy={c.y} r={540} fill="url(#gr)" opacity={near} />}
            <g transform={`translate(${c.x} ${c.y}) scale(${sc * sq} ${sc}) skewY(${k * 0.3})`} opacity={0.62 + 0.38 * (c.z + 1) / 2}>
              <rect x={-w} y={-h} width={2 * w} height={2 * h} rx={38} fill="url(#gl)" stroke="#fff" strokeWidth={5} />
              <rect x={-w + 28} y={-h + 28} width={2 * w - 56} height={350} rx={24} fill={hu} />
              {/* mini sistem fail */}
              {c.i % 4 === 0 && [0, 1, 2].map((q) => <g key={q} transform={`translate(-150 ${-262 + q * 100})`}><rect width={300} height={76} rx={14} fill="#33508f" /><circle cx={36} cy={38} r={11} fill="#8fffd0" /><path d="M70 28H250M70 48H190" stroke="#a9c1f5" strokeWidth={11} strokeLinecap="round" /></g>)}
              {c.i % 4 === 1 && <g fill="#33508f">{[0, 1, 2, 3, 4, 5].map((q) => <path key={q} transform={`translate(${-150 + (q % 3) * 108} ${-254 + Math.floor(q / 3) * 150})`} d="M0 12Q0 0 12 0H36L48 14H74Q86 14 86 26V88Q86 100 74 100H12Q0 100 0 88Z" opacity={q === 4 ? 0.95 : 0.55} />)}</g>}
              {c.i % 4 === 2 && <g><path d="M-150 20L-60 -110L0 -40L56 -140L150 20Z" fill="#33508f" opacity={0.85} /><circle cx={-70} cy={-196} r={34} fill="#fff" /></g>}
              {c.i % 4 === 3 && <g fill="none" stroke="#33508f" strokeWidth={13}><path d="M-120 -220L0 -122L120 -230M0 -122L-110 -14M0 -122L110 0" />{[[-120, -220], [120, -230], [0, -122], [-110, -14], [110, 0]].map(([x, y], q) => <circle key={q} cx={x} cy={y} r={26} fill={q === 2 ? '#fff' : '#33508f'} />)}</g>}
              <rect x={-w + 36} y={96} width={300} height={22} rx={11} fill="#5f7ab8" /><rect x={-w + 36} y={138} width={200} height={18} rx={9} fill="#a9bbe2" />
              <rect x={-w + 36} y={200} width={2 * w - 72} height={26} rx={13} fill="#c4d2f0" /><rect x={-w + 36} y={200} width={(2 * w - 72) * (0.35 + 0.65 * near)} height={26} rx={13} fill={near > 0.02 ? '#2fcf93' : '#7f9be0'} />
              <g transform={`translate(${w - 80} 122)`}><circle r={40} fill={near > 0.3 ? '#2fcf93' : '#dbe5fa'} />{near > 0.3 ? <path d="M-18 1L-5 15L19 -13" stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${62 * near} 90`} /> : <path d="M0 -17V2L12 11" stroke="#7f9be0" strokeWidth={9} fill="none" strokeLinecap="round" />}</g>
              <path d={`M${-w + 24} ${-h + 150}L${-w + 200} ${-h + 10}H${-w + 270}L${-w + 24} ${-h + 220}Z`} fill="#fff" opacity={0.3} />
              {near > 0 && <rect x={-w} y={-h} width={2 * w} height={2 * h} rx={38} fill="none" stroke="#2fcf93" strokeWidth={11} opacity={near} />}
            </g>
          </g>);
      })}
    </svg>
  );
};
