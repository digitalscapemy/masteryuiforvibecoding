import {H, mulberry32, useT, W} from '../lib';

const S = (x: number) => { const v = Math.max(0, Math.min(1, x)); return v * v * (3 - 2 * v); };
const T = 206, NM = 14;
// gerakan lubang rawak (3x4) dari keadaan siap; dimainkan ke hadapan (kacau) kemudian terbalik (selesai)
const COLS = 4, ROWS = 4; const st0 = Array.from({length: COLS * ROWS}, (_, i) => i), HOLE = COLS * ROWS - 1;
const moves = (() => { const r = mulberry32(5), s = [...st0], out: {tile: number; from: number; to: number; state: number[]}[] = []; let h = HOLE, last = -1; for (let i = 0; i < NM; i++) { const x = h % COLS, y = Math.floor(h / COLS), o = [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]].filter(([a, b]) => a >= 0 && b >= 0 && a < COLS && b < ROWS).map(([a, b]) => b * COLS + a).filter((q) => q !== last); const n = o[Math.floor(r() * o.length)]; out.push({tile: s[n], from: n, to: h, state: [...s]}); s[h] = s[n]; s[n] = HOLE; last = h; h = n; } out.push({tile: -1, from: 0, to: 0, state: [...s]}); return out; })();
const Pic: React.FC = () => (
  <g><rect width={824} height={824} fill="#8fd3f2" /><circle cx={650} cy={170} r={84} fill="#ffd34a" /><path d="M60 150q20 -50 70 -30q40 -40 80 0q50 -10 50 34H60Z" fill="#fff" /><path d="M0 520Q240 420 460 510T824 480V824H0Z" fill="#7cc46a" /><path d="M0 660Q300 590 824 680V824H0Z" fill="#56a64c" />
    <path d="M170 610V730H222V620M300 620V742H352V620M470 620V730H520V610M560 600V742H612V590" fill="#fff" stroke="#2c2c34" strokeWidth={8} /><path d="M170 724h52v24h-52ZM300 736h52v22h-52ZM470 724h50v24h-50ZM560 736h52v22h-52Z" fill="#2c2c34" />
    <path d="M150 440C150 360 220 340 320 346H560C630 344 660 400 650 480C650 590 620 640 540 640H230C160 630 146 540 150 440Z" fill="#fff" stroke="#2c2c34" strokeWidth={8} /><path d="M200 366Q270 340 330 366Q340 460 260 470Q190 460 200 366ZM430 520Q500 480 560 540Q560 630 480 634Q410 620 430 520ZM470 350Q540 344 560 380Q540 420 490 410Z" fill="#2c2c34" /><path d="M152 440Q96 480 112 580" stroke="#2c2c34" strokeWidth={13} fill="none" strokeLinecap="round" /><path d="M112 570Q80 610 106 640Q136 620 124 574Z" fill="#2c2c34" />
    <path d="M330 640q40 40 80 0Z" fill="#ffb1b6" /><g><path d="M560 270Q520 220 548 190Q580 210 596 250ZM700 270Q740 220 712 190Q680 210 664 250Z" fill="#f4dfae" stroke="#2c2c34" strokeWidth={7} /><path d="M548 300Q478 280 470 330Q510 360 552 336ZM712 300Q782 280 790 330Q750 360 708 336Z" fill="#2c2c34" /><path d="M540 280Q630 220 720 280Q736 370 706 440Q630 490 554 440Q524 370 540 280Z" fill="#fff" stroke="#2c2c34" strokeWidth={8} /><path d="M540 280Q580 250 616 250Q610 350 560 360Q534 330 540 280Z" fill="#2c2c34" /><ellipse cx={630} cy={420} rx={78} ry={48} fill="#ffb1b6" stroke="#2c2c34" strokeWidth={7} /><circle cx={602} cy={416} r={9} fill="#c4636c" /><circle cx={658} cy={416} r={9} fill="#c4636c" /><circle cx={590} cy={330} r={13} fill="#fff" /><circle cx={592} cy={332} r={7} fill="#2c2c34" /><circle cx={672} cy={330} r={12} fill="#2c2c34" /></g>
    {[[80, 700], [420, 780], [700, 740], [250, 790]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}>{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 13} cy={Math.sin((a * Math.PI) / 180) * 13} r={9} fill={i % 2 ? '#fff' : '#ff8a8a'} />)}<circle r={8} fill="#ffd34a" /></g>)}</g>);
export const K336SlidingPuzzleCow: React.FC = () => {
  const t = useT(), u = (t + 0.94) % 1, hold = 0.1, half = (1 - hold * 2) / 2; // siap ditahan sekitar frame 0
  let f = u < half ? (u / half) * NM : u < half + hold * 0.6 ? NM : u < half * 2 + hold * 0.6 ? NM - ((u - half - hold * 0.6) / half) * NM : 0; f = Math.max(0, Math.min(NM, f));
  const k = Math.min(NM - 1, Math.floor(f)), q = S((f - k - 0.12) / 0.76), mv = moves[k];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="k336b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ef5b4b" /><stop offset="1" stopColor="#c93a33" /></linearGradient><linearGradient id="k336f" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#d9dee6" /></linearGradient>
        <g id="k336p"><Pic /></g>{st0.map((i) => <clipPath key={i} id={`k336c${i}`}><rect x={4} y={4} width={T - 8} height={T - 8} rx={16} /></clipPath>)}</defs>
      <rect width={W} height={H} fill="url(#k336b)" />{Array.from({length: 12}, (_, i) => <circle key={i} cx={(i * 367) % 900} cy={(i * 241) % 1080} r={60 + (i % 4) * 30} fill="#fff" opacity={0.045} />)}
      <g transform="translate(820 74) rotate(3 466 466)">
        <rect x={-54} y={-54} width={932} height={932} rx={64} fill="#6e1410" opacity={0.45} transform="translate(20 34)" /><rect x={-54} y={-54} width={932} height={932} rx={64} fill="#c3cad6" transform="translate(0 12)" /><rect x={-54} y={-54} width={932} height={932} rx={64} fill="url(#k336f)" /><rect x={-10} y={-10} width={844} height={844} rx={26} fill="#2a4c86" /><rect x={-10} y={-10} width={844} height={30} rx={15} fill="#12294f" opacity={0.6} />
        {mv.state.map((tile, pos) => { if (tile === HOLE) return null; let x = (pos % COLS) * T, y = Math.floor(pos / COLS) * T; if (tile === mv.tile) { x += ((mv.to % COLS) * T - x) * q; y += (Math.floor(mv.to / COLS) * T - y) * q; } return (
          <g key={tile} transform={`translate(${x} ${y})`}><rect x={5} y={9} width={T - 8} height={T - 8} rx={16} fill="#0c1d3a" opacity={0.6} /><g clipPath={`url(#k336c${tile})`}><use href="#k336p" transform={`translate(${-(tile % COLS) * T} ${-Math.floor(tile / COLS) * T})`} /></g><rect x={6} y={6} width={T - 12} height={T - 12} rx={15} fill="none" stroke="#fff" strokeOpacity={0.55} strokeWidth={4} /><path d={`M12 ${T - 14}Q12 ${T - 8} 22 ${T - 7}H${T - 20}Q${T - 8} ${T - 8} ${T - 7} ${T - 20}V22`} stroke="#0c1d3a" strokeOpacity={0.3} strokeWidth={4} fill="none" /></g>); })}
        <path d="M-30 300V20Q-26 -28 24 -32H300" stroke="#fff" strokeWidth={9} strokeOpacity={0.9} fill="none" strokeLinecap="round" />
      </g>
    </svg>
  );
};
