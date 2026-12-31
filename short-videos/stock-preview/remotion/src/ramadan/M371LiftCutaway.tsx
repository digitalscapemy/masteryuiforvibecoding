import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Keratan pangsapuri: lif kaca berhenti di setiap tingkat, menghantar hadiah, juadah dan tanglung; pintu buka tutup. */
const N = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const ease = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const FH = 250, F = [830, 580, 330, 80]; // y siling setiap tingkat (0 = bawah)
const SEQ = [0, 2, 1, 3]; // hentian
const state = (t: number) => { const u = (t % 1) * 4, i = Math.floor(u), f = u - i, a = SEQ[i], b = SEQ[(i + 1) % 4], m = ease((f - 0.42) / 0.58); return {y: F[a] + (F[b] - F[a]) * m, fl: a + (b - a) * m, door: ease(f / 0.12) - ease((f - 0.3) / 0.12), i, sh: ease(f / 0.08) * (1 - ease((f - 0.9) / 0.1))}; };
const RM = [['#f28f7c', '#e07563'], ['#5fb3a8', '#48978d'], ['#f3c064', '#dfa647'], ['#8f86c9', '#756cb2']];
const Room: React.FC<{k: number; t: number; side: number}> = ({k, t, side}) => {
  const [a, b] = RM[(k + (side > 0 ? 2 : 0)) % 4], w = side < 0 ? 520 : 560, q = (k * 2 + (side > 0 ? 1 : 0)) % 4;
  return <g><rect width={w} height={FH - 22} fill={a} /><rect y={FH - 62} width={w} height={40} fill={b} /><path d={N(9, (i) => `M${30 + i * 62} 20v${FH - 90}`).join('')} stroke={b} strokeWidth={5} opacity={0.35} />
    <g transform={`translate(${side < 0 ? 90 : 440} 34)`}><path d="M-44 118V34C-44 0 -14 -4 0 -22C14 -4 44 0 44 34V118Z" fill="#1d2c55" stroke="#fff3dc" strokeWidth={8} /><path transform="translate(-2 48) scale(0.2) rotate(-22)" d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" fill="#ffe3a0" /><path d="M0 -22V118M-44 72H44" stroke="#fff3dc" strokeWidth={5} /></g>
    <g transform={`translate(${side < 0 ? 300 : 230} 0) rotate(${wave(t, 2, k * 0.2) * 6})`}><path d="M0 0V26" stroke="#3a2a3c" strokeWidth={4} /><circle cy={52} r={92} fill="#ffe08a" opacity={0.22} /><path d="M-15 26H15L25 50L15 78H-15L-25 50Z" fill="#fff0b8" stroke="#8a4a34" strokeWidth={5} /></g>
    {q === 0 && <g transform="translate(300 188)"><path d="M-130 0V-58C-130 -84 130 -84 130 -58V0Z" fill="#3f5f9c" /><rect x={-150} y={-40} width={36} height={78} rx={14} fill="#345086" /><rect x={114} y={-40} width={36} height={78} rx={14} fill="#345086" /><rect x={-116} y={-20} width={232} height={42} rx={12} fill="#5478b8" /><path d="M-90 -20L-60 -64L-30 -20Z" fill="#ffd166" /><path d="M84 -20L58 -58L28 -20Z" fill="#fff3dc" /><path d="M-120 38V24M120 38V24" stroke="#3a2a3c" strokeWidth={9} /></g>}
    {q === 1 && <g transform="translate(290 226)"><rect x={-150} y={-74} width={300} height={14} rx={5} fill="#8a4a34" /><path d="M-128 -60V0M128 -60V0" stroke="#8a4a34" strokeWidth={13} /><path d="M-110 -74C-106 -108 -50 -108 -46 -74Z" fill="#d9604a" /><path d="M-24 -74H36L28 -92H-16Z" fill="#fff3dc" /><path d="M-14 -92C-10 -112 22 -112 26 -92Z" fill="#7a3a24" /><path d="M66 -74V-114H92V-74Z" fill="#ff8fa8" stroke="#fff3dc" strokeWidth={4} />{N(3, (i) => { const u = (t * 3 + i / 3 + k * 0.1) % 1; return <path key={i} d={`M${-94 + i * 16} ${-112 - u * 36}q-8 -8 0 -16`} stroke="#fff" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.8 * Math.sin(u * Math.PI)} />; })}</g>}
    {q === 2 && <g transform="translate(280 226)"><rect x={-100} y={-140} width={200} height={140} rx={6} fill="#7a4632" />{N(2, (i) => <rect key={i} x={-88} y={-128 + i * 66} width={176} height={54} fill="#4f2a20" />)}{N(9, (i) => <rect key={i} x={-80 + i * 18} y={-116 - (i % 3) * 4} width={13} height={42 + (i % 3) * 4} fill={['#ffd166', '#5fb3a8', '#e8705c', '#fff3dc'][i % 4]} />)}{N(4, (i) => <circle key={i} cx={-60 + i * 40} cy={-24} r={14} fill={['#fff3dc', '#5fb3a8'][i % 2]} />)}</g>}
    {q === 3 && <g transform="translate(290 226)"><path d="M-90 0L-104 -60H-16L-30 0Z" fill="#c9553f" />{N(8, (i) => <path key={i} transform={`translate(-60 -58) rotate(${-77 + i * 22 + wave(t, 2, i * 0.09 + k * 0.2) * 6})`} d="M0 0C-16 -34 -12 -76 0 -100C12 -76 16 -34 0 0Z" fill={i % 2 ? '#3f8a5c' : '#5fae74'} />)}<rect x={20} y={-44} width={120} height={44} rx={16} fill="#fff3dc" /><path d="M20 -26H140" stroke="#5fb3a8" strokeWidth={7} strokeDasharray="12 10" /></g>}</g>;
};
export const M371LiftCutaway: React.FC = () => {
  const t = useT(), s = state(t), SX = 1000, load = s.i;
  return (
    <AbsoluteFill style={{background: '#20325e'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#172550" /><stop offset="1" stopColor="#4f5f96" /></linearGradient><clipPath id="cb"><rect x={-104} y={-206} width={208} height={206} /></clipPath></defs>
        <rect width={W} height={H} fill="url(#s)" />{N(40, (i) => <circle key={i} cx={(i * 97) % 440} cy={(i * 71) % 700} r={1.5 + (i % 3)} fill="#fff3dc" opacity={0.5 + 0.4 * wave(t, 1 + (i % 3), i * 0.2)} />)}<g transform="translate(210 210) rotate(-22) scale(0.86)"><path d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" fill="#ffe9b4" /></g>
        <path d="M0 860C140 800 260 850 440 820V1080H0Z" fill="#15224a" />{N(5, (i) => <rect key={i} x={16 + i * 86} y={860 - (i * 53) % 120} width={64} height={260} fill="#1b2b58" />)}{N(20, (i) => <rect key={i} x={28 + (i % 5) * 86 + (Math.floor(i / 5) % 2) * 26} y={880 + Math.floor(i / 5) * 46} width={14} height={20} fill="#ffd98a" opacity={0.4 + 0.35 * wave(t, 1, i * 0.23)} />)}
        {/* bangunan */}
        <rect x={420} y={24} width={1480} height={1070} fill="#fff3dc" /><path d="M396 0H1924V40H396Z" fill="#d9604a" />
        {F.map((y, k) => <g key={k}><g transform={`translate(444 ${y - 26})`}><Room k={k} t={t} side={-1} /></g><g transform={`translate(1330 ${y - 26})`}><Room k={k} t={t} side={1} /></g><rect x={420} y={y + FH - 48} width={1480} height={22} fill="#fff3dc" /></g>)}
        {/* ruang lif */}
        <rect x={964} y={40} width={366} height={1060} fill="#141c3a" /><path d={N(22, (i) => `M978 ${60 + i * 50}h20M1296 ${60 + i * 50}h20`).join('')} stroke="#31406e" strokeWidth={6} /><path d="M1016 40V1080M1278 40V1080" stroke="#4a5a8c" strokeWidth={9} />
        <rect x={1020} y={0} width={254} height={50} fill="#31406e" /><g transform={`translate(${SX + 147} 44) rotate(${s.y * 1.4})`}><circle r={34} fill="#ffd166" /><circle r={23} fill="#8a5a24" />{N(6, (i) => <path key={i} d="M0 0V-32" transform={`rotate(${i * 60})`} stroke="#ffd166" strokeWidth={6} />)}</g><path d={`M${SX + 113} 44V${s.y - 14}`} stroke="#c9d3ea" strokeWidth={5} /><path d={`M${SX + 181} 44V${910 - s.y + 60}`} stroke="#c9d3ea" strokeWidth={4} opacity={0.55} /><rect x={SX + 154} y={910 - s.y + 60} width={54} height={110} rx={6} fill="#55628f" />
        <g transform={`translate(${SX + 147} ${s.y + 198})`}><rect x={-116} y={-222} width={232} height={236} rx={14} fill="#e8705c" /><g clipPath="url(#cb)"><rect x={-104} y={-206} width={208} height={206} fill="#ffe9b0" /><rect x={-104} y={-206} width={208} height={26} fill="#fffbe8" /><path d="M-104 -60H104" stroke="#e0b878" strokeWidth={7} />
          <g opacity={s.sh}>
          {load === 0 && <g><rect x={-62} y={-74} width={92} height={74} fill="#5fb3a8" /><path d="M-24 -74H-6V0H-24Z" fill="#ffd166" /><path d="M-15 -74C-46 -104 -56 -72 -15 -74C26 -104 24 -70 -15 -74Z" fill="#ffd166" /><rect x={-34} y={-118} width={56} height={0} /><rect x={36} y={-48} width={52} height={48} fill="#e8705c" /><path d="M56 -48h12V0H56Z" fill="#fff" /></g>}
          {load === 1 && <g><path d="M-80 -56H80L70 -46H-70Z" fill="#8f9ab8" /><path d="M-66 -56C-60 -116 60 -116 66 -56Z" fill="#d3dbec" /><circle cy={-108} r={8} fill="#8f9ab8" /><path d="M-60 -46V-14H60V-46" stroke="#8a4a34" strokeWidth={7} fill="none" /><circle cx={-54} cy={-8} r={9} fill="#3a2a3c" /><circle cx={54} cy={-8} r={9} fill="#3a2a3c" /></g>}
          {load === 2 && <g>{[-58, 0, 58].map((x, i) => <g key={x} transform={`translate(${x} ${-4 - (i === 1 ? 26 : 0)})`}><path d="M-18 -74H18L30 -40L18 0H-18L-30 -40Z" fill={['#ff9a6a', '#ffd166', '#5fb3a8'][i]} stroke="#8a4a34" strokeWidth={5} /><path d="M-22 -74L0 -96L22 -74Z" fill="#8a4a34" /></g>)}</g>}
          {load === 3 && <g><path d="M-54 0L-64 -66H18L8 0Z" fill="#c9553f" />{N(7, (i) => <path key={i} transform={`translate(-22 -64) rotate(${-66 + i * 22 + wave(t, 3, i * 0.1) * 6})`} d="M0 0C-12 -28 -10 -62 0 -84C10 -62 12 -28 0 0Z" fill={i % 2 ? '#3f8a5c' : '#5fae74'} />)}<path d="M30 0V-62H86V0Z" fill="#fff" /><path d="M40 -62C40 -86 76 -86 76 -62" stroke="#e8705c" strokeWidth={6} fill="none" /><path d="M30 -34H86" stroke="#ff8fa8" strokeWidth={9} /></g>}
          </g>
          {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 104 * s.door} 0)`}><rect x={d < 0 ? -104 : 0} y={-206} width={104} height={206} fill="#9fd4e8" opacity={0.62} /><rect x={d < 0 ? -104 : 0} y={-206} width={104} height={206} fill="none" stroke="#c9553f" strokeWidth={7} /><path d={d < 0 ? 'M-90 -30L-40 -190' : 'M20 -30L70 -190'} stroke="#fff" strokeWidth={13} opacity={0.5} /></g>)}</g></g>
        {/* penunjuk tingkat bersimbol */}
        {F.map((y, k) => { const o = Math.max(0, 1 - Math.abs(s.fl - k) * 1.6); return <g key={k} transform={`translate(1303 ${y + 90})`}><circle r={17} fill="#0c1228" /><circle r={11} fill="#ffd166" opacity={0.18 + 0.82 * o} /><circle r={30} fill="#ffd166" opacity={0.25 * o} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
void TAU;
