import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Keratan perpustakaan pita sandaran: lengan robot memindahkan kartrij dari slot ke pemacu dan balik. */
const kf = (t: number, k: number[][]) => { let i = 0; while (i < k.length - 2 && t > k[i + 1][0]) i++; const [a, b] = [k[i], k[i + 1]], u = Math.min(1, Math.max(0, (t - a[0]) / (b[0] - a[0]))), e = u * u * u * (u * (6 * u - 15) + 10); return a[1] + (b[1] - a[1]) * e; };
const R = mulberry32(210);
const X0 = 760, Y0 = 150, CW = 104, CHH = 92, COLS = 10, ROWS = 8;
const COLR = ['#f28c38', '#4f7fa8', '#7b98b0', '#2f5877', '#e9b04a', '#5fa39b'];
const SLOT = Array.from({length: COLS * ROWS}, (_, i) => ({c: i % COLS, r: Math.floor(i / COLS), f: R() > 0.13, k: Math.floor(R() * 6), p: R()}));
const A = [2, 1], B = [7, 5];
const at = ([c, r]: number[]) => [X0 + c * CW + CW / 2, Y0 + r * CHH + CHH / 2];
const Cart: React.FC<{c: string; s?: number; led?: number}> = ({c, s = 1, led = 0}) => (
  <g transform={`scale(${s})`}><rect x={-40} y={-31} width={80} height={62} rx={7} fill={c} /><rect x={-40} y={-31} width={80} height={12} rx={6} fill="#fff" opacity={0.28} /><rect x={-29} y={-11} width={58} height={20} rx={3} fill="#f4f7f9" /><path d="M-22 -1h26" stroke="#8ba0b0" strokeWidth={5} /><circle cx={27} cy={21} r={4.5} fill={led > 0.5 ? '#b7ffcf' : '#17303f'} /></g>
);

export const Y210TapeLibrary: React.FC = () => {
  const t = useT(), [ax, ay] = at(A), [bx, by] = at(B), px = 1250, py = 380;
  const x = kf(t, [[0, px], [0.12, ax], [0.2, ax], [0.38, bx], [0.48, bx], [0.58, px + 60], [0.64, px + 60], [0.72, bx], [0.79, bx], [0.93, ax], [0.97, ax], [1, ax]]);
  const xx = t > 0.97 ? ax : x;
  const y = kf(t, [[0, py], [0.12, ay], [0.2, ay], [0.38, by], [0.48, by], [0.58, py], [0.64, py], [0.72, by], [0.79, by], [0.93, ay], [1, ay]]);
  // loop: mula dan tamat di A supaya bersambung
  const gx = t < 0.12 ? kf(t, [[0, ax], [0.06, ax], [0.12, ax]]) : xx, gy = t < 0.12 ? ay : y;
  const grab = Math.max(kf(t, [[0, 0], [0.08, 0], [0.14, 1], [0.2, 0], [1, 0]]), kf(t, [[0, 0], [0.38, 0], [0.43, 1], [0.48, 0], [1, 0]]), kf(t, [[0, 0], [0.7, 0], [0.75, 1], [0.79, 0], [1, 0]]), kf(t, [[0, 0], [0.91, 0], [0.955, 1], [1, 0]]));
  const held = (t > 0.14 && t < 0.43) || (t > 0.75 && t < 0.955), inA = t <= 0.14 || t >= 0.955, inB = t >= 0.43 && t <= 0.75;
  return (
    <AbsoluteFill style={{background: '#dfe7ec'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="wl" x1="0" x2="1"><stop offset="0" stopColor="#eef3f6" /><stop offset="1" stopColor="#c8d5dd" /></linearGradient>
          <linearGradient id="in" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#1c3646" /><stop offset="1" stopColor="#0f222e" /></linearGradient>
          <linearGradient id="rail" x1="0" x2="1"><stop offset="0" stopColor="#6d8798" /><stop offset="0.4" stopColor="#edf4f8" /><stop offset="1" stopColor="#5b7485" /></linearGradient>
          <linearGradient id="lt" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#bfeaff" stopOpacity="0.38" /><stop offset="1" stopColor="#bfeaff" stopOpacity="0" /></linearGradient>
          <pattern id="hz" width="44" height="44" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="22" height="44" fill="#f28c38" /><rect x="22" width="22" height="44" fill="#223d4d" /></pattern>
        </defs>
        <rect width={W} height={H} fill="url(#wl)" />
        <path d="M0 985H1920V1080H0Z" fill="#a9bbc6" /><path d="M0 985H1920" stroke="#fff" strokeWidth={5} />
        {[120, 330, 540].map((px2) => <path key={px2} d={`M${px2} 0V985`} stroke="#c3d0d8" strokeWidth={4} />)}
        <ellipse cx={1290} cy={1002} rx={680} ry={22} fill="#506b7b" opacity={0.45} />
        {/* dinding luar yang dipotong */}
        <rect x={672} y={58} width={1216} height={936} rx={26} fill="#5d7687" /><rect x={684} y={70} width={1192} height={912} rx={18} fill="url(#hz)" /><rect x={704} y={90} width={1152} height={872} rx={10} fill="url(#in)" />
        {SLOT.map((s, i) => {
          const [cx, cy] = at([s.c, s.r]), isA = s.c === A[0] && s.r === A[1], isB = s.c === B[0] && s.r === B[1], show = isA ? inA : isB ? inB : s.f;
          return <g key={i} transform={`translate(${cx} ${cy})`}><rect x={-46} y={-39} width={92} height={78} rx={6} fill="#0a1820" /><path d="M-46 39H46" stroke="#4b6a7d" strokeWidth={5} />{show ? <Cart c={isA || isB ? '#f28c38' : COLR[s.k]} led={0.5 + 0.5 * wave(t, 2 + (i % 4), s.p)} /> : null}</g>;
        })}
        <path d="M704 90H1856L1700 700H860Z" fill="url(#lt)" />
        <rect x={730} y={96} width={1100} height={14} rx={7} fill="#e8fbff" opacity={0.9} />
        {/* gantri */}
        <rect x={720} y={104} width={1120} height={30} fill="#38566a" /><path d="M720 110H1840" stroke="#b8cfdd" strokeWidth={5} />
        <path d="M724 128H1836" stroke="#0c1b24" strokeWidth={8} strokeDasharray="10 8" strokeDashoffset={-gx} />
        <rect x={720} y={912} width={1120} height={30} fill="#38566a" /><path d="M720 918H1840" stroke="#b8cfdd" strokeWidth={5} />
        <g>
          <rect x={gx - 78} y={112} width={26} height={820} fill="#06121a" opacity={0.4} transform="translate(12 6)" />
          <rect x={gx - 78} y={112} width={24} height={820} fill="url(#rail)" /><rect x={gx + 54} y={112} width={24} height={820} fill="url(#rail)" />
          <path d={`M${gx - 66} 140V910`} stroke="#33505f" strokeWidth={5} strokeDasharray="8 8" strokeDashoffset={-gy} />
          <rect x={gx - 96} y={98} width={192} height={44} rx={10} fill="#f28c38" /><rect x={gx - 96} y={904} width={192} height={44} rx={10} fill="#f28c38" />
          {[-60, 60].map((d) => <g key={d} transform={`translate(${gx + d} 120) rotate(${gx * 1.9})`}><circle r={15} fill="#223d4d" /><path d="M-11 0H11M0 -11V11" stroke="#b8cfdd" strokeWidth={4} /></g>)}
          <g transform={`translate(${gx} ${gy})`}>
            <rect x={-92} y={-66} width={184} height={132} rx={16} fill="#06121a" opacity={0.42} transform="translate(12 16)" />
            <path d="M-92 -66H92V-44H-92ZM-92 44H92V66H-92Z" fill="#e9f0f4" /><path d="M-92 -66H92" stroke="#fff" strokeWidth={5} /><path d="M-92 -44h22v88h-22zM70 -44h22v88h-22z" fill="#c3d2dc" />
            {held ? <Cart c="#f28c38" s={1 + 0.12 * (1 - grab)} led={1} /> : null}
            <path d={`M${-70 + 24 * grab} -30h16v60h-16zM${54 - 24 * grab} -30h16v60h-16z`} fill="#223d4d" /><path d={`M${-54 + 24 * grab} -26v52M${54 - 24 * grab} -26v52`} stroke="#f7c27c" strokeWidth={6} />
            <circle cx={78} cy={-55} r={6} fill={held ? '#6dffa1' : '#ffd36b'} /><path d="M-60 55h56" stroke="#8ba0b0" strokeWidth={6} />
          </g>
        </g>
        <path d="M704 962L704 90H1856" fill="none" stroke="#02090d" strokeWidth={10} opacity={0.4} />
        {/* pita gulung besar di hadapan */}
        <g transform="translate(330 820)"><circle r={150} fill="#2f5877" /><circle r={138} fill="#1b3342" /><circle r={122 + 6 * wave(t, 1)} fill="#4c3a33" /><g transform={`rotate(${360 * t})`}>{[0, 120, 240].map((a) => <path key={a} transform={`rotate(${a})`} d="M-24 -46L-40 -128A134 134 0 0 1 40 -128L24 -46A52 52 0 0 0 -24 -46Z" fill="#8fb0c4" opacity={0.9} />)}<circle r={44} fill="#e9f0f4" /><circle r={16} fill="#223d4d" />{[0, 120, 240].map((a) => <circle key={a} cx={30 * Math.cos(a / 57.3)} cy={30 * Math.sin(a / 57.3)} r={5} fill="#223d4d" />)}</g><path d="M150 0C230 40 330 120 450 100C560 84 600 60 690 70" stroke="#4c3a33" strokeWidth={9} fill="none" /><path d="M150 0C230 40 330 120 450 100C560 84 600 60 690 70" stroke="#f7c27c" strokeWidth={4} strokeDasharray="14 26" strokeDashoffset={-t * 400} fill="none" /></g>
        <ellipse cx={330} cy={978} rx={140} ry={13} fill="#506b7b" opacity={0.5} />
      </svg>
    </AbsoluteFill>
  );
};
