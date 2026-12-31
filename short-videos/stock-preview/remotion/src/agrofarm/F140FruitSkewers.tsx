import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Sate buah berputar pada lidi mendatar di atas jeriji; hirisan bergolek dan berkilat dengan sirap. Ruang teks atas. */
const YS = [560, 770], X0 = 90, X1 = 1840;
type K = 'pine' | 'berry' | 'kiwi' | 'melon' | 'grape' | 'peach';
const ROW: [K, number][][] = [[['pine', 150], ['berry', 120], ['kiwi', 92], ['melon', 130], ['grape', 116], ['peach', 128], ['pine', 150], ['berry', 120], ['melon', 130], ['kiwi', 92], ['grape', 116]], [['grape', 116], ['melon', 130], ['peach', 128], ['pine', 150], ['berry', 120], ['kiwi', 92], ['grape', 116], ['peach', 128], ['berry', 120], ['pine', 150], ['melon', 130]]];
const SPOT = (() => { const r = mulberry32(5); return Array.from({length: 46}, () => [r(), r() * TAU, r()]); })();
/** pepejal berputar: titik (u di panjang, a sudut) -> y = sin(a+rot) */
const vis = (a: number) => Math.cos(a); // >0 = depan
const Solid: React.FC<{k: K; w: number; rot: number; id: number}> = ({k, w, rot, id}) => {
  const hw = w / 2, dots = (R: number, prof: (u: number) => number, f: (x: number, y: number, z: number, q: number[], i: number) => React.ReactNode, n = 46) => SPOT.slice(0, n).map((q, i) => { const a = q[1] + rot, z = vis(a); if (z < 0.06) return null; const u = q[0] * 1.8 - 0.9; return f(u * hw, Math.sin(a) * R * prof(u), z, q, i); });
  if (k === 'pine') { // ketulan nanas: prisma heksagon berputar
    const R = 92, fs = Array.from({length: 6}, (_, i) => { const a = rot + (i / 6) * TAU, b = a + TAU / 6, m = (a + b) / 2; return {i, y0: Math.sin(a) * R, y1: Math.sin(b) * R, z: vis(m), m}; }).filter((f) => f.z > 0).sort((a, b) => a.z - b.z);
    return <g>{fs.map((f) => { const l = 62 + 16 * -Math.sin(f.m), h = Math.abs(f.y1 - f.y0); return <g key={f.i}><path d={`M${-hw + 6} ${f.y0}H${hw - 6}L${hw - 6} ${f.y1}H${-hw + 6}Z`} fill={`hsl(46 94% ${l}%)`} stroke={`hsl(40 90% ${l - 14}%)`} strokeWidth={3} strokeLinejoin="round" />{[0, 1, 2, 3, 4].map((j) => <path key={j} d={`M${-hw + 24 + j * 24} ${f.y0 + (f.y1 - f.y0) * 0.14}q7 ${(f.y1 - f.y0) * 0.36} 0 ${(f.y1 - f.y0) * 0.72}`} stroke="#fff6b8" strokeWidth={5} fill="none" opacity={h > 10 ? 0.7 : 0} strokeLinecap="round" />)}{f.i % 3 === 0 && h > 14 && <path d={`M${-hw + 14} ${f.y0 + (f.y1 - f.y0) * 0.5}H${hw - 14}`} stroke="#b8741e" strokeWidth={9} strokeLinecap="round" opacity={0.6} strokeDasharray="16 12" />}</g>; })}</g>;
  }
  if (k === 'berry') return <g><path d={`M${-hw + 4} 0C${-hw + 6} -66 -20 -92 18 -78C44 -66 ${hw - 8} -30 ${hw - 2} 0C${hw - 8} 30 44 66 18 78C-20 92 ${-hw + 6} 66 ${-hw + 4} 0Z`} fill="url(#be)" />{dots(74, (u) => Math.max(0.1, 1 - Math.max(0, u + 0.1) ** 1.6 * 0.9 - Math.max(0, -u - 0.6) * 1.4), (x, y, z, q, i) => <ellipse key={i} cx={x} cy={y} rx={4.6 * (0.4 + z * 0.6)} ry={6.4 * z} fill="#ffe07a" stroke="#a3122c" strokeWidth={1.8} />, 40)}{[0, 1, 2, 3, 4, 5].map((i) => { const a = rot + (i / 6) * TAU, z = vis(a); return z > -0.2 ? <path key={i} d={`M${-hw + 8} 0Q${-hw + 14} ${Math.sin(a) * 50} ${-hw + 44} ${Math.sin(a) * 66}Q${-hw + 30} ${Math.sin(a) * 26} ${-hw + 8} 0Z`} fill={z > 0.4 ? '#7cc24a' : '#4c8f36'} /> : null; })}</g>;
  if (k === 'kiwi') return <g><rect x={-hw + 6} y={-90} width={w - 12} height={180} rx={26} fill="url(#ki)" />{dots(86, () => 1, (x, y, z, q, i) => <path key={i} d={`M${x * 0.75} ${y}l${5 + q[2] * 4} ${6 * z}`} stroke="#5a3f1c" strokeWidth={3} strokeLinecap="round" opacity={0.6} />, 40)}<ellipse cx={-hw + 12} rx={15} ry={86} fill="#a4dc4e" /><ellipse cx={-hw + 10} rx={10} ry={66} fill="#7fc436" /><ellipse cx={-hw + 9} rx={5} ry={26} fill="#f2f6c0" />{Array.from({length: 12}, (_, i) => { const a = rot + (i / 12) * TAU; return <ellipse key={i} cx={-hw + 10 - Math.cos(a) * 6} cy={Math.sin(a) * 42} rx={2.4} ry={5} fill="#1b1a12" />; })}</g>;
  if (k === 'melon') { const R = 84, fs = Array.from({length: 4}, (_, i) => { const a = rot + (i / 4) * TAU + 0.3, b = a + TAU / 4, m = (a + b) / 2; return {i, y0: Math.sin(a) * R, y1: Math.sin(b) * R, z: vis(m), m}; }).filter((f) => f.z > 0).sort((a, b) => a.z - b.z); return <g>{fs.map((f) => { const l = 56 + 11 * -Math.sin(f.m), rind = f.i === 0, d = f.y1 - f.y0; return <g key={f.i}><path d={`M${-hw + 6} ${f.y0}H${hw - 6}V${f.y1}H${-hw + 6}Z`} fill={rind ? `hsl(128 48% ${l - 18}%)` : `hsl(354 88% ${l}%)`} stroke={rind ? '#1f5a30' : '#c22a3e'} strokeWidth={3} strokeLinejoin="round" />{rind ? [0, 1, 2, 3].map((j) => <path key={j} d={`M${-hw + 22 + j * 28} ${f.y0 + d * 0.08}q8 ${d * 0.4} 0 ${d * 0.84}`} stroke="#a3dc7c" strokeWidth={8} fill="none" />) : [[-30, 0.3], [10, 0.6], [34, 0.28], [-10, 0.8]].map(([x, v], j) => <ellipse key={j} cx={x} cy={f.y0 + d * v} rx={5} ry={Math.max(1, Math.abs(d) * 0.075)} fill="#2a1216" />)}</g>; })}</g>; }
  if (k === 'grape') return <g><ellipse rx={hw - 4} ry={70} fill={id % 2 ? 'url(#gp)' : 'url(#gg)'} />{dots(66, (u) => Math.sqrt(Math.max(0, 1 - u * u)), (x, y, z, q, i) => <circle key={i} cx={x} cy={y} r={1.6 + q[2] * 3} fill="#fff" opacity={0.35 * z} />, 26)}</g>;
  return <g><path d={`M${-hw + 4} 0C${-hw + 4} -60 -30 -86 6 -86C44 -86 ${hw - 4} -52 ${hw - 4} 0C${hw - 4} 52 44 86 6 86C-30 86 ${-hw + 4} 60 ${-hw + 4} 0Z`} fill="url(#pe)" />{dots(82, (u) => Math.sqrt(Math.max(0, 1 - u * u)), (x, y, z, q, i) => <ellipse key={i} cx={x} cy={y} rx={12 + q[2] * 12} ry={(7 + q[2] * 8) * z} fill={q[2] > 0.5 ? '#e8503a' : '#ffd98a'} opacity={0.32} />, 30)}{(() => { const a = rot + 0.6, z = vis(a); return z > 0 ? <path d={`M${-hw + 8} 0Q0 ${Math.sin(a) * 104} ${hw - 8} 0`} stroke="#c8422e" strokeWidth={5} fill="none" opacity={0.6 * z} /> : null; })()}</g>;
};

export const F140FruitSkewers: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#1fa3c4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5fd0e0" /><stop offset="0.5" stopColor="#26a9c9" /><stop offset="1" stopColor="#0f6f98" /></linearGradient>
          <linearGradient id="be" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff6a66" /><stop offset="0.5" stopColor="#ea2a42" /><stop offset="1" stopColor="#96102c" /></linearGradient><linearGradient id="ki" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c79a5a" /><stop offset="0.5" stopColor="#92683a" /><stop offset="1" stopColor="#54371a" /></linearGradient>
          <linearGradient id="gp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b06ad8" /><stop offset="0.5" stopColor="#6c2f9c" /><stop offset="1" stopColor="#34124e" /></linearGradient><linearGradient id="gg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e2f58a" /><stop offset="0.5" stopColor="#a5cf44" /><stop offset="1" stopColor="#5a8a20" /></linearGradient>
          <linearGradient id="pe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd28a" /><stop offset="0.5" stopColor="#ff9a52" /><stop offset="1" stopColor="#c9502c" /></linearGradient><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe6b4" /><stop offset="1" stopColor="#b57f42" /></linearGradient>
          <linearGradient id="gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.75" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient><radialGradient id="sh"><stop offset="0" stopColor="#053a56" stopOpacity="0.6" /><stop offset="1" stopColor="#053a56" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 9}, (_, i) => <path key={i} d={`M${-200 + i * 260} 0L${-60 + i * 260} 0L${-500 + i * 260} 1080L${-640 + i * 260} 1080Z`} fill="#fff" opacity={0.05 + 0.02 * wave(t, 1, i / 9)} />)}
        {/* jeriji */}
        {Array.from({length: 24}, (_, i) => <g key={i}><rect x={20 + i * 82} y={430} width={13} height={520} rx={6} fill="#0a4a68" opacity={0.7} /><rect x={22 + i * 82} y={430} width={4} height={520} rx={2} fill="#9fe2ee" opacity={0.6} /></g>)}{[430, 940].map((y) => <g key={y}><rect x={-10} y={y - 11} width={W + 20} height={24} rx={12} fill="#0a4a68" /><rect x={-10} y={y - 8} width={W + 20} height={6} rx={3} fill="#b6ecf4" opacity={0.75} /></g>)}
        {ROW.map((row, j) => {
          const dir = j ? -1 : 1, y = YS[j] + wave(t, 2, j * 0.4) * 3; let x = X0 + 128;
          return (
            <g key={j}>
              <ellipse cx={960} cy={y + 106} rx={880} ry={30} fill="url(#sh)" />
              <rect x={X0 - 60} y={y - 8} width={X1 - X0 + 100} height={16} rx={7} fill="url(#sk)" /><path d={`M${X1 + 38} ${y - 8}L${X1 + 76} ${y}L${X1 + 38} ${y + 8}Z`} fill="#b57f42" /><rect x={X0 - 78} y={y - 17} width={62} height={34} rx={15} fill="#e8503a" />{(() => { const a = dir * t * TAU * 2, z = Math.cos(a); return z > 0 ? <rect x={X0 - 66} y={y + Math.sin(a) * 12 - 3 * z} width={38} height={6 * z} rx={3} fill="#ffd9a0" /> : null; })()}
              {row.map(([k, w], i) => { const cx = x + w / 2; x += w + 24; return <g key={i} transform={`translate(${cx} ${y})`}><Solid k={k} w={w} rot={dir * t * TAU * 2 + i * 0.9} id={i + j} /><ellipse cx={-4} cy={-48} rx={w * 0.3} ry={14} fill="url(#gl)" /></g>; })}
              {/* titisan sirap */}
              {[2, 5, 8].map((i) => { const u = (t * 2 + i * 0.13 + j * 0.4) % 1, f = Math.max(0, (u - 0.45) / 0.55); return <path key={i} d="M0 -13C8 -2 10 8 0 11C-10 8 -8 -2 0 -13Z" transform={`translate(${X0 + 190 + i * 158} ${y + 84 + f * f * 240}) scale(${Math.min(1, u * 3) * (1 - Math.max(0, f - 0.8) * 5)})`} fill="#ffd36a" stroke="#fff4c8" strokeWidth={2} />; })}
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
