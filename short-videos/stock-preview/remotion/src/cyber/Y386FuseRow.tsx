import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Fius kaca 3D lembut: filamen putus dengan percikan satu demi satu dari kiri ke kanan, kemudian pulih. */
const N = 7, SP = 236, X0 = 252;
const cl = (x: number) => Math.min(1, Math.max(0, x)), ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const SPK = (() => { const r = mulberry32(6); return Array.from({length: 20}, () => ({a: r() * 6.283, v: 0.4 + r(), s: 3 + r() * 5})); })();
export const Y386FuseRow: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#eef0f3'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fbfcfd" /><stop offset="0.7" stopColor="#dfe3e9" /><stop offset="1" stopColor="#c3c9d2" /></linearGradient>
          <linearGradient id="cu" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7a3f1f" /><stop offset="0.22" stopColor="#ffd9b8" /><stop offset="0.45" stopColor="#d98a55" /><stop offset="0.8" stopColor="#8c4a26" /><stop offset="1" stopColor="#c47a4c" /></linearGradient>
          <linearGradient id="gl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8fa4b8" stopOpacity="0.75" /><stop offset="0.16" stopColor="#ffffff" stopOpacity="0.55" /><stop offset="0.45" stopColor="#dbe6f0" stopOpacity="0.18" /><stop offset="0.85" stopColor="#a9bccd" stopOpacity="0.4" /><stop offset="1" stopColor="#7990a5" stopOpacity="0.8" /></linearGradient>
          <linearGradient id="bs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#c9ced6" /></linearGradient>
          <radialGradient id="fl"><stop offset="0" stopColor="#fff" /><stop offset="0.25" stopColor="#ffe08a" stopOpacity="0.95" /><stop offset="0.6" stopColor="#ff5a3c" stopOpacity="0.5" /><stop offset="1" stopColor="#ff5a3c" stopOpacity="0" /></radialGradient><radialGradient id="sm"><stop offset="0" stopColor="#3a3034" stopOpacity="0.85" /><stop offset="1" stopColor="#3a3034" stopOpacity="0" /></radialGradient><radialGradient id="sh"><stop offset="0" stopColor="#5c6673" stopOpacity="0.55" /><stop offset="1" stopColor="#5c6673" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <ellipse cx={960} cy={1000} rx={960} ry={70} fill="url(#sh)" />
        {/* tapak */}
        <rect x={110} y={880} width={1700} height={120} rx={42} fill="#aab1bc" /><rect x={110} y={862} width={1700} height={112} rx={42} fill="url(#bs)" /><rect x={110} y={330} width={1700} height={64} rx={30} fill="#aab1bc" opacity={0.5} transform="translate(0 14)" /><rect x={110} y={326} width={1700} height={64} rx={30} fill="url(#bs)" />
        {Array.from({length: N}, (_, i) => {
          const x = X0 + i * SP, b = 0.07 + i * 0.085, r = 0.76 + i * 0.022, dead = ss(b, b + 0.008, t) * (1 - ss(r, r + 0.05, t)), pre = ss(b - 0.05, b, t) * (1 - ss(b, b + 0.01, t)), f = t > b ? Math.exp(-(t - b) * 34) : pre * pre * 0.35, q = cl((t - b) / 0.11), re = Math.sin(Math.PI * cl((t - r) / 0.09)), gap = 34 * dead, sag = 2 + 7 * wave(t, 9, i * 0.3) * (1 - dead) * 0.3, hc = pre > 0.02 ? `rgb(${Math.round(190 + 65 * pre)},${Math.round(120 + 110 * pre)},${Math.round(80 + 60 * pre)})` : '#b8743f', jy = pre * 3 * wave(t, 90, i * 0.2);
          return <g key={i} transform={`translate(${x} ${jy})`}>
            <ellipse cx={0} cy={878} rx={96} ry={17} fill="#5c6673" opacity={0.28} />
            {/* klip bawah/atas */}
            <path d="M-74 884V820Q-74 806 -60 806H60Q74 806 74 820V884Z" fill="#8c4a26" /><path d="M-74 884V822Q-74 812 -64 812H64Q74 812 74 822V884Z" fill="url(#cu)" />
            <path d="M-70 352H70V420Q70 436 54 436H-54Q-70 436 -70 420Z" fill="url(#cu)" />
            {/* kaca: isi */}
            <rect x={-56} y={470} width={112} height={330} fill="#f4f8fb" opacity={0.5} />
            <ellipse cx={0} cy={635} rx={54} ry={120} fill="url(#sm)" opacity={dead * 0.75} />
            {/* filamen */}
            <g stroke={hc} strokeWidth={9 + 3 * pre} fill="none" strokeLinecap="round"><path d={`M0 470V540C${22 + sag} ${560} ${-24 - sag} ${585} 0 ${635 - gap}`} /><path d={`M0 800V730C${-22 - sag} ${708} ${24 + sag} ${686} 0 ${635 + gap}`} /></g>{dead > 0.02 && <g opacity={dead}><circle cy={635 - gap} r={10} fill="#5b2c18" /><circle cy={635 + gap} r={10} fill="#5b2c18" /></g>}
            {re > 0.01 && <circle cy={635} r={34 + 26 * re} fill="url(#fl)" opacity={re * 0.8} />}
            {/* kaca hadapan */}
            <rect x={-60} y={462} width={120} height={346} fill="url(#gl)" /><rect x={-43} y={476} width={15} height={318} rx={7} fill="#fff" opacity={0.85} /><rect x={35} y={492} width={6} height={284} rx={3} fill="#fff" opacity={0.5} />
            {/* tudung */}
            {[[408, 72], [790, 72]].map(([y, h], k) => <g key={k}><rect x={-68} y={y} width={136} height={h} rx={13} fill="url(#cu)" /><rect x={-68} y={y + (k ? 0 : h - 11)} width={136} height={11} rx={5} fill="#6b3518" opacity={0.6} /><rect x={-68} y={y + (k ? 15 : h - 26)} width={136} height={5} fill="#ffe6cf" opacity={0.7} /></g>)}
            {/* lampu status */}
            <circle cy={928} r={24} fill="#fff" stroke="#b4bbc6" strokeWidth={4} /><circle cy={928} r={15} fill={dead > 0.5 ? '#e23a2a' : '#c4cad3'} /><circle cx={-5} cy={923} r={4.5} fill="#fff" opacity={0.8} />{dead > 0.5 && <circle cy={928} r={24 + 9 * wave(t, 12, i * 0.2)} fill="none" stroke="#e23a2a" strokeWidth={5} opacity={0.45} />}
            {/* kilat */}
            {f > 0.01 && <g><circle cy={635} r={90 + 230 * f} fill="url(#fl)" opacity={Math.min(1, f * 1.2)} /></g>}
            {q > 0 && q < 1 && SPK.map((s, k) => { const d = (1 - (1 - q) ** 2) * 190 * s.v; return <circle key={k} cx={Math.cos(s.a + i) * d} cy={635 + Math.sin(s.a + i) * d + q * q * 150} r={s.s * (1 - q)} fill={k % 3 ? '#ff7a3c' : '#ffd36a'} />; })}
            {q > 0 && Array.from({length: 4}, (_, k) => { const m = cl((t - b - k * 0.012) / 0.2); return m > 0 && m < 1 ? <circle key={k} cx={18 * Math.sin(k * 2 + m * 5)} cy={400 - m * 220} r={18 + m * 52} fill="url(#sm)" opacity={0.42 * Math.sin(Math.PI * m)} /> : null; })}
          </g>;
        })}
      </svg>
    </AbsoluteFill>
  );
};
