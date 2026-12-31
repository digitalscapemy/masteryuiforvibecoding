import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Retro 70-an: radio kayu mencari isyarat; jarum dail menyapu, statik pada tingkap pembesar menjadi gelombang jernih di dua stesen. */
const r0 = mulberry32(19), NS = Array.from({length: 7}, () => r0());
export const Y473RadioStatic: React.FC = () => {
  const t = useT(), nx = 0.5 + 0.42 * wave(t, 1), clear = Math.min(1, Math.exp(-(((nx - 0.3) / 0.06) ** 2)) + Math.exp(-(((nx - 0.76) / 0.06) ** 2)));
  const X0 = 720, Y0 = 250, WW = 1080, HH = 600, dx = X0 + 400, dw = 600;
  const wv = (u: number) => { const e = Math.sin(Math.PI * u), s = Math.sin(2 * Math.PI * (u * 4 - t * 8)); let n = 0; for (let k = 0; k < 6; k++) n += wave(t, 23 + k * 11, u * (13 + k * 17) + NS[k]) * 0.34; return e * (s * clear + n * (1 - clear)); };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#d9772b'}}>
      <defs>
        <linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9a5a2e" /><stop offset="0.5" stopColor="#7a4220" /><stop offset="1" stopColor="#542a12" /></linearGradient>
        <linearGradient id="dl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff2c8" /><stop offset="1" stopColor="#f2c670" /></linearGradient><radialGradient id="kb" cx="0.36" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff" /><stop offset="0.4" stopColor="#d9d2c4" /><stop offset="1" stopColor="#7a7060" /></radialGradient>
        <radialGradient id="gl"><stop offset="0" stopColor="#ffe9a8" stopOpacity="0.85" /><stop offset="1" stopColor="#ffd06a" stopOpacity="0" /></radialGradient><clipPath id="dc"><rect x={dx} y={Y0 + 80} width={dw} height={170} rx={26} /></clipPath><clipPath id="sc"><rect x={dx} y={Y0 + 282} width={dw} height={150} rx={26} /></clipPath>
      </defs>
      {/* kertas dinding lengkung 70-an */}
      <rect width={W} height={H} fill="#e88a3a" />{Array.from({length: 7}, (_, i) => Array.from({length: 5}, (_, k) => { const x = i * 320 + (k % 2) * 160 - 40, y = k * 230 - 20; return <g key={`${i}${k}`}>{[150, 116, 82, 48].map((r, n) => <path key={r} d={`M${x - r} ${y + 110}V${y}A${r} ${r} 0 0 1 ${x + r} ${y}V${y + 110}Z`} fill={['#b5481f', '#f2b04a', '#2f8a86', '#fbe3b4'][n]} />)}</g>; }))}
      <path d="M0 880H1920V1080H0Z" fill="#5a2f17" /><rect y={872} width={W} height={22} fill="#a8683a" />{[930, 990, 1050].map((y, i) => <path key={y} d={`M0 ${y}C500 ${y - 12} 1200 ${y + 14} 1920 ${y}`} stroke="#3f1f0e" strokeWidth={5} fill="none" opacity={0.5 + i * 0.1} />)}
      {/* gelang isyarat dari antena */}
      {[0, 1, 2, 3].map((i) => { const e = (t * 5 + i / 4) % 1; return <circle key={i} cx={930} cy={40} r={30 + 300 * e} fill="none" stroke="#fff2c8" strokeWidth={15 * (1 - e)} opacity={(1 - e) * clear} />; })}
      <path d={`M${X0 + 880} ${Y0 + 10}L930 42`} stroke="#4a4438" strokeWidth={15} strokeLinecap="round" /><path d={`M${X0 + 880} ${Y0 + 10}L930 42`} stroke="#e9e2d2" strokeWidth={8} strokeLinecap="round" /><circle cx={930} cy={42} r={17} fill="url(#kb)" />
      <ellipse cx={X0 + WW / 2} cy={890} rx={620} ry={30} fill="#2a1206" opacity={0.6} />{[X0 + 90, X0 + WW - 130].map((x) => <path key={x} d={`M${x} 840H${x + 46}L${x + 38} 888H${x + 8}Z`} fill="#2a1206" />)}
      <rect x={X0} y={Y0} width={WW} height={HH} rx={70} fill="url(#wd)" stroke="#3f1f0e" strokeWidth={8} />{Array.from({length: 15}, (_, i) => <path key={i} d={`M${X0 + 20} ${Y0 + 40 + i * 38}C${X0 + 300} ${Y0 + 26 + i * 38 + 14 * Math.sin(i * 2)} ${X0 + 760} ${Y0 + 56 + i * 38 - 12 * Math.sin(i)} ${X0 + WW - 20} ${Y0 + 40 + i * 38}`} stroke="#3f1f0e" strokeWidth={3} fill="none" opacity={0.3} />)}<rect x={X0 + 34} y={Y0 + 34} width={WW - 68} height={HH - 68} rx={48} fill="#fbe3b4" />
      {/* gril pembesar */}
      <circle cx={X0 + 216} cy={Y0 + 260} r={154} fill="#2f8a86" /><circle cx={X0 + 216} cy={Y0 + 260} r={138} fill="#17413f" />{Array.from({length: 11}, (_, i) => Array.from({length: 11}, (_, k) => { const a = -115 + i * 23, b = -115 + k * 23, d = Math.hypot(a, b); return d < 128 && <circle key={`${i}${k}`} cx={X0 + 216 + a} cy={Y0 + 260 + b} r={6 + 2.4 * wave(t, 20, -d / 90) * (0.4 + 0.6 * clear)} fill="#0b2422" />; }))}{[60, 100, 132].map((r) => <circle key={r} cx={X0 + 216} cy={Y0 + 260} r={r + 3 * wave(t, 20, -r / 90) * clear} fill="none" stroke="#5fc4bc" strokeWidth={4} opacity={0.4 + 0.5 * clear} />)}
      {/* dail */}
      <rect x={dx - 12} y={Y0 + 68} width={dw + 24} height={194} rx={36} fill="#5a2f17" /><rect x={dx} y={Y0 + 80} width={dw} height={170} rx={26} fill="url(#dl)" />
      <g clipPath="url(#dc)">{[0.3, 0.76].map((s) => <circle key={s} cx={dx + dw * s} cy={Y0 + 160} r={150} fill="url(#gl)" opacity={Math.exp(-(((nx - s) / 0.07) ** 2))} />)}{Array.from({length: 49}, (_, i) => { const x = dx + 24 + (i * (dw - 48)) / 48; return <path key={i} d={`M${x} ${Y0 + 100}V${Y0 + (i % 6 ? 122 : 142)}`} stroke="#5a2f17" strokeWidth={i % 6 ? 3.5 : 7} strokeLinecap="round" />; })}<path d={`M${dx + 24} ${Y0 + 186}H${dx + dw - 24}`} stroke="#5a2f17" strokeWidth={5} />{Array.from({length: 25}, (_, i) => <path key={i} d={`M${dx + 24 + (i * (dw - 48)) / 24} ${Y0 + 186}v${i % 4 ? 13 : 26}`} stroke="#b5481f" strokeWidth={5} strokeLinecap="round" />)}{[0.3, 0.76].map((s) => <path key={s} d={`M${dx + dw * s} ${Y0 + 226}l-13 18h26Z`} fill="#2f8a86" />)}
        <path d={`M${dx + 24 + (dw - 48) * nx + 6} ${Y0 + 80}V${Y0 + 250}`} stroke="#5a2f17" strokeOpacity={0.3} strokeWidth={9} /><path d={`M${dx + 24 + (dw - 48) * nx} ${Y0 + 80}V${Y0 + 250}`} stroke="#d9301f" strokeWidth={9} /></g>
      {/* skrin statik/gelombang */}
      <rect x={dx - 12} y={Y0 + 270} width={dw + 24} height={174} rx={36} fill="#5a2f17" /><rect x={dx} y={Y0 + 282} width={dw} height={150} rx={26} fill="#122a28" /><g clipPath="url(#sc)">{Array.from({length: 150}, (_, i) => { const f = Math.floor(t * 60) % 60, a = Math.abs(Math.sin((i * 12.9898 + f * 78.233) * 43.7)) % 1, b = Math.abs(Math.sin((i * 39.425 + f * 11.135) * 27.3)) % 1; return <rect key={i} x={dx + a * dw} y={Y0 + 282 + b * 150} width={12 + a * 22} height={5} fill="#7fd6c8" opacity={0.4 * (1 - clear)} />; })}<path d={'M' + Array.from({length: 121}, (_, i) => `${dx + (i * dw) / 120} ${(Y0 + 357 - 56 * wv(i / 120)).toFixed(1)}`).join('L')} stroke="#ffd06a" strokeWidth={14} strokeOpacity={0.25} fill="none" strokeLinejoin="round" /><path d={'M' + Array.from({length: 121}, (_, i) => `${dx + (i * dw) / 120} ${(Y0 + 357 - 56 * wv(i / 120)).toFixed(1)}`).join('L')} stroke="#ffe9a8" strokeWidth={5.5} fill="none" strokeLinejoin="round" /></g>
      {/* tombol */}
      {[[X0 + 130, 1, 0], [X0 + 300, 2, 0.3]].map(([x, k, p], i) => <g key={i} transform={`translate(${x} ${Y0 + 494})`}><circle cx={5} cy={8} r={50} fill="#5a2f17" opacity={0.5} /><circle r={48} fill="#5a2f17" /><circle r={38} fill="url(#kb)" /><path d="M0 -34V-14" stroke="#b5481f" strokeWidth={9} strokeLinecap="round" transform={`rotate(${130 * wave(t, k, p)})`} /></g>)}
      <g transform={`translate(${dx + dw - 60} ${Y0 + 500})`}><circle cx={6} cy={9} r={66} fill="#5a2f17" opacity={0.5} /><circle r={64} fill="#5a2f17" /><g transform={`rotate(${340 * (nx - 0.5)})`}>{Array.from({length: 24}, (_, i) => <path key={i} d="M0 -63V-52" stroke="#fbe3b4" strokeWidth={5} transform={`rotate(${i * 15})`} />)}<circle r={48} fill="url(#kb)" /><circle cy={-30} r={8} fill="#b5481f" /></g></g>
      {[0, 1, 2, 3].map((i) => { const on = i === Math.floor(nx * 3.99); return <g key={i} transform={`translate(${dx + 40 + i * 104} ${Y0 + 476})`}><rect x={-6} y={on ? 6 : -2} width={86} height={50} rx={10} fill="#5a2f17" /><rect x={0} y={on ? 8 : -8} width={74} height={44} rx={8} fill={on ? '#f2b04a' : ['#2f8a86', '#b5481f', '#2f8a86', '#b5481f'][i]} /></g>; })}
    </svg>
  );
};
