import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kedai roti leper, keratan rentas: doh jatuh, ditekan, melalui terowong api, mengembang, jatuh ke bakul. */
const N = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number) => Math.min(1, Math.max(0, x)), sm = (a: number, b: number, x: number) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const mix = (a: number[], b: number[], k: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(',')})`;
const Y = 760, X0 = 300, SP = 165, r = mulberry32(358);
const BR = N(70, () => ({x: r() * W, y: r() * 560, k: r()}));
const SPOT = N(9, () => ({x: (r() - 0.5) * 100, y: r(), s: 4 + r() * 8}));

const Bread: React.FC<{x: number; i: number}> = ({x, i}) => {
  const press = sm(430, 500, x), bake = sm(720, 1240, x), puff = sm(760, 1020, x) * (1 - 0.55 * sm(1340, 1520, x));
  const w = 34 + press * 28, h = 58 - press * 44 + puff * 62, col = mix([248, 232, 204], [222, 150, 78], bake), dk = mix([222, 198, 164], [168, 94, 42], bake);
  return (
    <g transform={`translate(${x} ${Y})`}><ellipse cy={2} rx={w + 4} ry={5} fill="#2a1510" opacity={0.4} />
      <path d={`M${-w} 0C${-w - 6} ${-h * 0.75} ${-w * 0.55} ${-h} 0 ${-h}C${w * 0.55} ${-h} ${w + 6} ${-h * 0.75} ${w} 0Z`} fill={dk} /><path d={`M${-w + 3} -5C${-w} ${-h * 0.72} ${-w * 0.5} ${-h + 1} -2 ${-h + 1}C${w * 0.42} ${-h + 1} ${w * 0.8} ${-h * 0.72} ${w * 0.7} -8Z`} fill={col} />
      <path d={`M${-w * 0.7} ${-h * 0.55}C${-w * 0.5} ${-h * 0.86} ${-w * 0.2} ${-h * 0.9} 0 ${-h * 0.9}`} stroke="#fff6e0" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.6} />
      {bake > 0.2 && SPOT.map((s, k) => <ellipse key={k} cx={s.x * 0.8 * (w / 62)} cy={-h * (0.25 + 0.6 * s.y * (1 - Math.abs(s.x) / 90))} rx={s.s} ry={s.s * 0.6} fill="#8a4a22" opacity={0.65 * bake * (0.4 + ((k + i) % 3) * 0.3)} />)}
    </g>
  );
};
const Flame: React.FC<{x: number; y: number; s: number; t: number; ph: number; f?: number}> = ({x, y, s, t, ph, f = 1}) => {
  const a = wave(t, 6, ph) * 7, b = 1 + 0.16 * wave(t, 9, ph * 3);
  return <g transform={`translate(${x} ${y}) scale(${s} ${s * b * f})`}><path d={`M-24 0C-34 -34 ${-10 + a} -44 ${a} -92C${18 + a} -54 36 -36 24 0Z`} fill="#f4662c" /><path d={`M-15 0C-22 -24 ${-6 + a} -32 ${a * 0.8} -62C${12 + a} -36 22 -24 15 0Z`} fill="#ffb03a" /><path d={`M-8 0C-11 -12 ${a * 0.4} -20 ${a * 0.4} -34C8 -20 11 -12 8 0Z`} fill="#fff0b0" /></g>;
};
export const M358FlatbreadOven: React.FC = () => {
  const t = useT(), mv = (t * 6) % 1, pressZ = Math.max(0, Math.cos(TAU * (t * 6 + 0.03))) ** 3;
  const drop = (t * 6) % 1;
  return (
    <AbsoluteFill style={{background: '#f3dcb8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="wl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f8e6c6" /><stop offset="1" stopColor="#ecc592" /></linearGradient>
          <linearGradient id="ov" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a1812" /><stop offset="0.6" stopColor="#a23a1a" /><stop offset="1" stopColor="#f07a2c" /></linearGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#ffb650" stopOpacity="0.7" /><stop offset="1" stopColor="#ff9a3c" stopOpacity="0" /></radialGradient>
          <linearGradient id="ch" x1="0" x2="1"><stop offset="0" stopColor="#b9563a" /><stop offset="0.35" stopColor="#d9785a" /><stop offset="1" stopColor="#93402c" /></linearGradient>
          <linearGradient id="st" x1="0" x2="1"><stop offset="0" stopColor="#8fa3a6" /><stop offset="0.4" stopColor="#dfe8e6" /><stop offset="1" stopColor="#6f8488" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#wl)" />{BR.map((b, i) => <rect key={i} x={b.x} y={b.y} width={44 + b.k * 30} height={16} rx={3} fill={b.k > 0.5 ? '#e3bd8a' : '#fbeed6'} opacity={0.35} />)}
        {/* tingkap bulan */}
        <g transform="translate(250 250)"><path d="M-120 150V-20C-120 -110 -40 -140 0 -190C40 -140 120 -110 120 -20V150Z" fill="#8a4a32" /><path d="M-102 136V-16C-102 -96 -32 -122 0 -164C32 -122 102 -96 102 -16V136Z" fill="#23436b" /><path transform="translate(-8 -20) scale(0.4) rotate(-22)" d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" fill="#ffe9b0" />{[[52, -60], [-60, 60], [40, 50], [66, 10]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3 + 1.6 * wave(t, 2, i * 0.3)} fill="#fff1c9" />)}<path d="M0 -164V136M-102 40H102" stroke="#8a4a32" strokeWidth={8} /><rect x={-136} y={136} width={272} height={20} rx={4} fill="#b9694a" /></g>
        {/* badan relau, dipotong */}
        <path d="M660 860V520C660 420 760 392 980 392C1200 392 1300 420 1300 520V860Z" fill="#b9563a" />
        {N(8, (row) => N(13, (k) => { const x = 666 + k * 50 + (row % 2) * 25 - 12, y = 404 + row * 30; const inside = ((x + 22 - 980) / 322) ** 2 + ((y - 560) / 176) ** 2 < 1.0 || y > 560; return inside && x > 662 && x < 1262 ? <rect key={row + '-' + k} x={x} y={y} width={44} height={25} rx={3} fill={['#d9785a', '#c9654a', '#e08a68', '#b34e36'][(row * 3 + k * 5) % 4]} /> : null; }))}
        <path d="M660 860V640H700V860ZM1260 860V640H1300V860Z" fill="#a24a32" />
        <path d="M1040 400V150H1140V404Z" fill="url(#ch)" /><rect x={1024} y={132} width={132} height={26} rx={5} fill="#a24a32" /><path d="M1062 158H1118V470H1062Z" fill="#4a1812" />
        {N(6, (k) => { const u = (t * 2 + k / 6) % 1; return <circle key={k} cx={1090 + Math.sin(u * 6 + k) * 18 + u * u * 80} cy={130 - u * 190} r={18 + u * 46} fill="#fff7e6" opacity={0.65 * Math.sin(u * Math.PI)} />; })}
        <path d="M706 860V600C706 520 800 474 980 474C1160 474 1254 520 1254 600V860Z" fill="url(#ov)" />
        <path d="M706 860V600C706 520 800 474 980 474C1160 474 1254 520 1254 600" stroke="#ffb66a" strokeWidth={7} fill="none" opacity={0.7} />
        <circle cx={980} cy={740} r={330} fill="url(#gl)" opacity={0.8 + 0.12 * wave(t, 5)} />
        {N(9, (i) => <g key={i} transform={`translate(${760 + i * 55} ${492 + Math.abs(i - 4) ** 2 * 2.4}) scale(1 -1)`}><Flame x={0} y={0} s={0.5} t={t} ph={i * 0.17 + 0.4} /></g>)}
        <rect x={706} y={Y + 26} width={548} height={74} fill="#381310" />{N(11, (i) => <Flame key={i} x={734 + i * 50} y={Y + 96} s={0.82} t={t} ph={i * 0.23} />)}
        {/* corong doh + penekan */}
        <path d="M206 420H394L340 590H260Z" fill="url(#st)" /><rect x={196} y={404} width={208} height={24} rx={8} fill="#6f8488" /><path d={`M222 420C230 ${372 + wave(t, 2) * 5} 280 ${356 + wave(t, 2, 0.3) * 6} 300 360C330 ${352 + wave(t, 2, 0.6) * 5} 372 372 378 420Z`} fill="#fbeed6" /><rect x={268} y={586} width={64} height={30} fill="#6f8488" />
        <path d={`M300 ${616 + drop * drop * 0}`} />{(() => { const u = drop, y = 616 + cl((u - 0.25) / 0.55) ** 2 * 84, g = sm(0, 0.3, u); return u < 0.82 ? <ellipse cx={300} cy={y + g * 10} rx={26 * (0.6 + 0.4 * g)} ry={30 * g + 2} fill="#f6e4c4" /> : null; })()}
        <rect x={448} y={430} width={34} height={150} fill="#8fa3a6" /><rect x={420} y={400} width={90} height={60} rx={10} fill="#c8453a" /><circle cx={465} cy={430} r={14} fill="#ffe0a0" /><g transform={`translate(465 ${618 + pressZ * 112})`}><rect x={-10} y={-120} width={20} height={124} fill="#dfe8e6" /><rect x={-58} width={116} height={24} rx={6} fill="#6f8488" /><rect x={-58} width={116} height={8} rx={4} fill="#dfe8e6" /></g>
        {/* roti */}
        {N(9, (i) => { const x = X0 + (i + mv) * SP; return x < 1606 && !(i === 0 && mv < 0) ? <Bread key={i} x={x} i={(i - Math.floor(t * 6) + 60) % 6} /> : null; })}
        {/* tali sawat */}
        <rect x={236} y={Y} width={1366} height={17} rx={8} fill="#3a2a2a" /><rect x={236} y={Y + 62} width={1366} height={13} rx={6} fill="#3a2a2a" opacity={0.85} />
        {N(28, (i) => <rect key={i} x={244 + ((i * SP * 0.303 + t * 6 * SP) % 1346)} y={Y + 3} width={13} height={5} rx={2} fill="#9a7a66" />)}
        {[252, 480, 1440, 1586].map((x) => <g key={x} transform={`translate(${x} ${Y + 37}) rotate(${t * 6 * 180})`}><circle r={30} fill="#6f8488" /><circle r={21} fill="#b8c6c6" />{N(4, (k) => <rect key={k} x={-3} y={-20} width={6} height={40} transform={`rotate(${k * 45})`} fill="#6f8488" />)}<circle r={7} fill="#3a2a2a" /></g>)}
        <path d="M330 836V1000M560 836V1000M1420 836V1000M1520 836V1000" stroke="#6f8488" strokeWidth={18} />
        {/* jatuh ke bakul */}
        {(() => { const x0 = 1606 + 0, u = mv + (1606 - X0) / SP - Math.floor((1606 - X0) / SP) - 0; const v = u % 1; const px = x0 + v * 118, py = Y - 10 + v * v * 150; return <g transform={`translate(${px} ${py}) rotate(${v * 60})`}><path d="M-60 6C-62 -26 -30 -42 0 -42C30 -42 62 -26 60 6Z" fill="#c98342" /><path d="M-54 0C-52 -24 -26 -37 0 -37C20 -37 42 -26 44 -4Z" fill="#e6a764" /></g>; })()}
        <g transform="translate(1736 1000)">{[[-60, -100, -12], [50, -104, 14], [0, -120, 3], [-34, -138, -8], [38, -146, 10]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y + wave(t, 6, 0.2) * 1.5}) rotate(${a})`}><path d="M-62 12C-64 -22 -30 -36 0 -36C30 -36 64 -22 62 12Z" fill="#b87238" /><path d="M-54 5C-52 -20 -26 -31 0 -31C20 -31 42 -22 46 0Z" fill="#e6a764" /><ellipse cx={-10} cy={-18} rx={11} ry={6} fill="#a35f2a" opacity={0.6} /></g>)}<path d="M-140 -98H140L112 0H-112Z" fill="#b98046" />{N(4, (k) => N(14, (q) => <rect key={k + '-' + q} x={-134 + q * 19.4 + k * 2 * (q < 7 ? 1 : -1)} y={-92 + k * 23} width={17} height={18} rx={5} fill={(k + q) % 2 ? '#d9a262' : '#9c6632'} />))}<rect x={-148} y={-106} width={296} height={16} rx={8} fill="#8a5428" /></g>
        <rect y={1000} width={W} height={80} fill="#8a4a32" /><rect y={1000} width={W} height={10} fill="#c97a54" />{N(16, (i) => <path key={i} d={`M${i * 128} 1010V1080`} stroke="#6d3626" strokeWidth={4} />)}
        <path d="M700 1000V860H1260V1000Z" fill="#93402c" />{N(3, (i) => <g key={i} transform={`translate(${800 + i * 180} 1000)`}><path d="M-60 0V-70A60 46 0 0 1 60 -70V0Z" fill="#381310" /><g>{N(3, (k) => <circle key={k} cx={-32 + k * 32} cy={-16} r={15} fill={['#8a5428', '#a86a38', '#7a4822'][k]} />)}<circle cx={-16} cy={-40} r={15} fill="#9c6632" /><circle cx={16} cy={-40} r={15} fill="#8a5428" /></g></g>)}
      </svg>
    </AbsoluteFill>
  );
};
