import { useId } from "react";

// ガラス玉の絵（影・色・反射・ふちの光）。色は GlassOrb.css の --orb-〇〇 から受け取る
function GlassArt() {
  // ガラス玉を何個並べても、SVGの中のidが重ならないようにする
  const id = useId();
  const url = (name: string) => `url(#${id}${name})`;

  const colors = [
    { name: "light", color: "var(--orb-light)" },
    { name: "main", color: "var(--orb-main)" },
    { name: "soft", color: "var(--orb-soft)" },
  ];

  return (
    <svg className="glass-art" viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        {colors.map(({ name, color }) => (
          <radialGradient key={name} id={`${id}${name}`}>
            <stop offset="0" stopColor={color} stopOpacity=".8" />
            <stop offset=".5" stopColor={color} stopOpacity=".5" />
            <stop offset="1" stopColor={color} stopOpacity="0" />
          </radialGradient>
        ))}
        <radialGradient id={`${id}body`} cx=".55" cy=".56" r=".585">
          <stop offset="0" stopColor="#fff" stopOpacity=".62" />
          <stop offset=".5" stopColor="#fff" stopOpacity=".36" />
          <stop offset=".76" stopColor="var(--orb-mid)" stopOpacity=".42" />
          <stop offset=".89" stopColor="var(--orb-deep)" stopOpacity=".5" />
          <stop offset="1" stopColor="var(--orb-edge)" stopOpacity=".62" />
        </radialGradient>
        <radialGradient id={`${id}shadow`}>
          <stop offset="0" stopColor="var(--orb-edge)" stopOpacity=".42" />
          <stop offset="1" stopColor="var(--orb-edge)" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}glow`}>
          <stop offset="0" stopColor="#fff4d8" stopOpacity=".95" />
          <stop offset="1" stopColor="#fff4d8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}rim`} x1=".12" y1=".08" x2=".88" y2=".92">
          <stop offset="0" stopColor="#fff" stopOpacity=".9" />
          <stop offset=".24" stopColor="#fff" stopOpacity=".45" />
          <stop offset=".46" stopColor="#fff" stopOpacity=".08" />
          <stop offset=".66" stopColor="#fff" stopOpacity=".12" />
          <stop offset=".86" stopColor="#fff8e6" stopOpacity=".95" />
          <stop offset="1" stopColor="#fff" />
        </linearGradient>
        <linearGradient id={`${id}inner`} x1=".9" y1=".95" x2=".1" y2=".05">
          <stop offset="0" stopColor="#fff" stopOpacity=".8" />
          <stop offset=".35" stopColor="#fff" stopOpacity=".25" />
          <stop offset=".7" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="var(--orb-edge)" stopOpacity=".35" />
        </linearGradient>
        <linearGradient id={`${id}shine`} x2=".7" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".98" />
          <stop offset="1" stopColor="#fff" stopOpacity=".25" />
        </linearGradient>
        <filter id={`${id}blur`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
        <filter id={`${id}soften`}>
          <feGaussianBlur stdDeviation=".7" />
        </filter>
        <clipPath id={`${id}clip`}>
          <circle cx="100" cy="100" r="97" />
        </clipPath>
      </defs>

      {/* 床に落ちる影と、ガラスを通った光 */}
      <g className="glass-art-shadow">
        <ellipse cx="108" cy="197" rx="92" ry="19" fill={url("shadow")} />
        <ellipse cx="124" cy="200" rx="34" ry="7" fill={url("glow")} />
      </g>

      <g clipPath={url("clip")}>
        {/* 中の色 */}
        <ellipse cx="52" cy="66" rx="84" ry="92" fill={url("light")} />
        <ellipse cx="150" cy="122" rx="88" ry="94" fill={url("main")} />
        <ellipse cx="92" cy="180" rx="90" ry="48" fill={url("soft")} />
        <circle cx="100" cy="100" r="97" fill={url("body")} />

        {/* 下のふちに集まる光 */}
        <g className="glass-art-light">
          <path
            d="M60 176A86 86 0 0 0 184 88A98 98 0 0 1 60 176Z"
            fill="#fffaf0"
            opacity=".95"
            filter={url("blur")}
          />
          <path
            d="M92 184A86 86 0 0 0 180 120A96 96 0 0 1 92 184Z"
            fill="#fff"
            opacity=".9"
            filter={url("soften")}
          />
          <path
            d="M22 132A84 84 0 0 0 48 168A92 92 0 0 1 22 132Z"
            fill="#fff"
            opacity=".5"
            filter={url("soften")}
          />
        </g>
      </g>

      {/* ガラスの厚みと、白いふち */}
      <circle
        cx="100"
        cy="100"
        r="89"
        fill="none"
        stroke={url("inner")}
        strokeWidth="1.4"
      />
      <circle
        cx="100"
        cy="100"
        r="96.6"
        fill="none"
        stroke={url("rim")}
        strokeWidth="1.5"
      />

      {/* 左上の反射 */}
      <g className="glass-art-shine">
        <path
          d="M35 53C43 36 60 23 82 18C88 17 90 24 84 27C68 33 56 43 48 57C44 64 32 61 35 53Z"
          fill={url("shine")}
          filter={url("soften")}
        />
        <ellipse
          cx="30"
          cy="70"
          rx="3"
          ry="4.6"
          transform="rotate(20 30 70)"
          fill="#fff"
          opacity=".85"
        />
      </g>
    </svg>
  );
}

export default GlassArt;
