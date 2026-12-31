import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pasar terapung dari atas, kertas berlapis: perahu penuh buah hanyut dan berayun, riak, teratai, ikan di bawah air. */
const N = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const r = mulberry32(376);
const Sh: React.FC<{d: string; c: string; s?: number; o?: number}> = ({d, c, s = 1, o = 0.3}) => <g><path d={d} transform={`translate(${11 * s} ${14 * s})`} fill="#04323a" opacity={o * 0.5} /><path d={d} transform={`translate(${5 * s} ${7 * s})`} fill="#04323a" opacity={o} /><path d={d} fill={c} /></g>;
const HULL = 'M-250 0C-200 -62 -90 -78 0 -78C90 -78 200 -62 262 0C200 62 90 78 0 78C-90 78 -200 62 -250 0Z', INN = 'M-206 0C-160 -46 -80 -58 0 -58C80 -58 166 -46 212 0C166 46 80 58 0 58C-80 58 -160 46 -206 0Z';
const circ = (R: number) => `M${-R} 0A${R} ${R} 0 1 0 ${R} 0A${R} ${R} 0 1 0 ${-R} 0Z`;
const Fruit: React.FC<{k: number}> = ({k}) => {
  switch (k) {
    case 0: return <g>{N(9, (i) => <g key={i} transform={`translate(${-24 + (i % 3) * 24} ${-24 + Math.floor(i / 3) * 24})`}><Sh d={circ(13)} c={i % 2 ? '#f5923e' : '#f7a94f'} s={0.4} /><circle cx={-3} cy={-3} r={3} fill="#fff" opacity={0.5} /></g>)}</g>;
    case 1: return <g>{N(4, (i) => <g key={i} transform={`translate(${-17 + (i % 2) * 34} ${-17 + Math.floor(i / 2) * 34}) rotate(${i * 40})`}><Sh d={circ(18)} c="#3f8f4a" s={0.4} />{N(4, (q) => <path key={q} d={`M${-13 + q * 8.6} -11Q${-17 + q * 11.4} 0 ${-13 + q * 8.6} 11`} stroke="#256b36" strokeWidth={3.4} fill="none" />)}</g>)}</g>;
    case 2: return <g>{N(5, (i) => <g key={i} transform={`translate(${-28 + i * 14} 0) rotate(${-16 + i * 8})`}><Sh d="M-5 -32C10 -20 12 18 -2 34C-12 20 -12 -20 -5 -32Z" c={i % 2 ? '#ffd84a' : '#ffe27a'} s={0.4} /></g>)}</g>;
    case 3: return <g>{N(3, (i) => <g key={i} transform={`translate(${-24 + i * 24} ${i % 2 ? 6 : -4})`}><Sh d="M0 -22C13 -20 15 20 0 24C-15 20 -13 -20 0 -22Z" c="#e0a030" s={0.4} /><path d="M-9 -10L9 6M9 -10L-9 6M-8 6L6 18M8 6L-6 18" stroke="#a86a1c" strokeWidth={2.4} />{N(6, (q) => <path key={q} transform={`translate(0 -20) rotate(${-75 + q * 30})`} d="M0 0C-5 -8 -3 -18 0 -22C3 -18 5 -8 0 0Z" fill={q % 2 ? '#3f8f4a' : '#62b05a'} />)}</g>)}</g>;
    case 4: return <g>{N(6, (i) => <g key={i} transform={`translate(${-23 + (i % 3) * 23} ${-13 + Math.floor(i / 3) * 26}) rotate(45)`}><Sh d="M-11 -11H11V11H-11Z" c="#9cc95a" s={0.4} />{N(3, (q) => <path key={q} d={`M${-11 + q * 7.4} -11V11M-11 ${-8 + q * 7.4}H11`} stroke={q % 2 ? '#e8d86a' : '#5f9a3a'} strokeWidth={2.4} />)}</g>)}</g>;
    case 5: return <g>{N(12, (i) => <g key={i} transform={`translate(${-26 + (i % 4) * 17.5} ${-19 + Math.floor(i / 4) * 19})`}><circle r={10} fill="#c22f45" /><circle r={10} fill="none" stroke="#e8687a" strokeWidth={2.4} strokeDasharray="2 3" /></g>)}</g>;
    default: return <g>{N(7, (i) => { const a = (i / 6) * TAU; return <g key={i} transform={i ? `translate(${Math.cos(a) * 22} ${Math.sin(a) * 22}) rotate(${a * 57})` : undefined}>{N(6, (q) => <ellipse key={q} cx={7} rx={7} ry={4.4} transform={`rotate(${q * 60})`} fill={['#ff8fb0', '#fff', '#ffd166'][i % 3]} />)}<circle r={3.4} fill="#e8a02c" /></g>; })}</g>;
  }
};
type B = {x: number; y: number; a: number; s: number; c: [string, string, string]; f: number[]; ph: number; roof?: string};
const BOATS: B[] = [
  {x: 330, y: 250, a: 24, s: 1.12, c: ['#c4683a', '#8a4326', '#e59a62'], f: [0, 1, 2, 6], ph: 0}, {x: 270, y: 700, a: -34, s: 1.06, c: ['#3f7f8f', '#28596a', '#78b5bf'], f: [3, 4, 0, 5], ph: 0.35, roof: '#f0c060'},
  {x: 720, y: 940, a: 12, s: 1.12, c: ['#b5453f', '#7a2a2c', '#e07f6e'], f: [5, 2, 1, 4], ph: 0.6}, {x: 1520, y: 850, a: -26, s: 1.16, c: ['#d0913c', '#94611f', '#f2c274'], f: [6, 0, 3, 1], ph: 0.15, roof: '#d9574a'},
  {x: 1650, y: 330, a: 40, s: 1.12, c: ['#6a5a94', '#47386c', '#a08fc6'], f: [4, 5, 2, 0], ph: 0.8}, {x: 1010, y: 130, a: -10, s: 1, c: ['#5f8f4a', '#3d6530', '#98c37c'], f: [1, 6, 3, 2], ph: 0.5},
];
const PADS = N(26, (i) => { const L = i % 2; return {x: (L ? 1920 - r() * 150 : r() * 150), y: r() * H, s: 26 + r() * 34, a: r() * 360, p: r(), fl: r() > 0.72}; });
const contour = (o: number, side: number) => { const p = N(13, (i) => { const y = -40 + i * 97; return [side < 0 ? 60 + o + Math.sin(i * 1.3 + o * 0.02) * 40 + Math.sin(i * 0.6) * 34 : 1860 - o - Math.sin(i * 1.1 + o * 0.02 + 1) * 40 - Math.sin(i * 0.7 + 2) * 34, y]; }); return `M${side < 0 ? -40 : 1960} -60L` + p.map((q, i) => i ? `Q${(q[0] + p[i - 1][0]) / 2 + (i % 2 ? 12 : -12)} ${(q[1] + p[i - 1][1]) / 2} ${q[0]} ${q[1]}` : `${q[0]} ${q[1]}`).join('') + `L${side < 0 ? -40 : 1960} 1140Z`; };

export const M376FloatingMarket: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#1f8a8c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#1b7f85" />
        {[[960, 560, 700, 470], [960, 560, 560, 360], [960, 560, 420, 250]].map(([x, y, a, b], i) => <path key={i} transform={`translate(${x} ${y}) rotate(${wave(t, 1, i * 0.2) * 2})`} d={N(24, (k) => { const an = (k / 24) * TAU, q = 1 + 0.06 * Math.sin(an * 3 + i) + 0.04 * Math.sin(an * 5 + TAU * t + i); return `${k ? 'L' : 'M'}${Math.cos(an) * a * q} ${Math.sin(an) * b * q}`; }).join('') + 'Z'} fill={['#17737c', '#12656f', '#0f5863'][i]} strokeLinejoin="round" stroke={['#17737c', '#12656f', '#0f5863'][i]} strokeWidth={50} />)}
        {/* ikan bawah air */}
        {N(5, (i) => { const a = TAU * (t * (i % 2 ? 1 : -1) + i / 5), R = [230, 320, 270, 180, 360][i], x = 960 + Math.cos(a) * R * 1.4, y = 560 + Math.sin(a) * R * 0.75, d = Math.atan2(Math.cos(a) * 0.75, -Math.sin(a) * 1.4) * 57.3 + (i % 2 ? 0 : 180), w = wave(t, 8, i * 0.2) * 9; return <g key={i} transform={`translate(${x} ${y}) rotate(${d})`} opacity={0.62}><path d={`M44 0C30 -17 -8 -17 -30 ${w * 0.4}L-58 ${-14 + w}L-50 ${w}L-58 ${14 + w}L-30 ${w * 0.4}C-8 17 30 17 44 0Z`} fill={i % 2 ? '#f08a4c' : '#e8c48a'} /><path d="M10 -12C0 -26 -12 -26 -16 -20ZM10 12C0 26 -12 26 -16 20Z" fill="#f4b07c" /></g>; })}
        {/* jalur riak */}
        {N(34, (i) => { const x = 200 + (i * 373) % 1520, u = (t + i * 0.37) % 1, y = 1140 - u * 1200; return <path key={i} d={`M${x - 40} ${y}q20 ${-12} 40 0t40 0`} stroke="#9fe0dc" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.42 * Math.sin(u * Math.PI)} />; })}
        {/* tebing berlapis */}
        {[-1, 1].map((s) => <g key={s}><Sh d={contour(70, s)} c="#3fae9a" s={s < 0 ? 1 : 0.6} o={0.24} /><Sh d={contour(20, s)} c="#7cc58a" s={s < 0 ? 1 : 0.6} o={0.24} /><Sh d={contour(-46, s)} c="#b9d977" s={s < 0 ? 1 : 0.6} o={0.24} /></g>)}
        {PADS.map((p, i) => <g key={i} transform={`translate(${p.x + wave(t, 1, p.p) * 8} ${p.y + wave(t, 1, p.p + 0.3) * 6}) rotate(${p.a + wave(t, 1, p.p) * 9})`}><Sh d={`M0 0L${p.s} ${-p.s * 0.22}A${p.s} ${p.s} 0 1 0 ${p.s} ${p.s * 0.22}Z`} c={i % 3 ? '#4f9f58' : '#77bb62'} s={0.6} /><path d={N(6, (k) => { const a = 0.6 + k * 0.84; return `M0 0L${Math.cos(a) * p.s * 0.8} ${Math.sin(a) * p.s * 0.8}`; }).join('')} stroke="#c2e39a" strokeWidth={2.4} opacity={0.6} />{p.fl && <g>{N(8, (k) => <path key={k} transform={`rotate(${k * 45}) scale(${1 + 0.05 * wave(t, 2, p.p)})`} d="M0 0C-9 -12 -7 -26 0 -34C7 -26 9 -12 0 0Z" fill={k % 2 ? '#ff9ab8' : '#ffc4d4'} />)}<circle r={7} fill="#ffd166" /></g>}</g>)}
        {/* perahu */}
        {BOATS.map((b, i) => {
          const dx = wave(t, 1, b.ph) * 30, dy = wave(t, 1, b.ph + 0.25) * 22, da = wave(t, 1, b.ph + 0.1) * 6;
          return (
            <g key={i} transform={`translate(${b.x + dx} ${b.y + dy}) rotate(${b.a + da}) scale(${b.s})`}>
              {N(3, (k) => { const u = (t * 2 + k / 3 + b.ph) % 1; return <path key={k} d={HULL} fill="none" stroke="#bff0ea" strokeWidth={5} transform={`scale(${1.06 + u * 0.34} ${1.1 + u * 0.75})`} opacity={0.5 * (1 - u) * Math.min(1, u * 6)} />; })}
              <Sh d={HULL} c={b.c[0]} s={1.3} o={0.42} /><path d={HULL} fill="none" stroke={b.c[2]} strokeWidth={6} /><path d={INN} fill={b.c[1]} /><path d={N(7, (k) => `M${-150 + k * 50} -52V52`).join('')} stroke={b.c[0]} strokeWidth={9} opacity={0.7} />
              {b.f.map((f, k) => b.roof && (k === 1 || k === 2) ? null : <g key={k} transform={`translate(${-126 + k * 84} 0)`}><Sh d="M-37 -40H37V40H-37Z" c="#d9ae74" s={0.5} /><rect x={-32} y={-35} width={64} height={70} fill="#a87840" /><Fruit k={f} /></g>)}
              {b.roof && <g><Sh d="M-90 -66C-60 -76 60 -76 90 -66V66C60 76 -60 76 -90 66Z" c={b.roof} s={1.1} o={0.4} />{N(6, (k) => <path key={k} d={`M${-90 + k * 32} -70h15v140h-15z`} fill="#fff4dc" opacity={0.85} />)}<path d="M-90 0H90" stroke="#04323a" strokeWidth={4} opacity={0.25} /><g transform="translate(0 0)"><circle r={28} fill={b.roof} /><path transform="translate(-2 0) scale(0.2) rotate(-20)" d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" fill="#fff4dc" /></g></g>}
              {/* tanglung di haluan */}
              <g transform="translate(222 0)"><circle r={60 + 6 * wave(t, 2, b.ph)} fill="#ffdc8a" opacity={0.25} /><circle r={36} fill="#ffdc8a" opacity={0.3} /><Sh d="M0 -20L14 -14L20 0L14 14L0 20L-14 14L-20 0L-14 -14Z" c="#ffe9ae" s={0.4} /><path d="M0 -20V20M-20 0H20" stroke="#c4683a" strokeWidth={3} /></g>
              <g transform={`translate(-170 0) rotate(${64 + wave(t, 2, b.ph) * 10})`}><path d="M0 -10V-140" stroke="#e8c48a" strokeWidth={8} strokeLinecap="round" /><path d="M-13 -136C-16 -170 -8 -190 0 -194C8 -190 16 -170 13 -136Z" fill="#f3d6a4" /></g>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
