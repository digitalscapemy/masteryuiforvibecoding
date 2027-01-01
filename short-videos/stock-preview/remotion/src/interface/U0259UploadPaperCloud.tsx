import {H, wave, useT, W} from '../lib';
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;
const Ln = ({x, y, w, n = 3, g = 26, h = 10, f = '#ccd', k = 0}: any) => <g fill={f}>{Array.from({length: n}, (_, i) => <rect key={i} x={x} y={y + i * g} width={Math.max(0, w * [1, 0.86, 0.94, 0.62, 0.8][(i + k) % 5])} height={h} rx={h / 2} />)}</g>;

const cloud = (s: number) => `M${-300 * s} ${90 * s}A${90 * s} ${90 * s} 0 0 1 ${-280 * s} ${-80 * s}A${120 * s} ${120 * s} 0 0 1 ${-60 * s} ${-150 * s}A${140 * s} ${140 * s} 0 0 1 ${190 * s} ${-110 * s}A${100 * s} ${100 * s} 0 0 1 ${290 * s} ${90 * s}Z`;
const art = (t: number) => {
const Cl = ({x, y, s, c, d = 16, o = 0.28}: any) => <g transform={`translate(${x} ${y})`}>{[1, 0.66, 0.33].map((k) => <path key={k} d={cloud(s)} fill="#0b2f66" opacity={o / 3} transform={`translate(${d * 0.3 * k} ${d * k * 1.5})`} />)}<path d={cloud(s)} fill={c} /><path d={cloud(s)} fill="none" stroke="#fff" strokeWidth={4} opacity={0.5} transform="translate(0 2)" /></g>;
const D = Array.from({length: 6}, (_, i) => { const p = mod(t + i / 6); return {i, p, x: 1240 + [-150, 90, -30, 170, -90, 40][i] + 30 * Math.sin(p * 9 + i), y: lerp(1180, 300, p), r: 12 * Math.sin(p * 8 + i * 2), s: lerp(1.1, 0.5, p)}; });
const Doc = ({x, y, r, s, i}: any) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M-66 -86H36L70 -52V90H-66Z" fill="#0b2f66" opacity={0.22} transform="translate(8 16)" /><path d="M-66 -86H36L70 -52V90H-66Z" fill="#fff" /><path d="M36 -86L70 -52H36Z" fill="#b9d6f5" /><B x={-44} y={-52} w={60} h={44} r={4} f={['#ffb45a', '#ff8fa3', '#7bd3b4'][i % 3]} /><Ln x={-44} y={10} w={92} n={4} g={19} h={8} f="#c5d8ee" /></g>;
return <><B x={0} y={0} w={W} h={H} f="#2f7fd6" />{['#3b8be0', '#4f9be9', '#66acf1', '#86c1f8'].map((c, i) => <path key={c} d={`M0 ${250 + i * 200}Q480 ${150 + i * 200 + 24 * wave(t, 1, i / 4)} 960 ${250 + i * 200}T1920 ${230 + i * 200}V1080H0Z`} fill={c} />)}<Cl x={420 + 20 * wave(t, 1)} y={180} s={0.5} c="#bcdcfb" /><Cl x={1700 + 20 * wave(t, 1, 0.5)} y={620} s={0.55} c="#bcdcfb" />
<Cl x={1240} y={320} s={1.45} c="#9fcbf7" d={24} /><Cl x={1240 + 10 * wave(t, 1, 0.2)} y={350} s={1.25} c="#c9e3fd" d={22} />{D.map((d) => <Doc key={d.i} {...d} />)}<Cl x={1240 + 14 * wave(t, 1, 0.6)} y={430} s={1.02} c="#ffffff" d={24} /><g transform={`translate(1240 ${420 - 12 * Math.abs(wave(t, 3))})`}><path d="M0 -76L74 6H32V70H-32V6H-74Z" fill="#0b2f66" opacity={0.25} transform="translate(4 10)" /><path d="M0 -76L74 6H32V70H-32V6H-74Z" fill="#ff9d45" /></g></>;
};

export const U0259UploadPaperCloud = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art(useT())}</svg>;
