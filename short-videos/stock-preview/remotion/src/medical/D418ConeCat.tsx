import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Kucing plastisin tidur memakai kon pelindung atas bantal klinik; dada bernafas, telinga kedut, hujung ekor bergerak. Ruang teks atas. */
const DENT = (() => { const r = mulberry32(3); return Array.from({length: 90}, () => ({a: r() * TAU, q: Math.sqrt(r()), l: 14 + r() * 26, r: r() * 180, d: r()})); })();
const Dents: React.FC<{rx: number; ry: number; n: number; o?: number; s?: number}> = ({rx, ry, n, o = 0.16, s = 0}) => <g>{DENT.slice(s, s + n).map((d, i) => <g key={i} transform={`translate(${Math.cos(d.a) * d.q * rx} ${Math.sin(d.a) * d.q * ry}) rotate(${d.r})`}><path d={`M${-d.l / 2} 0Q0 -7 ${d.l / 2} 0`} stroke="#7a3512" strokeWidth={3} fill="none" opacity={o} strokeLinecap="round" /><path d={`M${-d.l / 2} 4Q0 -3 ${d.l / 2} 4`} stroke="#fff" strokeWidth={2.4} fill="none" opacity={o * 1.5} strokeLinecap="round" /></g>)}</g>;
export const D418ConeCat: React.FC = () => {
  const t = useT(), b = wave(t, 3), tw = pulse(t, 0.3, 0.012) * 14 + pulse(t, 0.34, 0.012) * 10 + pulse(t, 0.8, 0.012) * 12, tail = wave(t, 2, 0.1) * 9 + wave(t, 1) * 6;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <radialGradient id="bg" cx="0.5" cy="0.35" r="0.9"><stop offset="0" stopColor="#e9defb" /><stop offset="0.6" stopColor="#c6b2ee" /><stop offset="1" stopColor="#9a82cf" /></radialGradient>
        <radialGradient id="or" cx="0.35" cy="0.22" r="0.95"><stop offset="0" stopColor="#ffc27d" /><stop offset="0.45" stopColor="#f5964a" /><stop offset="1" stopColor="#c25e22" /></radialGradient>
        <radialGradient id="cr" cx="0.4" cy="0.25" r="0.9"><stop offset="0" stopColor="#fffaf0" /><stop offset="1" stopColor="#e8c9a4" /></radialGradient>
        <radialGradient id="cu" cx="0.4" cy="0.1" r="1"><stop offset="0" stopColor="#8fe3d2" /><stop offset="0.6" stopColor="#4fb8a6" /><stop offset="1" stopColor="#2b8374" /></radialGradient>
        <radialGradient id="cn" cx="0.5" cy="0.6" r="0.62"><stop offset="0" stopColor="#fff" stopOpacity="0.15" /><stop offset="0.62" stopColor="#eef5ff" stopOpacity="0.45" /><stop offset="1" stopColor="#fff" stopOpacity="0.85" /></radialGradient>
        <radialGradient id="sh"><stop offset="0" stopColor="#4a3282" stopOpacity="0.6" /><stop offset="1" stopColor="#4a3282" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {[[220, 300, 60, '#ffb3c4'], [1700, 260, 72, '#8fe3d2'], [1480, 420, 40, '#ffd87a'], [420, 520, 38, '#ffd87a'], [1780, 560, 44, '#ffb3c4']].map(([x, y, s, c], i) => <g key={i} transform={`translate(${x} ${(y as number) + wave(t, 1, i * 0.2) * 12}) rotate(${wave(t, 1, i * 0.3) * 10})`} opacity={0.75}><path transform={`scale(${(s as number) / 40})`} d="M0 26C-18 26 -26 12 -12 4C-4 -2 4 -2 12 4C26 12 18 26 0 26ZM-24 0C-32 -4 -30 -18 -22 -16C-14 -14 -14 2 -24 0ZM24 0C32 -4 30 -18 22 -16C14 -14 14 2 24 0ZM-9 -10C-18 -14 -14 -30 -6 -28C2 -26 0 -8 -9 -10ZM9 -10C18 -14 14 -30 6 -28C-2 -26 0 -8 9 -10Z" fill={c as string} /></g>)}
      <ellipse cx={980} cy={968} rx={820} ry={90} fill="url(#sh)" />
      {/* bantal */}
      <path d="M260 900C230 800 330 760 460 776C780 744 1220 744 1520 776C1650 760 1740 800 1716 900C1720 990 1600 1010 1500 996C1180 1020 780 1020 480 996C370 1010 262 990 260 900Z" fill="url(#cu)" /><path d="M300 866C420 800 800 790 980 790C1200 790 1560 800 1676 866" stroke="#c8fff2" strokeWidth={12} fill="none" opacity={0.5} strokeLinecap="round" /><path d="M280 916C520 960 1440 960 1698 916" stroke="#2b8374" strokeWidth={7} strokeDasharray="26 18" fill="none" opacity={0.7} strokeLinecap="round" />
      <g transform="translate(980 890)"><Dents rx={650} ry={70} n={60} o={0.12} /></g>
      <ellipse cx={1010} cy={838} rx={560} ry={60} fill="#1f6d60" opacity={0.45} />
      {/* ekor */}
      <g><path d={`M1420 760C1600 780 1620 880 1460 890C1330 896 1240 ${884 + tail * 0.3} 1150 ${874 + tail}`} stroke="#b9561f" strokeWidth={80} fill="none" strokeLinecap="round" /><path d={`M1420 752C1590 772 1606 868 1456 878C1330 884 1240 ${872 + tail * 0.3} 1150 ${862 + tail}`} stroke="#f5964a" strokeWidth={62} fill="none" strokeLinecap="round" /><path d={`M1440 744C1570 768 1590 840 1470 858`} stroke="#ffc27d" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.7} /><circle cx={1150} cy={864 + tail} r={36} fill="url(#cr)" /></g>
      {/* badan bernafas */}
      <g transform={`translate(1200 860) scale(${1 + b * 0.012} ${1 + b * 0.028})`}>
        <path d="M-330 0C-370 -190 -250 -330 -40 -336C170 -340 300 -220 290 -40C288 0 260 14 220 14H-260C-300 14 -326 10 -330 0Z" fill="url(#or)" />
        {[[-140, -318, -150, -210], [-40, -334, -44, -214], [66, -326, 70, -206], [160, -286, 160, -180]].map(([a, c, d, e], i) => <path key={i} d={`M${a - 24} ${c + 4}Q${d - 12} ${e - 40} ${d} ${e}Q${d + 14} ${e - 40} ${a + 24} ${c}Q${a} ${c - 10} ${a - 24} ${c + 4}Z`} fill="#b9561f" />)}
        <path d="M-280 -160C-230 -270 -120 -310 -20 -312" stroke="#ffe0b8" strokeWidth={20} fill="none" strokeLinecap="round" opacity={0.6} /><g transform="translate(-20 -150)"><Dents rx={250} ry={140} n={56} s={20} /></g>
        <path d="M60 10C20 -110 130 -190 220 -130C290 -80 290 0 250 12Z" fill="url(#or)" /><path d="M62 -20C50 -110 130 -170 206 -132" stroke="#a84c1a" strokeWidth={8} fill="none" opacity={0.55} strokeLinecap="round" />
      </g>
      <g><path d="M860 890C820 890 806 848 846 834C900 822 1000 826 1050 846C1080 872 1060 894 1020 894Z" fill="url(#or)" /><path d="M860 890C816 892 802 846 846 834C876 828 900 836 904 862C904 884 884 890 860 890Z" fill="url(#cr)" /><path d="M836 852q10 10 6 26M860 846q10 12 6 30" stroke="#b98b62" strokeWidth={5} fill="none" strokeLinecap="round" /></g>
      {/* kon belakang */}
      <g transform={`translate(790 690) rotate(${-14 + b * 0.9})`}>
        <ellipse rx={318} ry={300} fill="#fff" opacity={0.5} /><ellipse rx={318} ry={300} fill="url(#cn)" stroke="#fff" strokeWidth={18} />{Array.from({length: 18}, (_, i) => { const a = (i / 18) * TAU; return <path key={i} d={`M${Math.cos(a) * 200} ${Math.sin(a) * 186}L${Math.cos(a) * 304} ${Math.sin(a) * 286}`} stroke="#b9cdf0" strokeWidth={4} opacity={0.6} />; })}
        <path d="M-250 -120C-200 -220 -110 -262 -10 -268" stroke="#fff" strokeWidth={26} fill="none" strokeLinecap="round" opacity={0.9} />
        {/* kepala */}
        <g transform={`rotate(${tw * -0.6} -100 -130)`}><path d="M-178 -70C-196 -160 -190 -220 -168 -232C-140 -230 -80 -180 -58 -140Z" fill="url(#or)" /><path d="M-158 -100C-168 -160 -164 -190 -154 -198C-134 -190 -104 -164 -92 -142Z" fill="#ff9fae" /></g>
        <g transform={`rotate(${tw} 100 -130)`}><path d="M178 -70C196 -160 190 -220 168 -232C140 -230 80 -180 58 -140Z" fill="url(#or)" /><path d="M158 -100C168 -160 164 -190 154 -198C134 -190 104 -164 92 -142Z" fill="#ff9fae" /></g>
        <path d="M-200 -10C-206 -120 -110 -176 0 -176C110 -176 206 -120 200 -10C194 100 110 146 0 146C-110 146 -194 100 -200 -10Z" fill="url(#or)" />
        {[-44, 0, 44].map((x) => <path key={x} d={`M${x - 14} -170Q${x} -120 ${x * 0.8} -92Q${x + 6} -120 ${x + 14} -170Z`} fill="#b9561f" />)}{[-1, 1].map((s) => <g key={s}><path d={`M${s * 200} -20Q${s * 150} -14 ${s * 132} -4Q${s * 150} 2 ${s * 198} 8Z`} fill="#b9561f" /></g>)}
        <path d="M-110 60C-110 6 -50 -10 0 6C50 -10 110 6 110 60C106 118 50 134 0 134C-50 134 -106 118 -110 60Z" fill="url(#cr)" /><g transform="translate(0 -30)"><Dents rx={160} ry={110} n={34} s={4} /></g>
        <path d="M-134 -28Q-92 14 -50 -24M50 -24Q92 14 134 -28" stroke="#5c2a12" strokeWidth={12} strokeLinecap="round" fill="none" /><path d="M-22 26Q0 14 22 26Q14 48 0 50Q-14 48 -22 26Z" fill="#f27b8d" /><path d="M0 50V66M-34 74Q-14 92 0 66Q14 92 34 74" stroke="#5c2a12" strokeWidth={8} strokeLinecap="round" fill="none" />
        {[-1, 1].map((s) => [0, 1, 2].map((i) => <path key={`${s}${i}`} d={`M${s * 74} ${58 + i * 14}Q${s * 130} ${46 + i * 20} ${s * 176} ${50 + i * 26}`} stroke="#fff" strokeWidth={4.5} fill="none" strokeLinecap="round" />))}
      </g>
      {[0, 1, 2].map((i) => { const u = (t * 1 + i / 3) % 1; return <circle key={i} cx={560 - u * 150 + wave(t, 2, i / 3) * 14} cy={420 - u * 260} r={(16 + u * 26) * Math.min(1, u * 6, (1 - u) * 6)} fill="#fff" opacity={0.7} />; })}
    </svg></AbsoluteFill>
  );
};
