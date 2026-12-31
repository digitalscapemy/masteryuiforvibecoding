import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Skru Archimedes dalam tiub kaca: heliks berputar mengangkat jagung ke corong atas, tumpah ke tong. */
const R = 128, P = 200, N = 8, LEN = 1420, ROT = -24;
const KC = ['#ffd23f', '#ffb52b', '#ffe37a', '#f59a1c'];
const Kernel: React.FC<{c: number}> = ({c}) => <g><path d="M-17 -12C-10 -20 10 -20 17 -12C20 4 10 20 0 22C-10 20 -20 4 -17 -12Z" fill={KC[c % 4]} stroke="#a85e0c" strokeWidth={1.6} /><path d="M-7 14C-4 6 4 6 7 14C4 20 -4 20 -7 14Z" fill="#fff4d0" /><path d="M-10 -11C-4 -16 4 -16 9 -12" stroke="#fff" strokeWidth={3.4} strokeLinecap="round" fill="none" opacity={0.8} /></g>;
const KS = (() => { const r = mulberry32(15); return Array.from({length: 34}, () => ({u: 0.1 + r() * 0.8, v: r(), r: r() * 360, c: Math.floor(r() * 4), z: r()})).sort((a, b) => a.z - b.z); })();

export const F241GrainAuger: React.FC = () => {
  const t = useT(), turns = 8, ph = (t * turns) % 1, a0 = -TAU * t * turns;
  /** bilah heliks: jalur antara jejari dalam dan luar, separuh hadapan atau belakang */
  const flight = (k: number, front: boolean) => { const up: string[] = [], lo: string[] = [], n = 18; for (let i = 0; i <= n; i++) { const u = i / n * 0.5 + (front ? 0 : 0.5), an = u * TAU, x = (k + u + ph) * P, y = -Math.cos(an); up.push(`${(x - Math.sin(an) * 20).toFixed(1)} ${(y * R).toFixed(1)}`); lo.unshift(`${(x - Math.sin(an) * 4).toFixed(1)} ${(y * 26).toFixed(1)}`); } return `M${up.join('L')}L${lo.join('L')}Z`; };
  const edge = (k: number, front: boolean) => { let d = ''; const n = 18; for (let i = 0; i <= n; i++) { const u = i / n * 0.5 + (front ? 0 : 0.5), an = u * TAU, x = (k + u + ph) * P; d += `${i ? 'L' : 'M'}${(x - Math.sin(an) * 20).toFixed(1)} ${(-Math.cos(an) * R).toFixed(1)}`; } return d; };
  const K = Array.from({length: N + 1}, (_, i) => i - 1);
  const rad = ROT * Math.PI / 180, OX = 330, OY = 850, tip = [OX + Math.cos(rad) * LEN, OY + Math.sin(rad) * LEN];
  return (
    <AbsoluteFill style={{background: '#1c1236'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.62" cy="0.55" r="0.85"><stop offset="0" stopColor="#5b3a9c" /><stop offset="0.45" stopColor="#331f66" /><stop offset="1" stopColor="#120a26" /></radialGradient>
          <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6fbff" /><stop offset="0.3" stopColor="#aebccd" /><stop offset="0.55" stopColor="#e9f1f8" /><stop offset="1" stopColor="#5e6b80" /></linearGradient>
          <linearGradient id="bl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6c7890" /><stop offset="1" stopColor="#30384e" /></linearGradient>
          <linearGradient id="sf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8794a8" /><stop offset="0.35" stopColor="#ffffff" /><stop offset="1" stopColor="#4a566a" /></linearGradient>
          <linearGradient id="gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9ccff" stopOpacity="0.55" /><stop offset="0.12" stopColor="#fff" stopOpacity="0.32" /><stop offset="0.3" stopColor="#fff" stopOpacity="0.03" /><stop offset="0.75" stopColor="#b9a6ff" stopOpacity="0.05" /><stop offset="1" stopColor="#b9a6ff" stopOpacity="0.5" /></linearGradient>
          <linearGradient id="or" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff9a5c" /><stop offset="1" stopColor="#d1452a" /></linearGradient>
          <linearGradient id="or2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ff9a5c" /><stop offset="0.5" stopColor="#f26b3a" /><stop offset="1" stopColor="#a8301e" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#07030f" stopOpacity="0.7" /><stop offset="1" stopColor="#07030f" stopOpacity="0" /></radialGradient>
          <radialGradient id="hot"><stop offset="0" stopColor="#ffc45c" stopOpacity="0.4" /><stop offset="1" stopColor="#ffc45c" stopOpacity="0" /></radialGradient>
          <clipPath id="tb"><rect x={-30} y={-R - 4} width={LEN + 40} height={R * 2 + 8} rx={20} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {[0, 1, 2].map((i) => <circle key={i} cx={1240} cy={520} r={330 + i * 130 + wave(t, 1, i * 0.2) * 12} fill="none" stroke="#a98cff" strokeWidth={2} opacity={0.18} />)}
        <path d="M0 960H1920V1080H0Z" fill="#150c2c" /><path d="M0 960H1920" stroke="#6f4fc0" strokeWidth={3} opacity={0.6} /><ellipse cx={420} cy={985} rx={430} ry={40} fill="url(#sh)" /><ellipse cx={1690} cy={990} rx={300} ry={36} fill="url(#sh)" />
        {/* tiang penyangga */}
        {[0.42, 0.76].map((u) => { const x = OX + Math.cos(rad) * LEN * u, y = OY + Math.sin(rad) * LEN * u + 120; return <path key={u} d={`M${x - 12} ${y}L${x - 70} 966H${x - 46}L${x} ${y + 60}L${x + 46} 966H${x + 70}L${x + 12} ${y}Z`} fill="#4d3f78" />; })}
        {/* tong kanan */}
        <g><path d="M1560 700H1850L1822 970H1588Z" fill="url(#or2)" /><path d="M1560 700H1850L1846 736H1564Z" fill="#ffc09a" /><ellipse cx={1705} cy={700} rx={145} ry={26} fill="#5e1c14" /><path d="M1572 700C1620 640 1660 612 1712 610C1764 616 1800 650 1838 700C1800 726 1610 726 1572 700Z" fill="#f0a01e" />{Array.from({length: 62}, (_, i) => { const r = mulberry32(i + 60), v = r(), w = 128 * (1 - v * 0.85); return <g key={i} transform={`translate(${1708 + (r() * 2 - 1) * w} ${706 - v * 84}) rotate(${r() * 360}) scale(0.8)`}><Kernel c={i} /></g>; })}<path d="M1610 760L1626 940" stroke="#fff" strokeWidth={10} opacity={0.35} strokeLinecap="round" /></g>
        {/* corong bawah (belakang) */}
        <path d="M110 560H560L470 760H210Z" fill="#7a2416" />
        <g transform={`translate(${OX} ${OY}) rotate(${ROT})`}>
          <rect x={-30} y={-R - 8} width={LEN + 36} height={R * 2 + 16} rx={24} fill="#1a1036" opacity={0.75} /><ellipse cx={LEN * 0.5} cy={0} rx={LEN * 0.55} ry={210} fill="url(#hot)" />
          <g clipPath="url(#tb)">
            {K.map((k) => <g key={k}><path d={flight(k, false)} fill="url(#bl)" /><path d={edge(k, false)} stroke="#a9b6cc" strokeWidth={4} fill="none" /></g>)}
            <rect x={-60} y={-24} width={LEN + 120} height={48} fill="url(#sf)" />{Array.from({length: 3}, (_, i) => { const y = Math.sin(a0 + i * TAU / 3); return Math.cos(a0 + i * TAU / 3) > 0 ? <path key={i} d={`M-60 ${y * 22}H${LEN + 60}`} stroke="#4a566a" strokeWidth={3} opacity={0.6} /> : null; })}
            {/* jagung antara bilah: rendah, berguling */}
            {K.map((k) => KS.map((q, i) => { const x = (k + ph + 0.18 + q.u * 0.72) * P, y = 118 - (0.02 + q.v * 0.98) * (116 - 40 * Math.abs(q.u - 0.35)) + Math.sin(TAU * (t * turns + q.z)) * 5; return <g key={k + '-' + i} transform={`translate(${x} ${y}) rotate(${q.r - ROT + Math.sin(TAU * (t * turns + q.z)) * 24}) scale(1.05)`}><Kernel c={q.c} /></g>; }))}
            {K.map((k) => <g key={k}><path d={flight(k, true)} fill="url(#fl)" fillOpacity={0.9} /><path d={edge(k, true)} stroke="#ffffff" strokeWidth={6} fill="none" strokeLinecap="round" /></g>)}
          </g>
          {/* kaca */}
          <rect x={-30} y={-R - 8} width={LEN + 36} height={R * 2 + 16} rx={24} fill="url(#gl)" stroke="#d9ccff" strokeWidth={4} strokeOpacity={0.7} /><path d={`M10 ${-R + 16}H${LEN - 40}`} stroke="#fff" strokeWidth={11} strokeLinecap="round" opacity={0.6} /><path d={`M200 ${R - 14}H${LEN - 260}`} stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.35} />
          {[-34, 470, 940, LEN - 12].map((x) => <g key={x}><rect x={x} y={-R - 20} width={34} height={R * 2 + 40} rx={9} fill="url(#or)" /><rect x={x + 5} y={-R - 12} width={7} height={R * 2 + 20} rx={3} fill="#ffd0b0" opacity={0.7} />{[-R - 6, R + 6].map((y) => <circle key={y} cx={x + 21} cy={y} r={5} fill="#5e1c14" />)}</g>)}
          {/* motor atas */}
          <rect x={LEN + 20} y={-62} width={34} height={124} fill="#4a566a" /><rect x={LEN + 50} y={-84} width={150} height={168} rx={20} fill="url(#or2)" />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={LEN + 70 + i * 24} y={-70} width={9} height={140} rx={4} fill="#7a2416" opacity={0.6} />)}
        </g>
        {/* muncung curahan */}
        <path d={`M${tip[0] - 96} ${tip[1] + 122}L${tip[0] - 40} ${tip[1] + 210}H${tip[0] + 62}L${tip[0] + 36} ${tip[1] + 76}Z`} fill="url(#or)" stroke="#7a2416" strokeWidth={3} />
        {Array.from({length: 40}, (_, i) => { const r = mulberry32(i + 200), u = (t * 7 + r()) % 1, y0 = tip[1] + 196; return <g key={i} transform={`translate(${tip[0] + 10 + (r() - 0.5) * 70 + u * 60} ${y0 + u * u * (640 - y0)}) rotate(${r() * 360 + u * 260}) scale(0.85)`} opacity={Math.min(1, u * 12) * Math.min(1, (1 - u) * 12)}><Kernel c={i} /></g>; })}
        {/* corong bawah hadapan + jagung */}
        <path d="M130 566C200 500 460 500 540 566L520 610H150Z" fill="#f0a01e" />{Array.from({length: 74}, (_, i) => { const r = mulberry32(i + 330), x = 150 + r() * 370, sink = (t * 3 + r()) % 1, y = 530 + r() * 60 + sink * 26 + Math.abs(x - 335) * 0.1; return <g key={i} transform={`translate(${x} ${y}) rotate(${r() * 360 + sink * 40}) scale(0.92)`} opacity={Math.min(1, Math.sin(Math.PI * sink) * 5)}><Kernel c={i} /></g>; })}
        <path d="M96 590H574L480 800C440 900 230 900 190 800Z" fill="url(#or2)" /><path d="M96 590H574L566 616H104Z" fill="#ffc09a" /><path d="M150 640L226 810" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.4} />
        <path d="M214 850L170 968H206L250 872ZM456 850L500 968H464L420 872Z" fill="#4d3f78" />
        {Array.from({length: 36}, (_, i) => { const r = mulberry32(i + 500), u = (t + r()) % 1; return <circle key={i} cx={200 + r() * 1600} cy={900 - u * 760} r={1.4 + r() * 2.6} fill="#ffe0a0" opacity={Math.sin(Math.PI * u) * 0.6} />; })}
      </svg>
    </AbsoluteFill>
  );
};
