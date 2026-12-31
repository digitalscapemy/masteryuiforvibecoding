import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Lesung batu menumbuk kunyit, lima hentakan setiap loop, debu emas meletup dalam cahaya sisi. */
const B = 5, CX = 720, RIM = 560;
const puff = (() => { const r = mulberry32(21); return Array.from({length: 260}, (_, i) => ({b: i % B, a: -Math.PI / 2 + (r() - 0.5) * 2.1, v: 180 + r() * 420, r: 2 + r() ** 2 * 9, life: 0.2 + r() * 0.3, x: (r() - 0.5) * 230, c: ['#ffcf3a', '#f7a614', '#ffe27a', '#e88a0c'][i % 4]})); })();
const cloud = (() => { const r = mulberry32(33); return Array.from({length: 40}, (_, i) => ({b: i % B, x: (r() - 0.5) * 420, r: 60 + r() * 120, up: 120 + r() * 260, life: 0.34 + r() * 0.24, d: r()})); })();
const speck = (() => { const r = mulberry32(41); return Array.from({length: 420}, () => { const a = r() * TAU, d = Math.sqrt(r()); return {x: CX + Math.cos(a) * d * 320 * (1 + r() * 0.2), y: 640 + r() * 260, r: 1 + r() * 4, o: 0.06 + r() * 0.22, l: r() > 0.5}; }); })();
const Rhiz: React.FC<{x: number; y: number; s: number; a: number}> = ({x, y, s, a}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    <ellipse cx={20} cy={70} rx={210} ry={26} fill="#000" opacity={0.6} />
    <path d="M-170 10C-180 -40 -120 -62 -70 -50C-50 -110 10 -120 30 -76C40 -60 40 -54 60 -56C120 -70 176 -50 180 -6C184 40 120 62 70 50C40 80 -30 80 -60 58C-110 70 -164 56 -170 10Z" fill="url(#rz)" />
    <path d="M-120 -44C-134 -10 -128 30 -112 56M-60 -52C-76 -10 -72 30 -58 58M-4 -54C-16 -10 -12 40 0 70M60 -56C44 -14 48 30 64 52M118 -58C106 -20 110 20 122 44M-44 -84C-20 -74 10 -76 30 -84" stroke="#6d3606" strokeWidth={5} fill="none" opacity={0.6} strokeLinecap="round" />
    <ellipse cx={176} cy={-2} rx={22} ry={42} fill="#ffb21c" stroke="#a85a08" strokeWidth={6} /><ellipse cx={176} cy={-2} rx={11} ry={24} fill="#ff8f0a" />
  </g>
);

export const F158TurmericMortar: React.FC = () => {
  const t = useT(), t1 = t + 0.3 / B, u = (t1 * B) % 1; // 0 = hentakan
  const h = u < 0.62 ? Math.sin((u / 0.62) * Math.PI * 0.5) : Math.cos(((u - 0.62) / 0.38) * Math.PI * 0.5) ** 0.7;
  const lift = h * 170, hit = Math.exp(-u * 9), tilt = 16 + wave(t, 1) * 7 - h * 3;
  return (
    <AbsoluteFill style={{background: '#0c0806'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.2" cy="0.25" r="0.95"><stop offset="0" stopColor="#5a3a1e" /><stop offset="0.45" stopColor="#23150d" /><stop offset="1" stopColor="#090504" /></radialGradient>
          <linearGradient id="st" x1="0" y1="0" x2="1" y2="0.25"><stop offset="0" stopColor="#a79c90" /><stop offset="0.28" stopColor="#6d635b" /><stop offset="0.7" stopColor="#2f2925" /><stop offset="1" stopColor="#15110f" /></linearGradient>
          <linearGradient id="pe" x1="0" x2="1"><stop offset="0" stopColor="#c9bcae" /><stop offset="0.35" stopColor="#857a70" /><stop offset="1" stopColor="#2b2521" /></linearGradient>
          <linearGradient id="rz" x1="0" y1="0" x2="0.6" y2="1"><stop offset="0" stopColor="#f0b04a" /><stop offset="0.45" stopColor="#b56a18" /><stop offset="1" stopColor="#4d2406" /></linearGradient>
          <radialGradient id="pd" cx="0.4" cy="0.3"><stop offset="0" stopColor="#ffe066" /><stop offset="0.6" stopColor="#f2a413" /><stop offset="1" stopColor="#b5650a" /></radialGradient>
          <radialGradient id="cl"><stop offset="0" stopColor="#ffc531" stopOpacity="0.5" /><stop offset="1" stopColor="#ffa812" stopOpacity="0" /></radialGradient>
          <linearGradient id="tb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6b4426" /><stop offset="0.6" stopColor="#2d1a0e" /><stop offset="1" stopColor="#0e0704" /></linearGradient>
          <linearGradient id="ry" x1="0" y1="0" x2="1" y2="0.6"><stop offset="0" stopColor="#ffdf9a" stopOpacity="0.34" /><stop offset="1" stopColor="#ffdf9a" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <path d="M-100 -80L260 -80L1500 1100H300Z" fill="url(#ry)" opacity={0.7 + 0.15 * wave(t, 1)} />
        <rect y={880} width={W} height={200} fill="url(#tb)" />{[904, 936, 978, 1030].map((y, i) => <path key={y} d={`M0 ${y}Q700 ${y + 8 - i * 5} 1920 ${y + 4}`} stroke="#0b0503" strokeWidth={3 + i} opacity={0.5} fill="none" />)}
        <ellipse cx={820} cy={940} rx={520} ry={52} fill="#000" opacity={0.7} />
        <g transform={`translate(0 ${hit * 4})`}>
          <ellipse cx={CX} cy={RIM} rx={352} ry={92} fill="#8f857b" /><ellipse cx={CX} cy={RIM + 4} rx={302} ry={72} fill="#1a1310" />
          <ellipse cx={CX} cy={RIM + 34} rx={262} ry={48 - hit * 4} fill="url(#pd)" />
          <clipPath id="in"><path d={`M0 0H${W}V${RIM + 34}H${CX + 262}A262 48 0 0 1 ${CX - 262} ${RIM + 34}H0Z`} /></clipPath>
          <g clipPath="url(#in)">
            <g transform={`translate(${CX} ${RIM + 72 - lift}) rotate(${tilt})`}>
              <path d="M-62 0C-74 -60 -40 -150 -34 -260L-28 -500C-30 -556 30 -556 28 -500L34 -260C40 -150 74 -60 62 0C40 30 -40 30 -62 0Z" fill="url(#pe)" />
              <path d="M-62 0C-74 -60 -52 -110 -44 -160Q0 -140 44 -160C52 -110 74 -60 62 0C40 30 -40 30 -62 0Z" fill="#f4ad1d" opacity={0.72} />
              <path d="M-22 -500L-28 -250" stroke="#f1e6d8" strokeWidth={9} strokeLinecap="round" opacity={0.6} />
            </g>
          </g>
          {cloud.map((c, i) => { const q = ((((t1 - c.b / B - c.d * 0.02) % 1) + 1) % 1) / c.life; return q < 1 ? <circle key={i} cx={CX + c.x * (0.5 + q)} cy={RIM + 10 - c.up * Math.sqrt(q)} r={c.r * (0.4 + q)} fill="url(#cl)" opacity={(1 - q) * Math.min(1, q * 8)} /> : null; })}
          <path d={`M${CX - 352} ${RIM}C${CX - 344} 740 ${CX - 250} 850 ${CX - 190} 880L${CX - 232} 940H${CX + 232}L${CX + 190} 880C${CX + 250} 850 ${CX + 344} 740 ${CX + 352} ${RIM}A352 92 0 0 1 ${CX - 352} ${RIM}ZM${CX - 302} ${RIM + 4}`} fill="url(#st)" />
          <path d={`M${CX - 352} ${RIM}A352 92 0 0 0 ${CX + 352} ${RIM}L${CX + 302} ${RIM + 4}A302 72 0 0 1 ${CX - 302} ${RIM + 4}Z`} fill="#9b9086" />
          <clipPath id="bd"><path d={`M${CX - 352} ${RIM + 12}C${CX - 344} 740 ${CX - 250} 850 ${CX - 190} 880H${CX + 190}C${CX + 250} 850 ${CX + 344} 740 ${CX + 352} ${RIM + 12}A352 92 0 0 1 ${CX - 352} ${RIM + 12}Z`} /></clipPath>
          <g clipPath="url(#bd)">{speck.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill={s.l ? '#d8ccbe' : '#0c0807'} opacity={s.o} />)}<path d={`M${CX - 330} 720Q${CX} 830 ${CX + 330} 720M${CX - 322} 742Q${CX} 852 ${CX + 322} 742`} stroke="#120d0a" strokeWidth={6} fill="none" opacity={0.6} /></g>
        </g>
        {puff.map((p, i) => { const q = ((((t1 - p.b / B) % 1) + 1) % 1) / p.life; if (q >= 1) return null; const d = p.v * (1 - (1 - q) ** 2); return <circle key={i} cx={CX + p.x + Math.cos(p.a) * d} cy={RIM + 24 + Math.sin(p.a) * d + 330 * q * q} r={p.r * Math.min(1, q * 12) * (1 - q)} fill={p.c} />; })}
        <Rhiz x={1240} y={900} s={0.92} a={-8} /><Rhiz x={1500} y={950} s={0.72} a={14} /><Rhiz x={230} y={960} s={0.8} a={6} />
        <g transform="translate(1290 1000)"><ellipse cx={10} cy={26} rx={190} ry={18} fill="#000" opacity={0.5} /><path d="M-170 26C-110 -8 -60 -44 0 -48C70 -44 120 0 190 26Z" fill="url(#pd)" /></g>
      </svg>
    </AbsoluteFill>
  );
};
