import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const seg = (t: number, a: number, b: number) => { const k = Math.min(1, Math.max(0, (t - a) / (b - a))); return k * k * (3 - 2 * k); };
/** Naik a..b, tahan, turun c..d. */
const win = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
/** Palang tumpul: pusat x,y, separuh lebar r, separuh tebal w. */
const plus = (x: number, y: number, r: number, w = r * 0.36) => `M${x - w} ${y - r}h${2 * w}v${r - w}h${r - w}v${2 * w}h${w - r}v${r - w}h${-2 * w}v${w - r}h${w - r}v${-2 * w}h${r - w}z`;
const iso = (x: number, y: number, z = 0): [number, number] => [(x - y) * 0.866, (x + y) * 0.5 - z];
const P = (pts: [number, number][]) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + 'Z';
/** Kotak isometrik: sudut x,y,z, saiz w (x), d (y), h (z); c = [atas, kiri, kanan]. */
const Bx: React.FC<{x: number; y: number; z?: number; w: number; d: number; h: number; c: string[]; o?: number}> = ({x, y, z = 0, w, d, h, c, o}) => (
  <g opacity={o}>
    <path d={P([iso(x, y + d, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x, y + d, z + h)])} fill={c[1]} stroke={c[1]} strokeWidth={0.7} />
    <path d={P([iso(x + w, y, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x + w, y, z + h)])} fill={c[2]} stroke={c[2]} strokeWidth={0.7} />
    <path d={P([iso(x, y, z + h), iso(x + w, y, z + h), iso(x + w, y + d, z + h), iso(x, y + d, z + h)])} fill={c[0]} stroke={c[0]} strokeWidth={0.7} />
  </g>
);

/** Troli kecemasan isometrik: laci terbuka bergilir menunjukkan kandungan, monitor di atas menyala. */
export const D059CrashCart: React.FC = () => {
  const t = useT(), D = 5, w = 250, d = 200, dh = 62;
  return (
    <Sv bg="#f3f0ec">
      <defs><R id="bg" cx={0.6} cy={0.42} r={0.85} s="0 #ffffff, .55 #ece6e0, 1 #c3b8b0" /><R id="sh" s="0 #4a302c .5, 1 #4a302c 0" /></defs>
      <rect width={W} height={H} fill="url(#bg)" /><circle cx={1190} cy={470} r={400} fill="#f6cfc4" opacity={0.55} /><ellipse cx={1160} cy={940} rx={420} ry={120} fill="url(#sh)" />
      <g transform="translate(1160 668) scale(1.27)">
        {[[20, 20], [w - 20, 20], [20, d - 20], [w - 20, d - 20]].map(([x, y], i) => { const [a, b] = iso(x, y, -30); return <g key={i} transform={`translate(${a} ${b})`}><path d="M-7 -14H7V6H-7Z" fill="#6b7780" /><circle cy={14} r={17} fill="#2a343b" /><circle cy={14} r={8} fill="#b9c4ca" /></g>; })}
        <Bx x={0} y={0} z={-8} w={w} d={d} h={14} c={['#8d99a1', '#5f6b73', '#4a555c']} /><Bx x={0} y={0} z={6} w={w} d={d} h={D * dh + 12} c={['#fafafa', '#d3392c', '#a92a20']} />
        {N(D).map((i) => D - 1 - i).map((_, q) => { const i = q, o = win(mod(t + 0.02), 0.03 + (D - 1 - i) * 0.19, 0.1 + (D - 1 - i) * 0.19, 0.16 + (D - 1 - i) * 0.19, 0.225 + (D - 1 - i) * 0.19) * 120, z = 14 + i * dh, h = dh - 9, fc = ['#f3f5f6', '#dde3e6', '#c3cdd2'], y0 = d; return (
          <g key={i}><path d={P([iso(12, y0, z), iso(w - 12, y0, z), iso(w - 12, y0, z + h), iso(12, y0, z + h)])} fill="#5a1610" />
            {o > 0.5 && <g><path d={P([iso(14, y0, z + 6), iso(w - 14, y0, z + 6), iso(w - 14, y0 + o, z + 6), iso(14, y0 + o, z + 6)])} fill="#8b97a0" />
              {i === 4 && N(7).map((k) => <g key={k} opacity={Math.min(1, o / 60)}><Bx x={28 + k * 29} y={y0 + o - 76} z={z + 8} w={18} d={58} h={14} c={[['#5fc2e6', '#ffd34f', '#7fd8a8'][k % 3], '#3f8fae', '#357a96']} /></g>)}
              {i === 3 && N(5).map((k) => <g key={k} opacity={Math.min(1, o / 60)}><Bx x={30 + k * 40} y={y0 + o - 70} z={z + 8} w={28} d={48} h={26} c={['#fff', '#e8edf0', '#cfd8dc']} /><path d={plus(iso(44 + k * 40, y0 + o - 46, z + 34)[0], iso(44 + k * 40, y0 + o - 46, z + 34)[1], 8)} fill="#1f9d76" /></g>)}
              {i === 2 && N(4).map((k) => <g key={k} opacity={Math.min(1, o / 60)}><Bx x={26 + k * 50} y={y0 + o - 74} z={z + 8} w={40} d={54} h={22} c={['#9fd8e8', '#6fb4c9', '#5a9db3']} /></g>)}
              {i === 1 && <g opacity={Math.min(1, o / 60)}><Bx x={34} y={y0 + o - 80} z={z + 8} w={120} d={58} h={26} c={['#ffcf4d', '#e0a82a', '#c48f1c']} /><Bx x={168} y={y0 + o - 80} z={z + 8} w={46} d={58} h={18} c={['#b9a2f0', '#8f76d0', '#7a62b8']} /></g>}
              {i === 0 && <g opacity={Math.min(1, o / 60)}><Bx x={30} y={y0 + o - 82} z={z + 8} w={180} d={62} h={28} c={['#f4a27a', '#d67d53', '#bd6840']} /></g>}
              <path d={P([iso(w - 14, y0, z), iso(w - 14, y0 + o, z), iso(w - 14, y0 + o, z + h - 14), iso(w - 14, y0, z + h - 14)])} fill="#aeb9bf" /></g>}
            <Bx x={12} y={y0 + o} z={z} w={w - 24} d={9} h={h} c={fc} />{(() => { const a = iso(78, y0 + o + 10, z + 34), b = iso(w - 78, y0 + o + 10, z + 34); return <><path d={`M${a.join(' ')}L${b.join(' ')}`} stroke="#5f6b73" strokeWidth={9} strokeLinecap="round" /><path d={`M${a[0]} ${a[1] - 2}L${b[0]} ${b[1] - 2}`} stroke="#fff" strokeWidth={3} strokeLinecap="round" /></>; })()}<path d={P([iso(24, y0 + o + 10, z + 12), iso(56, y0 + o + 10, z + 12), iso(56, y0 + o + 10, z + 26), iso(24, y0 + o + 10, z + 26)])} fill={['#f08a4b', '#8f76d0', '#5fb4c9', '#1f9d76', '#ffcf4d'][i]} /></g>); }).reverse().reverse()}
        <Bx x={-8} y={-8} z={D * dh + 18} w={w + 16} d={d + 16} h={12} c={['#eef2f3', '#c9d3d7', '#aebac0']} />
        <Bx x={30} y={40} z={D * dh + 30} w={130} d={90} h={78} c={['#ffd451', '#f0b429', '#cf9417']} /><path d={P([iso(42, 131, D * dh + 44), iso(118, 131, D * dh + 44), iso(118, 131, D * dh + 98), iso(42, 131, D * dh + 98)])} fill="#12262b" /><g transform={`translate(${iso(42, 131, D * dh + 70).join(' ')}) skewY(30) scale(.87 1)`}><path d="M4 0h16l6 -18l9 34l7 -24l5 8h25" pathLength={1} stroke="#6dffb8" strokeWidth={4} fill="none" strokeDasharray=".45 .55" strokeDashoffset={-t * 6} /></g>{[0, 1].map((k) => { const [a, b] = iso(138, 131, D * dh + 60 + k * 26); return <ellipse key={k} cx={a} cy={b} rx={8} ry={9} fill={k ? '#1f9d76' : mix('#8b2018', '#ff6a50', 0.5 + 0.5 * wave(t, 10))} />; })}
        <Bx x={180} y={60} z={D * dh + 30} w={34} d={34} h={64} c={['#fff', '#8fd6ea', '#6bb8cf']} /><Bx x={184} y={120} z={D * dh + 30} w={40} d={52} h={18} c={['#9fd8c0', '#6cb396', '#569b80']} />
        {(() => { const [a, b] = iso(w + 6, 10, D * dh + 28); return <g><path d={`M${a} ${b + 90}V${b - 250}M${a - 24} ${b - 250}H${a + 24}`} stroke="#8d99a1" strokeWidth={7} strokeLinecap="round" /><g transform={`translate(${a - 22} ${b - 248}) rotate(${3 * wave(t, 3)})`}><path d="M-16 4h32v52q-16 18 -32 0z" fill="#a9e0f0" stroke="#fff" strokeWidth={2} /><path d={`M0 64C0 130 -34 170 -60 200`} stroke="#8fd6ea" strokeWidth={3.500} fill="none" /></g></g>; })()}
      </g>
    </Sv>
  );
};
