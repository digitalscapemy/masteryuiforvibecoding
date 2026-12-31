import {H, TAU, useT, W, wave} from '../lib';

const N = 10, PW = 236;
/** Separuh panel: biri-biri kertas dengan kaki dan muka bersambung ke jiran (koordinat x 0..PW). */
const SHAPE = 'M0 150H26C30 116 62 104 84 116C96 90 140 88 154 112C170 100 194 110 196 128H236V172H214C214 196 196 206 182 204V276H236V300H150V210H96V300H0V276H62V204C40 204 26 190 26 172H0Z';
export const K335PaperChainSheep: React.FC = () => {
  const t = useT(), open = 0.5 + 0.5 * Math.cos(TAU * t), a = 1.28 - open * 1.02, pw = PW * Math.cos(a), dz = Math.sin(a), X0 = 960 - (pw * N) / 2;
  const cols = ['#ffffff', '#f3efe4'];
  const chain = (sh: boolean) => Array.from({length: N}, (_, i) => {
    const s = i % 2 ? -1 : 1, x = X0 + i * pw, sk = s * dz * 0.24, wv = wave(t, 2, i * 0.07) * 5, y = 330 + (i % 2 ? dz * 0.24 * PW : 0) + wv, sx = Math.cos(a);
    // panel bersilih lipat; jiran dicermin supaya garis lipat bertemu
    const m = i % 2 ? `matrix(${-sx} ${-sk} 0 1 ${x + pw} ${y + sk * PW - 0})` : `matrix(${sx} ${sk} 0 1 ${x} ${y})`;
    void m;
    const yl = 330 + (i % 2 ? dz * 56 : 0) + wave(t, 2, i * 0.07) * 6, yr = 330 + (i % 2 ? 0 : dz * 56) + wave(t, 2, (i + 1) * 0.07) * 6;
    const mm = i % 2 ? `matrix(${-sx} ${(yl - yr) / PW} 0 1 ${x + pw} ${yr})` : `matrix(${sx} ${(yr - yl) / PW} 0 1 ${x} ${yl})`;
    return sh ? <path key={i} d={SHAPE} transform={`translate(${34 + dz * 26} ${44 + dz * 30}) ${mm}`} fill="#a86a00" opacity={0.2} /> : (
      <g key={i} transform={mm}><path d={SHAPE} fill={cols[i % 2]} /><path d={SHAPE} fill={i % 2 ? '#8a7a5a' : '#fff'} opacity={i % 2 ? 0.05 + dz * 0.2 : 0} />
        <path d="M58 150a15 15 0 1 1 18 14M104 134a15 15 0 1 1 18 14M88 182a13 13 0 1 1 16 12M146 160a15 15 0 1 1 18 14" stroke="#e0b23e" strokeWidth={6} fill="none" strokeLinecap="round" />
        <path d="M208 98l7 -14l7 14l14 7l-14 7l-7 14l-7 -14l-14 -7Z" fill={cols[i % 2]} opacity={0} />
      </g>);
  });
  // kepala besar di setiap lipatan genap: muka sama kedua belah
  const heads = Array.from({length: N / 2 + 1}, (_, k) => { const i = k * 2, x = X0 + i * pw, y = 330 + 162 + wave(t, 2, i * 0.07) * 6, w = 0.35 + 0.65 * Math.cos(a); return <g key={k} transform={`translate(${x} ${y}) scale(${w} 1)`}><ellipse cx={10} cy={14} rx={46} ry={56} fill="#a86a00" opacity={0.22} /><path d="M-36 -20Q-84 -28 -84 8Q-56 20 -34 4ZM36 -20Q84 -28 84 8Q56 20 34 4Z" fill="#d9574a" /><ellipse rx={44} ry={54} fill="#ee6f5e" /><path d="M-40 -24C-40 -62 40 -62 40 -24Q20 -8 0 -22Q-20 -8 -40 -24Z" fill="#fff" /><circle cx={-15} cy={0} r={6} fill="#3a1a14" /><circle cx={15} cy={0} r={6} fill="#3a1a14" /><path d="M-8 22Q0 30 8 22" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" /></g>; });
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="k335b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffd552" /><stop offset="1" stopColor="#f5b02a" /></linearGradient><pattern id="k335p" width={9} height={9} patternUnits="userSpaceOnUse"><path d="M1 2h3M5 7h3" stroke="#fff" strokeOpacity={0.14} strokeWidth={1.6} /></pattern></defs>
      <rect width={W} height={H} fill="url(#k335b)" /><rect width={W} height={H} fill="url(#k335p)" /><path d="M0 0H1150L520 1080H0Z" fill="#fff" opacity={0.12} />
      <path d={`M0 208Q${X0 * 0.6} 190 ${X0} ${476}M1920 208Q${1920 - X0 * 0.6} 190 ${1920 - X0} ${476}`} stroke="none" fill="none" />
      <g transform="translate(0 -40)">{chain(true)}{chain(false)}{heads}</g>
      {/* gunting dan sisa kertas */}
      <g transform={`translate(1640 900) rotate(-18)`}><g opacity={0.2} transform="translate(12 20)"><circle cx={70} cy={-44} r={46} fill="none" stroke="#7a4a00" strokeWidth={22} /><circle cx={70} cy={44} r={46} fill="none" stroke="#7a4a00" strokeWidth={22} /></g>{[-1, 1].map((s) => <g key={s} transform={`rotate(${s * (8 + 7 * wave(t, 3))})`}><path d={`M30 ${s * 26}L-20 ${s * 6}L-260 ${-s * 10}L-20 ${-s * 14}L40 ${s * 6}Z`} fill={s > 0 ? '#dfe5e8' : '#b7c1c6'} /><circle cx={70} cy={s * 44} r={46} fill="none" stroke="#2f8f9a" strokeWidth={22} /></g>)}<circle r={9} fill="#6b767b" /></g>
      {[[200, 930, 20], [420, 990, -30], [300, 1010, 60], [980, 990, 10]].map(([x, y, q], i) => <path key={i} transform={`translate(${x} ${y}) rotate(${q + wave(t, 1, i * 0.2) * 8})`} d="M-40 0Q-10 -22 30 -8L44 10Q0 4 -30 18Z" fill="#fff" opacity={0.95} />)}
    </svg>
  );
};
