import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Digit blok padat (evenodd), kotak 100×160. */
const BF: Record<number, string> = {2: 'M0 50V30Q0 0 30 0H70Q100 0 100 30V62Q100 78 88 88L40 126H100V160H0V122L66 68V40Q66 32 58 32H42Q34 32 34 40V50Z', 0: 'M30 0H70Q100 0 100 30V130Q100 160 70 160H30Q0 160 0 130V30Q0 0 30 0ZM34 42V118Q34 128 44 128H56Q66 128 66 118V42Q66 32 56 32H44Q34 32 34 42Z', 8: 'M30 0H70Q98 0 98 28V56Q98 72 86 79Q100 86 100 104V130Q100 160 70 160H30Q0 160 0 130V104Q0 86 14 79Q2 72 2 56V28Q2 0 30 0ZM36 38V56Q36 64 44 64H56Q64 64 64 56V38Q64 30 56 30H44Q36 30 36 38ZM34 102V120Q34 130 44 130H56Q66 130 66 120V102Q66 94 56 94H44Q34 94 34 102Z'};
const FL = [8, 2, 0, 2];
/** Lif kaca memanjat aci melepasi tingkat bertanda 2028, keratan bangunan. */
export const N0725LiftShaft: React.FC = () => {
  const t = useT();
  const q = md(t + 0.03) * 4, s = Math.floor(q), v = ss(0.3, 0.9, q - s), pos = (s < 3 ? s + v : 3 - 3 * v), cy = 836 - pos * 222, dr = 1 - ss(0.0, 0.1, q - s) * 1 + ss(0.06, 0.2, q - s), op = q - s < 0.3 ? Math.sin(cl((q - s) / 0.28) * Math.PI) : 0;
  const act = Math.round(pos);
  return (
    <AbsoluteFill style={{background: '#dbe7ee'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bfe0ee" /><stop offset="1" stopColor="#f3f1e6" /></linearGradient><linearGradient id="s" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#1f3348" /><stop offset="0.5" stopColor="#34506b" /><stop offset="1" stopColor="#1f3348" /></linearGradient></defs>
<rect width={W} height={H} fill="url(#g)" />{[0, 1, 2].map((i) => <path key={i} transform={`translate(${md(i * 760 + t * 2280, 2280) - 300} ${130 + i * 110})`} d="M0 50Q-10 0 46 4Q66 -46 130 -30Q190 -50 206 4Q260 2 262 50Z" fill="#fff" opacity={0.85} />)}<path d="M0 1080V760h120V620h110v90h90V520h130v200h90v360zM1560 1080V700h90V560h130v120h70V500h90v580z" fill="#b3cdda" />
<rect x={330} y={70} width={1260} height={1010} fill="#8fa5b5" opacity={0.3} transform="translate(16 12)" /><rect x={330} y={70} width={1260} height={1010} fill="#fffaf0" /><rect x={310} y={50} width={1300} height={34} fill="#3a556c" />
{[0, 1, 2, 3].map((f) => { const y = 836 - f * 222, lit = act === f, c = ['#8fd0c0', '#ffc27a', '#a9b8ee', '#ff9f92'][f]; return <g key={f}><rect x={350} y={y - 70} width={530} height={200} fill={c} opacity={lit ? 0.75 : 0.4} /><rect x={1140} y={y - 70} width={430} height={200} fill={c} opacity={lit ? 0.55 : 0.28} /><rect x={330} y={y + 136} width={1260} height={28} fill="#3a556c" />
  {f % 2 ? <g><rect x={1200} y={y + 50} width={200} height={14} fill="#7a5238" /><path d={`M1216 ${y + 64}V${y + 136}M1384 ${y + 64}V${y + 136}`} stroke="#7a5238" strokeWidth={11} /><rect x={1256} y={y - 10} width={96} height={58} rx={6} fill="#2b3d4e" /><rect x={1262} y={y - 4} width={84} height={42} fill={lit ? '#dff6ff' : '#8fb0c4'} /><path d={`M1440 ${y + 136}V${y + 60}H1500V${y + 136}M1440 ${y + 90}H1500M1440 ${y + 60}V${y + 10}`} stroke="#e0705a" strokeWidth={13} fill="none" /></g> : <g><rect x={1200} y={y + 66} width={210} height={70} rx={20} fill="#e0705a" /><rect x={1212} y={y + 20} width={186} height={62} rx={20} fill="#ef8a72" /><rect x={1460} y={y + 90} width={60} height={46} fill="#c98a52" /><path d={`M1490 ${y + 90}Q1450 ${y + 50} 1446 ${y + 10}M1490 ${y + 90}Q1494 ${y + 40} 1490 ${y - 20}M1490 ${y + 90}Q1530 ${y + 50} 1534 ${y + 14}`} stroke="#3f9a6a" strokeWidth={17} fill="none" strokeLinecap="round" /></g>}
  <path d={`M1300 ${y - 70}V${y - 46}M1276 ${y - 46}H1324L1334 ${y - 26}H1266Z`} stroke="#3a556c" strokeWidth={5} fill={lit ? '#fff2a8' : '#dfe6ea'} /><g transform={`translate(560 ${y - 50}) scale(1.16 1.04)`}><path d={BF[FL[f]]} fillRule="evenodd" fill="#3a556c" opacity={0.25} transform="translate(5 6)" /><path d={BF[FL[f]]} fillRule="evenodd" fill={lit ? '#fff' : '#3a556c'} stroke={lit ? '#3a556c' : 'none'} strokeWidth={5} /></g><circle cx={850} cy={y + 30} r={13} fill={lit ? '#ffb52e' : '#fff'} stroke="#3a556c" strokeWidth={5} /></g>; })}
<rect x={890} y={70} width={240} height={1010} fill="url(#s)" />{[910, 1110].map((x) => <path key={x} d={`M${x} 84V1080`} stroke="#6f8aa3" strokeWidth={9} />)}{Array.from({length: 20}, (_, i) => <path key={i} d={`M890 ${md(i * 56, 1120)}H930M1090 ${i * 56}H1130`} stroke="#4f6b85" strokeWidth={6} />)}<path d={`M990 84V${cy - 86}M1030 84V${cy - 86}`} stroke="#c9d6e0" strokeWidth={6} /><g transform="translate(1010 92)"><circle r={42} fill="#c9d6e0" /><g transform={`rotate(${pos * 400})`}><path d="M-34 0H34M0 -34V34" stroke="#3a556c" strokeWidth={9} /></g></g>
<rect x={926} y={930 - (cy - 104) * 0.7 + 60} width={26} height={120} rx={6} fill="#f0b23c" /><g transform={`translate(1010 ${cy + 30})`}><rect x={-98} y={-116} width={196} height={222} rx={10} fill="#ffe7a8" /><rect x={-98} y={-116} width={196} height={222} rx={10} fill="none" stroke="#f0b23c" strokeWidth={13} /><path d="M-60 106V20Q-60 -14 0 -14Q60 -14 60 20V106Z" fill="#3f9a8a" opacity={0} /><g transform="translate(0 64)"><rect x={-34} y={-30} width={68} height={70} rx={8} fill="#c9693c" /><path d="M-14 -30V-46H14V-30M-34 0H34" stroke="#7a3a1c" strokeWidth={7} fill="none" /></g><rect x={-90} y={-108} width={90 - op * 66} height={206} fill="#bfe6f2" opacity={0.55} stroke="#fff" strokeWidth={4} /><rect x={op * 66} y={-108} width={90 - op * 66} height={206} fill="#bfe6f2" opacity={0.55} stroke="#fff" strokeWidth={4} /></g>
      </svg>
    </AbsoluteFill>
  );
};
