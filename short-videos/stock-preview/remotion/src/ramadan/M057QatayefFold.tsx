import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Papercut: lempeng qatayef melipat jadi separuh bulan mengikut giliran di sekeliling ruang kosong. */
const R = 142;
const PORE = (() => { const r = mulberry32(21); return Array.from({length: 40}, () => { const a = r() * TAU, d = Math.sqrt(r()) * (R - 16); return {x: Math.cos(a) * d, y: Math.sin(a) * d, r: 2.5 + r() * 5.5}; }); })();
const NUT = (() => { const r = mulberry32(33); return Array.from({length: 22}, () => { const a = r() * TAU, d = Math.sqrt(r()) * 52; return {x: Math.cos(a) * d, y: Math.sin(a) * d * 0.8, r: r() * 180, k: Math.floor(r() * 3)}; }); })();
const POS = [[250, 250, -20], [640, 175, 14], [1050, 165, -8], [1455, 200, 20], [1735, 500, -14], [1590, 850, 12], [1190, 925, -18], [780, 925, 8], [385, 860, -12], [185, 560, 24]];
const blob = (cx: number, cy: number, rx: number, ry: number, n: number, amp: number, rot: number) => { let d = ''; for (let i = 0; i <= 120; i++) { const a = (i / 120) * TAU, k = 1 + amp * Math.sin(n * a + rot); d += `${i ? 'L' : 'M'}${(cx + Math.cos(a) * rx * k).toFixed(1)} ${(cy + Math.sin(a) * ry * k).toFixed(1)}`; } return d + 'Z'; };
const up = `M${-R} 0A${R} ${R} 0 0 1 ${R} 0Z`, dn = `M${-R} 0A${R} ${R} 0 0 0 ${R} 0Z`;
const sm = (x: number) => { const c = Math.min(1, Math.max(0, x)); return c * c * c * (c * (6 * c - 15) + 10); };

const Qatayef: React.FC<{t: number; ph: number}> = ({t, ph}) => {
  const p = (((t - ph) % 1) + 1) % 1, th = (sm(p / 0.22) - sm((p - 0.62) / 0.22)) * Math.PI, c = Math.cos(th), lift = Math.sin(th);
  return (
    <g>
      <path d={dn} transform="translate(10 14)" fill="#7a3350" opacity={0.28} />
      {c > 0 && <g transform={`translate(10 14) scale(1 ${c})`}><path d={up} fill="#7a3350" opacity={0.28} /></g>}
      <path d={dn} fill="#eab676" />
      <circle r={R - 7} fill="#fbe3b4" opacity={th > 3.1 ? 0 : 1} clipPath="url(#low)" />
      <g clipPath="url(#low)">{PORE.map((q, i) => <circle key={i} cx={q.x} cy={q.y} r={q.r} fill="#d99a55" />)}</g>
      <g clipPath="url(#low)">
      {/* isi */}
      <path d={blob(0, 6, 72, 54, 7, 0.06, 0.4)} transform="translate(4 7)" fill="#9c5a3a" opacity={0.4} />
      <path d={blob(0, 6, 72, 54, 7, 0.06, 0.4)} fill="#fff8ea" /><path d={blob(-4, 0, 50, 34, 5, 0.07, 1)} fill="#fffdf6" />
      {NUT.map((n, i) => <rect key={i} x={-6} y={-4} width={12} height={8} rx={2} transform={`translate(${n.x} ${n.y + 4}) rotate(${n.r})`} fill={['#8fae4f', '#6f9440', '#c2543f'][n.k]} />)}
      </g>
      {/* bayang jatuh lipatan */}
      {lift > 0.02 && <g transform={`translate(${14 * lift} ${26 * lift}) scale(1 ${c})`}><path d={up} fill="#5e2a20" opacity={0.25} /></g>}
      <g transform={`scale(${1 + lift * 0.09} ${c * (1 + lift * 0.09)})`}>
        {c > 0 ? <><path d={up} fill="#eab676" /><path d={`M${-R + 7} 0A${R - 7} ${R - 7} 0 0 1 ${R - 7} 0Z`} fill="#fbe3b4" /><g clipPath="url(#upp)">{PORE.map((q, i) => <circle key={i} cx={q.x} cy={q.y} r={q.r} fill="#d99a55" />)}</g>
          <g clipPath="url(#upp)"><path d={blob(0, 6, 72, 54, 7, 0.06, 0.4)} fill="#fff8ea" />{NUT.map((n, i) => <rect key={i} x={-6} y={-4} width={12} height={8} rx={2} transform={`translate(${n.x} ${n.y + 4}) rotate(${n.r})`} fill={['#8fae4f', '#6f9440', '#c2543f'][n.k]} />)}</g></>
          : <><path d={up} fill="#d58f46" /><path d={`M${-R + 12} 0A${R - 12} ${R - 12} 0 0 1 ${R - 12} 0Z`} fill="#c37c37" /><path d={`M${-R + 34} -6A${R - 34} ${R - 34} 0 0 1 ${R - 34} -6Z`} fill="#d58f46" opacity={0.75} />
            {Array.from({length: 13}, (_, i) => { const a = Math.PI + ((i + 0.5) / 13) * Math.PI; return <path key={i} d={`M${Math.cos(a) * (R - 4)} ${Math.sin(a) * (R - 4)}L${Math.cos(a) * (R - 22)} ${Math.sin(a) * (R - 22)}`} stroke="#8f5320" strokeWidth={5} strokeLinecap="round" />; })}</>}
      </g>
    </g>
  );
};

export const M057QatayefFold: React.FC = () => {
  const t = useT();
  const L = [['#f7a9b4', 1000, 580], ['#f9bfc4', 880, 500], ['#fbd3d2', 760, 420], ['#fde4df', 640, 336], ['#fff3ec', 530, 262]] as const;
  return (
    <AbsoluteFill style={{background: '#ef8fa3'}}>
      <svg viewBox={`0 0 ${W} ${H}`}>
        <defs><clipPath id="low"><rect x={-R} y={0} width={R * 2} height={R} /></clipPath><clipPath id="upp"><path d={up} /></clipPath></defs>
        {L.map(([c, rx, ry], i) => { const d = blob(960, 545, rx, ry, 10, 0.028, (i % 2 ? 1 : -1) * TAU * t + i); return <g key={i}><path d={d} transform="translate(6 12)" fill="#a13a5c" opacity={0.2} /><path d={d} fill={c} /></g>; })}
        {Array.from({length: 24}, (_, i) => { const a = (i / 24) * TAU, x = 960 + Math.cos(a) * 455, y = 545 + Math.sin(a) * 212; return <g key={i} transform={`translate(${x} ${y}) rotate(${(a * 180) / Math.PI + 90 + wave(t, 1, i / 6) * 16})`}><path d="M2 -9C15 -4 15 15 2 25C-11 15 -11 -4 2 -9Z" fill="#a13a5c" opacity={0.2} /><path d="M0 -14C12 -8 12 10 0 18C-12 10 -12 -8 0 -14Z" fill={i % 2 ? '#a9c46a' : '#e8778d'} /></g>; })}
        {POS.map((p, i) => <g key={i} transform={`translate(${p[0]} ${p[1]}) rotate(${p[2]})`}><Qatayef t={t} ph={i / POS.length} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
