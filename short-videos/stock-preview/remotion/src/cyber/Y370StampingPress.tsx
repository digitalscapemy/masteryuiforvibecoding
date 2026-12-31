import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

/** Barisan mesin tekan kilang kereta: penekan turun ikut giliran pada kepingan pintu, satu mesin merah menghentak tak keruan. */
const N = 5, GAP = 384, G = 830;
const DOOR = 'M-104 0L-98 -40Q-84 -84 -34 -96L70 -100Q96 -100 100 -76L104 0Z';
export const Y370StampingPress: React.FC = () => {
  const t = useT(), CY = 5, u = (t * CY) % 1, mv = u < 0.5 ? 0 : (1 - Math.cos((u - 0.5) * TAU)) / 2, step = Math.floor(t * CY) + mv;
  const hit = (i: number) => (i === 3 ? Math.max(0, Math.sin(TAU * (t * 11 + 0.3))) ** 1.5 : Math.max(0, pulse(u, 0.25, 0.1)));
  return (
    <AbsoluteFill style={{background: '#c4d2e0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dbe5ee" /><stop offset="1" stopColor="#a9bccd" /></linearGradient><linearGradient id="p" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#54708c" /><stop offset="1" stopColor="#38516b" /></linearGradient><linearGradient id="pr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#e2574a" /><stop offset="1" stopColor="#b8342b" /></linearGradient><radialGradient id="rg"><stop offset="0" stopColor="#ff4a3c" stopOpacity="0.55" /><stop offset="1" stopColor="#ff4a3c" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#b)" />
        {/* tetingkap bumbung gigi gergaji */}
        {Array.from({length: 7}, (_, i) => <g key={i}><path d={`M${i * 320 - 60} 190V60L${i * 320 + 260} 190Z`} fill="#b3c5d6" /><path d={`M${i * 320 - 44} 176V92L${i * 320 + 60} 134V176Z`} fill="#f3f9fd" opacity={0.75 + 0.15 * wave(t, 1, i * 0.14)} /></g>)}<path d="M0 194H1920" stroke="#8ea4b8" strokeWidth={14} />
        {/* kren atas */}
        <g transform={`translate(${960 + 420 * wave(t, 1)} 0)`}><rect x={-90} y={204} width={180} height={34} rx={8} fill="#f29b38" /><path d="M-40 238V286M40 238V286" stroke="#38516b" strokeWidth={6} /><rect x={-60} y={284} width={120} height={16} rx={6} fill="#38516b" /></g>
        <rect y={G + 90} width={W} height={200} fill="#8296aa" /><path d={`M0 ${G + 92}H1920`} stroke="#dbe5ee" strokeWidth={5} />{Array.from({length: 22}, (_, i) => <path key={i} d={`M${i * 96 - 20} ${G + 206}l40 -34h34l-40 34Z`} fill="#f2c94c" />)}
        {/* mesin */}
        {Array.from({length: N}, (_, i) => { const x = 192 + i * GAP, bad = i === 3, h = hit(i), d = h * 156, sh = bad ? 4 * wave(t, 33) : 0; return <g key={i} transform={`translate(${x + sh} ${h * 3})`}>
          {bad && <circle cy={520} r={360} fill="url(#rg)" opacity={0.6 + 0.4 * wave(t, 6)} />}
          <rect x={-150} y={330} width={44} height={G - 330} fill={bad ? 'url(#pr)' : 'url(#p)'} /><rect x={106} y={330} width={44} height={G - 330} fill={bad ? 'url(#pr)' : 'url(#p)'} /><rect x={-168} y={280} width={336} height={120} rx={16} fill={bad ? 'url(#pr)' : 'url(#p)'} /><path d="M-150 296H150" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.35} />
          <rect x={-122} y={318} width={86} height={50} rx={8} fill="#1e2f40" /><path d={`M-112 344${Array.from({length: 9}, (_, k) => `L${-112 + (k + 1) * 7.4} ${344 + (bad ? 16 * wave(t, 17, k * 0.37) : 9 * wave(t, 5, k * 0.13))}`).join('')}`} stroke={bad ? '#ff6a5a' : '#5fe0a8'} strokeWidth={5} fill="none" strokeLinejoin="round" />{[0, 1, 2].map((k) => <circle key={k} cx={20 + k * 38} cy={343} r={13} fill={bad ? (wave(t, 12, k / 3) > 0 ? '#ffe08a' : '#7a1f18') : k === Math.floor(u * 3) ? '#5fe0a8' : '#1e2f40'} />)}
          {[-66, 66].map((q) => <g key={q}><rect x={q - 15} y={398} width={30} height={60 + d} fill="#e6edf3" /><rect x={q - 15} y={398} width={10} height={60 + d} fill="#fff" /></g>)}
          <g transform={`translate(0 ${d})`}><rect x={-112} y={450} width={224} height={62} rx={9} fill="#f29b38" /><path d="M-100 462H70" stroke="#ffd59a" strokeWidth={8} strokeLinecap="round" />{Array.from({length: 7}, (_, k) => <path key={k} d={`M${-106 + k * 32} 512l16 -20h16l-16 20Z`} fill="#38516b" />)}<path d="M-98 512H98V538Q60 548 0 530T-98 540Z" fill="#8ea4b8" /></g>
          <rect x={-150} y={G - 62} width={300} height={62} rx={9} fill="#38516b" /><rect x={-150} y={G - 62} width={300} height={14} rx={7} fill="#6f8ca8" />
          {h > 0.75 && [-1, 1].map((s) => [0, 1, 2].map((k) => <path key={`${s}${k}`} d={`M${s * 116} ${G - 150 + k * 26}l${s * (30 + 14 * k)} ${-16 + k * 16}`} stroke={bad ? '#ff6a5a' : '#fff'} strokeWidth={9} strokeLinecap="round" opacity={(h - 0.75) * 4} />))}</g>; })}
        {/* kepingan pintu bergerak antara mesin */}
        {Array.from({length: N + 2}, (_, k) => { const pos = k - 1 + (step - Math.floor(t * CY)), x = 192 + pos * GAP, raw = Math.min(1, Math.max(0, pos - 0.02)), wob = pos > 2.98 && pos < 3.02 ? hit(3) : 0; return <g key={k} transform={`translate(${x} ${G - 64}) scale(1 ${1 - wob * 0.2})`}>{pos < 0.5 ? <g opacity={1 - raw * 2 < 0 ? 0 : 1}><rect x={-106} y={-16} width={212} height={16} rx={3} fill="#e6edf3" /><rect x={-106} y={-16} width={212} height={5} fill="#fff" /></g> : <g transform={`scale(1 ${Math.min(1, 0.35 + pos * 0.22)})`}><path d={DOOR} fill="#5fa8d8" /><path d={DOOR} fill="none" stroke="#2f6d9c" strokeWidth={5} />{pos > 1.5 && <path d="M-74 -44Q-62 -74 -28 -80L20 -82V-44Z" fill="#dff1fb" stroke="#2f6d9c" strokeWidth={4} />}{pos > 1.5 && <path d="M34 -82L70 -84Q82 -84 83 -70L84 -44H34Z" fill="#dff1fb" stroke="#2f6d9c" strokeWidth={4} />}{pos > 2.5 && <rect x={46} y={-30} width={36} height={9} rx={4} fill="#fff" />}{pos > 3.5 && <path d="M-60 -10L-30 -34L-12 -12L20 -30" stroke="#ff4a3c" strokeWidth={7} fill="none" strokeLinejoin="round" strokeLinecap="round" />}</g>}</g>; })}
        {/* konveyor */}
        <rect x={-20} y={G} width={W + 40} height={58} fill="#2b3e52" /><path d={`M-20 ${G + 7}H1940`} stroke="#6f8ca8" strokeWidth={8} />{Array.from({length: 27}, (_, i) => <g key={i} transform={`translate(${i * 76 + 8} ${G + 34}) rotate(${step * GAP * 2.8125})`}><circle r={17} fill="#8ea4b8" /><path d="M-11 0H11" stroke="#2b3e52" strokeWidth={5} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
