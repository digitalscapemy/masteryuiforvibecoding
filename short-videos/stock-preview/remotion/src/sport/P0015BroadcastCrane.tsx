import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kren kamera siaran mengimbas fairway; lengan berayun, kamera kekal aras, lampu tally berkelip. */
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
/** Kain bendera berkibar: tiang di x=0, lebar w (negatif = kiri), tinggi h; tri = panji segi tiga. */
const flagD = (w: number, h: number, t: number, k = 2, am = 10, tri = false, ph = 0) => { const P: string[] = [], Q: string[] = []; for (let i = 0; i <= 14; i++) { const u = i / 14, y = am * Math.pow(u, 0.8) * Math.sin(TAU * (k * t - u * 1.15 + ph)), x = w * (u - 0.03 * u * Math.cos(TAU * (k * t - u + ph))); P.push(`${x.toFixed(1)} ${(y + (tri ? u * h * 0.5 : 0)).toFixed(1)}`); Q.unshift(`${x.toFixed(1)} ${(y * 0.9 + h - (tri ? u * h * 0.5 : 0)).toFixed(1)}`); } return `M${P.join('L')}L${Q.join('L')}Z`; };
/** Garis bukit berkala dalam lebar W. */
const ridge = (s: number, y: number, am: number, sh = 0, rough = 5) => { const r = mulberry32(s), q = A(rough, (i) => [1 + i, r() * TAU, 1 / (1 + i * 0.8)]); let d = `M0 ${H}`; for (let x = 0; x <= W; x += 24) { let v = 0; for (const [k, p, a] of q) v += a * Math.sin((TAU * k * (x + sh)) / W + p); d += `L${x} ${(y - v * am).toFixed(1)}`; } return `${d}L${W} ${H}Z`; };

export const P0015BroadcastCrane: React.FC = () => {
  const t = useT();
  const a = (-22 + 13 * wave(t, 1)) * (Math.PI / 180), px = 560, py = 560, L = 900, B = 330, ex = px + Math.cos(a) * L, ey = py + Math.sin(a) * L, bx = px - Math.cos(a) * B, by = py - Math.sin(a) * B, nx = -Math.sin(a), ny = Math.cos(a), pan = 16 * wave(t, 1, 0.2), red = wave(t, 5) > 0 ? 1 : 0.25;
  const at = (u: number, o: number) => `${(bx + (ex - bx) * u + nx * o).toFixed(1)} ${(by + (ey - by) * u + ny * o).toFixed(1)}`;
  return (
    <AbsoluteFill style={{background: '#ffcf3a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <rect width={W} height={H} fill="#ffc933" /><circle cx={1180} cy={520} r={430} fill="#ffdb70" /><circle cx={1180} cy={520} r={300} fill="#ffe89f" />{A(3, (i) => { const u = fr(t * 2 + i / 3); return <circle key={i} cx={1180} cy={520} r={300 + 340 * u} fill="none" stroke="#fff6d8" strokeWidth={10 * (1 - u)} opacity={Math.sin(Math.PI * u) * 0.8} />; })}
        <path d={ridge(3, 800, 26)} fill="#1a6a68" />{A(22, (i) => <path key={i} d={`M${i * 92 - 20} 850V${700 - (i * 37) % 60}a34 44 0 0 1 68 0V850Z`} fill={i % 2 ? '#15585a' : '#1f7672'} />)}<path d="M0 840H1920V1080H0Z" fill="#2fa06c" /><path d="M0 940L1920 860V1080H0Z" fill="#45b97c" />{A(7, (i) => <path key={i} d={`M${900 + i * 160} 868L${760 + i * 230} 1080h110L${975 + i * 160} 864Z`} fill="#6bd196" opacity={0.5} />)}
        <ellipse cx={1500} cy={912} rx={250} ry={30} fill="#9be8ae" /><ellipse cx={1560} cy={908} rx={15} ry={5} fill="#0f2b46" /><rect x={1556} y={700} width={8} height={208} fill="#fff" /><path d={flagD(112, 64, t, 2, 10)} transform="translate(1564 702)" fill="#ff5a4a" /><circle cx={1420} cy={906} r={11} fill="#fff" />
        <g stroke="#0f2b46" strokeLinecap="round" fill="none"><path d="M560 560L400 1000M560 560L720 1000M560 560V1000" strokeWidth={26} /><path d="M470 810H650M432 915H688" strokeWidth={14} /></g><path d="M340 992H780V1026H340Z" fill="#0f2b46" /><path d="M340 992H780V1002H340Z" fill="#2d567d" />{[380, 740].map((x) => <g key={x}><circle cx={x} cy={1036} r={32} fill="#0f2b46" /><circle cx={x} cy={1036} r={14} fill="#ffc933" /></g>)}
        <path d={`M${at(0, -26)}L${at(1, -12)}L${at(1, 12)}L${at(0, 26)}Z`} fill="none" stroke="#0f2b46" strokeWidth={14} strokeLinejoin="round" />{A(22, (i) => <path key={i} d={`M${at(i / 22, i % 2 ? 24 - i * 0.5 : -24 + i * 0.5)}L${at((i + 1) / 22, i % 2 ? -24 + i * 0.5 : 24 - i * 0.5)}`} stroke="#0f2b46" strokeWidth={8} />)}<path d={`M${at(0.02, -62)}L${px} ${py - 130}L${at(0.97, -14)}`} stroke="#0f2b46" strokeWidth={5} fill="none" /><path d={`M${px} ${py - 130}V${py}`} stroke="#0f2b46" strokeWidth={16} />
        {[0, 1, 2].map((i) => <g key={i} transform={`translate(${bx + i * 46 * Math.cos(a)} ${by + i * 46 * Math.sin(a)}) rotate(${(a * 180) / Math.PI})`}><rect x={-18} y={-66} width={36} height={132} rx={6} fill={i % 2 ? '#2d567d' : '#0f2b46'} /><rect x={-18} y={-66} width={10} height={132} rx={5} fill="#5c86ad" /></g>)}
        <circle cx={px} cy={py} r={42} fill="#0f2b46" /><circle cx={px} cy={py} r={22} fill="#ff5a4a" /><circle cx={px} cy={py} r={8} fill="#fff" />
        <g transform={`translate(${ex} ${ey})`}><path d="M-16 -12H16V58H-16Z" fill="#0f2b46" /><path d="M-70 52H70V70H-70Z" fill="#0f2b46" /><g transform={`translate(0 130) rotate(${10 + pan})`}><path d="M-110 -58H84Q96 -58 96 -46V46Q96 58 84 58H-110Q-122 58 -122 46V-46Q-122 -58 -110 -58Z" fill="#2d567d" /><path d="M-122 10H96V46Q96 58 84 58H-110Q-122 58 -122 46Z" fill="#0f2b46" /><path d="M96 -34H150V34H96Z" fill="#0f2b46" /><path d="M150 -46H214V46H150Z" fill="#1b3f60" /><path d="M214 -58L240 -66V66L214 58Z" fill="#0f2b46" /><path d="M226 -52Q246 0 226 52Z" fill="#7be0ff" /><path d="M-90 -58V-86H30V-58" fill="none" stroke="#0f2b46" strokeWidth={14} /><path d="M-96 -36H-10V-4H-96Z" fill="#9be8ae" /><circle cx={60} cy={-28} r={13} fill="#ff3b30" opacity={red} /><circle cx={60} cy={-28} r={26} fill="#ff3b30" opacity={red * 0.3} /><path d="M240 -60L760 -230V230L240 60Z" fill="#fff" opacity={0.16} /></g></g>
      </svg>
    </AbsoluteFill>
  );
};
