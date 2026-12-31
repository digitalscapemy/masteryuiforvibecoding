import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const CX = 720, B = 880;
/** Pepijat bercahaya dikuarantin dalam balang kaca: merangkak memutari dasar, cincin imbasan naik turun, pantulan kaca. */
export const Y071JarQuarantine: React.FC = () => {
  const t = useT(), a = TAU * (t + 0.2), bx = CX + Math.cos(a) * 96, by = 800 + Math.sin(a) * 34, dir = -Math.sin(a), sc = 1.42 + 0.24 * Math.sin(a), sy = 560 + 250 * Math.sin(TAU * t * 2);
  const leg = (s: number, i: number) => { const l = Math.max(0, wave(t, 16, i * 0.33 + (s > 0 ? 0.5 : 0))) * 12; return <path key={`${s}${i}`} d={`M${-40 + i * 40} ${s < 0 ? -16 : 2}Q${-52 + i * 46} ${s < 0 ? -56 - l : -20 - l} ${-66 + i * 58} ${s < 0 ? -8 - l : 40 - l}`} stroke={s < 0 ? '#5e0d18' : '#22060b'} strokeWidth={11} fill="none" strokeLinecap="round" />; };
  const bug = <g transform={`translate(${bx} ${by - 60}) scale(${sc * (Math.sign(dir) * (0.25 + 0.75 * Math.min(1, Math.abs(dir) * 2.4)))} ${sc}) translate(0 ${wave(t, 16) * 2})`}>{[0, 1, 2].map((i) => leg(-1, i))}<ellipse cx={-14} cy={-18} rx={78} ry={42} fill="url(#bg2)" stroke="#22060b" strokeWidth={7} /><path d="M-86 -22Q-14 -40 58 -26" stroke="#22060b" strokeWidth={6} fill="none" /><path d="M-60 -6h26l10 -12h30M-40 -42h20l10 8h24" stroke="#ffc07a" strokeWidth={5} fill="none" strokeLinejoin="round" opacity={0.6 + 0.4 * wave(t, 8)} /><path d="M-62 -40Q-30 -58 14 -54" stroke="#ffc9c0" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.8} /><circle cx={72} cy={-20} r={27} fill="#3a0a12" stroke="#22060b" strokeWidth={6} /><circle cx={82} cy={-26} r={9} fill="#ff5a4a" /><circle cx={84} cy={-28} r={3.5} fill="#fff" />{[0, 1].map((i) => <path key={i} d={`M88 -40Q${110 + i * 14} ${-76 - i * 6 + wave(t, 6, i * 0.2) * 8} ${128 + i * 16} ${-66 - i * 14 + wave(t, 6, i * 0.2) * 12}`} stroke="#22060b" strokeWidth={6} fill="none" strokeLinecap="round" />)}{[0, 1, 2].map((i) => leg(1, i))}</g>;
  return (
    <AbsoluteFill style={{background: '#0c2a30'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.38" cy="0.5" r="0.8"><stop offset="0" stopColor="#2a6a70" /><stop offset="0.55" stopColor="#123a42" /><stop offset="1" stopColor="#061519" /></radialGradient>
          <radialGradient id="bg2" cx="0.4" cy="0.25" r="0.85"><stop offset="0" stopColor="#ff8a7a" /><stop offset="0.45" stopColor="#d3202e" /><stop offset="1" stopColor="#5e0612" /></radialGradient>
          <linearGradient id="gs" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#dffaff" stopOpacity="0.5" /><stop offset="0.12" stopColor="#dffaff" stopOpacity="0.08" /><stop offset="0.5" stopColor="#dffaff" stopOpacity="0.03" /><stop offset="0.86" stopColor="#dffaff" stopOpacity="0.1" /><stop offset="1" stopColor="#dffaff" stopOpacity="0.42" /></linearGradient>
          <linearGradient id="ck" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7a5230" /><stop offset="0.35" stopColor="#dcae78" /><stop offset="1" stopColor="#6b4424" /></linearGradient>
          <radialGradient id="rg"><stop offset="0" stopColor="#ff4a4a" stopOpacity="0.6" /><stop offset="1" stopColor="#ff4a4a" stopOpacity="0" /></radialGradient>
          <linearGradient id="sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a4334" /><stop offset="1" stopColor="#1f1510" /></linearGradient>
          <radialGradient id="sd"><stop offset="0" stopColor="#020a0c" stopOpacity="0.8" /><stop offset="1" stopColor="#020a0c" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* rak belakang dengan kelalang kabur */}
        <rect y={360} width={W} height={16} fill="#0a2025" opacity={0.8} />{[[120, '#4fd0c0'], [310, '#ffb35c'], [1130, '#ff6f7a'], [1330, '#5cb8ff'], [1540, '#8fe07a'], [1740, '#ffb35c']].map(([x, c], i) => <g key={i} opacity={0.42} transform={`translate(${x} 360)`}>{i % 2 ? <><path d="M-22 -190V-120L-70 -20Q-76 0 -56 0H56Q76 0 70 -20L22 -120V-190Z" fill="#bfeaf0" opacity={0.35} /><path d={`M-52 -58Q0 ${-66 + 8 * wave(t, 1, i * 0.2)} 52 -58L70 -20Q76 0 56 0H-56Q-76 0 -70 -20Z`} fill={c as string} /></> : <><rect x={-50} y={-160} width={100} height={160} rx={14} fill="#bfeaf0" opacity={0.35} /><rect x={-50} y={-90 + 4 * wave(t, 1, i * 0.2)} width={100} height={90} rx={12} fill={c as string} /><rect x={-56} y={-176} width={112} height={26} rx={8} fill="#8a6a4a" /></>}</g>)}
        <rect y={B} width={W} height={200} fill="url(#sh)" /><rect y={B} width={W} height={7} fill="#c79a70" opacity={0.7} />{[930, 990].map((y) => <path key={y} d={`M0 ${y}Q900 ${y + 12} 1920 ${y - 4}`} stroke="#120b07" strokeWidth={4} fill="none" opacity={0.6} />)}
        <ellipse cx={CX + 40} cy={B + 30} rx={400} ry={50} fill="url(#sd)" /><ellipse cx={CX} cy={B + 26} rx={330} ry={36} fill="url(#rg)" />
        {/* balang belakang */}
        <path d={`M${CX - 250} 400Q${CX - 250} 340 ${CX - 190} 320V280H${CX + 190}V320Q${CX + 250} 340 ${CX + 250} 400V830Q${CX + 250} 890 ${CX + 190} 890H${CX - 190}Q${CX - 250} 890 ${CX - 250} 830Z`} fill="#bfeef5" opacity={0.1} />
        <ellipse cx={CX} cy={846} rx={234} ry={38} fill="#0a2025" opacity={0.6} /><ellipse cx={CX} cy={838} rx={228} ry={34} fill="#3a5f62" opacity={0.7} />
        <circle cx={bx} cy={by - 40} r={230} fill="url(#rg)" opacity={0.75 + 0.15 * wave(t, 6)} />
        <path d={`M${CX - 244} ${sy}A244 34 0 0 1 ${CX + 244} ${sy}`} stroke="#5dffe0" strokeWidth={4} fill="none" opacity={0.45} />
        <ellipse cx={bx} cy={by + 12} rx={76 * sc} ry={15} fill="#04100f" opacity={0.6} />{bug}
        <path d={`M${CX - 244} ${sy}A244 34 0 0 0 ${CX + 244} ${sy}`} stroke="#5dffe0" strokeWidth={18} fill="none" opacity={0.22} /><path d={`M${CX - 244} ${sy}A244 34 0 0 0 ${CX + 244} ${sy}`} stroke="#c9fff4" strokeWidth={5} fill="none" />
        {/* kaca depan */}
        <path d={`M${CX - 250} 400Q${CX - 250} 340 ${CX - 190} 320V280H${CX + 190}V320Q${CX + 250} 340 ${CX + 250} 400V830Q${CX + 250} 890 ${CX + 190} 890H${CX - 190}Q${CX - 250} 890 ${CX - 250} 830Z`} fill="url(#gs)" stroke="#dffaff" strokeWidth={5} strokeOpacity={0.65} /><path d={`M${CX - 214} 420V800`} stroke="#fff" strokeWidth={20} strokeLinecap="round" opacity={0.55} /><path d={`M${CX - 178} 430V640`} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.45} /><path d={`M${CX + 212} 520V780`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.4} /><ellipse cx={CX} cy={878} rx={196} ry={12} fill="#fff" opacity={0.16} />
        <rect x={CX - 206} y={262} width={412} height={30} rx={15} fill="#dffaff" opacity={0.42} />
        {/* gabus + pengapit */}
        <path d={`M${CX - 172} 150H${CX + 172}L${CX + 160} 272H${CX - 160}Z`} fill="url(#ck)" /><ellipse cx={CX} cy={150} rx={172} ry={24} fill="#e8c396" />{Array.from({length: 26}, (_, i) => <ellipse key={i} cx={CX - 150 + ((i * 83) % 300)} cy={182 + ((i * 29) % 80)} rx={5 + (i % 3) * 2} ry={3} fill="#5e3a1c" opacity={0.45} />)}
        <path d={`M${CX - 226} 330V210Q${CX - 226} 118 ${CX - 140} 118H${CX + 140}Q${CX + 226} 118 ${CX + 226} 210V330`} fill="none" stroke="#0a1a1d" strokeWidth={20} /><path d={`M${CX - 226} 330V210Q${CX - 226} 118 ${CX - 140} 118H${CX + 140}Q${CX + 226} 118 ${CX + 226} 210V330`} fill="none" stroke="#b9ced2" strokeWidth={10} />
        {/* label dengan ikon perisai */}
        <g transform={`translate(${CX + 8} 512)`}><rect x={-88} y={-70} width={176} height={140} rx={12} fill="#f7ead0" transform="rotate(-2)" opacity={0.95} /><path d="M0 -48L38 -34V0C38 28 18 42 0 50C-18 42 -38 28 -38 0V-34Z" fill="none" stroke="#c8202e" strokeWidth={9} strokeLinejoin="round" /><path d="M-15 -8L15 22M15 -8L-15 22" stroke="#c8202e" strokeWidth={9} strokeLinecap="round" /></g>
        {Array.from({length: 26}, (_, i) => <circle key={i} cx={(i * 263) % 1920 + wave(t, 1, i * 0.2) * 16} cy={(i * 131) % 860 + wave(t, 1, i * 0.37) * 14} r={2 + (i % 3)} fill="#c9fff4" opacity={0.22} />)}
      </svg>
    </AbsoluteFill>
  );
};
