import {H, TAU, useT, W, wave} from '../lib';

const R = 66, TURN = 3, DIST = TAU * R * TURN, TILE = DIST / 3;
const Wheel: React.FC<{x: number; a: number; c: string}> = ({x, a, c}) => (
  <g transform={`translate(${x} 0) rotate(${a})`}><circle r={R} fill="#23424a" /><circle r={R - 11} fill={c} />{[0, 1, 2, 3].map((i) => <path key={i} transform={`rotate(${i * 90})`} d="M0 -10Q26 -30 0 -48Q-26 -30 0 -10Z" fill="#fff3d8" />)}<circle r={11} fill="#23424a" /></g>
);
export const K305PullAlongSheep: React.FC = () => {
  const t = useT(), a = t * TURN * 360, mv = (t * DIST) % DIST, bob = wave(t, 6) * 3, nod = wave(t, 3) * 5;
  const tiles = Array.from({length: 13}, (_, i) => i - 2);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <rect width={W} height={H} fill="#f4dfb8" />
      {/* kertas dinding: pan satu corak */}
      {Array.from({length: 15}, (_, i) => { const p = 188.5, x = i * p - p - t * p * 4 ; return Array.from({length: 4}, (_, j) => { const xx = ((x + 4000 * p) % (15 * p)) - p, yy = 150 + j * 170 + (i % 2) * 0; return <g key={`${i}-${j}`} transform={`translate(${xx} ${yy})`} opacity={0.55}><path d="M0 -58Q34 0 0 58Q-34 0 0 -58Z" fill={j % 2 ? '#e8c68c' : '#efcf9b'} /><path d="M0 -58V58" stroke="#f4dfb8" strokeWidth={4} /></g>; }); })}
      <rect y={742} width={W} height={26} fill="#fff6e3" /><rect y={768} width={W} height={10} fill="#c98a4a" />
      <rect y={778} width={W} height={302} fill="#2f7f80" />
      {[0, 1, 2].map((row) => tiles.map((i) => {
        const y0 = 778 + [0, 74, 172][row], y1 = 778 + [74, 172, 302][row], k0 = 1 + (y0 - 900) / 700, k1 = 1 + (y1 - 900) / 700, X = (v: number, k: number) => 960 + (v - 960) * k, x = i * TILE - (mv % TILE) + (row % 2) * TILE * 0.5;
        return <path key={`${row}${i}`} d={`M${X(x, k0)} ${y0}L${X(x + TILE / 2, k0)} ${y0}L${X(x + TILE / 2, k1)} ${y1}L${X(x, k1)} ${y1}Z`} fill="#3d9695" />;
      }))}
      {[0, 1, 2].map((row) => tiles.map((i) => { const y0 = 778 + [0, 74, 172][row], y1 = 778 + [74, 172, 302][row], ym = (y0 + y1) / 2, k = 1 + (ym - 900) / 700, x = 960 + (i * TILE - (mv % TILE) + TILE * (row % 2 ? 0.25 : 0.75) - 960) * k; return <ellipse key={`d${row}${i}`} cx={x} cy={ym} rx={30 * k} ry={11 * k} fill="#f0b24c" />; }))}
      <ellipse cx={1000} cy={908} rx={400} ry={24} fill="#0f3e42" opacity={0.45} />
      {/* tali ditarik ke luar bingkai kanan */}
      <path d={`M1316 792Q1560 ${880 + wave(t, 3) * 14} 1700 ${742 + wave(t, 3, 0.1) * 12}T1960 ${430 + wave(t, 3, 0.2) * 10}`} stroke="#c9452f" strokeWidth={9} fill="none" strokeLinecap="round" />
      <g transform={`translate(985 ${838 + bob * 0.4})`}>
        <rect x={-322} y={-66} width={654} height={44} rx={20} fill="#c9452f" /><rect x={-322} y={-66} width={654} height={14} rx={7} fill="#e96a48" /><circle cx={330} cy={-46} r={12} fill="#f0b24c" />
        <g transform={`translate(0 ${bob})`}>
          {[-190, -110, 90, 170].map((x, i) => <path key={x} d={`M${x} -210H${x + 40}L${x + 32} -60H${x + 8}Z`} fill={i % 2 ? '#23424a' : '#1a343b'} />)}
          <path d="M-282 -300C-300 -420 -190 -470 -40 -466C120 -470 232 -440 226 -310C222 -200 150 -166 -30 -168C-190 -166 -270 -196 -282 -300Z" fill="#fff6e3" />
          <path d="M-282 -300C-280 -196 -190 -166 -30 -168C150 -166 222 -200 226 -310C180 -230 60 -216 -40 -216C-170 -216 -250 -240 -282 -300Z" fill="#e5cfa6" />
          {Array.from({length: 21}, (_, i) => { const r = Math.floor(i / 7), x = -210 + (i % 7) * 62 + (r % 2) * 30, y = -406 + r * 62; return <path key={i} d={`M${x - 20} ${y}a20 20 0 1 1 26 18a11 11 0 1 1 2 -20`} stroke={i % 3 ? '#e2a24b' : '#3d9695'} strokeWidth={7} fill="none" strokeLinecap="round" />; })}
          <g transform={`rotate(${wave(t, 6, 0.2) * 9} -276 -330)`}><path d="M-276 -350Q-350 -370 -356 -300Q-320 -280 -276 -310Z" fill="#fff6e3" /></g>
          <g transform={`rotate(${nod} 200 -380)`}>
            <path d="M196 -472C250 -520 340 -500 372 -430C400 -370 392 -300 340 -296C280 -292 216 -330 190 -390Z" fill="#23424a" /><path d="M356 -330Q376 -336 384 -354" stroke="#f0b24c" strokeWidth={6} fill="none" strokeLinecap="round" />
            <circle cx={306} cy={-424} r={15} fill="#fff6e3" /><circle cx={310} cy={-422} r={8} fill="#1a1a1a" />
            <path d="M172 -500C196 -548 280 -550 300 -500C280 -470 200 -462 172 -500Z" fill="#fff6e3" /><path d="M214 -440Q150 -420 140 -350Q190 -344 236 -404Z" fill="#e96a48" transform={`rotate(${wave(t, 3, 0.2) * 12} 214 -430)`} />
          </g>
          <path d="M150 -300Q196 -270 236 -314" stroke="#c9452f" strokeWidth={16} fill="none" strokeLinecap="round" /><circle cx={200} cy={-270 + wave(t, 6, 0.3) * 3} r={20} fill="#f0b24c" />
        </g>
        <Wheel x={-220} a={a} c="#f0b24c" /><Wheel x={220} a={a} c="#f0b24c" />
      </g>
    </svg>
  );
};
