import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Rak makanan komuniti: barang muncul di setiap petak satu demi satu, kemudian diambil semula. */
const back = (x: number) => { const c = Math.max(0, Math.min(1, x)), s = 1.7, q = c - 1; return c <= 0 ? 0 : 1 + (s + 1) * q * q * q + s * q * q; };
const inn = (x: number) => { const c = Math.max(0, Math.min(1, x)); return c * c * (3 - 2 * c); };
const O = '#26324f';
const st = {stroke: O, strokeWidth: 6, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const heart = (s: number) => `M0 ${s * 0.9}C${-s * 1.5} ${-s * 0.1} ${-s * 0.9} ${-s * 1.1} 0 ${-s * 0.35}C${s * 0.9} ${-s * 1.1} ${s * 1.5} ${-s * 0.1} 0 ${s * 0.9}Z`;
// setiap barang berdiri di y=0
const ITEMS: React.FC[] = [
  () => <g {...st}><path d="M-46 0V-112Q-46 -124 -34 -124H34Q46 -124 46 -112V0Z" fill="#ef6f5e" /><path d="M-46 -84H46V-32H-46Z" fill="#fff4dc" /><path d={heart(17)} transform="translate(0 -56)" fill="#ef6f5e" stroke="none" /><ellipse cy={-122} rx={42} ry={10} fill="#d7dee8" /></g>,
  () => <g {...st}><path d="M-58 0C-70 -50 -60 -84 -34 -104H34C60 -84 70 -50 58 0Z" fill="#fff4dc" /><path d="M-34 -104C-50 -124 -40 -140 -24 -132C-10 -146 10 -146 24 -132C40 -140 50 -124 34 -104Z" fill="#fff4dc" /><path d="M-36 -104H36" stroke="#ef6f5e" strokeWidth={12} /><path d="M0 -76V-26M-16 -62Q0 -58 0 -46M16 -62Q0 -58 0 -46M-16 -42Q0 -38 0 -26M16 -42Q0 -38 0 -26" fill="none" stroke="#d99a2b" /></g>,
  () => <g {...st}><path d="M-34 0V-96L-22 -124V-146H22V-124L34 -96V0Z" fill="#ffd25e" /><path d="M-22 -146H22V-164H-22Z" fill="#3fae8f" /><path d="M-34 -78H34V-26H-34Z" fill="#fff" /><path d="M-12 -40C-14 -58 2 -64 14 -66C14 -52 6 -40 -12 -40Z" fill="#3fae8f" strokeWidth={4} /></g>,
  () => <g {...st}><path d="M-74 0C-84 -36 -72 -74 -34 -78H34C72 -74 84 -36 74 0Z" fill="#e59a4a" /><path d="M-38 -66L-20 -40M-8 -70L8 -42M22 -70L36 -44" stroke="#fff0c8" strokeWidth={9} /></g>,
  () => <g {...st}><path d="M-44 0V-108H44V0Z" fill="#7cc7e8" /><path d="M-44 -108L-20 -142H20L44 -108Z" fill="#a9ddf2" /><path d="M-20 -142V-156H20V-142" fill="#fff" /><path d="M0 -84C-22 -54 -20 -30 0 -28C20 -30 22 -54 0 -84Z" fill="#fff" /></g>,
  () => <g {...st}><circle cx={-32} cy={-32} r={31} fill="#ef6f5e" /><circle cx={34} cy={-32} r={31} fill="#ffb03b" /><circle cx={0} cy={-80} r={31} fill="#8ccf6a" /><path d="M0 -110Q4 -124 16 -126M-32 -62Q-30 -72 -22 -74" fill="none" /></g>,
  () => <g {...st}><path d="M-50 0L-42 -92H42L50 0Z" fill="#f7e8c4" /><ellipse cy={-92} rx={42} ry={13} fill="#7a3f22" />{[-24, 0, 24].map((x, i) => <ellipse key={x} cx={x} cy={-98 - (i % 2) * 8} rx={17} ry={11} fill="#8e4c28" />)}<path d="M-30 -46H30" stroke="#d99a2b" strokeWidth={10} /></g>,
  () => <g {...st}><rect x={-60} y={-82} width={120} height={82} rx={10} fill="#b28ae0" /><path d="M-60 -52H60" /><circle cx={0} cy={-52} r={13} fill="#ffd25e" /><path d="M-22 -82V-100H22V-82" fill="none" /></g>,
  () => <g {...st}><path d="M-40 0V-100Q-40 -110 -30 -110H30Q40 -110 40 -100V0Z" fill="#ffe08a" opacity={1} /><path d="M-40 -66Q-20 -78 0 -66T40 -66V0H-40Z" fill="#f0a32c" /><rect x={-44} y={-132} width={88} height={24} rx={6} fill="#ef6f5e" /></g>,
];
const CW = 214, CH = 208, CX = 1010, CY = 206;
export const M411SedekahPantry: React.FC = () => {
  const t = useT(), ord = [4, 0, 8, 2, 6, 1, 5, 3, 7];
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#ffd25e" />
        <path d="M0 0H760C880 260 640 470 780 700C860 850 800 960 860 1080H0Z" fill="#ffdc7d" />
        {Array.from({length: 7}, (_, i) => Array.from({length: 12}, (_, j) => <circle key={`${i}${j}`} cx={80 + j * 165 + (i % 2) * 82} cy={50 + i * 130 + 0} r={9} fill="#f7bd38" />))}
        <rect y={915} width={W} height={165} fill="#57c3a4" /><path d={`M0 915H${W}`} stroke={O} strokeWidth={7} /><path d={Array.from({length: 13}, (_, i) => `M${i * 160 + 40} 960h70`).join('')} stroke="#3fa587" strokeWidth={12} strokeLinecap="round" />
        {/* pokok pasu */}
        <g transform="translate(850 915)" {...st}>{[-46, -18, 14, 44].map((a, i) => <path key={a} d="M0 -80C-40 -140 -34 -210 0 -240C34 -210 40 -140 0 -80Z" fill={i % 2 ? '#3fae8f' : '#2f8f7a'} transform={`rotate(${a + wave(t, 1, i * 0.12) * 4} 0 -80)`} />)}<path d="M-52 -84H52L38 0H-38Z" fill="#ef6f5e" /></g>
        {/* kabinet */}
        <g {...st}>
          <path d={`M${CX + 40} 915V${CY + 700}M${CX + 3 * CW} 915V${CY + 700}`} strokeWidth={24} stroke={O} />
          <path d={`M${CX - 70} ${CY - 20}L${CX + 1.5 * CW + 20} ${CY - 156}L${CX + 3 * CW + 110} ${CY - 20}Z`} fill="#ef6f5e" />
          <g transform={`translate(${CX + 1.5 * CW + 20} ${CY - 66}) scale(${1 + 0.13 * wave(t, 5)})`}><path d={heart(34)} fill="#fff4dc" /></g>
          <rect x={CX - 30} y={CY - 24} width={3 * CW + 100} height={3 * CH + 88} rx={16} fill="#fff4dc" />
          <rect x={CX} y={CY + 4} width={3 * CW + 40} height={3 * CH + 34} fill="#2f7f86" />
        </g>
        {ITEMS.map((It, i) => {
          const c = i % 3, r = Math.floor(i / 3), k = ord.indexOf(i), p = (((t + 0.36 - k * 0.055) % 1) + 1) % 1, a = back(p / 0.055), b = 1 - inn((p - 0.52) / 0.035), s = p < 0.3 ? a : b, x = CX + 20 + c * CW + CW / 2, y = CY + 4 + (r + 1) * CH;
          const ring = Math.max(0, Math.min(1, (p - 0.015) / 0.09));
          return (
            <g key={i}>
              <rect x={CX + 14 + c * CW + 6} y={CY + 18 + r * CH} width={CW - 12} height={CH - 22} rx={12} fill={['#3b969b', '#45a5a6'][(i + r) % 2]} />
              {ring > 0 && ring < 1 && Array.from({length: 10}, (_, q) => { const an = (q * TAU) / 10, d0 = 60 + ring * 34, d1 = d0 + 20 * (1 - ring); return <path key={q} d={`M${x + Math.cos(an) * d0} ${y - 68 + Math.sin(an) * d0 * 0.9}L${x + Math.cos(an) * d1} ${y - 68 + Math.sin(an) * d1 * 0.9}`} stroke="#ffd25e" strokeWidth={8} strokeLinecap="round" />; })}
              {s > 0.01 && <g transform={`translate(${x} ${y}) scale(${s}) rotate(${(1 - Math.min(1, s)) * -14 + wave(t, 2, i * 0.13) * 1.6})`}><It /></g>}
            </g>
          );
        })}
        {[1, 2, 3].map((r) => <rect key={r} x={CX} y={CY + 2 + r * CH} width={3 * CW + 40} height={18} fill="#ffb03b" {...st} strokeWidth={5} />)}
        {/* pintu kaca terbuka */}
        <g {...st}><path d={`M${CX + 3 * CW + 70} ${CY - 20}L${CX + 3 * CW + 196} ${CY + 26}V${CY + 3 * CH + 104}L${CX + 3 * CW + 70} ${CY + 3 * CH + 62}Z`} fill="#fff4dc" /><path d={`M${CX + 3 * CW + 90} ${CY + 16}L${CX + 3 * CW + 178} ${CY + 48}V${CY + 3 * CH + 74}L${CX + 3 * CW + 90} ${CY + 3 * CH + 42}Z`} fill="#bfe9f2" /><path d={`M${CX + 3 * CW + 108} ${CY + 210}L${CX + 3 * CW + 160} ${CY + 130}M${CX + 3 * CW + 108} ${CY + 280}L${CX + 3 * CW + 160} ${CY + 200}`} stroke="#fff" strokeWidth={12} /></g>
      </svg>
    </AbsoluteFill>
  );
};
