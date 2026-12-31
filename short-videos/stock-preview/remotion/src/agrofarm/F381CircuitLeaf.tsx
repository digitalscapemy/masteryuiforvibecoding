import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Daun sebagai papan litar bercetak: urat jadi laluan emas bersudut 45 darjah, denyut elektrik lari dari cip ke hujung. */
const r0 = mulberry32(381);
type T = {d: string; end: [number, number]; len: number; p: number; w: number};
// koordinat setempat: pangkal (0,0), hujung (0,-1040), lebar ikut profil
const half = (v: number) => 372 * Math.sin(Math.PI * Math.min(1, v) ** 0.82) ** 0.86;
const TR: T[] = [];
for (const s of [-1, 1]) for (let i = 0; i < 11; i++) {
  const v = 0.15 + i * 0.07, y = -v * 1040, m = half(Math.min(0.97, v + 0.11)) - 46; if (m < 40) continue;
  const run = 14 + (i % 3) * 14, diag = Math.min(m * 0.42, 130), x1 = m, y1 = y - diag;
  TR.push({d: `M0 ${y + run * 0.1}H${s * (m - diag) * 0.62}L${s * ((m - diag) * 0.62 + diag)} ${y1}H${s * x1}`, end: [s * x1, y1], len: x1 + diag * 0.42, p: i * 0.06, w: 9});
  const b = (m - diag) * 0.3; if (m > 130) { TR.push({d: `M${s * b} ${y}L${s * (b + 34)} ${y - 34}H${s * Math.min(m - 60, b + 110)}`, end: [s * Math.min(m - 60, b + 110), y - 34], len: 130, p: i * 0.06 + 0.04, w: 5.5}); TR.push({d: `M${s * ((m - diag) * 0.62 + diag * 0.4)} ${y - diag * 0.4}V${y - diag * 0.4 + 26}L${s * ((m - diag) * 0.62 + diag * 0.4 + 26)} ${y - diag * 0.4 + 52 - 0.1}H${s * (m - 60)}`, end: [s * (m - 60), y - diag * 0.4 + 52], len: 150, p: i * 0.06 + 0.07, w: 5.5}); }
}
const OUT = (k: number) => { const p: string[] = []; for (let i = 0; i <= 50; i++) p.push(`${-half(i / 50) * k} ${-i * 20.8}`); for (let i = 50; i >= 0; i--) p.push(`${half(i / 50) * k} ${-i * 20.8}`); return `M${p.join('L')}Z`; };
const inside = (x: number, y: number, m: number) => { const v = -y / 1040; return v > 0.04 && v < 0.95 && Math.abs(x) < half(v) - m; };
const VIA = Array.from({length: 150}, () => [(r0() - 0.5) * 760, -r0() * 1040]).filter(([x, y]) => inside(x, y, 34) && Math.abs(x) > 40);
const BGT = Array.from({length: 46}, () => { let x = Math.round((r0() * W) / 24) * 24, y = Math.round((r0() * H) / 24) * 24, d = `M${x} ${y}`; for (let k = 0; k < 4; k++) { const L = 48 + Math.floor(r0() * 7) * 24, a = Math.floor(r0() * 3), sx = r0() > 0.5 ? 1 : -1; if (a === 0) x += sx * L; else if (a === 1) y += sx * L * 0.6; else { x += sx * L * 0.5; y += L * 0.5; } d += `L${x} ${y}`; } return {d, x, y, p: r0()}; });
const SMD = [[-150, -330, 0], [170, -270, 1], [-190, -560, 1], [190, -640, 0], [-90, -760, 1], [120, -470, 1]];

export const F381CircuitLeaf: React.FC = () => {
  const t = useT();
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <radialGradient id="bg" cx="0.66" cy="0.5" r="0.8"><stop offset="0" stopColor="#0b4a3a" /><stop offset="0.6" stopColor="#062a24" /><stop offset="1" stopColor="#021210" /></radialGradient>
        <linearGradient id="lf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#37b561" /><stop offset="0.5" stopColor="#14864a" /><stop offset="1" stopColor="#065034" /></linearGradient>
        <linearGradient id="go" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0b0" /><stop offset="0.4" stopColor="#e9b542" /><stop offset="1" stopColor="#a96a17" /></linearGradient>
        <radialGradient id="pg"><stop offset="0" stopColor="#f3ffb8" /><stop offset="0.25" stopColor="#c8ff5a" stopOpacity="0.8" /><stop offset="1" stopColor="#8dff4a" stopOpacity="0" /></radialGradient>
        <linearGradient id="ch" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4a565c" /><stop offset="0.5" stopColor="#1d2529" /><stop offset="1" stopColor="#0c1113" /></linearGradient>
        <clipPath id="cl"><path d={OUT(1)} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {BGT.map((b, i) => <g key={i} opacity={0.3 + 0.25 * Math.max(0, wave(t, 1, b.p))}><path d={b.d} fill="none" stroke="#1f8a68" strokeWidth={4} strokeLinejoin="round" /><circle cx={b.x} cy={b.y} r={8} fill="#062a24" stroke="#1f8a68" strokeWidth={4} /></g>)}
      <g transform={`translate(1190 1010) rotate(${17 + wave(t, 1) * 0.8}) scale(0.95)`}>
        <path d={OUT(1.03)} fill="#000" opacity={0.42} transform="translate(26 34)" />
        <path d={OUT(1)} fill="#0a3d2a" stroke="#0a3d2a" strokeWidth={20} strokeLinejoin="round" transform="translate(6 9)" /><path d={OUT(1)} fill="url(#lf)" stroke="url(#go)" strokeWidth={10} strokeLinejoin="round" />
        <g clipPath="url(#cl)"><path d="M0 -1040H420V0H0Z" fill="#02301f" opacity={0.28} />{Array.from({length: 26}, (_, i) => <path key={i} d={`M-420 ${-i * 44}L0 ${-i * 44 - 150}L420 ${-i * 44}`} fill="none" stroke="#7be08c" strokeWidth={1.8} opacity={0.18} />)}</g>
        {VIA.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={5} fill="#04301f" stroke="#e9b542" strokeWidth={3} opacity={0.75} />)}
        {/* laluan emas */}
        {TR.map((q, i) => <path key={i} d={q.d} fill="none" stroke="#043322" strokeWidth={q.w + 9} strokeLinejoin="round" strokeLinecap="round" opacity={0.6} />)}
        {TR.map((q, i) => <g key={i}><path d={q.d} fill="none" stroke="url(#go)" strokeWidth={q.w} strokeLinejoin="round" strokeLinecap="round" /><path d={q.d} pathLength={100} fill="none" stroke="#eaff9a" strokeWidth={q.w + 2} strokeLinejoin="round" strokeLinecap="round" strokeDasharray="16 84" strokeDashoffset={16 - (((t * 3 - q.p * 1.4 + 3) % 1) * 116)} opacity={((t * 3 - q.p * 1.4 + 3) % 1) < 0.97 ? 1 : 0} /></g>)}
        <path d="M0 170V-1010" stroke="#043322" strokeWidth={34} strokeLinecap="round" opacity={0.6} /><path d="M0 170V-1010" stroke="#c98f2a" strokeWidth={22} strokeLinecap="round" /><path d="M-4 166V-1008" stroke="#ffe08a" strokeWidth={9} strokeLinecap="round" />{[-7, 0, 7].map((x) => <path key={x} d="M0 150V-960" transform={`translate(${x} 0)`} stroke="#7a4a10" strokeWidth={1.6} opacity={0.6} />)}
        {[0, 1, 2, 3, 4, 5].map((k) => { const u = (t * 3 + k / 6) % 1, y = 150 - u * 1140; return <g key={k} opacity={Math.min(1, Math.sin(Math.PI * u) * 3)}><ellipse cy={y} rx={58} ry={90} fill="url(#pg)" opacity={0.65} /><rect x={-8} y={y - 30} width={16} height={60} rx={8} fill="#fbffd6" /></g>; })}
        {TR.map((q, i) => { const b = Math.max(0, wave(t, 3, -q.p * 1.4 - 0.72)) ** 3; return <g key={i} transform={`translate(${q.end})`}><circle r={44} fill="url(#pg)" opacity={b * 0.9} /><circle r={q.w + 6} fill="url(#go)" stroke="#043322" strokeWidth={3} /><circle r={q.w * 0.55 + 1} fill={b > 0.35 ? '#fbffd6' : '#04301f'} /></g>; })}
        {/* komponen SMD */}
        {SMD.map(([x, y, k], i) => <g key={i} transform={`translate(${x} ${y})`}><rect x={-27} y={-13} width={60} height={34} fill="#02180f" opacity={0.45} /><rect x={-31} y={-17} width={62} height={34} rx={3} fill="#dfe6e8" /><rect x={-19} y={-17} width={38} height={34} fill={k ? '#c98d4e' : '#22292d'} /><rect x={-19} y={-17} width={38} height={8} fill="#fff" opacity={0.25} /></g>)}
        {/* cip utama di pangkal urat */}
        <g transform="translate(0 -420)"><rect x={-76} y={-66} width={164} height={164} rx={8} fill="#02180f" opacity={0.5} />{[-1, 1].map((s) => Array.from({length: 7}, (_, k) => <g key={`${s}${k}`}><rect x={s > 0 ? 74 : -92} y={-60 + k * 19} width={18} height={10} fill="url(#go)" /><rect y={s > 0 ? 74 : -92} x={-62 + k * 19} height={18} width={10} fill="url(#go)" /></g>))}<rect x={-78} y={-78} width={156} height={156} rx={10} fill="url(#ch)" stroke="#5f6d73" strokeWidth={3} />
          <circle cx={-56} cy={-56} r={7} fill="#0a0e10" /><g transform={`scale(${1 + 0.05 * wave(t, 3)})`}><path d="M0 46V-6M0 12C-34 12 -46 -12 -42 -32C-14 -32 0 -14 0 12ZM0 0C2 -30 20 -42 42 -40C44 -16 28 0 0 0Z" fill="#b6ff5a" stroke="#b6ff5a" strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" opacity={0.75 + 0.25 * wave(t, 3)} /></g></g>
      </g>
      <circle r={TAU * 0} />
    </svg>
  );
};
