import {H, TAU, useT, W, wave} from '../lib';

const RAM = [
  '.......................', '....wwww......ggg......', '..wwwwwwwww..ggggg.....', '.wwwwwwwwwwwgg...gg....', '.wwwwwwwwwwwgg.g..g....', 'wwwwwwwwwwwwwggg..gbb..', 'wwwwwwwwwwwwwwbgggbbbb.', 'wwwwwwwwwwwwwwbbbbbwbbb', 'wwwwwwwwwwwwwwbbbbbbbbb', '.wwwwwwwwwwwwwwbbbbbbb.', '.wwwwwwwwwwwwwwwbbbb...', '..wwwwwwwwwwwwwwww.....', '...bb.wwwwwww..bb......', '...bb..bb..bb..bb......', '...bb..bb..bb..bb......', '...bb..bb..bb..bb......', '.......................'];
const CW = 26, CH = 23, COLS = 80, PER = 40, BAND = 27;
/** Carta warna: satu ulangan 40 baris (jalur biri-biri + jalur berlian). */
const at = (c: number, r: number) => {
  if (r < 17) { const m = c % BAND; return m < 23 ? RAM[r][m] : r === 8 && m === 25 ? 'g' : '.'; }
  const y = r - 28, x = ((c + 4) % 14) - 7, d = Math.abs(x) + Math.abs(y);
  if (r === 18 || r === 38) return c % 2 ? 'r' : '.'; if (r === 19 || r === 37) return 'r';
  if (d === 7 || d === 6) return 'w'; if (d <= 2) return 'g'; if (d === 4) return 'r';
  return Math.abs(y) + (7 - Math.abs(x)) < 3 ? 'g' : '.';
};
const COL: Record<string, [string, string]> = {'.': ['#1d3a63', '#142b4c'], w: ['#fbf4e4', '#d8ccb2'], g: ['#e9b949', '#b98a24'], r: ['#d5533f', '#a23627'], b: ['#0e1a30', '#070e1c']};
const paths = Object.keys(COL).map((k) => { let a = '', b = ''; for (let r = 0; r < PER; r++) for (let c = 0; c < COLS; c++) if (at(c, r) === k) { const x = c * CW - 80, y = r * CH; a += `M${x + 13} ${y + 27}C${x + 3} ${y + 20} ${x} ${y + 10} ${x + 4} ${y + 2}C${x + 11} ${y + 7} ${x + 14} ${y + 16} ${x + 13} ${y + 27}Z`; b += `M${x + 13} ${y + 27}C${x + 23} ${y + 20} ${x + 26} ${y + 10} ${x + 22} ${y + 2}C${x + 15} ${y + 7} ${x + 12} ${y + 16} ${x + 13} ${y + 27}Z`; } return {k, a, b}; });
const One = () => <>{paths.map((p) => <g key={p.k}><path d={p.a} fill={COL[p.k][0]} /><path d={p.b} fill={COL[p.k][1]} /></g>)}</>;

export const K307SweaterRam: React.FC = () => {
  const t = useT(), off = (t * PER * CH) % (PER * CH), top = 372, row = (t * PER) % 1, tip = 260 + (0.5 - 0.5 * Math.cos(TAU * t * 5)) * 1400;
  void row;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="k307b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f1e4d0" /><stop offset="1" stopColor="#dcc3a0" /></linearGradient>
        <linearGradient id="k307n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e8bd85" /><stop offset="0.45" stopColor="#c98d4c" /><stop offset="1" stopColor="#7e4f22" /></linearGradient>
        <linearGradient id="k307s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#05101f" stopOpacity="0.6" /><stop offset="1" stopColor="#05101f" stopOpacity="0" /></linearGradient>
        <radialGradient id="k307y" cx="0.36" cy="0.3" r="0.8"><stop offset="0" stopColor="#f27a5f" /><stop offset="1" stopColor="#a23627" /></radialGradient>
        <clipPath id="k307c"><rect y={top} width={W} height={H - top} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#k307b)" />
      <g clipPath="url(#k307c)"><rect y={top} width={W} height={H} fill="#0c1b33" />{[-1, 0, 1].map((i) => <g key={i} transform={`translate(0 ${top + off + i * PER * CH})`}><One /></g>)}<rect y={top} width={W} height={120} fill="url(#k307s)" /></g>
      {/* gelung hidup atas jarum */}
      <ellipse cx={960} cy={392} rx={1100} ry={22} fill="#0a1526" opacity={0.25} />
      <rect x={-40} y={344} width={1880} height={34} rx={17} fill="url(#k307n)" /><path d="M1836 344L1905 361L1836 378Z" fill="#b47a3c" />
      {Array.from({length: 74}, (_, i) => { const x = i * 24.6 + 8, l = 9 * Math.exp(-(((x - tip) / 60) ** 2)); return <path key={i} d={`M${x} 392C${x - 13} ${360 - l} ${x - 6} ${330 - l * 2} ${x + 6} ${330 - l * 2}C${x + 20} ${332 - l * 2} ${x + 20} ${366 - l} ${x + 14} 392`} stroke={i % 2 ? '#24477a' : '#1d3a63'} strokeWidth={11} fill="none" strokeLinecap="round" />; })}
      {/* jarum kerja bergerak sepanjang baris */}
      <g transform={`translate(${tip} ${322}) rotate(${-28 + wave(t, 40) * 0 + wave(t, 5, 0.25) * 3})`}><rect x={-14} y={-13} width={760} height={26} rx={13} fill="url(#k307n)" /><path d="M-14 -13L-62 0L-14 13Z" fill="#b47a3c" /><circle cx={752} r={26} fill="#d5533f" /></g>
      <path d={`M${tip - 6} 330Q${tip * 0.5 + 60} ${190 + wave(t, 5) * 20} 250 210`} stroke="#d5533f" strokeWidth={9} fill="none" />
      <ellipse cx={210} cy={300} rx={150} ry={20} fill="#6f4d2a" opacity={0.3} />
      <g transform={`translate(190 190) rotate(${t * 360})`}><circle r={112} fill="url(#k307y)" />{Array.from({length: 11}, (_, i) => <path key={i} d={`M${-104 + i * 5} ${-50 + i * 14}Q0 ${-110 + i * 26} ${104 - i * 3} ${-40 + i * 8}`} stroke={i % 2 ? '#f59a80' : '#8d2c1f'} strokeOpacity={0.7} strokeWidth={6} fill="none" />)}{Array.from({length: 6}, (_, i) => <path key={i} d={`M${-60 + i * 22} -92Q${-110 + i * 40} 0 ${-50 + i * 20} 96`} stroke="#f27a5f" strokeWidth={7} fill="none" />)}</g>
    </svg>
  );
};
