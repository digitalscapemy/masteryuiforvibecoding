import React from 'react';
import {H, useT, W, wave} from '../lib';
import {clamp, ease, fr, seq, Sv} from './P0601StartCorral';

const K = '#e1352f';
/** Cip masa pada tali kasut melintas tikar pengesan; lukisan garis dua warna. */
export const P0658TimingChipGate: React.FC = () => {
  const t = useT(), u = fr(2 * t + 0.42), x = -520 + u * 2960, near = Math.exp(-(((x - 760) / 250) ** 2)), bob = -40 * Math.abs(Math.sin(u * Math.PI * 4));
  const L = (d: string, w = 7, c = '#fff', f = 'none') => <path d={d} stroke={c} strokeWidth={w} fill={f} strokeLinecap="round" strokeLinejoin="round" />;
  return (
    <Sv bg={K}>
      {seq(28, (i) => <path key={i} d={`M${i * 72 - 20} 0V${H}`} stroke="#fff" strokeWidth={1.5} opacity={0.08} />)}{seq(16, (i) => <path key={i} d={`M0 ${i * 72}H${W}`} stroke="#fff" strokeWidth={1.5} opacity={0.08} />)}
      {/* lorong lantai */}
      {L('M0 812H1920', 7)}{seq(32, (i) => <path key={i} d={`M${i * 62} 812l-34 50`} stroke="#fff" strokeWidth={3} opacity={0.4} />)}
      {/* tikar antena */}
      <path d="M560 812L590 782H930L960 812Z" fill="#fff" /><path d="M560 812L590 782H930L960 812Z" fill="none" stroke="#fff" strokeWidth={8} strokeLinejoin="round" />{seq(5, (i) => <path key={i} d={`M${622 + i * 62} 804h34`} stroke={K} strokeWidth={8} strokeLinecap="round" opacity={0.35 + 0.65 * clamp(near * 1.6 - Math.abs(i - 2) * 0.2)} />)}
      {/* gelang radio */}
      {seq(5, (i) => { const q = fr(t * 4 - i / 5), R = 70 + q * 400; return <path key={i} d={`M${760 - R} 782A${R} ${R} 0 0 1 ${760 + R} 782`} stroke="#fff" strokeWidth={6 * (1 - q) + 1} fill="none" opacity={(1 - q) * (0.25 + 0.75 * near)} strokeDasharray={i % 2 ? '2 14' : undefined} strokeLinecap="round" />; })}
      {/* kotak pembaca */}
      <g>{L('M960 800H1180V640', 6)}<rect x={1090} y={470} width={250} height={170} rx={18} fill={K} stroke="#fff" strokeWidth={8} /><rect x={1114} y={494} width={150} height={92} rx={8} fill="none" stroke="#fff" strokeWidth={5} />{seq(6, (i) => { const k = clamp(near * 2 - i * 0.16); return <rect key={i} x={1126 + i * 22} y={574 - 68 * (0.18 + 0.82 * k)} width={14} height={68 * (0.18 + 0.82 * k)} fill="#fff" />; })}{[0, 1, 2].map((i) => <circle key={i} cx={1302} cy={508 + i * 34} r={10} fill={near > 0.3 + i * 0.25 ? '#fff' : K} stroke="#fff" strokeWidth={5} />)}{L('M1114 612H1264', 5)}{L('M1200 470V400M1200 400m-26 -4a34 34 0 0 1 52 0M1200 400m-48 -24a64 64 0 0 1 96 0', 6)}</g>
      {/* kasut garis */}
      <g transform={`translate(${x} ${690 + bob}) rotate(${-9 * Math.sin(u * Math.PI * 4)})`}>
        <path d="M-226 46C-252 52 -256 92 -230 104C-130 126 110 128 228 106C268 98 270 64 240 52C256 22 234 -8 186 -20C106 -38 38 -80 -6 -150C-18 -168 -40 -170 -52 -154C-78 -120 -126 -116 -154 -144C-166 -162 -188 -170 -202 -152C-226 -96 -232 -24 -226 46Z" fill={K} stroke="#fff" strokeWidth={9} strokeLinejoin="round" />
        {L('M-226 46C-100 74 110 76 240 52')}{L('M-238 80C-110 108 120 106 254 82', 4)}{L('M130 -36C106 -12 100 24 108 62', 5)}{L('M-218 -84C-176 -84 -142 -36 -138 62', 5)}{L('M-202 -152C-188 -170 -166 -162 -154 -144C-126 -116 -78 -120 -52 -154', 7)}{seq(6, (i) => <path key={i} d={`M${-200 + i * 76} 116v12h34v-12`} stroke="#fff" strokeWidth={4} fill="none" />)}
        {seq(5, (i) => <path key={i} d={`M${-10 + i * 26} ${-122 + i * 22}l-34 36`} stroke="#fff" strokeWidth={7} strokeLinecap="round" />)}
        {/* cip */}
        <g transform="translate(36 -76) rotate(40)"><rect x={-46} y={-28} width={92} height={56} rx={13} fill="#fff" />{L('M-30 -12H4V12H-18', 5, K)}<circle cx={24} cy={0} r={11} fill={K} /></g>
        {L('M36 -76L36 -250', 3)}<circle cx={36} cy={-262} r={12} fill="none" stroke="#fff" strokeWidth={4} />
      </g>
      {/* butiran cip besar kiri atas */}
      <g transform="translate(330 270)"><circle r={176} fill="none" stroke="#fff" strokeWidth={6} /><circle r={194} fill="none" stroke="#fff" strokeWidth={2.5} strokeDasharray="10 12" strokeDashoffset={-44 * t} /><rect x={-112} y={-72} width={224} height={144} rx={20} fill="none" stroke="#fff" strokeWidth={7} />{[56, 40, 24].map((q, i) => <rect key={i} x={-38 - q} y={-q} width={q * 2} height={q * 2} rx={8} fill="none" stroke="#fff" strokeWidth={4} opacity={0.55 + 0.45 * ease(near * 2 - i * 0.3)} />)}<rect x={42} y={-30} width={48} height={60} rx={6} fill="#fff" />{[-18, 0, 18].map((y) => <path key={y} d={`M18 ${y}H42M90 ${y}H104`} stroke="#fff" strokeWidth={5} />)}<path d={`M-138 0H138`} stroke="#fff" strokeWidth={2} strokeDasharray="20 6 4 6" opacity={0.6} /></g>
      {[[520, 300, 640, 300], [1500, 812, 1500, 200]].map((q, i) => i ? <g key={i}>{L('M1560 812V330M1540 330H1580M1540 812H1580', 3)}{L('M1552 350l8 -20l8 20M1552 792l8 20l8 -20', 3)}</g> : null)}
      <path d={`M${1640} ${560 + 6 * wave(t, 1)}`} />
    </Sv>
  );
};
