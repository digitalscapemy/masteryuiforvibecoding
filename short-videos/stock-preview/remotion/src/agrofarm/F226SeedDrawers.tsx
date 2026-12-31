import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kabinet laci benih (unjuran 3D dikira sendiri, satu SVG, supaya ringan pada 4K): laci meluncur keluar bergelombang dan menunjukkan benih berlainan. */
const COLS = 5, ROWS = 4, DW = 196, DH = 150, DD = 230, GAP = 14;
const SEEDS: [string, string, 'o' | 'b' | 'g'][] = [['#f0c04c', '#b87a1a', 'b'], ['#c23b2a', '#741a14', 'b'], ['#f4e6c4', '#b89c66', 'o'], ['#6f9a3c', '#3c5d1c', 'o'], ['#2e2a2c', '#0e0c0e', 'b'], ['#e88a3a', '#a24c14', 'o'], ['#d9b07c', '#8c6134', 'g'], ['#8d4a78', '#4f2242', 'b'], ['#f6f1e2', '#b9ae92', 'b'], ['#caa23e', '#7e5c14', 'g']];
const PIC = Array.from({length: COLS * ROWS}, (_, k) => { const r = mulberry32(k + 5); return Array.from({length: 58}, () => ({x: 8 + r() * (DW - 38), y: 8 + r() * (DD - 30), a: r() * 360, s: 0.8 + r() * 0.35})); });
const CW = COLS * (DW + GAP) + GAP, CH = ROWS * (DH + GAP) + GAP;
type P3 = [number, number, number];
const seedOf = (k: number) => SEEDS[(k * 7 + Math.floor(k / 5)) % 10];
const SEED_ART = Array.from({length: COLS * ROWS}, (_, k) => { const [c, d, ty] = seedOf(k); return PIC[k].map((s, i) => <g key={i} transform={`translate(${s.x} ${s.y}) rotate(${s.a}) scale(${s.s})`}><ellipse cx={1.5} cy={3} rx={ty === 'g' ? 15 : 14} ry={ty === 'g' ? 7 : 11} fill="#000" opacity={0.3} />{ty === 'b' ? <path d="M-15 -2C-16 -12 -6 -14 2 -11C10 -8 16 -7 16 1C16 10 7 12 0 7C-6 3 -14 7 -15 -2Z" fill={c} /> : <ellipse rx={ty === 'g' ? 15 : 12} ry={ty === 'g' ? 6.5 : 11} fill={c} />}<path d="M-8 -5Q-2 -9 5 -6" stroke="#fff" strokeWidth={2.6} opacity={0.55} fill="none" strokeLinecap="round" />{ty === 'g' && <path d="M-12 1H12" stroke={d} strokeWidth={1.6} />}</g>); });
const grain = (w: number, h: number, sd: number) => { const r = mulberry32(sd); let d = ''; for (let x = 6; x < w - 3; x += 9 + r() * 12) d += `M${x} 2Q${x + r() * 6 - 3} ${h / 2} ${x + r() * 4 - 2} ${h - 2}`; return d; };
const G_FRONT = Array.from({length: COLS * ROWS}, (_, k) => grain(DW, DH, k + 60)), G_SIDE = grain(300, CH, 7), G_TOP = grain(CW, 300, 8);
/** Titik kabinet -> skrin, sama seperti perspective 2500 dengan mata di atas kiri. */
const camera = (deg: number) => { const q = deg * Math.PI / 180, cs = Math.cos(q), sn = Math.sin(q), ox = CW * 0.2, oy = CH * -1.25; return ([x, y, z]: P3): [number, number] => { const X = (x - CW / 2) * cs + z * sn + CW / 2, Z = -(x - CW / 2) * sn + z * cs, f = 2500 / (2500 - Z); return [740 + ox + (X - ox) * f, 130 + oy + (y - oy) * f]; }; };

export const F226SeedDrawers: React.FC = () => {
  const t = useT(), P = camera(-13 + wave(t, 1) * 2.5);
  const poly = (...p: P3[]) => 'M' + p.map((v) => P(v).map((n) => n.toFixed(2)).join(' ')).join('L') + 'Z';
  const mat = (o: P3, u: P3, w: number, v: P3, h: number) => { const a = P(o), b = P(u), c = P(v); return `matrix(${(b[0] - a[0]) / w} ${(b[1] - a[1]) / w} ${(c[0] - a[0]) / h} ${(c[1] - a[1]) / h} ${a[0]} ${a[1]})`; };
  const drawers = Array.from({length: COLS * ROWS}, (_, k) => { const c = k % COLS, r = Math.floor(k / COLS), ph = c / COLS * 0.62 + r * 0.19, a = Math.max(0, Math.sin(TAU * (t - ph))) ** 1.3 + Math.max(0, Math.sin(TAU * (t * 2 - ph * 1.7 + 0.4))) ** 3 * 0.14; return {k, r, a, z: 3 + a * 178, x: GAP + c * (DW + GAP), y: GAP + r * (DH + GAP)}; });
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 24% 26%, #7ea59a 0%, #4f7f78 38%, #274b4b 78%, #173434 100%)', overflow: 'hidden'}}>
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <defs><linearGradient id="lb" x1="0" y1="0" x2="1" y2="0.5"><stop offset="0" stopColor="#fff3cf" stopOpacity="0.28" /><stop offset="1" stopColor="#fff3cf" stopOpacity="0" /></linearGradient><radialGradient id="fs"><stop offset="0" stopColor="#0c1c1c" stopOpacity="0.7" /><stop offset="1" stopColor="#0c1c1c" stopOpacity="0" /></radialGradient></defs>
        <rect y={820} width={W} height={260} fill="#2c2019" /><rect y={820} width={W} height={7} fill="#8a6547" />{Array.from({length: 13}, (_, i) => <path key={i} d={`M${i * 190 - 120} 1080L${360 + i * 104} 827`} stroke="#1c130e" strokeWidth={3} />)}
        <path d="M-60 -20L560 -20L1240 1080H420Z" fill="url(#lb)" /><path d="M620 -20L760 -20L1440 1080H1300Z" fill="url(#lb)" opacity={0.6} />
        {Array.from({length: 46}, (_, i) => { const r = mulberry32(i + 9), u = (t + r()) % 1; return <circle key={i} cx={r() * 1200 + wave(u, 1, r()) * 40} cy={900 - u * 860 * (0.4 + r() * 0.6)} r={1.2 + r() * 2.4} fill="#fff4d2" opacity={Math.sin(Math.PI * u) * 0.7} />; })}
        <ellipse cx={1290} cy={930} rx={720} ry={76} fill="url(#fs)" />
        {/* meja kecil kiri: balang + tangkai kering */}
        <g transform="translate(300 890)"><ellipse cx={6} cy={2} rx={170} ry={18} fill="url(#fs)" /><path d="M-62 -190C-62 -170 -84 -160 -84 -128V-22Q-84 0 -62 0H62Q84 0 84 -22V-128C84 -160 62 -170 62 -190Z" fill="#cfe5dd" opacity={0.35} stroke="#e8f6f0" strokeWidth={4} /><path d="M-78 -84H78V-22Q78 -6 62 -6H-62Q-78 -6 -78 -22Z" fill="#e0b24e" />{Array.from({length: 44}, (_, i) => { const r = mulberry32(i + 77); return <ellipse key={i} rx={10} ry={6} fill={i % 2 ? '#f6d680' : '#c98f2e'} transform={`translate(${-64 + r() * 128} ${-74 + r() * 60}) rotate(${r() * 180})`} />; })}<path d="M-66 -206H66V-184H-66Z" fill="#a9743f" /><path d="M-66 -206H66V-198H-66Z" fill="#d9a468" /><path d="M-66 -150V-40" stroke="#fff" strokeWidth={8} opacity={0.5} strokeLinecap="round" /></g>
      </svg>
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <defs>
          <linearGradient id="fr" x1="0" y1="0" x2="0.6" y2="1"><stop offset="0" stopColor="#d59556" /><stop offset="0.45" stopColor="#b0713b" /><stop offset="1" stopColor="#8a5228" /></linearGradient>
          <linearGradient id="sd"><stop offset="0" stopColor="#8a5229" /><stop offset="1" stopColor="#4a2812" /></linearGradient>
          <linearGradient id="dr"><stop offset="0" stopColor="#a56a38" /><stop offset="1" stopColor="#5c3317" /></linearGradient>
          <linearGradient id="tp"><stop offset="0" stopColor="#c08048" /><stop offset="1" stopColor="#8a5229" /></linearGradient>
          <linearGradient id="bs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9c6334" /><stop offset="1" stopColor="#5c3317" /></linearGradient>
          <linearGradient id="dk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c0400" stopOpacity="0.8" /><stop offset="0.42" stopColor="#140800" stopOpacity="0.1" /><stop offset="1" stopColor="#140800" stopOpacity="0" /></linearGradient>
          <linearGradient id="un" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0a0400" stopOpacity="0.6" /><stop offset="1" stopColor="#0a0400" stopOpacity="0" /></linearGradient>
          {drawers.map(({k, x, y, z}) => <clipPath key={k} id={'c' + k}><path d={poly([x + 8, y + 26, 0], [x + DW - 8, y + 26, 0], [x + DW - 8, y + 26, z], [x + 8, y + 26, z])} /></clipPath>)}
        </defs>
        {/* badan */}
        <path d={poly([0, 0, 0], [CW, 0, 0], [CW, 0, -300], [0, 0, -300])} fill="url(#tp)" /><path d={G_TOP} transform={mat([0, 0, 0], [CW, 0, 0], CW, [0, 0, -300], 300)} stroke="#3c1a08" strokeWidth={2} opacity={0.2} fill="none" />
        <path d={poly([CW, 0, 0], [CW, 0, -300], [CW, CH, -300], [CW, CH, 0])} fill="url(#sd)" /><path d={G_SIDE} transform={mat([CW, 0, 0], [CW, 0, -300], 300, [CW, CH, 0], CH)} stroke="#2a1004" strokeWidth={2} opacity={0.3} fill="none" />
        <path d={poly([0, 0, 0], [CW, 0, 0], [CW, CH, 0], [0, CH, 0])} fill="#8a562d" />
        {drawers.map(({k, x, y}) => <path key={k} d={poly([x, y, 0], [x + DW, y, 0], [x + DW, y + DH, 0], [x, y + DH, 0])} fill="#22110a" />)}
        {drawers.map(({k, x, y, z, a}) => a > 0.01 && <path key={k} d={poly([x, y + DH, 0], [x + DW, y + DH, 0], [x + DW, y + DH + z * 0.6, 0], [x, y + DH + z * 0.6, 0])} fill="url(#un)" opacity={Math.min(1, a)} />)}
        <path d={poly([-20, CH, 20], [CW + 20, CH, 20], [CW + 20, CH + 40, 20], [-20, CH + 40, 20])} fill="url(#bs)" /><path d={poly([-20, CH, 0], [CW + 20, CH, 0], [CW + 20, CH, 20], [-20, CH, 20])} fill="#c98d55" />
        {/* laci: baris bawah dulu, kiri dulu (mata di atas, sisi kanan nampak) */}
        {[...drawers].sort((p, q) => q.r - p.r || p.k - q.k).map(({k, x, y, z}) => (
          <g key={k}>
            <path d={poly([x + 2, y + 4, 0], [x + 2, y + 4, z], [x + 2, y + DH, z], [x + 2, y + DH, 0])} fill="#5e3619" />
            <g clipPath={`url(#c${k})`}><path d={poly([x + 8, y + 26, 0], [x + DW - 8, y + 26, 0], [x + DW - 8, y + 26, z], [x + 8, y + 26, z])} fill={seedOf(k)[1]} /><g transform={mat([x + 10, y + 26, z], [x + DW - 10, y + 26, z], DW - 20, [x + 10, y + 26, z - DD], DD)}>{SEED_ART[k]}</g><path d={poly([x + 8, y + 26, 0], [x + DW - 8, y + 26, 0], [x + DW - 8, y + 26, z], [x + 8, y + 26, z])} fill="url(#dk)" /></g>
            <path d={poly([x + DW - 2, y + 4, z], [x + DW - 2, y + 4, 0], [x + DW - 2, y + DH - 4, 0], [x + DW - 2, y + DH - 4, z])} fill="url(#dr)" />
            <path d={poly([x, y, z], [x + DW, y, z], [x + DW, y, z - 10], [x, y, z - 10])} fill="#eab377" />
            <path d={poly([x, y, z], [x + DW, y, z], [x + DW, y + DH, z], [x, y + DH, z])} fill="url(#fr)" />
            <g transform={mat([x, y, z], [x + DW, y, z], DW, [x, y + DH, z], DH)}><path d={G_FRONT[k]} stroke="#3c1a08" strokeWidth={1.8} opacity={0.2} fill="none" /><rect x={8.5} y={8.5} width={DW - 17} height={DH - 17} fill="none" stroke="#48220c" strokeWidth={3} opacity={0.5} /><path d={`M11 ${DH - 11}V11H${DW - 11}`} fill="none" stroke="#ffdcaa" strokeWidth={2} opacity={0.35} />
              <rect x={54} y={30} width={88} height={40} rx={4} fill="#6b4a1e" /><rect x={54} y={28} width={88} height={40} rx={4} fill="#d9b25a" /><rect x={60} y={34} width={76} height={28} rx={2} fill="#f5ead0" /><circle cx={98} cy={48} r={8} fill={seedOf(k)[0]} stroke={seedOf(k)[1]} strokeWidth={2} /><path d="M66 100C66 134 130 134 130 100" stroke="#5a3a12" strokeWidth={12} fill="none" transform="translate(2 5)" opacity={0.5} /><path d="M66 100C66 134 130 134 130 100" stroke="#c99a3c" strokeWidth={11} fill="none" strokeLinecap="round" /><path d="M66 100C66 130 130 130 130 100" stroke="#ffeab0" strokeWidth={3} fill="none" strokeLinecap="round" /><circle cx={66} cy={98} r={9} fill="#e9c46e" /><circle cx={130} cy={98} r={9} fill="#e9c46e" />
            </g>
          </g>
        ))}
      </svg>
    </AbsoluteFill>
  );
};
