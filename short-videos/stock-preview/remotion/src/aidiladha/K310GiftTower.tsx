import {H, TAU, useT, W, wave} from '../lib';

const B = [
  {w: 470, h: 210, c: '#2456c7', d: '#173c93', r: '#ffd34e', p: 0}, {w: 390, h: 170, c: '#ff6f91', d: '#d6456b', r: '#fff', p: 1}, {w: 330, h: 150, c: '#ffc23d', d: '#e09a16', r: '#ef4e3a', p: 2}, {w: 250, h: 128, c: '#19b59a', d: '#0f8a75', r: '#fff4dc', p: 3}, {w: 180, h: 104, c: '#ef4e3a', d: '#bd3222', r: '#ffd34e', p: 4}];
const Pat: React.FC<{i: number; w: number; h: number}> = ({i, w, h}) => {
  const e: React.ReactNode[] = [];
  if (i === 0) for (let x = 20; x < w; x += 58) for (let y = 20; y < h; y += 56) e.push(<path key={`${x}${y}`} transform={`translate(${x} ${y})`} d="M0 -14L5 -5L14 0L5 5L0 14L-5 5L-14 0L-5 -5Z" fill="#7fa4ff" />);
  if (i === 1) for (let x = -h; x < w; x += 44) e.push(<path key={x} d={`M${x} ${h}L${x + h} 0h20L${x + 20} ${h}Z`} fill="#ffa1b8" />);
  if (i === 2) for (let x = 24; x < w; x += 46) for (let y = 22; y < h; y += 44) e.push(<circle key={`${x}${y}`} cx={x + ((y / 44) | 0) % 2 * 20} cy={y} r={9} fill="#fff" />);
  if (i === 3) for (let y = 14; y < h; y += 30) e.push(<path key={y} d={'M0 ' + y + Array.from({length: Math.ceil(w / 40)}, (_, k) => `q10 -18 20 0t20 0`).join('')} stroke="#7fe0cf" strokeWidth={6} fill="none" />);
  if (i === 4) for (let x = 0; x < w; x += 36) for (let y = 0; y < h; y += 36) if ((x / 36 + y / 36) % 2 === 0) e.push(<rect key={`${x}${y}`} x={x} y={y} width={36} height={36} fill="#ff7d6b" />);
  return <>{e}</>;
};
export const K310GiftTower: React.FC = () => {
  const t = useT(), th = (i: number) => wave(t, 1, -i * 0.035) * (1.4 + i * 1.15) + wave(t, 3, -i * 0.05) * 0.5 * i;
  let node: React.ReactNode = null;
  const hop = Math.max(0, wave(t, 2, 0.1)) * 26, sq = 1 - Math.max(0, wave(t, 2, 0.6)) * 0.07;
  const lamb = (
    <g transform={`translate(0 ${-hop}) scale(${2 - sq} ${sq})`}>
      <path d="M-46 0V-46M-22 0V-44M22 0V-44M46 0V-46" stroke="#2b2440" strokeWidth={14} strokeLinecap="round" />
      {Array.from({length: 11}, (_, i) => { const a = (i / 11) * TAU; return <circle key={i} cx={Math.cos(a) * 58} cy={-84 + Math.sin(a) * 34} r={30} fill="#fff" />; })}<ellipse cy={-84} rx={60} ry={40} fill="#fff" />
      <g transform={`translate(72 -122) rotate(${wave(t, 2) * 8})`}><path d="M-22 -10Q-64 -14 -66 16Q-38 22 -16 6Z" fill="#2b2440" /><ellipse rx={34} ry={40} fill="#2b2440" /><circle cx={12} cy={-8} r={7} fill="#fff" /><circle cx={-6} cy={-36} r={17} fill="#fff" /><circle cx={14} cy={-38} r={15} fill="#fff" /><path d="M10 14q10 8 18 -2" stroke="#ff9db2" strokeWidth={5} fill="none" strokeLinecap="round" /></g>
      <circle cx={-88} cy={-94} r={17} fill="#fff" />
    </g>);
  for (let i = B.length - 1; i >= 0; i--) {
    const b = B[i], child = i === B.length - 1 ? lamb : node, bw = b.w, bh = b.h;
    node = (
      <g key={i} transform={`rotate(${th(i) - (i ? th(i - 1) : 0)})`}>
        <g transform={`translate(${-bw / 2} ${-bh})`}><clipPath id={`k310${i}`}><rect width={bw} height={bh} rx={6} /></clipPath>
          <g clipPath={`url(#k310${i})`}><rect width={bw} height={bh} fill={b.c} /><Pat i={b.p} w={bw} h={bh} /><rect x={bw * 0.74} width={bw * 0.26} height={bh} fill={b.d} opacity={0.35} /><rect width={bw} height={44} fill={b.d} opacity={0.28} /><rect x={bw * 0.42} width={bw * 0.13} height={bh} fill={b.r} /></g>
          <rect x={-12} y={-4} width={bw + 24} height={40} rx={7} fill={b.c} /><rect x={-12} y={26} width={bw + 24} height={10} rx={4} fill={b.d} /><rect x={bw * 0.42} y={-4} width={bw * 0.13} height={40} fill={b.r} />
        </g>
        <g transform={`translate(${(i % 2 ? 1 : -1) * 0} ${-bh - 4})`}>{child}</g>
      </g>);
  }
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <rect width={W} height={H} fill="#ffe1e8" /><circle cx={1330} cy={540} r={520} fill="#ffc7d5" /><circle cx={1330} cy={540} r={390} fill="#ffb3c7" />
      {Array.from({length: 18}, (_, i) => { const a = (i / 18) * 360 + t * 20; return <path key={i} transform={`translate(1330 540) rotate(${a})`} d="M-10 -560L0 -800L10 -560Z" fill="#ffd0dc" />; })}
      <path d="M0 960H1920V1080H0Z" fill="#7a3df0" /><path d="M0 960H1920V976H0Z" fill="#a273ff" />
      {[[180, 960, 170, '#19b59a'], [420, 960, 110, '#ffc23d'], [1790, 960, 150, '#ef4e3a']].map(([x, y, r, c], i) => <path key={i} d={`M${(x as number) - (r as number)} ${y}a${r} ${r} 0 0 1 ${(r as number) * 2} 0Z`} fill={c as string} />)}
      <path d="M100 960a80 80 0 0 1 160 0" fill="none" stroke="#fff" strokeWidth={14} opacity={0.6} />
      {Array.from({length: 26}, (_, i) => { const p = (t + i / 26) % 1, x = (i * 397) % 1920, k = Math.sin(p * Math.PI); return <rect key={i} x={-9} y={-5} width={18} height={11} fill={['#2456c7', '#ffc23d', '#19b59a', '#ef4e3a', '#fff'][i % 5]} transform={`translate(${x + wave(t, 2, i * 0.13) * 24} ${-20 + p * 970}) rotate(${p * 720 + i * 40}) scale(${Math.min(1, k * 5)})`} />; })}
      <ellipse cx={1330} cy={968} rx={262} ry={18} fill="#4a1fa8" opacity={0.6} />
      <g transform="translate(1330 962) scale(0.84)">{node}</g>
    </svg>
  );
};
