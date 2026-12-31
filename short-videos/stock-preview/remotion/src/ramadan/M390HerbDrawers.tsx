import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Dinding laci kedai herba: laci walnut menggelongsor keluar bergilir, menunjukkan kayu manis, bunga ros, lavender, kapulaga. */
const N = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const r = mulberry32(390);
const COL = 8, ROW = 4, CW = 226, CH = 196, X0 = 56, Y0 = 268;
const HERB = [['#b8683a', '#8a4524', '#d98f5a'], ['#d9617a', '#a83a56', '#f49ab0'], ['#8a7ac4', '#5f4f9c', '#b8a8ea'], ['#8fae5a', '#5f8038', '#bcd487'], ['#e8a92f', '#b87a18', '#ffd36a'], ['#7a3a2a', '#4f2018', '#a8604a'], ['#e9dcc0', '#c4ae86', '#fff8e6'], ['#4f7f58', '#2f5a3c', '#7fb085']];
const DR = N(ROW * COL, (i) => ({c: i % COL, w: Math.floor(i / COL), k: Math.floor(r() * 8), at: ((i % COL) * 0.115 + Math.floor(i / COL) * 0.27 + r() * 0.04) % 1, act: (i * 5 + Math.floor(i / COL) * 2) % 3 !== 1, g: r(), b: N(26, () => ({x: r(), y: r(), a: r() * 360, s: 0.7 + r() * 0.6, q: Math.floor(r() * 3)}))}));
const ease = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * u * (u * (u * 6 - 15) + 10); };
const amt = (t: number, at: number) => { const u = (t - at + 2) % 1; return ease(u / 0.14) - ease((u - 0.27) / 0.15); };
const Bit: React.FC<{k: number; q: number}> = ({k, q}) => { const c = HERB[k];
  if (k === 0) return <g><rect x={-26} y={-6} width={52} height={12} rx={6} fill={c[q]} /><path d="M-26 0a6 6 0 0 1 8 -3" stroke="#5a2a14" strokeWidth={2.4} fill="none" /></g>;
  if (k === 1) return <g>{N(5, (i) => <path key={i} transform={`rotate(${i * 72})`} d="M0 0C-9 -6 -8 -16 0 -19C8 -16 9 -6 0 0Z" fill={c[(i + q) % 3]} />)}</g>;
  if (k === 2) return <g><path d="M-24 0H4" stroke="#6f8a5a" strokeWidth={3} />{N(5, (i) => <circle key={i} cx={2 + i * 5.4} cy={i % 2 ? 4 : -4} r={5} fill={c[(i + q) % 3]} />)}</g>;
  if (k === 3) return <g><path d="M-15 0C-10 -11 10 -11 15 0C10 11 -10 11 -15 0Z" fill={c[q]} /><path d="M-12 0H12" stroke={c[1]} strokeWidth={2} /></g>;
  if (k === 4) return <g><circle r={11} fill={c[q]} />{N(7, (i) => <circle key={i} cx={Math.cos(i * 0.9) * 13} cy={Math.sin(i * 0.9) * 13} r={4} fill={c[2]} />)}<circle r={5} fill={c[1]} /></g>;
  if (k === 5) return <g>{N(8, (i) => <path key={i} transform={`rotate(${i * 45})`} d="M0 0C-5 -6 -4 -14 0 -20C4 -14 5 -6 0 0Z" fill={c[(i + q) % 3]} />)}<circle r={4} fill="#d99a5a" /></g>;
  if (k === 6) return <g><path d="M-14 -7L12 -10L16 8L-10 11Z" fill={c[q]} /><path d="M-14 -7L12 -10L4 0Z" fill="#fff" opacity={0.6} /></g>;
  return <path d="M-20 0C-10 -13 10 -13 20 0C10 9 -10 9 -20 0Z" fill={c[q]} />; };
const Knob: React.FC<{y: number}> = ({y}) => <g transform={`translate(0 ${y})`}><ellipse cx={3} cy={7} rx={19} ry={17} fill="#1c0d07" opacity={0.6} /><circle r={16} fill="url(#kb)" /><circle cx={-5} cy={-5} r={4.4} fill="#fff6dc" /></g>;
export const M390HerbDrawers: React.FC = () => {
  const t = useT();
  const list = DR.map((d) => ({d, o: d.act ? amt(t, d.at) : 0})).sort((a, b) => a.o - b.o || a.d.w - b.d.w);
  return (
    <AbsoluteFill style={{background: '#4a2816'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="wd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8a5230" /><stop offset="1" stopColor="#5f3319" /></linearGradient><linearGradient id="fc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a86a3e" /><stop offset="1" stopColor="#7a4524" /></linearGradient><radialGradient id="kb" cx="0.35" cy="0.3"><stop offset="0" stopColor="#ffe9b0" /><stop offset="0.5" stopColor="#d9a044" /><stop offset="1" stopColor="#7a4a18" /></radialGradient><radialGradient id="lt" gradientUnits="userSpaceOnUse" cx={700} cy={120} r={1250}><stop offset="0" stopColor="#ffdf9c" stopOpacity="0.42" /><stop offset="0.5" stopColor="#ffc870" stopOpacity="0.1" /><stop offset="1" stopColor="#140804" stopOpacity="0.62" /></radialGradient><radialGradient id="gl"><stop offset="0" stopColor="#ffedb8" stopOpacity="0.85" /><stop offset="1" stopColor="#ffd98a" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#wd)" />
        {/* panel atas kosong + kornis */}
        <rect y={0} width={W} height={222} fill="#7a4524" />{N(26, (i) => <path key={i} d={`M${(i * 263) % 1700} ${14 + (i * 31) % 196}q${110 + (i % 4) * 40} ${(i % 3) * 8 - 8} ${250 + (i % 5) * 60} 0`} stroke={i % 2 ? '#5a2f16' : '#a06a40'} strokeWidth={2 + (i % 3)} fill="none" opacity={0.4} />)}<rect y={206} width={W} height={40} fill="#3a1c0e" /><rect y={206} width={W} height={8} fill="#c98f5a" />{N(33, (i) => <path key={i} d={`M${i * 60} 246V228A30 16 0 0 1 ${i * 60 + 60} 228V246Z`} fill={i % 2 ? '#8a5230' : '#a86a3e'} />)}
        {/* bulan & bintang inlay loyang */}
        <g transform="translate(1700 110)"><circle r={74} fill="#5a2f16" /><circle r={74} fill="none" stroke="#d9a044" strokeWidth={5} /><path transform="translate(-6 0) scale(0.48) rotate(-20)" d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" fill="url(#kb)" />{N(8, (i) => <path key={i} transform={`rotate(${i * 45 + t * 45}) translate(0 -92)`} d="M0 -9L6 0L0 9L-6 0Z" fill="#d9a044" />)}</g>
        {/* rangka */}
        <rect x={X0 - 22} y={Y0 - 18} width={COL * CW + 34} height={ROW * CH + 40} fill="#2c1409" />
        {list.map(({d, o}, i) => {
          const x = X0 + d.c * CW, y = Y0 + d.w * CH, w = CW - 12, h = CH - 14, s = 1 + o * 0.13, dy = o * 88, cx = x + w / 2, fw = w * s, fh = h * s, fy = y + dy - (fh - h) * 0.15, fx = cx - fw / 2, c = HERB[d.k];
          return (
            <g key={d.c + '-' + d.w}>
              {o > 0.001 && <g>
                <rect x={x} y={y} width={w} height={h} fill="#160904" /><path d={`M${x + 14} ${y + h * 0.9}H${x + w - 14}L${fx + fw - 6} ${fy + fh + 30 * o}H${fx + 6}Z`} fill="#0f0502" opacity={0.45 * o} />
                <path d={`M${x + 8} ${y + 10}H${x + w - 8}L${fx + fw - 3} ${fy + 4}H${fx + 3}Z`} fill="#3a1c0e" /><path d={`M${x + 8} ${y + 10}L${fx + 3} ${fy + 4}H${fx + 17}L${x + 19} ${y + 12}Z`} fill="#b8794a" /><path d={`M${x + w - 8} ${y + 10}L${fx + fw - 3} ${fy + 4}H${fx + fw - 17}L${x + w - 19} ${y + 12}Z`} fill="#7a4524" />
                <clipPath id={`h${i}`}><path d={`M${x + 19} ${y + 6}H${x + w - 19}L${fx + fw - 17} ${fy + 5}H${fx + 17}Z`} /></clipPath><g clipPath={`url(#h${i})`}><rect x={x - 20} y={y} width={w + 40} height={dy + 20} fill={c[1]} />{d.b.map((b, k) => <g key={k} transform={`translate(${x + 14 + b.x * (w - 28)} ${y + 12 + b.y * 82 * Math.max(0.35, o)}) rotate(${b.a}) scale(${b.s * 0.95} ${b.s * (0.45 + 0.4 * o)})`}><Bit k={d.k} q={b.q} /></g>)}<rect x={x - 20} y={y} width={w + 40} height={24} fill="#160904" opacity={0.5} /></g>
                {o > 0.6 && N(4, (k) => { const u = (t * 3 + k / 4 + d.g) % 1; return <circle key={k} cx={cx + (k - 1.5) * 40 + Math.sin(u * 7 + k) * 10} cy={fy - u * 86} r={4 * (1 - u) + 1.5} fill={c[2]} opacity={(o - 0.6) * 2.2 * Math.sin(u * Math.PI)} />; })}</g>}
              <g transform={`translate(${fx} ${fy}) scale(${s})`}><rect x={3 + o * 5} y={5 + o * 12} width={w} height={h} rx={5} fill="#0f0502" opacity={0.5} /><rect width={w} height={h} rx={5} fill="url(#fc)" />{N(5, (k) => <path key={k} d={`M10 ${20 + k * 34 + d.g * 14}C${w * 0.3} ${10 + k * 36 + d.g * 20} ${w * 0.6} ${34 + k * 32} ${w - 10} ${18 + k * 34}`} stroke={k % 2 ? '#5f3319' : '#c08a58'} strokeWidth={2.4} fill="none" opacity={0.36} />)}<rect x={0} y={0} width={w} height={5} rx={2} fill="#dba878" opacity={0.8} /><rect x={14} y={14} width={w - 28} height={h - 28} rx={4} fill="none" stroke="#4a2412" strokeWidth={4} /><rect x={16} y={17} width={w - 28} height={h - 28} rx={4} fill="none" stroke="#d6a070" strokeWidth={1.8} opacity={0.6} />
                {/* tanda bergambar: rempah atas oval seramik */}
                <g transform={`translate(${w / 2} ${h * 0.4})`}><ellipse cx={2} cy={4} rx={54} ry={33} fill="#2c1409" opacity={0.6} /><ellipse rx={54} ry={33} fill="#f7ecd6" /><ellipse rx={47} ry={27} fill="none" stroke="#c98f3a" strokeWidth={2.6} /><g transform="translate(-19 3) scale(0.86) rotate(-24)"><Bit k={d.k} q={0} /></g><g transform="translate(17 -3) scale(0.86) rotate(30)"><Bit k={d.k} q={2} /></g></g><g transform={`translate(${w / 2} 0)`}><Knob y={h * 0.76} /></g></g>
            </g>
          );
        })}
        <rect width={W} height={H} fill="url(#lt)" />
        {/* tanglung kecil atas kiri */}
        {[210, 640].map((x, i) => <g key={x} transform={`translate(${x} -10) rotate(${wave(t, 2, i * 0.3) * 6})`}><path d="M0 0V40" stroke="#2c1409" strokeWidth={5} /><circle cy={92} r={190} fill="url(#gl)" opacity={0.6 + 0.08 * wave(t, 3, i * 0.4)} /><path d="M-22 44H22L38 88L22 140H-22L-38 88Z" fill="#fff0c4" stroke="#8a551c" strokeWidth={6} strokeLinejoin="round" /><path d="M-26 44L0 18L26 44ZM-20 140H20L10 156H-10Z" fill="#d9a044" stroke="#8a551c" strokeWidth={4} /><path d="M0 44V140M-38 88H38" stroke="#8a551c" strokeWidth={4} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
void TAU;
