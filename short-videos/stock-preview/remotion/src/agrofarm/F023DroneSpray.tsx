import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Dron pertanian dari belakang atas: menyembur kipas kabus sambil ladang digital mengalir di bawah grid imbasan. */
const VX = 960, HZ = 330, CAM = 300, FO = 620;
const g3 = (x: number, y: number, z: number): [number, number, number] => { const k = FO / z; return [VX + x * k, HZ + (CAM - y) * k, k]; };
const DZ = 90, NZ = 30, ROW = 118;
const RN = (() => { const r = mulberry32(55); return Array.from({length: 6 * 40}, () => r()); })();
const LIME = '#b8ff4a', TEAL = '#35e0c8', AMB = '#ffb84a';

export const F023DroneSpray: React.FC = () => {
  const t = useT(), sc = 12 * DZ * t, bx = 26 * wave(t, 1), by = 9 * wave(t, 2, 0.2), tilt = 2.4 * wave(t, 1, 0.25);
  const plants: React.ReactNode[] = [];
  for (let i = NZ + 12; i >= 0; i--) {
    const z = 250 + i * DZ - sc; if (z < 235 || z > 250 + NZ * DZ) continue;
    const far = Math.min(1, (250 + NZ * DZ - z) / 700), idx = i % 12;
    for (let j = -13; j <= 13; j++) {
      const x = j * ROW + ROW / 2, [px, py, k] = g3(x, 0, z); if (px < -80 || px > W + 80) continue;
      const v = RN[(((j + 13) * 12 + idx) % 240)], done = z < 640 && Math.abs(x - bx) < 420, sick = v > 0.86 && !done, c = sick ? AMB : done ? LIME : '#2fae83', s = k * (0.85 + v * 0.3), sw = 5 * wave(t, 3, j * 0.07 + z / 900 + t * 0);
      plants.push(<g key={i + '_' + j} transform={`translate(${px} ${py}) scale(${s})`} opacity={far}><ellipse cy={2} rx={34} ry={9} fill="#010b12" opacity={0.6} /><path d={`M0 0Q-26 -14 ${-36 + sw} -34Q-8 -34 0 0Q-12 -34 ${-6 + sw} -58Q12 -34 0 0Q8 -34 ${36 + sw} -34Q26 -12 0 0Z`} fill={c} />{done ? <path d={`M0 -4Q-20 -16 ${-32 + sw} -32M0 -4Q-6 -30 ${-4 + sw} -52`} stroke="#f2ffd6" strokeWidth={3} fill="none" /> : null}</g>);
      if (sick && z < 2300) plants.push(<g key={'q' + i + '_' + j} opacity={far * (0.6 + 0.4 * wave(t, 6, v))} fill="none" stroke={AMB} strokeWidth={2.500}><path d={`M${px - 44 * k} ${py - 52 * k}v${-16 * k}h${16 * k}M${px + 44 * k} ${py - 52 * k}v${-16 * k}h${-16 * k}M${px - 44 * k} ${py - 8 * k}v${16 * k}h${16 * k}M${px + 44 * k} ${py - 8 * k}v${16 * k}h${-16 * k}`} /></g>);
    }
  }
  const DX = VX + bx, DY = 430 + by;
  const scanZ = 640 + 1500 * (((2 * t) % 1)), sa = g3(-1800, 0, scanZ), sb = g3(1800, 0, scanZ), sa2 = g3(-1800, 0, scanZ + 150), sb2 = g3(1800, 0, scanZ + 150);
  const NOZ = [-330, -198, -66, 66, 198, 330];
  return (
    <AbsoluteFill style={{background: '#04121f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="f23s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#04101e" /><stop offset="0.8" stopColor="#0d3a52" /><stop offset="1" stopColor="#2b7f86" /></linearGradient>
          <linearGradient id="f23g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#11505a" /><stop offset="0.3" stopColor="#0a2e3a" /><stop offset="1" stopColor="#04151f" /></linearGradient>
          <linearGradient id="f23m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#eafff6" stopOpacity="0.75" /><stop offset="0.5" stopColor="#9ff5e4" stopOpacity="0.3" /><stop offset="1" stopColor="#9ff5e4" stopOpacity="0" /></linearGradient>
          <radialGradient id="f23h"><stop offset="0" stopColor="#8dfbe0" stopOpacity="0.5" /><stop offset="1" stopColor="#8dfbe0" stopOpacity="0" /></radialGradient>
          <linearGradient id="f23b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f4fbff" /><stop offset="0.5" stopColor="#b9ccd8" /><stop offset="1" stopColor="#5e7788" /></linearGradient>
          <linearGradient id="f23t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d7ff8a" /><stop offset="1" stopColor="#5fae2a" /></linearGradient>
        </defs>
        <rect width={W} height={HZ + 4} fill="url(#f23s)" />
        {Array.from({length: 70}, (_, i) => <circle key={i} cx={(i * 463) % W} cy={(i * 137) % 270} r={1 + (i % 3) * 0.6} fill="#cfeff5" opacity={0.35 + 0.35 * wave(t, 1 + (i % 3), i * 0.17)} />)}
        <path d={`M0 ${HZ}V280L160 250L330 290L520 236L760 296L980 262L1230 298L1440 244L1650 288L1920 256V${HZ}Z`} fill="#082838" /><rect y={HZ - 3} width={W} height={5} fill={TEAL} opacity={0.6} />
        <rect y={HZ} width={W} height={H - HZ} fill="url(#f23g)" />
        <ellipse cx={VX} cy={HZ + 10} rx={900} ry={70} fill="url(#f23h)" opacity={0.6} />
        {/* grid data */}
        <g stroke={TEAL} strokeWidth={1.600} opacity={0.34}>{Array.from({length: 40}, (_, i) => { const x = (i - 20) * ROW, a = g3(x, 0, 240), b = g3(x, 0, 3000); return <path key={i} d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`} />; })}{Array.from({length: 32}, (_, i) => { const z = 250 + i * DZ - (sc % DZ); const y = g3(0, 0, z)[1]; return <path key={'h' + i} d={`M0 ${y}H${W}`} opacity={Math.min(1, (3000 - z) / 900)} />; })}</g>
        {Array.from({length: 44}, (_, i) => { const n = 12, z0 = 250 + ((((i % n) * DZ - sc) % (n * DZ)) + n * DZ) % (n * DZ) + Math.floor(i / n) * n * DZ, q = ((i * 7) % 24) - 12; if (z0 > 2500) return null; const a = g3(q * ROW, 0, z0), b = g3((q + 1) * ROW, 0, z0), c = g3((q + 1) * ROW, 0, z0 + DZ), d = g3(q * ROW, 0, z0 + DZ); return <path key={i} d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}L${c[0]} ${c[1]}L${d[0]} ${d[1]}Z`} fill={i % 3 ? TEAL : LIME} opacity={0.2 * Math.min(1, (2500 - z0) / 500)} />; })}
        <path d={`M${sa[0]} ${sa[1]}L${sb[0]} ${sb[1]}L${sb2[0]} ${sb2[1]}L${sa2[0]} ${sa2[1]}Z`} fill={LIME} opacity={0.32 * Math.sin(Math.PI * ((2 * t) % 1))} />
        {plants}
        {/* bayang + bulatan sasaran */}
        <ellipse cx={DX} cy={905} rx={390} ry={62} fill="#01090f" opacity={0.45} />
        <g fill="none" stroke={LIME} strokeWidth={3} opacity={0.8}><ellipse cx={DX} cy={905} rx={520} ry={92} strokeDasharray="40 24" strokeDashoffset={-64 * 12 * t} />{[0, 0.5].map((p) => { const u = (2 * t + p) % 1; return <ellipse key={p} cx={DX} cy={905} rx={300 + 330 * u} ry={(300 + 330 * u) * 0.177} opacity={Math.sin(Math.PI * u) * 0.7} />; })}</g>
        {/* kabus */}
        {NOZ.map((n, i) => { const x = DX + n, y = DY + 96 + n * Math.tan((tilt * Math.PI) / 180); return <g key={i}><path d={`M${x - 5} ${y}L${x - 112 + 10 * wave(t, 4, i * 0.17)} 900Q${x} 925 ${x + 112 + 10 * wave(t, 4, i * 0.17 + 0.3)} 900L${x + 5} ${y}Z`} fill="url(#f23m)" opacity={0.85 + 0.15 * wave(t, 12, i * 0.3)} />{Array.from({length: 26}, (_, k) => { const u = ((8 + (k % 3)) * t + k * 0.217 + i * 0.13) % 1, sp = (((k * 53) % 100) / 50 - 1) * 105; return <circle key={k} cx={x + sp * u} cy={y + (900 - y) * u} r={1.800 + 3.600 * u} fill="#eafff6" opacity={0.85 * Math.sin(Math.PI * u) ** 0.7} />; })}</g>; })}
        {/* dron */}
        <g transform={`translate(${DX} ${DY}) rotate(${tilt})`}>
          {[[-395, -64, 1], [395, -64, 1]].map(([x, y], i) => <g key={i}><path d={`M${x * 0.2} -14L${x} ${y + 24}`} stroke="#33495a" strokeWidth={17} strokeLinecap="round" /></g>)}
          {[[-395, -64], [395, -64]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><rect x={-15} y={-8} width={30} height={38} rx={8} fill="#33495a" /><ellipse cy={-12} rx={170} ry={20} fill="#c8f5ff" opacity={0.18} /><path d={`M${-168 * Math.cos(TAU * 60 * t + i)} ${-12 - 17 * Math.sin(TAU * 60 * t + i)}L${168 * Math.cos(TAU * 60 * t + i)} ${-12 + 17 * Math.sin(TAU * 60 * t + i)}`} stroke="#eafcff" strokeWidth={8} strokeLinecap="round" opacity={0.75} /><circle cy={-12} r={9} fill={LIME} /></g>)}
          <path d="M-150 40L-190 118M150 40L190 118M-236 120H-150M236 120H150" stroke="#33495a" strokeWidth={13} strokeLinecap="round" />
          <path d="M-110 -34H110L142 24C142 64 110 78 80 78H-80C-110 78 -142 64 -142 24Z" fill="url(#f23t)" /><path d="M-98 -22H98L112 10H-112Z" fill="#f3ffd9" opacity={0.6} /><path d="M-136 34Q0 48 136 34" stroke="#3e7d1b" strokeWidth={5} fill="none" /><path d={`M-128 ${46 + 3 * wave(t, 5)}Q0 ${56 - 3 * wave(t, 5)} 128 ${46 + 3 * wave(t, 5)}C124 68 104 74 80 74H-80C-104 74 -124 68 -128 46Z`} fill="#3f8d1f" />
          <path d="M-88 -78C-60 -96 60 -96 88 -78L110 -34H-110Z" fill="url(#f23b)" /><path d="M-52 -78H52L62 -50H-62Z" fill="#1c2f3d" /><circle cx={0} cy={-64} r={8} fill={wave(t, 8) > 0 ? '#ff5a4a' : '#7a2a26'} />
          {[[-250, 26], [250, 26]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><path d={`M${-x * 0.5} -18L0 10`} stroke="#4c6576" strokeWidth={15} strokeLinecap="round" /><rect x={-13} y={-16} width={26} height={34} rx={7} fill="#4c6576" /><ellipse cy={-22} rx={190} ry={26} fill="#d8faff" opacity={0.2} /><path d={`M${-186 * Math.cos(TAU * 58 * t + 2 + i)} ${-22 - 22 * Math.sin(TAU * 58 * t + 2 + i)}L${186 * Math.cos(TAU * 58 * t + 2 + i)} ${-22 + 22 * Math.sin(TAU * 58 * t + 2 + i)}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.8} /><circle cy={-22} r={11} fill={AMB} /></g>)}
          <path d="M-350 84H350" stroke="#9fb6c4" strokeWidth={10} strokeLinecap="round" /><path d="M-60 78V84M60 78V84" stroke="#9fb6c4" strokeWidth={10} />{NOZ.map((n) => <path key={n} d={`M${n - 9} 80H${n + 9}L${n + 5} 100H${n - 5}Z`} fill={LIME} />)}
        </g>
        {/* HUD tanpa huruf */}
        <g fill="none" stroke={TEAL} strokeWidth={3} opacity={0.75}><path d="M70 130V70H130M1850 130V70H1790M70 950V1010H130M1850 950V1010H1790" /><circle cx={1690} cy={190} r={62} opacity={0.6} /><circle cx={1690} cy={190} r={36} opacity={0.5} /><path d={`M1690 190L${1690 + 62 * Math.cos(TAU * 2 * t)} ${190 + 62 * Math.sin(TAU * 2 * t)}`} stroke={LIME} strokeWidth={4} /></g>
        {[[1718, 160], [1660, 214], [1706, 226]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={5} fill={AMB} opacity={0.5 + 0.5 * wave(t, 2, i / 3)} />)}
        {Array.from({length: 9}, (_, i) => <rect key={i} x={110 + i * 20} y={210 - 30 - 34 * Math.abs(wave(t, 1 + (i % 3), i * 0.12))} width={11} height={30 + 34 * Math.abs(wave(t, 1 + (i % 3), i * 0.12))} fill={i % 4 === 1 ? LIME : TEAL} opacity={0.7} />)}
      </svg>
    </AbsoluteFill>
  );
};
