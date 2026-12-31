import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tali sawat bagasi tanah liat dari atas: beg beredar pada gelung, satu beg biru membawa pepijat bercahaya. */
const L = 430, R = 250, CX = 960, CY = 540, PER = 4 * L + TAU * R;
const at = (u: number): [number, number, number] => { let s = (((u % 1) + 1) % 1) * PER; if (s < 2 * L) return [CX - L + s, CY - R, 0]; s -= 2 * L; if (s < Math.PI * R) { const a = -Math.PI / 2 + s / R; return [CX + L + Math.cos(a) * R, CY + Math.sin(a) * R, ((a + Math.PI / 2) * 180) / Math.PI]; } s -= Math.PI * R; if (s < 2 * L) return [CX + L - s, CY + R, 180]; s -= 2 * L; const a = Math.PI / 2 + s / R; return [CX - L + Math.cos(a) * R, CY + Math.sin(a) * R, ((a + Math.PI / 2) * 180) / Math.PI]; };
const TRK = (r: number) => `M${CX - L} ${CY - r}H${CX + L}A${r} ${r} 0 0 1 ${CX + L} ${CY + r}H${CX - L}A${r} ${r} 0 0 1 ${CX - L} ${CY - r}Z`;
const SL = 76;
const DENT = (() => { const r = mulberry32(5); return Array.from({length: 70}, () => [r() * W, r() * H, 14 + r() * 34, r() * 180]); })();
const BAGS = ['case', 'duffel', 'pack', 'case', 'box', 'round', 'case', 'duffel', 'guitar', 'pack', 'case', 'box'];
const COL = ['#f2674e', '#3aa88f', '#f5b83d', '#8f6fd6', '#d99a5e', '#ef87a5', '#3f7fd9', '#6bb04e', '#c9603a', '#e0574f', '#3a9fb8', '#c98d52'];
const Bag: React.FC<{k: string; c: string; bad: boolean; t: number}> = ({k, c, bad, t}) => {
  const hi = <ellipse cx={-26} cy={-34} rx={30} ry={11} fill="#fff" opacity={0.35} transform="rotate(-12 -26 -34)" />;
  const wrap = (d: string, ex?: React.ReactNode) => <g><path d={d} fill="#3a2438" opacity={0.35} transform="translate(11 16)" /><path d={d} fill={c} /><path d={d} fill="none" stroke="#fff" strokeWidth={8} opacity={0.18} transform="translate(3 4)" /><path d={d} fill="none" stroke="#2a1426" strokeWidth={7} opacity={0.14} transform="translate(-3 -4)" />{ex}{hi}</g>;
  switch (k) {
    case 'duffel': return wrap('M-88 -34Q-100 0 -88 34Q-80 52 -56 52H56Q80 52 88 34Q100 0 88 -34Q80 -52 56 -52H-56Q-80 -52 -88 -34Z', <g><path d="M-34 -52V52M34 -52V52" stroke="#fff3dc" strokeWidth={13} /><ellipse rx={20} ry={11} fill="#4a3048" opacity={0.55} /></g>);
    case 'pack': return wrap('M-62 -20Q-60 -66 0 -68Q60 -66 62 -20V44Q62 64 42 64H-42Q-62 64 -62 44Z', <g><path d="M-38 12H38V50H-38Z" fill="#fff" opacity={0.25} /><path d="M-46 -8H46" stroke="#fff3dc" strokeWidth={8} strokeLinecap="round" /><path d="M-14 -68Q0 -88 14 -68" stroke="#4a3048" strokeWidth={9} fill="none" /></g>);
    case 'box': return wrap('M-66 -58H66V58H-66Z', <g><path d="M-12 -58H12V58H-12Z" fill="#f7dfb5" opacity={0.8} /><path d="M34 26V46M48 26V46M27 36l7 -10 7 10M41 36l7 -10 7 10" stroke="#7a4a26" strokeWidth={5} fill="none" /></g>);
    case 'round': return wrap('M-62 0A62 62 0 1 1 62 0A62 62 0 1 1 -62 0Z', <g><circle r={40} fill="none" stroke="#fff3dc" strokeWidth={8} /><circle r={15} fill="#fff3dc" /></g>);
    case 'guitar': return wrap('M-96 -12H-40Q-30 -44 0 -40Q18 -36 26 -44Q74 -58 88 0Q74 58 26 44Q18 36 0 40Q-30 44 -40 12H-96Z', <g><circle cx={36} r={17} fill="#4a3048" opacity={0.6} /><path d="M-90 0H10" stroke="#fff3dc" strokeWidth={6} /></g>);
    default: return wrap('M-78 -44Q-78 -58 -64 -58H64Q78 -58 78 -44V44Q78 58 64 58H-64Q-78 58 -78 44Z', <g><path d="M-48 -44V44M-24 -44V44M0 -44V44M24 -44V44M48 -44V44" stroke="#2a1426" strokeWidth={7} opacity={0.18} strokeLinecap="round" /><path d="M-22 -58V-74H22V-58" stroke="#4a3048" strokeWidth={10} fill="none" strokeLinejoin="round" />{[[-66, 58], [66, 58]].map(([a, b]) => <circle key={a} cx={a} cy={b} r={10} fill="#4a3048" />)}{bad && <g transform={`scale(${1.05 + 0.08 * wave(t, 6)}) rotate(${8 * wave(t, 4)})`}><g stroke="#fff" strokeWidth={7} strokeLinecap="round" fill="none">{[-1, 1].map((s) => <path key={s} d={`M${s * 12} -8L${s * 32} -20M${s * 14} 6H${s * 38}M${s * 12} 20L${s * 30} 34M${s * 5} -24L${s * 14} -38`} />)}</g><ellipse cy={7} rx={18} ry={24} fill="#ff3b45" stroke="#fff" strokeWidth={5} /><circle cy={-20} r={11} fill="#ff3b45" stroke="#fff" strokeWidth={5} /></g>}</g>);
  }
};

export const Y365BaggageBelt: React.FC = () => {
  const t = useT(), N = BAGS.length, bad = 6, [bx, by] = at(t + bad / N);
  return (
    <AbsoluteFill style={{background: '#ffcf4d'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="f" cx="0.4" cy="0.35" r="0.85"><stop offset="0" stopColor="#ffe07a" /><stop offset="0.7" stopColor="#ffc83c" /><stop offset="1" stopColor="#eea522" /></radialGradient><radialGradient id="r"><stop offset="0" stopColor="#ff3b45" stopOpacity="0.75" /><stop offset="1" stopColor="#ff3b45" stopOpacity="0" /></radialGradient><linearGradient id="is" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7fd0e8" /><stop offset="1" stopColor="#3f9cc4" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#f)" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${i * 240} 0V1080M0 ${i * 240 - 60}H1920`} stroke="#e0a02a" strokeWidth={6} opacity={0.35} />)}{DENT.map(([x, y, s, a], i) => <ellipse key={i} cx={x} cy={y} rx={s * 2.4} ry={s} fill={i % 2 ? '#fff' : '#c77f12'} opacity={0.09} transform={`rotate(${a} ${x} ${y})`} />)}
        <path d={TRK(R + 126)} fill="#7a4a1c" opacity={0.35} transform="translate(16 26)" /><path d={TRK(R + 122)} fill="#e9edf2" /><path d={TRK(R + 122)} fill="none" stroke="#fff" strokeWidth={9} /><path d={TRK(R + 98)} fill="#565d70" />
        {/* kepingan sawat berbentuk sisik */}
        {Array.from({length: SL}, (_, i) => { const [x, y, a] = at((i + (t * N * SL) / N) / SL); return <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}><path d="M-24 -92Q14 0 -24 92H14Q52 0 14 -92Z" fill={i % 2 ? '#6b7388' : '#79829a'} /><path d="M14 -92Q52 0 14 92" stroke="#3f4557" strokeWidth={5} fill="none" /></g>; })}
        <path d={TRK(R - 98)} fill="#e9edf2" /><path d={TRK(R - 98)} fill="none" stroke="#c3cbd8" strokeWidth={9} /><path d={TRK(R - 124)} fill="url(#is)" />
        {/* pulau tengah: tumbuhan dan tiang kamera */}
        {[-330, -110, 110, 330].map((dx, i) => <g key={dx} transform={`translate(${CX + dx} ${CY}) rotate(${3 * wave(t, 1, i * 0.2)})`}><circle r={74} cx={6} cy={10} fill="#1d5a78" opacity={0.35} /><circle r={72} fill="#fff3dc" /><circle r={60} fill="#8a5a36" />{Array.from({length: 9}, (_, k) => <path key={k} d="M0 0C-22 -26 -20 -62 0 -84C20 -62 22 -26 0 0Z" fill={k % 2 ? '#57b35a' : '#3d9450'} transform={`rotate(${k * 40 + 3 * wave(t, 2, k * 0.1)})`} />)}<circle r={13} fill="#a5e07a" /></g>)}
        {/* beg */}
        <circle cx={bx} cy={by} r={210} fill="url(#r)" opacity={0.6 + 0.35 * wave(t, 6)} />
        {BAGS.map((k, i) => { const [x, y, a] = at(t + i / N); return <g key={i} transform={`translate(${x} ${y}) rotate(${a + ((i * 53) % 30) - 15}) scale(1.08)`}><Bag k={k} c={COL[i]} bad={i === bad} t={t} /></g>; })}
        {[0, 1].map((k) => { const q = (t * 6 + k / 2) % 1; return <circle key={k} cx={bx} cy={by} r={96 + q * 90} fill="none" stroke="#ff3b45" strokeWidth={10 * (1 - q) + 1} opacity={1 - q} />; })}
        {/* troli di penjuru */}
        {[[120, 130, 24], [1800, 960, -160]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}><rect x={-70} y={-54} width={160} height={118} rx={18} fill="#7a4a1c" opacity={0.3} transform="translate(10 14)" /><rect x={-74} y={-58} width={156} height={116} rx={18} fill="#c3cbd8" />{[0, 1, 2, 3].map((j) => <path key={j} d={`M${-52 + j * 36} -46V46`} stroke="#8a93a8" strokeWidth={9} strokeLinecap="round" />)}<rect x={76} y={-64} width={22} height={128} rx={11} fill="#f2674e" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
