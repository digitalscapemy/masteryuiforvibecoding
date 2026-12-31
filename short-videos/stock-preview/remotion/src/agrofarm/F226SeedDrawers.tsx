import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kabinet laci benih dalam CSS 3D: laci meluncur keluar bergelombang dan menunjukkan benih berlainan. */
const COLS = 5, ROWS = 4, DW = 196, DH = 150, DD = 230, GAP = 14;
const SEEDS: [string, string, 'o' | 'b' | 'g'][] = [['#f0c04c', '#b87a1a', 'b'], ['#c23b2a', '#741a14', 'b'], ['#f4e6c4', '#b89c66', 'o'], ['#6f9a3c', '#3c5d1c', 'o'], ['#2e2a2c', '#0e0c0e', 'b'], ['#e88a3a', '#a24c14', 'o'], ['#d9b07c', '#8c6134', 'g'], ['#8d4a78', '#4f2242', 'b'], ['#f6f1e2', '#b9ae92', 'b'], ['#caa23e', '#7e5c14', 'g']];
const wood = 'repeating-linear-gradient(91deg, rgba(60,26,8,0.16) 0 2px, rgba(255,210,150,0.05) 2px 7px, rgba(60,26,8,0.08) 7px 9px, transparent 9px 17px)';
const PIC = Array.from({length: COLS * ROWS}, (_, k) => { const r = mulberry32(k + 5); return Array.from({length: 58}, () => ({x: 8 + r() * (DW - 38), y: 8 + r() * (DD - 30), a: r() * 360, s: 0.8 + r() * 0.35})); });
const Seeds: React.FC<{k: number}> = ({k}) => { const [c, d, ty] = SEEDS[(k * 7 + Math.floor(k / 5)) % 10]; return (
  <svg width={DW - 20} height={DD} style={{position: 'absolute', left: 0, top: 0}}>
    <rect width={DW - 20} height={DD} fill={d} />
    {PIC[k].map((s, i) => <g key={i} transform={`translate(${s.x} ${s.y}) rotate(${s.a}) scale(${s.s})`}><ellipse cx={1.5} cy={3} rx={ty === 'g' ? 15 : 14} ry={ty === 'g' ? 7 : 11} fill="#000" opacity={0.3} />{ty === 'b' ? <path d="M-15 -2C-16 -12 -6 -14 2 -11C10 -8 16 -7 16 1C16 10 7 12 0 7C-6 3 -14 7 -15 -2Z" fill={c} /> : <ellipse rx={ty === 'g' ? 15 : 12} ry={ty === 'g' ? 6.5 : 11} fill={c} />}<path d="M-8 -5Q-2 -9 5 -6" stroke="#fff" strokeWidth={2.6} opacity={0.55} fill="none" strokeLinecap="round" />{ty === 'g' && <path d="M-12 1H12" stroke={d} strokeWidth={1.6} />}</g>)}
  </svg>); };
const Face: React.FC<{w: number; h: number; tr: string; bg: string; children?: React.ReactNode; o?: string}> = ({w, h, tr, bg, children, o = '0 0'}) => <div style={{position: 'absolute', width: w, height: h, transformOrigin: o, transform: tr, background: bg, overflow: 'hidden', backfaceVisibility: 'visible'}}>{children}</div>;

export const F226SeedDrawers: React.FC = () => {
  const t = useT(), CW = COLS * (DW + GAP) + GAP, CH = ROWS * (DH + GAP) + GAP;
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
      <div style={{position: 'absolute', left: 740, top: 130, width: CW, height: CH, perspective: 2500, perspectiveOrigin: '20% -125%'}}>
        <div style={{position: 'absolute', width: CW, height: CH, transformStyle: 'preserve-3d', transform: `rotateY(${-13 + wave(t, 1) * 2.5}deg)`}}>
          {/* badan */}
          <Face w={CW} h={300} tr={`translate3d(0,0,0) rotateX(90deg) translateY(-300px)`} bg={`${wood}, linear-gradient(90deg,#b0713c,#8a5229)`} />
          <Face w={300} h={CH} tr={`translate3d(0,0,0) rotateY(90deg)`} bg={`${wood}, linear-gradient(90deg,#6e3f1e,#4a2812)`} />
          <Face w={CW} h={CH} tr="translate3d(0,0,-2px)" bg="#22110a" />
          {Array.from({length: ROWS + 1}, (_, r) => <Face key={'r' + r} w={CW} h={GAP} tr={`translate3d(0,${r * (DH + GAP)}px,0)`} bg={`${wood}, #8f5a30`} />)}
          {Array.from({length: COLS + 1}, (_, c) => <Face key={'c' + c} w={GAP} h={CH} tr={`translate3d(${c * (DW + GAP)}px,0,0)`} bg={`${wood}, #81502a`} />)}
          {Array.from({length: COLS * ROWS}, (_, k) => {
            const c = k % COLS, r = Math.floor(k / COLS), ph = c / COLS * 0.62 + r * 0.19, a = Math.max(0, Math.sin(TAU * (t - ph))) ** 1.3 + Math.max(0, Math.sin(TAU * (t * 2 - ph * 1.7 + 0.4))) ** 3 * 0.14, z = 3 + a * 178, x = GAP + c * (DW + GAP), y = GAP + r * (DH + GAP);
            return (
              <div key={k} style={{position: 'absolute', transformStyle: 'preserve-3d', transform: `translate3d(${x}px,${y}px,${z}px)`}}>
                {/* bayang ke bawah */}
                <Face w={DW} h={Math.max(0, z * 0.6)} tr={`translate3d(0,${DH}px,${-z + 2}px)`} bg={`linear-gradient(180deg, rgba(10,4,0,${0.55 * a}), rgba(10,4,0,0))`} />
                <Face w={DW - 20} h={DD} tr={`translate3d(10px,26px,0) rotateX(90deg) translateY(${-DD}px)`} bg="#442"><Seeds k={k} /><div style={{position: 'absolute', inset: 0, background: `linear-gradient(0deg, rgba(20,8,0,0) 0%, rgba(20,8,0,0.12) ${Math.max(4, a * 60)}%, rgba(12,4,0,0.85) ${Math.max(8, z / DD * 100)}%)`}} /></Face>
                <Face w={DD} h={DH - 8} tr="translate3d(2px,4px,0) rotateY(90deg)" bg={`${wood}, #7a4a26`} /><Face w={DD} h={DH - 8} tr={`translate3d(${DW - 2}px,4px,0) rotateY(90deg)`} bg={`${wood}, linear-gradient(90deg,#a56a38,#5c3317)`} />
                <Face w={DW} h={DH} tr="translate3d(0,0,0)" bg={`${wood}, linear-gradient(160deg,#d59556 0%,#b0713b 45%,#8a5228 100%)`}>
                  <div style={{position: 'absolute', inset: 7, border: '3px solid rgba(72,34,12,0.5)', boxShadow: 'inset 2px 2px 0 rgba(255,220,170,0.35)'}} />
                  <svg width={DW} height={DH} style={{position: 'absolute'}}><rect x={54} y={30} width={88} height={40} rx={4} fill="#6b4a1e" /><rect x={54} y={28} width={88} height={40} rx={4} fill="#d9b25a" /><rect x={60} y={34} width={76} height={28} rx={2} fill="#f5ead0" /><circle cx={98} cy={48} r={8} fill={SEEDS[(k * 7 + Math.floor(k / 5)) % 10][0]} stroke={SEEDS[(k * 7 + Math.floor(k / 5)) % 10][1]} strokeWidth={2} /><path d="M66 100C66 134 130 134 130 100" stroke="#5a3a12" strokeWidth={12} fill="none" transform="translate(2 5)" opacity={0.5} /><path d="M66 100C66 134 130 134 130 100" stroke="#c99a3c" strokeWidth={11} fill="none" strokeLinecap="round" /><path d="M66 100C66 130 130 130 130 100" stroke="#ffeab0" strokeWidth={3} fill="none" strokeLinecap="round" /><circle cx={66} cy={98} r={9} fill="#e9c46e" /><circle cx={130} cy={98} r={9} fill="#e9c46e" /></svg>
                </Face>
                <Face w={DW} h={10} tr="translate3d(0,0,0) rotateX(90deg) translateY(-10px)" bg="#eab377" />
              </div>
            );
          })}
          <Face w={CW + 40} h={40} tr={`translate3d(-20px,${CH}px,20px)`} bg={`${wood}, linear-gradient(180deg,#9c6334,#5c3317)`} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
