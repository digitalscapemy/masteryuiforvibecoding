import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Madu meleleh dari senduk kayu dan bergelung (liquid rope coiling): 9 gelung setiap loop, gelung lama turun dan melebur. */
const CX = 1210, BY = 905, REV = 9, TURN = 9;
const seg = 26; // titik setiap gelung
const smooth = (x: number) => { const k = Math.min(1, Math.max(0, x)); return k * k * (3 - 2 * k); };

export const F013HoneyDipper: React.FC = () => {
  const t = useT();
  const pt = (tau: number): [number, number] => { const a = TAU * (REV * t - tau), q = tau / TURN, r = 50 + 118 * q ** 1.15, y = BY - 246 * Math.max(0, 1 - q) ** 0.92 - 18; return [CX + r * Math.cos(a), y + r * 0.3 * Math.sin(a)]; };
  const wid = (tau: number) => 27 + 24 * (tau / TURN);
  const parts: React.ReactNode[] = [];
  const m0 = Math.ceil(2 * (REV * t - TURN)), m1 = Math.floor(2 * REV * t); // setengah gelung, sempadan tetap di kiri dan kanan
  for (let m = m0 - 1; m <= m1; m++) {
    const ua = Math.min(TURN, REV * t - m / 2), ub = Math.max(0, REV * t - (m + 1) / 2); if (ua - ub < 0.002) continue;
    const front = ((m % 2) + 2) % 2 === 0, u = (ua + ub) / 2, w = wid(u), n = Math.max(2, Math.ceil((ua - ub) * seg * 2)), fade = 1 - smooth((u - (TURN - 1.6)) / 1.4);
    const p = Array.from({length: n + 1}, (_, k) => pt(ua + ((ub - ua) * k) / n));
    const l = (dx: number, dy: number, ww: number, c: string, o: number, k: string, cap: 'butt' | 'round' = 'round') => <path key={k} d={'M' + p.map((q) => `${(q[0] + dx).toFixed(1)} ${(q[1] + dy).toFixed(1)}`).join('L')} stroke={c} strokeWidth={ww} strokeLinecap={cap} strokeLinejoin="round" opacity={o} />;
    parts.push(<g key={m - m0} opacity={fade}>{l(0, 4, w + 2, front ? 'url(#f13rd)' : '#8f4303', 1, 'a')}{l(0, 0, w - 5, front ? 'url(#f13rm)' : '#c96a07', 1, 'b')}{front ? l(-2, -w * 0.2, w * 0.3, 'url(#f13rh)', 1, 'c') : null}</g>);
  }
  const tip = pt(0), sway = tip[0] - CX;
  // benang madu: tebal di atas, nipis, sedikit melengkung ikut gelung
  const X0 = CX + 8 + 5 * wave(t, 1), Y0 = 402, n = 46, L: string[] = [], Rr: string[] = [], hi: string[] = [];
  for (let i = 0; i <= n; i++) { const q = i / n, y = Y0 + (tip[1] - Y0) * q, bend = sway * q ** 5, thin = 15 + 24 * (1 - q) ** 5 + 2 * Math.sin(TAU * (3 * t - q * 2)) * (1 - q), x = X0 + (CX - X0) * q + bend; L.push(`${(x - thin).toFixed(1)} ${y.toFixed(1)}`); Rr.push(`${(x + thin).toFixed(1)} ${y.toFixed(1)}`); hi.push(`${(x - thin * 0.4).toFixed(1)} ${y.toFixed(1)}`); }
  const rot = 720 * t;
  void rot;
  return (
    <AbsoluteFill style={{background: '#fbe6bf'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="f13rd" gradientUnits="userSpaceOnUse" x1={CX - 190} x2={CX + 190} y1="0" y2="0"><stop offset="0" stopColor="#8f4303" stopOpacity="1" /><stop offset="0.4" stopColor="#c56a08" stopOpacity="1" /><stop offset="1" stopColor="#8a3f02" stopOpacity="1" /></linearGradient><linearGradient id="f13rm" gradientUnits="userSpaceOnUse" x1={CX - 190} x2={CX + 190} y1="0" y2="0"><stop offset="0" stopColor="#cf7109" stopOpacity="1" /><stop offset="0.3" stopColor="#ffb42c" stopOpacity="1" /><stop offset="0.6" stopColor="#f39a14" stopOpacity="1" /><stop offset="1" stopColor="#c0610a" stopOpacity="1" /></linearGradient><linearGradient id="f13rh" gradientUnits="userSpaceOnUse" x1={CX - 190} x2={CX + 190} y1="0" y2="0"><stop offset="0.12" stopColor="#fff6cf" stopOpacity="0" /><stop offset="0.3" stopColor="#fff6cf" stopOpacity="1" /><stop offset="0.5" stopColor="#ffe08a" stopOpacity="0.7" /><stop offset="0.85" stopColor="#ffd873" stopOpacity="0" /></linearGradient><radialGradient id="f13bg" cx="0.55" cy="0.35" r="0.85"><stop offset="0" stopColor="#fffaf0" /><stop offset="0.55" stopColor="#fdeccb" /><stop offset="1" stopColor="#eec182" /></radialGradient>
          <linearGradient id="f13hon"><stop offset="0" stopColor="#a65104" /><stop offset="0.22" stopColor="#ffb52b" /><stop offset="0.5" stopColor="#f49a13" /><stop offset="0.8" stopColor="#d87308" /><stop offset="1" stopColor="#ffbe45" /></linearGradient>
          <radialGradient id="f13pool" cx="0.45" cy="0.3" r="0.8"><stop offset="0" stopColor="#ffcf5a" /><stop offset="0.5" stopColor="#f39b16" /><stop offset="0.85" stopColor="#cf6c05" /><stop offset="1" stopColor="#a34e02" /></radialGradient>
          <linearGradient id="f13wd"><stop offset="0" stopColor="#8a4b1c" /><stop offset="0.3" stopColor="#e9b275" /><stop offset="0.6" stopColor="#c98643" /><stop offset="1" stopColor="#7c4015" /></linearGradient>
          <linearGradient id="f13st" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f3c48c" /><stop offset="0.5" stopColor="#c98643" /><stop offset="1" stopColor="#7c4015" /></linearGradient>
          <radialGradient id="f13sh"><stop offset="0" stopColor="#8a4a0a" stopOpacity="0.55" /><stop offset="1" stopColor="#8a4a0a" stopOpacity="0" /></radialGradient>
          <radialGradient id="f13ca"><stop offset="0" stopColor="#ffd678" stopOpacity="0.9" /><stop offset="1" stopColor="#ffd678" stopOpacity="0" /></radialGradient>
          <linearGradient id="f13tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f3cf98" /><stop offset="1" stopColor="#e2a963" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#f13bg)" /><path d={`M0 800H${W}V${H}H0Z`} fill="url(#f13tb)" /><path d={`M0 800H${W}v5H0Z`} fill="#fff3d9" opacity={0.7} />
        {/* heksagon lembut di latar */}
        {Array.from({length: 9}, (_, i) => { const x = 150 + (i % 5) * 155 + (i > 4 ? 78 : 0), y = 180 + (i > 4 ? 134 : 0), r = 84; return <path key={i} d={'M' + Array.from({length: 6}, (_, k) => `${x + r * Math.sin((k / 6) * TAU)} ${y - r * Math.cos((k / 6) * TAU)}`).join('L') + 'Z'} fill="#f5b445" opacity={0.07 + 0.05 * wave(t, 1, i / 9)} />; })}
        <ellipse cx={CX - 90} cy={BY + 40} rx={560} ry={90} fill="url(#f13sh)" /><ellipse cx={CX - 330} cy={BY + 66} rx={260} ry={34} fill="url(#f13ca)" opacity={0.75 + 0.2 * wave(t, 2)} />
        {/* kolam madu */}
        <path d={`M${CX - 372} ${BY + 14}C${CX - 392} ${BY - 40} ${CX - 230} ${BY - 74} ${CX} ${BY - 74}C${CX + 240} ${BY - 74} ${CX + 400} ${BY - 40} ${CX + 366} ${BY + 18}C${CX + 330} ${BY + 86} ${CX - 330} ${BY + 90} ${CX - 372} ${BY + 14}Z`} fill="#a04c02" />
        <path d={`M${CX - 364} ${BY + 2}C${CX - 384} ${BY - 48} ${CX - 230} ${BY - 78} ${CX} ${BY - 78}C${CX + 240} ${BY - 78} ${CX + 392} ${BY - 48} ${CX + 358} ${BY + 6}C${CX + 324} ${BY + 70} ${CX - 324} ${BY + 72} ${CX - 364} ${BY + 2}Z`} fill="url(#f13pool)" />
        {[0, 1, 2].map((i) => { const u = (2 * t + i / 3) % 1; return <ellipse key={i} cx={CX} cy={BY - 6} rx={170 + 180 * u} ry={(170 + 180 * u) * 0.2} fill="none" stroke="#ffe08a" strokeWidth={7} opacity={0.55 * Math.sin(Math.PI * u)} />; })}
        <path d={`M${CX - 320} ${BY - 18}C${CX - 300} ${BY - 48} ${CX - 230} ${BY - 60} ${CX - 170} ${BY - 65}`} stroke="#fff6d0" strokeWidth={10} strokeLinecap="round" fill="none" />
        <g fill="none">{parts}</g>
        <path d={`M${L.join('L')}L${Rr.reverse().join('L')}Z`} fill="url(#f13hon)" /><path d={`M${hi.join('L')}`} stroke="#fff3bf" strokeWidth={6} fill="none" opacity={0.85} strokeLinecap="round" />
        {/* senduk kayu */}
        <g transform={`translate(${CX + 8 + 5 * wave(t, 1)} 250) rotate(${34 + 1.500 * wave(t, 1, 0.2)})`}>
          <rect x={-22} y={-620} width={44} height={570} rx={20} fill="url(#f13wd)" /><path d="M-8 -600V-120" stroke="#ffe3b5" strokeWidth={5} opacity={0.55} />
          {[-70, -36, -2, 32, 66, 100].map((y, i) => { const w = [84, 106, 116, 114, 100, 70][i]; return <g key={y}><rect x={-34} y={y - 24} width={68} height={48} fill="#6b3610" /><rect x={-w} y={y - 13} width={2 * w} height={25} rx={12.500} fill="url(#f13wd)" /><rect x={-w + 8} y={y - 10} width={2 * w - 60} height={5} rx={2.500} fill="#ffe8c2" opacity={0.6} /></g>; })}
        </g>
        {/* madu menyelaputi senduk */}
        <g transform={`translate(${CX + 8 + 5 * wave(t, 1)} 250)`}>
          <path d={`M-104 -10C-130 40 -104 84 -92 ${120 + 8 * wave(t, 2)}C-84 ${152 + 8 * wave(t, 2)} -66 150 -62 128C-54 150 -40 170 -34 190C-24 214 24 214 34 176C44 130 66 120 74 ${134 + 10 * wave(t, 2, 0.4)}C82 158 104 146 100 112C98 60 128 20 88 -14C40 -44 -50 -56 -104 -10Z`} fill="url(#f13hon)" opacity={0.9} />
          <path d="M-84 14C-94 44 -82 70 -76 96M-44 20C-50 60 -40 100 -30 130" stroke="#fff6cf" strokeWidth={10} strokeLinecap="round" fill="none" opacity={0.8} /><path d="M70 0C88 30 78 70 80 100" stroke="#ffd873" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.7} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
