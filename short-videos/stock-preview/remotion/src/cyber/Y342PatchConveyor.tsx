import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Konveyor klinik gajet: peranti retak lalu bawah mesin cap yang menampal plaster, keluar dengan tanda semak. */
const GAP = 480, N = 7;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const NAVY = '#1f3a5f';
const Dev: React.FC<{k: number}> = ({k}) => {
  const s = {stroke: NAVY, strokeWidth: 9, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
  switch (k % 3) {
    case 0: return <g><rect x={-66} y={-236} width={132} height={236} rx={24} fill="#fff" {...s} /><rect x={-50} y={-212} width={100} height={176} rx={8} fill="#bfe6ff" /><circle cy={-18} r={8} fill={NAVY} /><path d="M-30 -184H10M-30 -162H26" stroke="#fff" strokeWidth={11} strokeLinecap="round" /></g>;
    case 1: return <g><rect x={-130} y={-206} width={260} height={176} rx={16} fill="#fff" {...s} /><rect x={-112} y={-188} width={224} height={140} rx={6} fill="#bfe6ff" /><path d="M-162 -30H162L146 0H-146Z" fill="#ffd34d" {...s} /><path d="M-90 -164H-20M-90 -142H10" stroke="#fff" strokeWidth={11} strokeLinecap="round" /></g>;
    default: return <g><path d="M-52 -196H52L40 -236H-40ZM-52 -56H52L40 -4H-40Z" fill="#ffd34d" {...s} /><rect x={-76} y={-202} width={152} height={152} rx={36} fill="#fff" {...s} /><rect x={-56} y={-182} width={112} height={112} rx={22} fill="#bfe6ff" /><path d="M0 -158V-126L22 -112" fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" /><rect x={76} y={-142} width={14} height={34} rx={5} fill={NAVY} /></g>;
  }
};
const MID = [-124, -120, -126];

export const Y342PatchConveyor: React.FC = () => {
  const t = useT(), cyc = t * 6, f = cyc % 1, base = Math.floor(cyc);
  // gerak berhenti-jalan: 6 langkah setiap gelung = tepat 2 kali pusingan 3 peranti
  const mv = ss(0.45, 1, f), off = (base + mv) * GAP, press = ss(0.02, 0.16, f) - ss(0.24, 0.4, f), PX = 960;
  const bump = f > 0.14 && f < 0.32 ? Math.sin(((f - 0.14) / 0.18) * Math.PI) : 0;
  return (
    <AbsoluteFill style={{background: '#d6eefc'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#eaf7ff" /><stop offset="1" stopColor="#b8defa" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* latar: tetingkap, gear, paip */}
        {[150, 520, 1290, 1660].map((x, i) => <g key={x}><path d={`M${x - 110} 520V250A110 110 0 0 1 ${x + 110} 250V520Z`} fill="#fff" opacity={0.6} /><path d={`M${x} 140V520M${x - 110} 330H${x + 110}`} stroke="#b8defa" strokeWidth={10} opacity={0.9} /></g>)}
        {[[330, 250, 74, 1, 10], [440, 330, 46, -1, 8], [1480, 230, 80, -1, 12]].map(([x, y, r, d, n], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${d * t * 360 * (i === 1 ? 2 : 1)})`} fill="#8cc7ee">{Array.from({length: n}, (_, k) => <rect key={k} x={-11} y={-r - 15} width={22} height={30} rx={5} transform={`rotate(${(k * 360) / n})`} />)}<circle r={r} /><circle r={r * 0.42} fill="#eaf7ff" /></g>)}
        <path d="M-20 92H820V170M1100 170V92H1940" fill="none" stroke="#8cc7ee" strokeWidth={26} strokeLinejoin="round" /><path d="M-20 92H820V170M1940 92H1100V170" fill="none" stroke="#fff" strokeWidth={9} strokeDasharray="40 60" strokeDashoffset={-t * 100 * 10} strokeLinejoin="round" opacity={0.9} />
        {/* mesin belakang */}
        <path d="M770 800V210Q770 170 810 170H1110Q1150 170 1150 210V800H1060V420H860V800Z" fill="#2f9e73" /><path d="M1090 170H1110Q1150 170 1150 210V800H1090Z" fill="#23805c" /><rect x={820} y={210} width={280} height={96} rx={18} fill="#eafff4" />
        {[0, 1, 2, 3].map((i) => <circle key={i} cx={862 + i * 38} cy={258} r={12} fill={f * 4.6 - 0.2 >= i && f < 0.95 ? '#3bd08f' : '#b9e6d2'} />)}<g transform="translate(1050 258)"><path d="M-22 0H22M0 -22V22" stroke="#2f9e73" strokeWidth={15} strokeLinecap="round" /></g>
        {/* konveyor */}
        <rect x={-40} y={796} width={W + 80} height={96} rx={48} fill={NAVY} /><rect x={-40} y={808} width={W + 80} height={26} fill="#35567f" />{Array.from({length: 26}, (_, i) => <rect key={i} x={((i * 80 + off) % 2080) - 90} y={808} width={10} height={26} fill={NAVY} />)}
        {Array.from({length: 13}, (_, i) => <g key={i} transform={`translate(${i * 160} 852) rotate(${(off / 2880) * 360 * 16})`}><circle r={28} fill="#ffd34d" stroke={NAVY} strokeWidth={6} /><path d="M-16 0H16M0 -16V16" stroke={NAVY} strokeWidth={6} /></g>)}
        {[200, 700, 1220, 1720].map((x) => <path key={x} d={`M${x - 24} 892H${x + 24}L${x + 40} 1010H${x - 40}Z`} fill="#35567f" />)}<path d="M0 1006H1920V1080H0Z" fill="#7fb9e2" /><path d="M0 1008H1920" stroke="#fff" strokeWidth={6} opacity={0.6} />
        {/* peranti */}
        {Array.from({length: N}, (_, i) => {
          const slot = i - 3, x = PX + slot * GAP + mv * GAP, id = (((base - slot) % 3) + 3) % 3, done = slot > 0 || (slot === 0 && f > 0.16), hit = slot === 0 ? bump : 0, happy = slot > 0 ? 1 : slot === 0 ? ss(0.3, 0.5, f) : 0;
          return <g key={i} transform={`translate(${x} 796) scale(${1 + hit * 0.07} ${1 - hit * 0.09}) rotate(${slot < 0 ? 2 * wave(t, 18) * (slot === -1 ? 1 - mv : 1) : 0})`}><Dev k={id} />
            {!done && <g><path d={`M-26 ${MID[id] - 50}L4 ${MID[id] - 14}L-16 ${MID[id] + 4}L20 ${MID[id] + 44}M4 ${MID[id] - 14}L34 ${MID[id] - 26}`} fill="none" stroke="#e8453c" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" /><g transform={`translate(${id === 1 ? 96 : 54} ${id === 1 ? -224 : -244}) scale(${1 + 0.12 * wave(t, 12)})`}><circle r={32} fill="#e8453c" stroke="#fff" strokeWidth={6} /><path d="M0 -15V3M0 13v1" stroke="#fff" strokeWidth={8} strokeLinecap="round" /></g></g>}
            {done && <g transform={`translate(0 ${MID[id]}) rotate(-28)`}><rect x={-72} y={-24} width={144} height={48} rx={24} fill="#f3b27a" stroke={NAVY} strokeWidth={7} /><rect x={-26} y={-24} width={52} height={48} fill="#ffe0bd" />{[-12, 0, 12].map((a) => [-8, 8].map((b) => <circle key={`${a}${b}`} cx={a} cy={b} r={3.4} fill="#c98148" />))}</g>}
            {done && <g transform={`translate(${id === 1 ? 104 : 60} ${id === 1 ? -224 : -244}) scale(${happy})`}><circle r={34} fill="#2fb87c" stroke="#fff" strokeWidth={6} /><path d="M-14 0L-3 12L16 -12" fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" /></g>}</g>;
        })}
        {/* omboh cap */}
        <g><rect x={928} y={306} width={64} height={60 + press * 170} fill="#c6d3de" stroke={NAVY} strokeWidth={8} /><path d={`M944 306V${360 + press * 170}`} stroke="#fff" strokeWidth={9} /><g transform={`translate(960 ${380 + press * 170})`}><rect x={-96} y={-26} width={192} height={64} rx={14} fill="#ffd34d" stroke={NAVY} strokeWidth={9} /><rect x={-74} y={38} width={148} height={20} rx={8} fill={NAVY} /><path d="M-78 -8H40" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.8} /></g><rect x={890} y={294} width={140} height={34} rx={10} fill="#23805c" /></g>
        {bump > 0 && [-1, 1].map((s) => [0, 1, 2].map((i) => <path key={`${s}${i}`} d={`M${960 + s * (150 + bump * 30)} ${640 - i * 50}l${s * 40} ${-10 + i * -8}`} stroke="#fff" strokeWidth={11} strokeLinecap="round" opacity={bump} />))}
      </svg>
    </AbsoluteFill>
  );
};
