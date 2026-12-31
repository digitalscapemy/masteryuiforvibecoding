import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Pensel warna: susunan gajet kembara dari atas; satu pengecas palsu merah mengirim denyut ke semua peranti. */
const hat = (s: number, x: number, y: number, w: number, h: number, n: number, a = 0.55) => { const r = mulberry32(s), c = Math.cos(a), q = Math.sin(a), o: string[] = []; for (let i = 0; i < n; i++) { const px = x + r() * w, py = y + r() * h, l = 26 + r() * 46; o.push(`M${px.toFixed(0)} ${py.toFixed(0)}l${(c * l).toFixed(0)} ${(-q * l).toFixed(0)}`); } return o.join(''); };
const Pen: React.FC<{id: string; d: string; c: string; dk: string; lt: string; b: [number, number, number, number]; s: number; n?: number}> = ({id, d, c, dk, lt, b, s, n = 70}) => <g><path d={d} fill="#5b3a26" opacity={0.2} transform="translate(9 13)" /><path d={d} fill={c} /><clipPath id={id}><path d={d} /></clipPath><g clipPath={`url(#${id})`}><path d={hat(s, ...b, n)} stroke={dk} strokeWidth={4} strokeLinecap="round" opacity={0.42} /><path d={hat(s + 1, ...b, Math.round(n * 0.6), 0.7)} stroke={lt} strokeWidth={4} strokeLinecap="round" opacity={0.5} /></g><path d={d} fill="none" stroke="#4a2e20" strokeWidth={5} strokeLinejoin="round" /><path d={d} fill="none" stroke="#4a2e20" strokeWidth={2} strokeLinejoin="round" transform="translate(2.5 -2)" opacity={0.5} /></g>;
const rr = (x: number, y: number, w: number, h: number, r: number) => `M${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z`;
const ci = (x: number, y: number, r: number) => `M${x - r} ${y}A${r} ${r} 0 1 1 ${x + r} ${y}A${r} ${r} 0 1 1 ${x - r} ${y}Z`;
const BG1 = hat(70, -40, 0, 1960, 1100, 760), BG2 = hat(71, -40, 0, 1960, 1100, 520, 0.8);
const HX = 1240, HY = 560;
const CAB = [`M${HX - 70} ${HY - 40}C1080 480 1100 330 1000 330`, `M${HX + 74} ${HY - 40}C1400 500 1380 380 1470 360`, `M${HX} ${HY + 90}C1230 760 1100 720 1060 800`, `M${HX + 76} ${HY + 30}C1420 640 1440 700 1530 730`];

export const Y346TravelGadgets: React.FC = () => {
  const t = useT(), beat = 0.5 + 0.5 * wave(t, 4);
  return (
    <AbsoluteFill style={{background: '#f3e3c8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#f5e7cd" /><path d={BG1} stroke="#e3c79c" strokeWidth={5} strokeLinecap="round" opacity={0.55} /><path d={BG2} stroke="#fffaf0" strokeWidth={5} strokeLinecap="round" opacity={0.8} />
        {/* jalur kain */}
        {[0, 1].map((i) => <path key={i} d={`M0 ${70 + i * 930}H1920`} stroke="#c9775a" strokeWidth={13} strokeDasharray="44 20" opacity={0.6} />)}
        {/* laptop */}
        <g transform="rotate(-4 860 260)"><Pen id="a" s={1} d={rr(690, 110, 330, 230, 16)} c="#9fb3bf" dk="#5f7886" lt="#dfeaf0" b={[680, 100, 350, 260]} n={130} /><Pen id="a2" s={3} d={rr(712, 130, 286, 176, 8)} c="#3f5f7a" dk="#24405a" lt="#7fa6c4" b={[700, 130, 300, 190]} n={90} />{[0, 1, 2].map((i) => <path key={i} d={`M740 ${170 + i * 34}h${90 + 80 * Math.abs(wave(t, 1, i * 0.21))}`} stroke="#f5e7cd" strokeWidth={9} strokeLinecap="round" />)}<circle cx={944} cy={216} r={24} fill="none" stroke="#f0b35a" strokeWidth={9} strokeDasharray="110 40" transform={`rotate(${t * 720} 944 216)`} /></g>
        {/* kamera */}
        <g transform="rotate(6 1580 330)"><Pen id="b1" s={9} d={rr(1530, 226, 100, 50, 12)} c="#6b4a38" dk="#3f281c" lt="#a47e66" b={[1520, 220, 120, 60]} /><Pen id="b" s={7} d={rr(1450, 256, 270, 180, 26)} c="#7a5643" dk="#452c1f" lt="#b28d75" b={[1440, 250, 290, 200]} n={110} /><Pen id="b2" s={11} d={ci(1590, 350, 70)} c="#3b3f47" dk="#17191d" lt="#7d838f" b={[1510, 270, 170, 170]} /><circle cx={1590} cy={350} r={40} fill="#28455f" stroke="#4a2e20" strokeWidth={5} /><path d="M1566 340A28 28 0 0 1 1590 322" stroke="#d5ecff" strokeWidth={9} fill="none" strokeLinecap="round" /><circle cx={1480} cy={290} r={11} fill="#f0b35a" stroke="#4a2e20" strokeWidth={4} /></g>
        {/* fon kepala */}
        <g transform={`rotate(${-8 + 0.8 * wave(t, 1)} 960 850)`}><path d="M850 900C830 720 1090 720 1070 900" fill="none" stroke="#4a2e20" strokeWidth={36} /><path d="M850 900C830 720 1090 720 1070 900" fill="none" stroke="#5f9a86" strokeWidth={26} /><path d="M856 860C860 760 1060 760 1064 860" fill="none" stroke="#a6d1c0" strokeWidth={6} strokeDasharray="22 12" /><Pen id="c" s={13} d={rr(814, 860, 66, 110, 28)} c="#4c8573" dk="#2a5648" lt="#8dc0ae" b={[810, 850, 80, 130]} /><Pen id="c2" s={15} d={rr(1040, 860, 66, 110, 28)} c="#4c8573" dk="#2a5648" lt="#8dc0ae" b={[1030, 850, 80, 130]} /></g>
        {/* telefon */}
        <g transform="rotate(12 1610 780)"><Pen id="d" s={17} d={rr(1530, 620, 170, 320, 26)} c="#d9a441" dk="#96681c" lt="#f6d68c" b={[1520, 610, 190, 340]} n={110} /><Pen id="d2" s={19} d={rr(1546, 646, 138, 268, 12)} c="#fff6e4" dk="#e3c79c" lt="#fff" b={[1540, 640, 150, 280]} n={60} /><rect x={1580} y={720} width={70} height={110} rx={10} fill="none" stroke="#4a2e20" strokeWidth={6} /><rect x={1600} y={708} width={30} height={12} fill="#4a2e20" /><rect x={1588} y={822 - 94 * ((t * 2) % 1)} width={54} height={94 * ((t * 2) % 1)} fill="#d14b3c" opacity={Math.min(1, (1 - ((t * 2) % 1)) * 9)} /></g>
        {/* kabel */}
        {CAB.map((d, i) => <g key={i} fill="none" strokeLinecap="round"><path d={d} stroke="#5b3a26" strokeWidth={17} opacity={0.2} transform="translate(7 10)" /><path d={d} stroke="#4a2e20" strokeWidth={17} /><path d={d} stroke="#f7efe0" strokeWidth={10} /><path d={d} stroke="#d14b3c" strokeWidth={10} strokeDasharray="22 48" strokeDashoffset={-t * 70 * 9 - i * 16} /></g>)}
        {/* hab pengecas palsu */}
        {[0, 1].map((k) => { const q = (t * 4 + k / 2) % 1; return <circle key={k} cx={HX} cy={HY + 16} r={110 + q * 90} fill="none" stroke="#d14b3c" strokeWidth={9} strokeDasharray="16 11" opacity={Math.sin(Math.PI * q) * 0.7} />; })}
        <Pen id="e" s={21} d={rr(HX - 82, HY - 74, 164, 178, 30)} c="#d8574a" dk="#8f2a22" lt="#f59b8c" b={[HX - 90, HY - 80, 180, 190]} n={120} /><path d={`M${HX + 8} ${HY - 40}L${HX - 32} ${HY + 24}H${HX - 4}L${HX - 12} ${HY + 72}L${HX + 32} ${HY + 4}H${HX + 4}Z`} fill="#fff6e4" stroke="#4a2e20" strokeWidth={5} strokeLinejoin="round" /><circle cx={HX + 54} cy={HY - 48} r={12} fill={beat > 0.5 ? '#ffe28a' : '#8f2a22'} stroke="#4a2e20" strokeWidth={4} />
        {/* pasport, cermin mata, jam, daun */}
        <g transform="rotate(-14 1800 600)"><Pen id="f" s={23} d={rr(1770, 470, 130, 180, 10)} c="#3f6f8f" dk="#244a63" lt="#86b3cf" b={[1760, 460, 150, 200]} n={80} /><circle cx={1835} cy={546} r={34} fill="none" stroke="#f0d08a" strokeWidth={6} /><path d="M1801 546H1869M1835 512Q1812 546 1835 580Q1858 546 1835 512M1806 606H1864" fill="none" stroke="#f0d08a" strokeWidth={5} /></g>
        <g transform={`rotate(${10 + 0.8 * wave(t, 1, 0.3)} 1280 180)`} fill="#4a3a30" fillOpacity={0.75} stroke="#4a2e20" strokeWidth={9}><path d="M1150 150H1236Q1240 226 1194 230Q1150 226 1150 150ZM1270 150H1356Q1356 226 1312 230Q1266 226 1270 150Z" /><path d="M1236 162Q1253 146 1270 162M1150 156L1126 144M1356 156L1380 144" fill="none" /><path d="M1166 164l26 0M1286 164l26 0" stroke="#fff" strokeWidth={6} opacity={0.7} strokeLinecap="round" /></g>
        <g transform="rotate(20 1290 920)"><path d="M1262 810H1318V1040H1262Z" fill="#a8643f" stroke="#4a2e20" strokeWidth={5} /><path d={hat(29, 1262, 830, 50, 210, 40)} stroke="#6b3a1f" strokeWidth={4} opacity={0.45} /><Pen id="g" s={25} d={ci(1290, 924, 56)} c="#f7efe0" dk="#d5bd93" lt="#fff" b={[1230, 860, 120, 120]} n={40} /><path d="M1290 924V890" stroke="#4a2e20" strokeWidth={7} strokeLinecap="round" transform={`rotate(${t * 360} 1290 924)`} /><path d="M1290 924H1312" stroke="#4a2e20" strokeWidth={7} strokeLinecap="round" /><circle cx={1290} cy={924} r={6} fill="#d14b3c" /></g>
        {[[70, 1090, 14], [150, 1110, 40], [20, 1040, -8]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + 3 * wave(t, 1, i * 0.2)})`}><Pen id={`h${i}`} s={31 + i} d="M0 0C-70 -90 -66 -230 0 -330C66 -230 70 -90 0 0Z" c={['#6f9a5a', '#8bb26a', '#557f4c'][i]} dk="#355a34" lt="#b9d79a" b={[-80, -330, 160, 330]} n={90} /><path d="M0 -10V-300" stroke="#355a34" strokeWidth={5} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
