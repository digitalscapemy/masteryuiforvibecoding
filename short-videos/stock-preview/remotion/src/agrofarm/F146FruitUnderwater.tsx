import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Hirisan buah lutsinar tenggelam perlahan dalam air jernih sambil berguling; buih naik, pancaran cahaya. Ruang teks tengah. */
type K = 'lemon' | 'orange' | 'lime' | 'cuke' | 'mint' | 'straw';
const C: Record<string, [string, string, string]> = {lemon: ['#f6cf2a', '#fff6bc', '#ffe34f'], orange: ['#f58a1c', '#ffe9c2', '#ffab3a'], lime: ['#6fae2e', '#f2fbd0', '#b6dd52']};
const Slice: React.FC<{k: K}> = ({k}) => {
  if (k === 'mint') return <g><path d="M0 60C-60 40 -66 -20 -40 -56C-24 -76 -8 -84 0 -98C8 -84 24 -76 40 -56C66 -20 60 40 0 60Z" fill="#3fa564" opacity={0.92} /><path d="M0 60C60 40 66 -20 40 -56C24 -76 8 -84 0 -98Z" fill="#23804c" opacity={0.8} /><path d="M0 74V-84M0 40L-34 14M0 40L34 14M0 10L-38 -18M0 10L38 -18M0 -22L-28 -46M0 -22L28 -46" stroke="#c4f0c0" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.75} /></g>;
  if (k === 'straw') return <g><path d="M0 -70C52 -96 92 -48 76 4C62 52 26 90 0 98C-26 90 -62 52 -76 4C-92 -48 -52 -96 0 -70Z" fill="#e62e3e" opacity={0.94} /><path d="M0 -54C38 -74 68 -38 57 2C46 40 20 70 0 77C-20 70 -46 40 -57 2C-68 -38 -38 -74 0 -54Z" fill="#ff8c86" opacity={0.9} /><path d="M0 -30C18 -40 30 -20 25 4C20 26 9 42 0 47C-9 42 -20 26 -25 4C-30 -20 -18 -40 0 -30Z" fill="#fff0e6" /><path d="M-30 -20L-52 -34M30 -20L52 -34M-32 10L-56 14M32 10L56 14M-22 36L-36 52M22 36L36 52" stroke="#fff0e6" strokeWidth={4} strokeLinecap="round" opacity={0.8} />{Array.from({length: 13}, (_, i) => { const a = (i / 13) * TAU; return <ellipse key={i} cx={Math.cos(a) * 66} cy={4 + Math.sin(a) * 72} rx={3} ry={4.6} fill="#ffe08a" />; })}</g>;
  if (k === 'cuke') return <g><circle r={78} fill="#2f8a4a" opacity={0.92} /><circle r={70} fill="#d6f2b4" opacity={0.9} /><circle r={42} fill="#b4e08e" opacity={0.85} />{Array.from({length: 15}, (_, i) => <ellipse key={i} cx={0} cy={-(24 + (i % 2) * 12)} rx={4} ry={8} fill="#f6fbd8" stroke="#8fc46a" strokeWidth={1.6} transform={`rotate(${i * 24})`} />)}</g>;
  const c = C[k]; return <g><circle r={92} fill={c[0]} opacity={0.95} /><circle r={84} fill={c[1]} opacity={0.94} />{Array.from({length: 9}, (_, i) => <g key={i} transform={`rotate(${i * 40})`}><path d="M0 -9L22 -62Q20 -76 0 -77Q-20 -76 -22 -62Z" fill={c[2]} opacity={0.9} stroke={c[0]} strokeWidth={1.4} strokeLinejoin="round" /><path d="M-7 -40v-18M4 -34v-26M10 -58v-9" stroke="#fff" strokeWidth={3} strokeLinecap="round" opacity={0.6} /></g>)}<circle r={7} fill={c[1]} /></g>;
};
const IT = (() => { const r = mulberry32(17), ks: K[] = ['lemon', 'orange', 'straw', 'lime', 'mint', 'cuke', 'lemon', 'mint', 'orange', 'lime', 'straw', 'mint', 'cuke', 'orange', 'lemon', 'mint', 'lime', 'straw', 'mint', 'orange']; return ks.map((k, i) => { const z = i / ks.length, sd = i % 2, x = sd ? 1290 + r() * 560 : 70 + r() * 560; return {k, x, p: (i * 0.618) % 1, z, s: 0.5 + z * 0.95, a: r() * 360, w: r(), d: r() > 0.5 ? 1 : -1, fl: 1 + Math.floor(r() * 2)}; }); })();
const BU = (() => { const r = mulberry32(5); return Array.from({length: 95}, () => ({x: r() * W, p: r(), k: 1 + Math.floor(r() * 3), r: 2 + r() ** 3 * 22, w: r()})); })();
const Bub: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => <g><circle cx={x} cy={y} r={r} fill="url(#bb)" /><path d={`M${x - r * 0.6} ${y - r * 0.25}A${r * 0.66} ${r * 0.66} 0 0 1 ${x - r * 0.1} ${y - r * 0.64}`} stroke="#fff" strokeWidth={Math.max(1, r * 0.14)} fill="none" strokeLinecap="round" /></g>;

export const F146FruitUnderwater: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#1fa8d8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="wt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c4f4fa" /><stop offset="0.16" stopColor="#7adcf0" /><stop offset="0.55" stopColor="#2bb0dc" /><stop offset="1" stopColor="#0b6cae" /></linearGradient><linearGradient id="ry" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.5" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
          <radialGradient id="bb" cx="0.4" cy="0.36" r="0.66"><stop offset="0" stopColor="#fff" stopOpacity="0.1" /><stop offset="0.7" stopColor="#e4fbff" stopOpacity="0.26" /><stop offset="1" stopColor="#fff" stopOpacity="0.85" /></radialGradient><radialGradient id="ct"><stop offset="0" stopColor="#d8f8ff" stopOpacity="0.5" /><stop offset="1" stopColor="#d8f8ff" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#wt)" />
        {Array.from({length: 11}, (_, i) => { const x = 60 + i * 180 + wave(t, 1, i * 0.27) * 50, w = 40 + (i % 3) * 34; return <path key={i} d={`M${x} 0H${x + w}L${x + w * 2.6 - 300} 1080H${x - w - 320}Z`} fill="url(#ry)" opacity={0.34 + 0.2 * wave(t, 2, i * 0.31)} />; })}
        <ellipse cx={960} cy={560} rx={620} ry={440} fill="url(#ct)" />
        {/* permukaan dari bawah */}
        {[0, 1, 2].map((j) => <path key={j} d={`M0 0L${Array.from({length: 65}, (_, i) => `${i * 30} ${(34 + j * 20 + Math.sin(TAU * (i / 32 * (j + 1) - (j % 2 ? -1 : 1) * t)) * 12 + Math.sin(TAU * (i / 10.667 + 2 * t + j * 0.3)) * 5).toFixed(1)}`).join('L')}L1920 0Z`} fill="#fff" opacity={[0.5, 0.26, 0.2][j]} />)}
        {BU.slice(0, 50).map((b, i) => { const u = (b.p + t * b.k) % 1; return <Bub key={i} x={b.x + Math.sin(TAU * (u * 2 + b.w)) * 18} y={1110 - u * 1080} r={b.r * 0.7 * Math.min(1, (1 - u) * 14)} />; })}
        {IT.map((o, i) => {
          const u = (o.p + t) % 1, y = -190 + u * 1460, x = o.x + Math.sin(TAU * (u + o.w)) * 54, tip = Math.cos(TAU * (t * o.fl + o.w)), sq = Math.sign(tip) * Math.max(0.14, Math.abs(tip)), th = 13 * Math.sqrt(1 - tip * tip), ed = {lemon: '#d9a80e', orange: '#cc6a0a', lime: '#4c8420', cuke: '#1f6a36', mint: '#1f6a3c', straw: '#b01c30'}[o.k];
          return <g key={i} opacity={0.6 + o.z * 0.4} transform={`translate(${x} ${y}) rotate(${o.a + o.d * u * 150}) scale(${o.s})`}>{o.k !== 'mint' && <g transform={`translate(0 ${th * 0.8}) scale(1 ${sq})`} opacity={0.95}>{o.k === 'straw' ? <path d="M0 -70C52 -96 92 -48 76 4C62 52 26 90 0 98C-26 90 -62 52 -76 4C-92 -48 -52 -96 0 -70Z" fill={ed} /> : <circle r={o.k === 'cuke' ? 78 : 92} fill={ed} />}</g>}<g transform={`scale(1 ${sq})`}><Slice k={o.k} /></g>
            {[0, 1, 2, 3].map((q) => <circle key={q} cx={-50 + q * 34} cy={-44 * Math.abs(sq) - 14 + (q % 2) * 24} r={5 + q * 1.6} fill="url(#bb)" />)}</g>;
        })}
        {BU.slice(50).map((b, i) => { const u = (b.p + t * b.k) % 1; return <Bub key={i} x={b.x + Math.sin(TAU * (u * 2 + b.w)) * 26} y={1120 - u * 1090} r={b.r * 1.25 * Math.min(1, (1 - u) * 14)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
