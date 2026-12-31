import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const IN = '#1b2a4e', CR = '#f4e8cd', B1 = '#2f5f8f', B2 = '#7fa9bd', VM = '#d1432e', VD = '#8f2a24';
/** Sesungut meruncing daripada titik kawalan: badan, bawah pucat dan penghisap. */
const Tent: React.FC<{p: (u: number) => [number, number]; w: number; s?: number}> = ({p, w, s = 1}) => {
  const n = 34, L: string[] = [], R: string[] = [], M: string[] = [], dots: React.ReactNode[] = [];
  for (let i = 0; i <= n; i++) { const u = i / n, [x, y] = p(u), [x2, y2] = p(u + 0.012), l = Math.hypot(x2 - x, y2 - y) || 1, nx = -(y2 - y) / l, ny = (x2 - x) / l, q = w * (1 - u) ** 0.8 + 3; L.push(`${(x + nx * q).toFixed(1)} ${(y + ny * q).toFixed(1)}`); R.unshift(`${(x - nx * q).toFixed(1)} ${(y - ny * q).toFixed(1)}`); M.unshift(`${(x + nx * q * 0.25 * s).toFixed(1)} ${(y + ny * q * 0.25 * s).toFixed(1)}`); if (i % 2 === 1 && i < n - 2) dots.push(<circle key={i} cx={x + nx * q * 0.64 * s} cy={y + ny * q * 0.64 * s} r={q * 0.24 + 1} fill={CR} stroke={IN} strokeWidth={2.5} />); }
  return <g strokeLinejoin="round"><path d={`M${L.join('L')}L${R.join('L')}Z`} fill={VM} stroke={IN} strokeWidth={6} /><path d={`M${(s > 0 ? L : [...R].reverse()).join('L')}L${M.join('L')}Z`} fill="#f0a58a" />{dots}<path d={`M${L.join('L')}L${R.join('L')}Z`} fill="none" stroke={IN} strokeWidth={6} /></g>;
};
const waveD = (y: number, a: number, l: number, sh: number) => { let d = `M-1300 1100V${y}`; for (let x = -1300; x < 2400; x += l) { const X = x + sh; d += `C${X + l * 0.3} ${y - a * 0.2} ${X + l * 0.35} ${y - a} ${X + l * 0.62} ${y - a}C${X + l * 0.86} ${y - a} ${X + l * 0.86} ${y - a * 0.45} ${X + l * 0.7} ${y - a * 0.42}C${X + l * 0.8} ${y - a * 0.1} ${X + l * 0.9} ${y} ${X + l} ${y}`; } return d + 'V1100Z'; };
/** Kraken merah muncul dari laut ribut dan membelit laptop, gaya cetakan kayu Jepun; ombak bergerak, hujan condong. */
export const Y059KrakenLaptop: React.FC = () => {
  const t = useT(), bob = wave(t, 2) * 14, LX = 1190, LY = 470 + bob;
  const tn = (x0: number, y0: number, x1: number, y1: number, b: number, c: number, ph: number, k = 2) => (u: number): [number, number] => { const a = c * TAU * u ** 1.6, q = b * (1 - u) * Math.sin(Math.PI * u); return [x0 + (x1 - x0) * u + Math.sin(a + 0.4) * 60 * u * (1.1 - u) + wave(t, k, ph - u * 0.6) * 34 * u + q, y0 + (y1 - y0) * u - Math.sin(Math.PI * u) * 40 + Math.cos(a) * 46 * u * (1.1 - u) + wave(t, k, ph + 0.25 - u * 0.6) * 20 * u + (u > 0.5 ? bob * (u - 0.5) * 2 : 0)]; };
  return (
    <AbsoluteFill style={{background: CR}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3d5f80" /><stop offset="0.2" stopColor="#9fb9bd" /><stop offset="0.5" stopColor={CR} /><stop offset="1" stopColor="#e6b992" /></linearGradient><pattern id="g" width="200" height="12" patternUnits="userSpaceOnUse"><path d="M0 4Q50 1 100 5T200 4M0 10Q60 13 120 9T200 10" stroke="#7d6340" strokeWidth="1.1" fill="none" opacity="0.2" /></pattern></defs>
        <rect width={W} height={H} fill="url(#sk)" />
        {[[300, 230, 1.1, 0], [1650, 190, 1, 0.4], [760, 150, 0.8, 0.7]].map(([x, y, s, p], i) => <g key={i} transform={`translate(${x + wave(t, 1, p) * 40} ${y}) scale(${s})`} fill={i === 1 ? B2 : CR} stroke={IN} strokeWidth={5} strokeLinejoin="round"><path d="M-260 40H250A34 34 0 0 0 250 -26H190A46 46 0 0 0 140 -84H20A50 50 0 0 0 -70 -100A54 54 0 0 0 -140 -40H-230A40 40 0 0 0 -260 40Z" /><path d="M-190 2H20M-60 -44H110M90 4H200" fill="none" /></g>)}
        <path d={waveD(720, 150, 560, ((t * 560) % 560) - 0)} fill={B2} stroke={IN} strokeWidth={5} />
        {/* sesungut belakang */}
        <Tent p={tn(900, 1000, 560, 330, 60, 0.8, 0.1)} w={46} /><Tent p={tn(1480, 1000, 1760, 380, -60, -0.8, 0.5)} w={44} s={-1} />
        {/* kepala */}
        <g transform={`translate(1190 ${776 + wave(t, 2, 0.2) * 12})`}><path d="M-190 200C-230 40 -190 -110 0 -130C190 -110 230 40 190 200Z" fill={VM} stroke={IN} strokeWidth={7} /><path d="M60 -122C170 -100 226 40 190 200H110C160 60 140 -60 60 -122Z" fill={VD} />{[[-90, -50, 16], [-40, -90, 11], [40, -84, 14], [-130, 10, 12], [110, -30, 12]].map(([x, y, q], i) => <circle key={i} cx={x} cy={y} r={q} fill="#f0a58a" stroke={IN} strokeWidth={3} />)}{[-1, 1].map((s) => <g key={s} transform={`translate(${s * 84} 26)`}><ellipse rx={40} ry={30} fill="#ffd96b" stroke={IN} strokeWidth={6} /><rect x={-9 + wave(t, 1) * 8} y={-24} width={18} height={48} rx={9} fill={IN} /><path d={`M${s * -46} -14L${s * 46} -40`} stroke={IN} strokeWidth={12} strokeLinecap="round" /></g>)}</g>
        {/* laptop */}
        <g transform={`translate(${LX} ${LY}) rotate(${-8 + wave(t, 2, 0.15) * 4})`} strokeLinejoin="round"><path d="M-230 -250H230Q246 -250 246 -234V70H-246V-234Q-246 -250 -230 -250Z" fill="#33415f" stroke={IN} strokeWidth={7} /><path d="M-216 -220H216V44H-216Z" fill={CR} />{[0, 1, 2, 3].map((i) => <rect key={i} x={-186} y={-190 + i * 38} width={[230, 160, 260, 120][i]} height={14} rx={7} fill={i % 2 ? B2 : B1} />)}<g transform="translate(120 -96)"><path d="M-26 -14V-34a26 26 0 0 1 52 0V-14" fill="none" stroke={VM} strokeWidth={13} /><rect x={-44} y={-16} width={88} height={70} rx={10} fill={VM} /><circle cy={14} r={9} fill={CR} /><rect x={-4} y={14} width={8} height={22} fill={CR} /></g><path d="M-246 70H246L320 142H-320Z" fill="#8fa3b8" stroke={IN} strokeWidth={7} /><path d="M-226 86H226L254 112H-254Z" fill="#33415f" /><path d="M-320 142H320V158H-320Z" fill={IN} /></g>
        {/* sesungut depan membelit */}
        <Tent p={(u) => { const a = Math.PI * (0.62 + 1.5 * u); return [LX - 330 + 210 * u + Math.cos(a) * (170 - 60 * u) + wave(t, 2, u * 0.4) * 14, 1060 - 620 * u ** 0.8 + Math.sin(a) * (120 - 40 * u) + bob * u + 40]; }} w={56} /><Tent p={(u) => { const a = Math.PI * (0.4 - 1.5 * u); return [LX + 340 - 250 * u + Math.cos(a) * (150 - 50 * u) + wave(t, 2, 0.3 + u * 0.4) * 14, 1060 - 560 * u ** 0.8 + Math.sin(a) * (110 - 40 * u) + bob * u + 40]; }} w={54} s={-1} />
        <Tent p={tn(560, 1080, 250, 520, 90, 1, 0.7)} w={50} />
        <path d={waveD(900, 170, 700, ((-t * 700) % 700) + 200)} fill={B1} stroke={IN} strokeWidth={6} />{Array.from({length: 34}, (_, i) => <circle key={i} cx={(((i * 211 - t * 2100) % 2100) + 2100) % 2100 - 90} cy={720 + ((i * 53) % 90) + wave(t, 2, i * 0.13) * 12} r={5 + (i % 4) * 3} fill={CR} stroke={IN} strokeWidth={2.5} />)}
        <path d={waveD(1040, 130, 480, ((t * 480) % 480))} fill={IN} stroke={CR} strokeWidth={6} />
        {Array.from({length: 46}, (_, i) => { const u = (i * 0.0917 + t * 4) % 1, x = ((i * 173) % 2300) - u * 260, y = -120 + u * 1300; return <path key={i} d={`M${x} ${y}l-24 120`} stroke={IN} strokeWidth={2.4} opacity={0.3} />; })}
        <rect width={W} height={H} fill="url(#g)" /><rect x={20} y={20} width={W - 40} height={H - 40} fill="none" stroke={IN} strokeWidth={8} />
      </svg>
    </AbsoluteFill>
  );
};
