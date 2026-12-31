import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Dari atas: seterika menyapu naik turun, kain raya bergerak ke kiri; kanan berkedut, kiri licin, wap keluar. */
const P = 240, IX = 1090, CT = 170, CB = 960;
const s8 = (R: number, q = 0.72) => 'M' + Array.from({length: 16}, (_, i) => { const a = (i / 16) * TAU + TAU / 32, k = i % 2 ? R * q : R; return `${(Math.cos(a) * k).toFixed(1)} ${(Math.sin(a) * k).toFixed(1)}`; }).join('L') + 'Z';
const WR = (() => { const r = mulberry32(71); return Array.from({length: 40}, () => { const x = r() * 1200, y = CT + 20 + r() * (CB - CT - 40), a = (r() - 0.5) * 1.5 + 0.9, l = 90 + r() * 200, b = (r() - 0.5) * 80; const dx = Math.cos(a) * l, dy = Math.sin(a) * l; return {x, d: `M${-dx / 2} ${-dy / 2}Q${b} ${-b * 0.6} ${dx / 2} ${dy / 2}`, y, w: 16 + r() * 22}; }); })();
const PUF = Array.from({length: 18}, (_, i) => { const r = mulberry32(i * 9 + 4); return {p: r(), a: r() * TAU, s: 0.6 + r() * 0.8, d: r()}; });

export const M486SteamIron: React.FC = () => {
  const t = useT(), sc = t * P * 5, iy = 565 + 215 * wave(t, 5), tilt = 11 * wave(t, 5, 0.25), ix = IX + 40 * wave(t, 5, 0.12);
  const cloth = (
    <g>
      <rect x={-20} y={CT} width={W + 40} height={CB - CT} fill="#127a7c" />
      <g transform={`translate(${-(sc % P)} 0)`}>{Array.from({length: 11}, (_, i) => <g key={i} transform={`translate(${i * P - 60} 0)`}>
        {[0, 1, 2].map((j) => <g key={j} transform={`translate(${j % 2 ? P / 2 : 0} ${CT + 145 + j * 250})`}><path d={s8(88)} fill="#0d5f66" /><path d={s8(88)} fill="none" stroke="#f3c779" strokeWidth={4.5} /><path d={s8(62)} fill="#ff8469" /><path d={s8(40)} fill="#ffe7c2" /><path d={s8(22)} fill="#127a7c" /><circle r={7} fill="#f3c779" /></g>)}
        {[0, 1, 2].map((j) => <g key={'m' + j} transform={`translate(${j % 2 ? 0 : P / 2} ${CT + 145 + j * 250})`}><path d="M0 -58C16 -22 16 22 0 58C-16 22 -16 -22 0 -58ZM-46 0C-18 -14 18 -14 46 0C18 14 -18 14 -46 0Z" fill="#f3c779" opacity={0.85} /><circle r={9} fill="#ff8469" /></g>)}
        {[CT + 16, CB - 50].map((y) => <g key={y}><path d={`M0 ${y}h${P}v34H0Z`} fill="#ff8469" /><path d={Array.from({length: 6}, (_, k) => `M${k * 40} ${y + 34}l20 -34l20 34Z`).join('')} fill="#ffe7c2" /></g>)}
      </g>)}</g>
    </g>
  );
  return (
    <AbsoluteFill style={{background: '#f6dfc6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="fade" x1="0" y1="0" x2="1" y2="0"><stop offset=".62" stopColor="#000" /><stop offset=".74" stopColor="#fff" /></linearGradient><clipPath id="ct"><rect x={0} y={CT} width={W} height={CB - CT} /></clipPath><mask id="mk"><rect width={W} height={H} fill="url(#fade)" /></mask>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fdeedd" /><stop offset="1" stopColor="#e9bd97" /></linearGradient>
          <linearGradient id="ir" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fffdf8" /><stop offset=".5" stopColor="#f3e8dc" /><stop offset="1" stopColor="#c2ab98" /></linearGradient>
          <linearGradient id="hd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ff9c82" /><stop offset=".45" stopColor="#ef6a50" /><stop offset="1" stopColor="#a93a2a" /></linearGradient>
          <linearGradient id="me" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8e9aa3" /><stop offset=".4" stopColor="#ffffff" /><stop offset="1" stopColor="#76828b" /></linearGradient>
          <radialGradient id="st"><stop offset="0" stopColor="#fff" stopOpacity=".95" /><stop offset=".5" stopColor="#fff" stopOpacity=".45" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
          <linearGradient id="sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".2" /><stop offset=".3" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#02252a" stopOpacity=".38" /></linearGradient>
          <filter id="bl" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="12" /></filter>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><g fill="none" stroke="#d99a6c" strokeWidth={2.5} opacity={0.3}>{Array.from({length: 13}, (_, i) => <path key={i} d={s8(46)} transform={`translate(${i * 160} 76)`} />)}</g>
        <rect x={-20} y={CT + 16} width={W + 40} height={CB - CT + 12} fill="#7a4a2e" opacity={0.3} />
        {cloth}
        {/* kedut kanan */}
        <g clipPath="url(#ct)"><g mask="url(#mk)">{[-1, 0, 1, 2].flatMap((m) => WR.map((w, i) => { const x = w.x + m * 1200 - sc; return x > 800 && x < 2100 ? <g key={m + '-' + i} transform={`translate(${x} ${w.y})`} fill="none" strokeLinecap="round"><path d={w.d} stroke="#03343a" strokeWidth={w.w} opacity={0.38} transform="translate(7 9)" /><path d={w.d} stroke="#022a30" strokeWidth={w.w * 0.4} opacity={0.5} transform="translate(5 6)" /><path d={w.d} stroke="#e8fffb" strokeWidth={w.w * 0.62} opacity={0.42} transform="translate(-4 -5)" /></g> : null; }))}</g></g>
        <rect x={-20} y={CT} width={W + 40} height={CB - CT} fill="url(#sh)" />
        <path d={`M0 ${CT}H${W}`} stroke="#fff" strokeWidth={3} opacity={0.5} />
        {/* jalur haba belakang seterika */}
        <ellipse cx={ix - 230} cy={iy} rx={230} ry={150} fill="#fff" opacity={0.1} />
        <g transform={`translate(${ix + 34} ${iy + 52}) rotate(${90 + tilt})`} filter="url(#bl)" opacity={0.5}><path d="M0 -250C90 -170 142 -40 142 90V170Q142 196 112 196H-112Q-142 196 -142 170V90C-142 -40 -90 -170 0 -250Z" fill="#021d21" /></g>
        {PUF.slice(0, 9).map((p, i) => { const u = (t * 5 + p.p) % 1, s = i % 2 ? 1 : -1; return <circle key={i} cx={ix - 40 + (p.d - 0.5) * 300 - u * 90} cy={iy + s * (130 + u * 150)} r={(34 + u * 90) * p.s} fill="url(#st)" opacity={0.75 * Math.sin(Math.PI * u)} />; })}
        <g transform={`translate(${ix} ${iy}) rotate(${90 + tilt})`}>
          <path d="M0 -258C94 -176 148 -42 148 90V172Q148 202 114 202H-114Q-148 202 -148 172V90C-148 -42 -94 -176 0 -258Z" fill="url(#me)" /><path d="M0 -234C82 -158 132 -36 132 90V166Q132 188 106 188H-106Q-132 188 -132 166V90C-132 -36 -82 -158 0 -234Z" fill="url(#ir)" />
          <path d="M0 -190C62 -128 100 -26 100 80V140H-100V80C-100 -26 -62 -128 0 -190Z" fill="#17868a" /><path d="M0 -190C62 -128 100 -26 100 80V140H20C60 40 50 -90 0 -190Z" fill="#0a4e55" opacity={0.55} /><path d="M-84 60C-80 -20 -52 -98 -16 -146" stroke="#9fe8e0" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.7} />
          <g transform="translate(0 -104)"><circle r={25} fill="#fff6e6" /><circle r={18} fill="#ef6a50" /><g transform={`rotate(${20 * wave(t, 1)})`}><rect x={-3} y={-16} width={6} height={16} rx={3} fill="#fff" /></g></g>
          <path d="M-40 -46H40Q58 -46 58 -26V150Q58 188 20 190H-20Q-58 188 -58 150V-26Q-58 -46 -40 -46Z" fill="#3a1511" opacity={0.35} transform="translate(10 12)" /><path d="M-36 -50H36Q54 -50 54 -30V150Q54 186 20 188H-20Q-54 186 -54 150V-30Q-54 -50 -36 -50Z" fill="url(#hd)" /><path d="M-34 -20V140" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.45} />{[20, 48, 76, 104].map((y) => <rect key={y} x={-30} y={y} width={60} height={7} rx={3} fill="#7d241a" opacity={0.45} />)}<ellipse cy={-22} rx={17} ry={11} fill="#ffe7c2" />
        </g>
        <path d={`M${ix - 190} ${iy + 10}C${ix - 300} ${iy + 60} ${ix - 360} ${iy - 120} ${ix - 520} ${80 + iy * 0.12}S${ix - 640} 40 ${ix - 700} -20`} stroke="#7a2a20" strokeWidth={15} fill="none" strokeLinecap="round" /><path d={`M${ix - 190} ${iy + 10}C${ix - 300} ${iy + 60} ${ix - 360} ${iy - 120} ${ix - 520} ${80 + iy * 0.12}S${ix - 640} 40 ${ix - 700} -20`} stroke="#ffe7c2" strokeWidth={5} fill="none" strokeDasharray="14 12" />
        {PUF.slice(9).map((p, i) => { const u = (t * 5 + p.p) % 1; return <circle key={i} cx={ix + 230 + 70 * u + 40 * Math.cos(p.a)} cy={iy + 110 * Math.sin(p.a) * (0.6 + u)} r={(24 + u * 84) * p.s} fill="url(#st)" opacity={0.7 * Math.sin(Math.PI * u)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
