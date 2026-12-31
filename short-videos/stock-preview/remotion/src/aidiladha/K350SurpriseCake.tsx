import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const S = (x: number) => { const v = Math.max(0, Math.min(1, x)); return v * v * (3 - 2 * v); };
const r = mulberry32(50), cr = Array.from({length: 150}, () => [r(), r(), 2 + r() * 5, r()]), fr = Array.from({length: 26}, () => [r() * TAU, r(), r()]);
const SHEEP = 'M-120 24C-148 20 -146 -24 -118 -26C-122 -66 -74 -80 -56 -58C-36 -88 16 -86 28 -56C50 -78 92 -64 90 -32C98 -52 142 -54 148 -24C152 4 128 16 112 10C112 34 92 48 72 44V92H44V48H-34V92H-62V46C-88 54 -112 44 -120 24Z';
export const K350SurpriseCake: React.FC = () => {
  const t = useT(), o = S(0.5 + 0.62 * Math.cos(TAU * t)), CX = 1080, CY = 450, RX = 430, RY = 150, HT = 330;
  // potongan: sektor hadapan antara sudut a0..a1, ditarik ke kiri bawah
  const a0 = 0.62, a1 = 1.62, at = (a: number, k = 1): [number, number] => [Math.cos(a) * RX * k, Math.sin(a) * RY * k], p0 = at(a0), p1 = at(a1), mx = Math.cos((a0 + a1) / 2) - 1.25, dx = mx * 300 * o, dy = 74 * o;
  const arc = (a: number, b: number, k = 1, y = 0) => Array.from({length: 40}, (_, i) => { const q = a + ((b - a) * i) / 39, [x, yy] = at(q, k); return `${x.toFixed(1)} ${(yy + y).toFixed(1)}`; }).join('L');
  const wall = (a: number, b: number) => `M${arc(a, b)}L${arc(b, a, 1, HT)}Z`;
  const drip = (a: number, b: number) => { const n = Math.round(((b - a) / TAU) * 40); let d = `M${arc(a, b)}`; for (let i = n; i >= 0; i--) { const q = a + ((b - a) * i) / n, [x, y] = at(q, 1.004), l = 46 + 34 * Math.sin(i * 2.4 + a * 3) + 12 * wave(t, 1, i * 0.17); d += `L${x.toFixed(1)} ${(y + l).toFixed(1)}`; if (i > 0) { const q2 = a + ((b - a) * (i - 0.5)) / n, [x2, y2] = at(q2, 1.004); d += `Q${x2.toFixed(1)} ${(y2 + 16).toFixed(1)} `; const q3 = a + ((b - a) * (i - 1)) / n, [x3, y3] = at(q3, 1.004), l3 = 46 + 34 * Math.sin((i - 1) * 2.4 + a * 3) + 12 * wave(t, 1, (i - 1) * 0.17); d += `${x3.toFixed(1)} ${(y3 + l3).toFixed(1)}`; } } return d + 'Z'; };
  /** Muka potongan: dari pusat ke titik p; dilukis dalam ruang 430x330 kemudian dimiringkan. */
  const Face: React.FC<{p: [number, number]; id: string; flip?: boolean; sh: number}> = ({p, sh}) => <g transform={`matrix(${p[0] / 430} ${p[1] / 430} 0 1 0 0)`}><rect width={430} height={HT} fill="#f7dfa9" />{[0, 1, 2].map((i) => <rect key={i} y={i * 110 + (i ? -9 : 0)} width={430} height={i ? 18 : 20} fill="#fffaf0" />)}<rect x={408} width={22} height={HT} fill="#5a3020" /><rect width={430} height={20} fill="#5a3020" />{cr.slice(0, 80).map(([x, y, s, c], i) => <circle key={i} cx={x * 404} cy={24 + y * 300} r={s} fill={c > 0.5 ? '#e0b970' : '#fff1cb'} opacity={0.8} />)}<g transform="translate(206 176) scale(1.12)"><path d={SHEEP} fill="#5f9f6a" /><path d={SHEEP} fill="none" stroke="#4b8556" strokeWidth={4} /><path d="M-96 -6a14 14 0 1 1 18 13M-46 -36a14 14 0 1 1 18 13M4 -22a14 14 0 1 1 18 13M-30 14a14 14 0 1 1 18 13M42 2a12 12 0 1 1 16 11" stroke="#a8d6a0" strokeWidth={7} fill="none" strokeLinecap="round" /><circle cx={124} cy={-22} r={6} fill="#fffaf0" /></g><rect width={430} height={HT} fill="#3a1c0c" opacity={sh} /></g>;
  const berries = (inS: boolean) => Array.from({length: 14}, (_, i) => { const a = (i / 14) * TAU + 0.12, ins = a > a0 && a < a1; if (ins !== inS) return null; const [x, y] = at(a, 0.86); return <g key={i} transform={`translate(${x} ${y})`}><circle r={30} fill="#fffaf0" cy={-6} /><circle r={22} cy={-20} fill="#fff" /><g transform="translate(0 -44)"><circle r={19} fill={i % 2 ? '#7a2f52' : '#e8a23c'} /><circle cx={-6} cy={-7} r={5} fill="#fff" opacity={0.75} /></g></g>; });
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="k350b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dbe9cf" /><stop offset="1" stopColor="#b8d3ad" /></linearGradient><linearGradient id="k350w" gradientUnits="userSpaceOnUse" x1="-430" y1="0" x2="430" y2="0"><stop offset="0" stopColor="#e6cfa6" /><stop offset="0.3" stopColor="#fff9ec" /><stop offset="1" stopColor="#d9bd90" /></linearGradient><radialGradient id="k350c" cx="0.4" cy="0.35" r="0.8"><stop offset="0" stopColor="#8a5236" /><stop offset="1" stopColor="#4a2414" /></radialGradient><radialGradient id="k350s"><stop offset="0" stopColor="#39502f" stopOpacity="0.5" /><stop offset="1" stopColor="#39502f" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#k350b)" />{Array.from({length: 14}, (_, i) => <path key={i} d={`M${i * 150} 0V760`} stroke="#fff" strokeOpacity={0.28} strokeWidth={36} />)}
      <rect y={760} width={W} height={320} fill="#f3e6cf" /><rect y={760} width={W} height={10} fill="#fff" /><ellipse cx={CX + 20} cy={CY + HT + 74} rx={700} ry={130} fill="url(#k350s)" />
      <g transform={`translate(${CX} ${CY})`}>
        <ellipse cy={HT + 26} rx={600} ry={196} fill="#c7d6c0" /><ellipse cy={HT + 12} rx={600} ry={196} fill="#fbfff8" /><ellipse cy={HT + 12} rx={540} ry={170} fill="none" stroke="#8fb98a" strokeWidth={7} strokeDasharray="30 18" />
        <ellipse cy={HT + 14} rx={450} ry={160} fill="#5b7050" opacity={0.25} />
        {/* badan kek tanpa potongan */}
        <path d={wall(a1, a1 + TAU - (a1 - a0) > TAU ? TAU + a0 : TAU + a0)} fill="url(#k350w)" /><Face p={p1} id="a" sh={0.16} /><Face p={p0} id="b" sh={0.02} />
        <path d={wall(0, a0)} fill="url(#k350w)" /><path d={wall(a1, Math.PI)} fill="url(#k350w)" />
        <path d={`M0 0L${arc(a1, TAU + a0)}Z`} fill="url(#k350c)" /><path d={drip(0, a0)} fill="#5a3020" /><path d={drip(a1, Math.PI)} fill="#5a3020" /><path d={`M${at(3.4, 0.9)}Q${at(3.9, 1.02)} ${at(4.5, 0.93)}`} stroke="#c98a66" strokeOpacity={0.6} strokeWidth={12} fill="none" strokeLinecap="round" />
        {berries(false)}
        {/* potongan bergerak */}
        <g transform={`translate(${dx} ${dy})`}>
          <path d={`M0 ${HT}L${arc(a0, a1, 1, HT)}Z`} fill="#39502f" opacity={0.32 * o} transform="translate(-14 22)" />
          <path d={wall(a0, a1)} fill="url(#k350w)" /><path d={`M0 0L${arc(a0, a1)}Z`} fill="url(#k350c)" /><path d={drip(a0, a1)} fill="#5a3020" />{berries(true)}
        </g>
        <g transform={`translate(0 -20)`}><ellipse rx={92} ry={30} fill="#4a2414" opacity={0.5} />{fr.map(([a, k, s], i) => <path key={i} transform={`translate(${Math.cos(a) * k * 60} ${Math.sin(a) * k * 18}) rotate(${(a * 57) + wave(t, 1, s) * 6})`} d="M0 0Q20 -36 0 -76Q-20 -36 0 0Z" fill={i % 2 ? '#6fae6c' : '#4b8f55'} />)}<circle cx={-16} cy={-30} r={24} fill="#c9384a" /><circle cx={22} cy={-26} r={22} fill="#7a2f52" /><circle cx={4} cy={-58} r={22} fill="#e2604f" /></g>
      </g>
      {/* pisau kek */}
      <g transform={`translate(${330 + (1 - o) * 40} ${900}) rotate(-12)`}><path d="M-220 -14H40V20H-220Z" fill="#39502f" opacity={0.25} transform="translate(10 18)" /><path d="M40 -22L330 -18Q380 6 330 20L40 18Z" fill="#dfe7ea" /><path d="M40 -22L330 -18Q360 -4 352 2L40 -2Z" fill="#fff" /><rect x={-220} y={-20} width={264} height={38} rx={18} fill="#6fae6c" /><rect x={14} y={-22} width={30} height={42} fill="#d9a94a" /></g>
    </svg>
  );
};
