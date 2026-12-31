import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Film noir: dua jalur filem bukti meluncur; satu bingkai merah ditanda bawah kaca pembesar meja cahaya. */
const FW = 384, N = 5, SP = FW * N; // satu period
const art = (k: number) => [
  <g key="0"><rect width={320} height={220} fill="#3a3a3a" /><path d="M0 220L110 90H210L320 220Z" fill="#6b6b6b" /><rect x={118} y={30} width={84} height={64} fill="#dcdcdc" />{[20, 236].map((x) => <g key={x}>{[0, 1, 2].map((i) => <rect key={i} x={x + (x < 100 ? i * 14 : -i * 14)} y={60 + i * -8} width={56 - i * 10} height={150 + i * 4} fill={['#1f1f1f', '#2a2a2a', '#333'][i]} />)}</g>)}<path d="M160 94V130" stroke="#fff" strokeWidth={5} /></g>,
  <g key="1"><rect width={320} height={220} fill="#8f8f8f" /><rect y={150} width={320} height={70} fill="#4a4a4a" /><rect x={70} y={40} width={180} height={112} rx={6} fill="#161616" /><rect x={80} y={50} width={160} height={92} fill="#d8d8d8" /><path d="M92 122L130 84L160 104L226 62" stroke="#222" strokeWidth={7} fill="none" /><path d="M40 152H280L300 170H20Z" fill="#222" /></g>,
  <g key="2"><rect width={320} height={220} fill="#b9b9b9" />{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={12 + i * 52} y={40 + ((i * 37) % 60)} width={46} height={200} fill={i % 2 ? '#3c3c3c' : '#5a5a5a'} />)}<circle cx={250} cy={46} r={24} fill="#fff" />{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <rect key={i} x={24 + ((i * 71) % 270)} y={116 + ((i * 29) % 80)} width={9} height={13} fill="#eee" />)}</g>,
  <g key="3"><rect width={320} height={220} fill="#262626" /><rect x={96} y={24} width={128} height={196} fill="#4a4a4a" /><rect x={108} y={36} width={104} height={184} fill="#efefef" /><path d="M108 220L60 220L108 36Z" fill="#8a8a8a" /><circle cx={196} cy={134} r={8} fill="#222" /><path d="M108 220L20 220H300L212 220Z" fill="#999" /></g>,
  <g key="4"><rect width={320} height={220} fill="#6f6f6f" /><circle cx={160} cy={110} r={76} fill="#1c1c1c" /><circle cx={160} cy={110} r={54} fill="#585858" /><circle cx={160} cy={110} r={26} fill="#101010" /><circle cx={140} cy={88} r={11} fill="#fff" /><path d="M160 186V220M110 220H210" stroke="#1c1c1c" strokeWidth={22} /></g>,
][k];
const GR = (() => { const r = mulberry32(6); return Array.from({length: 90}, () => ({x: r() * W, y: r() * H, s: 1 + r() * 2.4, p: Math.floor(r() * 5)})); })();
const Strip: React.FC<{off: number; mark: number}> = ({off, mark}) => (
  <g><rect x={-900} y={-172} width={3800} height={344} fill="#0d0d0d" />
    {Array.from({length: 12}, (_, i) => { const x = i * FW - 1152 + (off % FW), id = ((i - Math.floor(off / FW)) % N + N) % N; return <g key={i} transform={`translate(${x} 0)`}><g transform="translate(32 -110)"><g>{art(id)}</g>{id === mark && <><rect width={320} height={220} fill="#d01818" opacity={0.42} /><rect width={320} height={220} fill="none" stroke="#ff2a24" strokeWidth={9} /></>}<rect width={320} height={220} fill="none" stroke="#000" strokeWidth={6} /></g></g>; })}
    {Array.from({length: 90}, (_, i) => { const x = i * 48 - 1152 + (off % 48); return <g key={i}><rect x={x} y={-160} width={26} height={34} rx={7} fill="#e8e6de" /><rect x={x} y={126} width={26} height={34} rx={7} fill="#e8e6de" /></g>; })}
    <path d="M-900 -170H2900M-900 170H2900" stroke="#6b6b6b" strokeWidth={3} /></g>
);
export const Y445EvidenceFilm: React.FC = () => {
  const t = useT(), sm = (x: number) => { const c = Math.max(0, Math.min(1, x)); return c * c * c * (c * (6 * c - 15) + 10); }, e = t * N, off = (Math.floor(e) + sm(((e % 1) - 0.3) / 0.7)) * FW, LX = 1130, LY = 560;
  const id = Math.round(((off / FW) % N) + N) % N, hot = Math.max(0, 1 - Math.abs(((off / FW + 0.5) % 1) - 0.5) * 7), shot = (3 - id + 5 * N) % N;
  const isRed = shot === 0 ? hot : 0;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#1a1a1a'}}>
      <defs>
        <radialGradient id="tb" cx="0.55" cy="0.5" r="0.75"><stop offset="0" stopColor="#f4f2ea" /><stop offset="0.45" stopColor="#a8a69e" /><stop offset="1" stopColor="#161616" /></radialGradient>
        <radialGradient id="gl" cx="0.35" cy="0.3" r="0.85"><stop offset="0" stopColor="#fff" stopOpacity="0.5" /><stop offset="0.4" stopColor="#fff" stopOpacity="0.02" /><stop offset="1" stopColor="#000" stopOpacity="0.4" /></radialGradient>
        <radialGradient id="rd"><stop offset="0" stopColor="#ff2a24" stopOpacity="0.6" /><stop offset="1" stopColor="#ff2a24" stopOpacity="0" /></radialGradient>
        <linearGradient id="bl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity="0.62" /><stop offset="1" stopColor="#000" stopOpacity="0.62" /></linearGradient>
        <clipPath id="ln"><circle cx={LX} cy={LY} r={262} /></clipPath>
        <linearGradient id="mt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f0f0f0" /><stop offset="0.5" stopColor="#6b6b6b" /><stop offset="1" stopColor="#1c1c1c" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#tb)" />
      {/* bayang bidai */}
      <g transform={`rotate(-14 960 540) translate(0 ${10 * wave(t, 1)})`}>{Array.from({length: 11}, (_, i) => <rect key={i} x={-400} y={-260 + i * 152} width={2800} height={62} fill="url(#bl)" opacity={0.5} />)}</g>
      <g transform="translate(0 190) rotate(5) scale(0.72)" opacity={0.92}><rect x={-900} y={-150} width={3900} height={344} fill="#000" opacity={0.4} transform="translate(20 34)" /><Strip off={SP - ((t * SP) % SP)} mark={-1} /></g>
      <g transform={`rotate(-7 ${LX} ${LY})`}>
        <g transform={`translate(${LX - 192} ${LY})`}><rect x={-1700} y={-160} width={4200} height={344} fill="#000" opacity={0.45} transform="translate(14 38)" /><Strip off={off} mark={3} /></g>
        <circle cx={LX + 26} cy={LY + 40} r={296} fill="#000" opacity={0.45} />
        <circle cx={LX} cy={LY} r={420} fill="url(#rd)" opacity={isRed * 0.9} />
        <g clipPath="url(#ln)"><circle cx={LX} cy={LY} r={264} fill="#e8e6de" /><g transform={`translate(${LX} ${LY}) scale(1.5) translate(-192 0)`}><Strip off={off} mark={3} /></g></g>
        <circle cx={LX} cy={LY} r={262} fill="url(#gl)" /><circle cx={LX} cy={LY} r={276} fill="none" stroke="url(#mt)" strokeWidth={34} /><circle cx={LX} cy={LY} r={259} fill="none" stroke="#000" strokeWidth={4} />{Array.from({length: 40}, (_, i) => { const a = (i / 40) * TAU; return <path key={i} d={`M${LX + 268 * Math.cos(a)} ${LY + 268 * Math.sin(a)}L${LX + 288 * Math.cos(a)} ${LY + 288 * Math.sin(a)}`} stroke="#000" strokeWidth={3} opacity={0.4} />; })}
        <g opacity={isRed} fill="none" stroke="#ff2a24" strokeWidth={13} strokeLinecap="round"><path d={`M${LX - 208} ${LY + 6}C${LX - 220} ${LY - 190} ${LX + 220} ${LY - 200} ${LX + 212} ${LY + 4}C${LX + 210} ${LY + 190} ${LX - 206} ${LY + 200} ${LX - 212} ${LY - 24}`} strokeDasharray={`${1300 * isRed} 1400`} /></g>
      </g>
      {GR.map((g, i) => <circle key={i} cx={(g.x + g.p * 97 + (Math.floor(t * 60) % 60) * 131) % W} cy={(g.y + (Math.floor(t * 60) % 60) * 77) % H} r={g.s} fill={i % 2 ? '#fff' : '#000'} opacity={0.16} />)}
    </svg>
  );
};
