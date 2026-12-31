import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pintu ukir Zanzibar: dua daun kayu berpaku tembaga terbuka ke laut firus, dhow melintas, kemudian tertutup semula. */
const CX = 960, DW = 500, TOP = 210, BOT = 960; // bukaan
const r = mulberry32(6);
const CORAL = Array.from({length: 520}, () => { const x = r() * W, y = r() * 990; return {x, y, r: 3 + r() * 13, o: 0.05 + r() * 0.13, k: r()}; });
const petal = (n: number, a: number, b: number) => Array.from({length: n}, (_, i) => `M0 0Q${a} ${-b * 0.5} 0 ${-b}Q${-a} ${-b * 0.5} 0 0Z`).map((d, i) => ({d, rot: (i * 360) / n}));
const LOTUS = petal(8, 15, 34), ROS = petal(12, 9, 24);
const Rosette: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle r={38} fill="#3a1b0d" /><circle r={38} fill="none" stroke="#c98a4d" strokeWidth={3} />{LOTUS.map((p, i) => <path key={i} d={p.d} transform={`rotate(${p.rot})`} fill="#a5642f" stroke="#e7b06c" strokeWidth={1.8} />)}<circle r={8} fill="#e7b06c" /></g>;
const chain = (y0: number, y1: number, n: number) => Array.from({length: n}, (_, i) => y0 + ((i + 0.5) * (y1 - y0)) / n);
const VINE = (() => { let d = 'M0 0'; for (let i = 0; i < 12; i++) d += `q${i % 2 ? -34 : 34} 33 0 66`; return d; })();

export const M111ZanzibarDoor: React.FC = () => {
  const t = useT();
  const e = (x: number) => { const k = Math.min(1, Math.max(0, x)); return k * k * k * (k * (6 * k - 15) + 10); };
  const op = e((t - 0.04) / 0.3) - e((t - 0.7) / 0.28), ang = op * 1.28, c = Math.cos(ang), pers = Math.sin(ang);
  const hw = DW / 2;
  const leaf = (s: number) => { // s=-1 kiri (engsel di kiri), daun terbuka ke dalam
    const hx = CX + s * hw, shrink = 1 / (1 + 0.42 * pers), X = (u: number) => hx - s * hw * u * c * (1 / (1 + 0.42 * pers * u)) , Y = (u: number, y: number) => { const k = 1 / (1 + 0.42 * pers * u), my = 620; return my + (y - my) * k; };
    const q = (u: number, y: number) => `${X(u).toFixed(1)} ${Y(u, y).toFixed(1)}`;
    const pan = (a: number, b: number, y0: number, y1: number) => `M${q(a, y0)}L${q(b, y0)}L${q(b, y1)}L${q(a, y1)}Z`;
    const rows = [300, 440, 580, 720, 860];
    return (
      <g key={s}>
        <path d={pan(0, 1, TOP, BOT)} fill={s < 0 ? '#7b4320' : '#6d3a1b'} stroke="#2a1208" strokeWidth={4} />
        {[0.08, 0.38, 0.68].map((u) => <path key={u} d={pan(u, u + 0.24, TOP + 16, BOT - 16)} fill="#8d5128" />)}
        {[0.08, 0.38, 0.68].map((u) => <path key={u} d={`M${q(u + 0.06, TOP + 30)}L${q(u + 0.07, BOT - 30)}M${q(u + 0.17, TOP + 30)}L${q(u + 0.15, BOT - 30)}`} stroke="#5a2c12" strokeWidth={2} opacity={0.6} />)}
        {rows.map((y) => <path key={y} d={pan(0.03, 0.97, y - 22, y + 22)} fill="#5e3015" stroke="#b9763c" strokeWidth={1.6} />)}
        {rows.map((y) => [0.18, 0.5, 0.82].map((u) => { const k = 1 / (1 + 0.42 * pers * u), x = X(u), yy = Y(u, y), rx = Math.max(1.5, 19 * c * k + 3 * pers), ry = 19 * k; return <g key={u + y * 9}><ellipse cx={x + s * -1 * 10 * pers + 3} cy={yy + 5} rx={rx} ry={ry} fill="#2a1208" opacity={0.6} /><path d={`M${x} ${yy - ry}L${x + -s * (10 + 26 * pers) * 0.9} ${yy}L${x} ${yy + ry}Z`} fill="#8a5a18" /><ellipse cx={x} cy={yy} rx={rx} ry={ry} fill="url(#br)" /><ellipse cx={x} cy={yy} rx={rx * 0.42} ry={ry * 0.42} fill="#ffe9a8" /></g>; }))}
        <path d={pan(0, 1, TOP, BOT)} fill="#180804" opacity={0.6 * pers * (s < 0 ? 0.75 : 1)} />
        <path d={`M${q(1, TOP)}L${q(1, BOT)}`} stroke="#c98a4d" strokeWidth={4 * shrink + 2} />
        {s < 0 && <g>{chain(TOP + 20, BOT - 20, 12).map((y) => <circle key={y} cx={X(1) + 0} cy={Y(1, y)} r={9 * shrink} fill="#a5642f" stroke="#e7b06c" strokeWidth={1.6} />)}</g>}
      </g>
    );
  };
  const boat = -260 + ((t * 1 + 0.15) % 1) * 900;
  return (
    <AbsoluteFill style={{background: '#efe4d0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="wa" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fbf3e2" /><stop offset="0.6" stopColor="#ecdcc0" /><stop offset="1" stopColor="#c9ad86" /></linearGradient>
          <linearGradient id="wd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6d3a1b" /><stop offset="0.5" stopColor="#8d5128" /><stop offset="1" stopColor="#5e3015" /></linearGradient>
          <radialGradient id="br" cx="0.36" cy="0.32"><stop offset="0" stopColor="#fff0b4" /><stop offset="0.4" stopColor="#dfa53c" /><stop offset="1" stopColor="#7d4b12" /></radialGradient>
          <linearGradient id="se" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b8fae" /><stop offset="0.5" stopColor="#3fc3c3" /><stop offset="1" stopColor="#bdeedd" /></linearGradient>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5fb7dd" /><stop offset="1" stopColor="#fbe9c6" /></linearGradient>
          <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff6cf" stopOpacity="0.85" /><stop offset="1" stopColor="#fff0bb" stopOpacity="0" /></linearGradient>
          <clipPath id="op"><rect x={CX - hw} y={TOP} width={DW} height={BOT - TOP} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#wa)" />
        {CORAL.map((c0, i) => <path key={i} d={`M${c0.x - c0.r} ${c0.y}q${c0.r} ${-c0.r * (0.5 + c0.k)} ${c0.r * 2} 0q${-c0.r} ${c0.r * 0.8} ${-c0.r * 2} 0Z`} fill={c0.k > 0.5 ? '#9c7a50' : '#fff'} opacity={c0.k > 0.5 ? c0.o : c0.o * 3} />)}
        <path d="M0 990H1920V1080H0Z" fill="#b08c64" /><path d="M0 990H1920V1000H0Z" fill="#e6cda5" />{Array.from({length: 13}, (_, i) => <path key={i} d={`M${i * 160} 1000L${i * 190 - 180} 1080`} stroke="#7b5a3a" strokeWidth={2} opacity={0.5} />)}
        {/* pemandangan */}
        <g clipPath="url(#op)">
          <rect x={CX - hw} y={TOP} width={DW} height={430} fill="url(#sk)" />
          {[0, 1, 2].map((i) => <path key={i} d="M-90 10C-96 -10 -60 -20 -46 -12C-36 -40 16 -40 26 -14C50 -26 84 -12 80 10Z" fill="#fff" opacity={0.8} transform={`translate(${CX - 190 + i * 190 + wave(t, 1, i / 3) * 14} ${330 + (i % 2) * 70}) scale(${0.7 - i * 0.1})`} />)}
          <rect x={CX - hw} y={600} width={DW} height={260} fill="url(#se)" />
          <path d={`M${CX - hw} 606C${CX - 160} 580 ${CX - 90} 596 ${CX - 40} 604V612H${CX - hw}Z`} fill="#4d8a68" />
          {Array.from({length: 9}, (_, i) => <path key={i} d={`M${CX - hw - 120 + ((t * (1 + (i % 2)) + i * 0.13) % 1) * 120} ${622 + i * i * 2.6 + i * 6}` + 'q15 -6 30 0t30 0t30 0t30 0'.repeat(7)} fill="none" stroke="#fff" strokeWidth={1.6 + i * 0.35} opacity={0.5} strokeDasharray={`${20 + i * 5} ${100 - i * 5}`} />)}
          <g transform={`translate(${CX - hw + boat} ${640 + wave(t, 2) * 4}) rotate(${wave(t, 2, 0.2) * 2.5})`}><path d="M-6 -4L70 -150Q34 -60 60 -14Z" fill="#fffaf0" /><path d="M-6 -4L70 -150Q44 -70 60 -14Z" fill="#e3cfae" opacity={0.6} /><path d="M10 0L24 -108" stroke="#5a3018" strokeWidth={4} /><path d="M-6 -4L70 -150" stroke="#5a3018" strokeWidth={4} /><path d="M-54 -8Q4 6 74 -14L58 16H-36Z" fill="#5a3018" /><path d="M-50 -3Q4 10 70 -8" stroke="#e7b06c" strokeWidth={3} fill="none" /></g>
          <path d={`M${CX - hw} 850Q${CX - 100} ${838 + wave(t, 2) * 7} ${CX} ${852 + wave(t, 2, 0.15) * 7}T${CX + hw} 846V960H${CX - hw}Z`} fill="#fff" opacity={0.85} /><path d={`M${CX - hw} 864Q${CX - 100} ${852 + wave(t, 2) * 7} ${CX} ${866 + wave(t, 2, 0.15) * 7}T${CX + hw} 860V960H${CX - hw}Z`} fill="#f2dcae" />
          <g transform={`translate(${CX + 176} 900)`}><path d="M-9 0C-4 -130 -30 -240 -60 -330L-48 -334C-14 -240 8 -130 10 0Z" fill="#7a5232" /><g transform="translate(-54 -332)">{[-170, -140, -110, -78, -46, -14, 16, 196].map((a) => <path key={a} d="M0 0C40 -26 92 -18 124 26C84 6 40 6 0 10Z" fill={a < -100 ? '#2f7a4a' : '#4a9a58'} transform={`rotate(${a + wave(t, 2, a / 400) * 4})`} />)}</g></g>
        </g>
        {leaf(-1)}{leaf(1)}
        {/* cahaya jatuh ke lantai */}
        <path d={`M${CX - hw * op} 990H${CX + hw * op}L${CX + hw * op * 1.7} 1080H${CX - hw * op * 1.7}Z`} fill="url(#fl)" />
        {/* bingkai ukir */}
        {[-1, 1].map((s) => <g key={s}><rect x={CX + s * (hw + 52) - 52} y={TOP - 10} width={104} height={BOT - TOP + 34} fill="url(#wd)" stroke="#2a1208" strokeWidth={4} /><rect x={CX + s * (hw + 52) - 40} y={TOP + 4} width={80} height={BOT - TOP + 6} fill="#4a2310" stroke="#c98a4d" strokeWidth={2.5} />
          <g transform={`translate(${CX + s * (hw + 52)} ${TOP + 12})`}><path d={VINE} transform="scale(1 0.93)" fill="none" stroke="#c98a4d" strokeWidth={5} />{Array.from({length: 12}, (_, i) => <g key={i} transform={`translate(${(i % 2 ? -1 : 1) * 2} ${i * 61.4 + 30})`}>{ROS.map((p, k) => <path key={k} d={p.d} transform={`rotate(${p.rot}) scale(0.72)`} fill="#a5642f" stroke="#e7b06c" strokeWidth={1.8} />)}<circle r={5} fill="#ffd08a" /></g>)}</g></g>)}
        <path d={`M${CX - hw - 130} ${TOP - 6}V${TOP - 124}Q${CX - hw - 60} ${TOP - 130} ${CX - hw} ${TOP - 150}Q${CX} ${TOP - 214} ${CX + hw} ${TOP - 150}Q${CX + hw + 60} ${TOP - 130} ${CX + hw + 130} ${TOP - 124}V${TOP - 6}Z`} fill="url(#wd)" stroke="#2a1208" strokeWidth={5} />
        <path d={`M${CX - hw - 112} ${TOP - 22}V${TOP - 108}Q${CX - hw - 50} ${TOP - 114} ${CX - hw + 6} ${TOP - 134}Q${CX} ${TOP - 194} ${CX + hw - 6} ${TOP - 134}Q${CX + hw + 50} ${TOP - 114} ${CX + hw + 112} ${TOP - 108}V${TOP - 22}Z`} fill="#4a2310" stroke="#c98a4d" strokeWidth={3} />
        <Rosette x={CX} y={TOP - 92} s={1.6} />{[1, 2, 3].map((i) => [-1, 1].map((s) => <Rosette key={i * s} x={CX + s * (i * 98 + 8)} y={TOP - 76 + i * 7} s={1.02 - i * 0.05} />))}
        <path d={`M${CX - hw - 100} ${TOP - 32}` + 'q12 -16 24 0t24 0'.repeat(14)} fill="none" stroke="#e7b06c" strokeWidth={3} />
        <rect x={CX - hw - 150} y={960} width={DW + 300} height={34} fill="#d9c09a" stroke="#8d6b45" strokeWidth={3} /><rect x={CX - hw - 190} y={992} width={DW + 380} height={26} fill="#c4a67c" stroke="#8d6b45" strokeWidth={3} />
        {[150, 1770].map((x) => <g key={x}><path d={`M${x} 992C${x - 70} 960 ${x - 60} 880 ${x - 26} 866H${x + 26}C${x + 60} 880 ${x + 70} 960 ${x} 992Z`} fill="#a4512f" stroke="#5f2914" strokeWidth={3} /><rect x={x - 34} y={854} width={68} height={16} fill="#c4693f" rx={4} />{Array.from({length: 11}, (_, i) => { const a = -80 + i * 16; return <path key={i} d="M0 0C-12 -60 -8 -120 0 -170C10 -120 12 -60 0 0Z" fill={i % 2 ? '#3f8a55' : '#2c6b42'} transform={`translate(${x} 858) rotate(${a + wave(t, 2, i * 0.07 + x) * 2.4}) scale(1 ${0.75 + 0.3 * Math.cos((a * TAU) / 360)})`} />; })}</g>)}
      </svg>
    </AbsoluteFill>
  );
};
