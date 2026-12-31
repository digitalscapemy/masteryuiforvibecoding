import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

/** Isometrik kelabu: tangga bar bergerak turun tanpa henti; sebiji bola jingga melompat naik tetapi kekal di tempat. */
type V = [number, number, number];
const SX = 120, SZ = 74, B = 230;
const iso = ([x, y, z]: V): [number, number] => [1000 + (x - y) * 0.866, 560 + (x + y) * 0.5 - z];
const pg = (v: V[]) => v.map((p) => iso(p).map((q) => q.toFixed(1)).join(',')).join(' ');
export const W012BarEscalator: React.FC = () => {
  const t = useT(), k = t * 10, f = k - Math.floor(k), hop = Math.sin(f * Math.PI);
  const sq = f < 0.12 ? 1 - 0.2 * (1 - f / 0.12) : f > 0.9 ? 1 - 0.2 * ((f - 0.9) / 0.1) : 1.05;
  const st = Array.from({length: 24}, (_, i) => { const u = i - 12 + f, x = u * SX, z = -u * SZ; return {i, x, z}; });
  // bola: mendarat pada anak tangga yang pada f=0 berada di u=0
  const bx = (1 - 1) * 0, land = iso([bx, 0, 0]);
  const rail = (y: number, h: number) => [[-13 * SX, y, 13 * SZ + h], [13 * SX, y, -13 * SZ + h]] as V[];
  return (
    <AbsoluteFill style={{background: 'linear-gradient(135deg, #f3f3f1 0%, #dcdcd9 60%, #bdbdba 100%)'}}>
      <svg width={W} height={H}>
        <defs>
          <linearGradient id="w12f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8b8b8a" /><stop offset=".55" stopColor="#5f5f60" /><stop offset="1" stopColor="#444447" /></linearGradient>
          <linearGradient id="w12s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4b4b4e" /><stop offset="1" stopColor="#29292c" /></linearGradient>
          <radialGradient id="w12b" cx=".35" cy=".28" r=".8"><stop offset="0" stopColor="#ffd3a0" /><stop offset=".35" stopColor="#ff8a2a" /><stop offset="1" stopColor="#c84a08" /></radialGradient>
          <radialGradient id="w12h"><stop offset="0" stopColor="#000" stopOpacity=".5" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
        </defs>
        {Array.from({length: 9}, (_, i) => <path key={i} d={`M${-200 + i * 260} 1080L${560 + i * 260} ${1080 - 440}`} stroke="#fff" strokeWidth={3} opacity={0.4} />)}
        <polygon points={pg([[-13 * SX, B + 40, 13 * SZ - 560], [13 * SX, B + 40, -13 * SZ - 560], [13 * SX, B + 400, -13 * SZ - 560], [-13 * SX, B + 400, 13 * SZ - 560]])} fill="#8d8d8c" opacity={0.35} />
        <polygon points={pg([...rail(-B - 34, 120), ...rail(-B - 34, -60).reverse()])} fill="#d0d0cd" /><polyline points={pg(rail(-B - 34, 122))} stroke="#38383b" strokeWidth={26} strokeLinecap="round" fill="none" /><polyline points={pg(rail(-B - 34, 128))} stroke="#7a7a7c" strokeWidth={5} fill="none" />
        {st.map(({i, x, z}) => {
          const h = 640;
          return (
            <g key={i}>
              <polygon points={pg([[x + SX / 2, -B, z], [x + SX / 2, B, z], [x + SX / 2, B, z - SZ], [x + SX / 2, -B, z - SZ]])} fill="#4a4a4d" />
              {Array.from({length: 15}, (_, j) => <polygon key={j} points={pg([[x + SX / 2, -B + 12 + j * 30, z - 6], [x + SX / 2, -B + 24 + j * 30, z - 6], [x + SX / 2, -B + 24 + j * 30, z - SZ], [x + SX / 2, -B + 12 + j * 30, z - SZ]])} fill="#333336" />)}
              <polygon points={pg([[x - SX / 2, B, z], [x + SX / 2, B, z], [x + SX / 2, B, z - h], [x - SX / 2, B, z - h]])} fill="url(#w12f)" /><polygon points={pg([[x - SX / 2 + 5, B, z], [x - SX / 2 + 12, B, z], [x - SX / 2 + 12, B, z - h], [x - SX / 2 + 5, B, z - h]])} fill="#fff" opacity={0.22} />
              <polygon points={pg([[x - SX / 2, -B, z], [x + SX / 2, -B, z], [x + SX / 2, B, z], [x - SX / 2, B, z]])} fill="#efefec" />
              <polygon points={pg([[x + SX / 2 - 14, -B, z], [x + SX / 2, -B, z], [x + SX / 2, B, z], [x + SX / 2 - 14, B, z]])} fill="#ff8a2a" />
              {i === 11 && <ellipse cx={iso([x + (1 - f) * 0, 0, z])[0]} cy={iso([x, 0, z])[1]} rx={0} ry={0} />}
            </g>
          );
        })}
        <ellipse cx={land[0]} cy={land[1] + 8 + f * 0} rx={74 - 26 * hop} ry={26 - 8 * hop} fill="url(#w12h)" opacity={1 - 0.6 * hop} />
        <g transform={`translate(${land[0]} ${land[1] + 6 - hop * 190}) scale(${2 - sq} ${sq})`}><circle cy={-62} r={62} fill="url(#w12b)" /><ellipse cx={-20} cy={-90} rx={17} ry={10} fill="#fff" opacity={0.7} transform="rotate(-30 -20 -90)" /></g>
        <polygon points={pg([...rail(B + 34, 30), ...rail(B + 34, -90).reverse()])} fill="#dededb" opacity={0.96} /><polyline points={pg(rail(B + 34, 34))} stroke="#2f2f32" strokeWidth={28} strokeLinecap="round" fill="none" /><polyline points={pg(rail(B + 34, 40))} stroke="#808083" strokeWidth={5} strokeDasharray="60 20" strokeDashoffset={-t * 80 * 20} fill="none" />
      </svg>
    </AbsoluteFill>
  );
};
