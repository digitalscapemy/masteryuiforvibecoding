import {H, TAU, useT, W, wave} from '../lib';

// sprit anak kambing 16x13: # gelap, o sederhana
const BODY = ['....###.###.........', '..##...#...##.......', '.#...........#.##...', '#..##.........####..', '#........##...#e###.', '#.............#####.', '.#...##.....#.####..', '.#...........#..##..', '..##.......##.......', '....#######.........'];
const HEART = ['.##.##.', '#######', '#######', '.#####.', '..###..', '...#...'], GRASS = ['..#..#..#.', '#.#.#.#.#.', '.#######.#', '.########.'];
const cols = 40, rows = 30, P = 14;
const draw = (m: string[], x: number, y: number, eyes = true) => { let d = ''; m.forEach((l, j) => [...l].forEach((c, i) => { if (c === '.' || (c === 'e' && eyes)) return; const X = x + i, Y = y + j; if (X >= 0 && X < cols && Y >= 0 && Y < rows) d += `M${X * P} ${Y * P}h${P - 1.6}v${P - 1.6}h${-P + 1.6}Z`; })); return d; };
export const K349VirtualPetLamb: React.FC = () => {
  const t = useT(), st = Math.floor(t * 40 + 1e-6) % 40; // 4 fps gaya retro
  // 0-13 jalan ke rumput, 14-25 makan, 26-33 lompat gembira, 34-39 kembali
  const x = st < 14 ? 1 + Math.floor(st * 0.54) : st < 34 ? 8 : 8 - Math.floor((st - 33) * 1.05), y = 13 + (st < 14 ? st % 2 : st < 26 ? (st % 2 ? 1 : 0) : st < 34 ? (st % 2 ? -5 : 0) : st % 2), eat = st < 14 ? 0 : st < 26 ? Math.floor((st - 14) / 3) : st < 34 ? 4 : 0, grass = GRASS.slice(0).map((l, j) => (j < eat ? '.'.repeat(10) : l)), leg = st % 2 ? ['...##...##..', '..##.....##.'] : ['....##.##...', '....##.##...'];
  const eyes = !(st === 7 || st === 20 || st === 36);
  const btn = [st % 8 < 2, st % 8 === 4, st % 8 === 6], bob = wave(t, 2) * 10;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="k349e" cx="0.36" cy="0.25" r="0.95"><stop offset="0" stopColor="#d9a8ff" /><stop offset="0.5" stopColor="#9a55f0" /><stop offset="1" stopColor="#4c1fa8" /></radialGradient><linearGradient id="k349l" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#cfe89a" /><stop offset="1" stopColor="#a5c96a" /></linearGradient><radialGradient id="k349s"><stop offset="0" stopColor="#7a2a10" stopOpacity="0.5" /><stop offset="1" stopColor="#7a2a10" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="#ff9d5c" /><g opacity={0.5}>{Array.from({length: 9}, (_, j) => Array.from({length: 16}, (_, i) => (i + j) % 2 ? <rect key={`${i}${j}`} x={((i * 140 + t * 280) % 2240) - 140} y={j * 130} width={34} height={34} fill="#ffb888" /> : <path key={`${i}${j}`} d={`M${((i * 140 + t * 280) % 2240) - 140} ${j * 130 + 12}h12v-12h12v12h12v12h-12v12h-12v-12h-12Z`} fill="#ffb888" />))}</g>
      <ellipse cx={1240} cy={1010} rx={420} ry={44} fill="url(#k349s)" />
      <g transform={`translate(1240 ${530 + bob}) rotate(${wave(t, 1) * 2})`}>
        {/* rantai kunci */}
        <path d="M0 -470Q-60 -520 -10 -560Q50 -590 60 -640" stroke="#c9ced8" strokeWidth={16} fill="none" strokeDasharray="22 12" strokeLinecap="round" /><circle cy={-462} r={28} fill="none" stroke="#e4e8ef" strokeWidth={13} />
        <path d="M0 -450C250 -450 396 -170 396 60C396 310 226 440 0 440C-226 440 -396 310 -396 60C-396 -170 -250 -450 0 -450Z" fill="url(#k349e)" /><path d="M-300 -90C-260 -260 -150 -380 -40 -400" stroke="#fff" strokeOpacity={0.6} strokeWidth={26} fill="none" strokeLinecap="round" />
        <path d="M-330 -210L330 -210Q366 -180 366 60Q366 170 330 230H-330Q-366 170 -366 60Q-366 -180 -330 -210Z" fill="#ffd84f" /><path d="M-330 -210L330 -210Q366 -180 366 60Q366 170 330 230H-330Q-366 170 -366 60Q-366 -180 -330 -210Z" fill="none" stroke="#e8a81e" strokeWidth={8} />
        <rect x={-308} y={-228 + 24} width={616} height={424} rx={24} fill="#2a1a4e" /><rect x={-296} y={-216 + 24} width={592} height={404} rx={16} fill="url(#k349l)" />
        <g transform="translate(-280 -200)">
          {Array.from({length: rows}, (_, j) => <path key={j} d={`M0 ${j * P + P - 1}H${cols * P}`} stroke="#8fb356" strokeOpacity={0.35} strokeWidth={1.4} />)}{Array.from({length: cols}, (_, i) => <path key={i} d={`M${i * P + P - 1} 0V${rows * P - 24}`} stroke="#8fb356" strokeOpacity={0.35} strokeWidth={1.4} />)}
          {[0, 1, 2].map((k) => <path key={k} d={draw(HEART, 2 + k * 9, 1)} fill="#26401c" opacity={k <= (st < 14 ? 0 : st < 26 ? 1 : 2) ? 0.95 : 0.18} />)}<path d={draw(['.###.', '#...#', '#.#.#', '#...#', '.###.'], 33, 1)} fill="#26401c" opacity={st % 4 < 2 ? 0.9 : 0.25} />
          <g transform="translate(4 5)" opacity={0.18}><path d={draw(BODY, x, y, eyes)} fill="#26401c" /></g><path d={draw(BODY, x, y, eyes)} fill="#26401c" /><path d={draw(leg, x, y + 10)} fill="#26401c" /><path d={draw(grass, 28, 21)} fill="#26401c" />{st >= 14 && st < 26 && st % 2 === 0 && <path d={draw(['#..#', '.#..'], x + 19, y + 6)} fill="#26401c" />}{st >= 26 && st < 34 && <path d={draw(HEART.map((l) => l), 30, 9 + (st % 2))} fill="#26401c" />}
          <path d={draw(['#'.repeat(38)], 1, 25)} fill="#26401c" />
        </g><path d="M-280 170L-150 -190H-60L-190 180H-280Z" fill="#fff" opacity={0.2} />
        {[-150, 0, 150].map((bx, i) => <g key={bx} transform={`translate(${bx} ${318 - Math.abs(bx) * 0.12})`}><circle cy={10} r={42} fill="#3a1488" /><circle cy={btn[i] ? 7 : 0} r={39} fill={['#ff6f91', '#ffd84f', '#4fd6c0'][i]} /><path d={`M-20 ${btn[i] ? -7 : -14}Q-12 ${btn[i] ? -20 : -27} 2 ${btn[i] ? -21 : -28}`} stroke="#fff" strokeOpacity={0.8} strokeWidth={8} fill="none" strokeLinecap="round" /></g>)}
      </g><circle r={TAU} cx={-30} cy={-30} />
    </svg>
  );
};
