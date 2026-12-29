function BellArt({ id }: { id: string }) {
  return (
    <>
      <defs>
        <filter
          id={`${id}-1`}
          x="-100%"
          y="-300%"
          width="300%"
          height="700%"
          colorInterpolationFilters="sRGB"
        >
          <feGaussianBlur stdDeviation="4.8" />
        </filter>
        <linearGradient id={`${id}-2`} x2=".45" y2="1">
          <stop offset="0" stopColor="#ffde22" stopOpacity="1" />
          <stop offset="1" stopColor="#ffa900" stopOpacity="1" />
        </linearGradient>
        <linearGradient id={`${id}-3`} x2=".45" y2="1">
          <stop offset="0" stopColor="#ffde22" stopOpacity="1" />
          <stop offset="1" stopColor="#ffa900" stopOpacity="1" />
        </linearGradient>
        <linearGradient id={`${id}-4`} x2=".45" y2="1">
          <stop offset="0" stopColor="#eef3ff" stopOpacity="0.83" />
          <stop offset="0.5" stopColor="#c2d2ff" stopOpacity="0.83" />
          <stop offset="1" stopColor="#96b5ff" stopOpacity="0.83" />
        </linearGradient>
        <filter
          id={`${id}-5`}
          x="-100%"
          y="-300%"
          width="300%"
          height="700%"
          colorInterpolationFilters="sRGB"
        >
          <feGaussianBlur stdDeviation="4.32" />
        </filter>
        <clipPath id={`${id}-6`}>
          <path
            d="M 12 36 C 15 -12 89 -12 92 36 C 94 53 98 53 102 60 C 107 69 99 75 91 75 L 13 75 C 5 75 -3 69 2 60 C 6 53 10 53 12 36 Z"
            transform=" translate(12 30)"
          />
        </clipPath>
        <mask
          id={`${id}-7`}
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="128"
          height="128"
        >
          <rect width="128" height="128" fill="white" />
          <path
            d="M 12 36 C 15 -12 89 -12 92 36 C 94 53 98 53 102 60 C 107 69 99 75 91 75 L 13 75 C 5 75 -3 69 2 60 C 6 53 10 53 12 36 Z"
            transform=" translate(12 30)"
            fill="black"
          />
        </mask>
        <linearGradient id={`${id}-8`} x2=".45" y2="1">
          <stop offset="0" stopColor="#ff9480" stopOpacity="1" />
          <stop offset="1" stopColor="#ff394d" stopOpacity="1" />
        </linearGradient>
      </defs>
      <g mask={`url(#${id}-7)`}>
        <ellipse
          cx="40"
          cy="4"
          rx="40"
          ry="4"
          transform=" translate(24 110)"
          fill="#5475b8"
          fillOpacity="1"
          stroke="none"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.16"
          filter={`url(#${id}-1)`}
        />
        <ellipse
          cx="14"
          cy="14"
          rx="14"
          ry="14"
          transform=" translate(50 89)"
          fill={`url(#${id}-2)`}
          stroke="none"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="1"
        />
        <ellipse
          cx="32"
          cy="32"
          rx="32"
          ry="32"
          transform=" translate(32 14)"
          fill={`url(#${id}-3)`}
          stroke="none"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="1"
        />
      </g>
      <g clipPath={`url(#${id}-6)`}>
        <g filter={`url(#${id}-5)`}>
          <ellipse
            cx="40"
            cy="4"
            rx="40"
            ry="4"
            transform=" translate(24 110)"
            fill="#5475b8"
            fillOpacity="1"
            stroke="none"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="0.16"
            filter={`url(#${id}-1)`}
          />
          <ellipse
            cx="14"
            cy="14"
            rx="14"
            ry="14"
            transform=" translate(50 89)"
            fill={`url(#${id}-2)`}
            stroke="none"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="1"
          />
          <ellipse
            cx="32"
            cy="32"
            rx="32"
            ry="32"
            transform=" translate(32 14)"
            fill={`url(#${id}-3)`}
            stroke="none"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="1"
          />
        </g>
      </g>
      <path
        d="M 12 36 C 15 -12 89 -12 92 36 C 94 53 98 53 102 60 C 107 69 99 75 91 75 L 13 75 C 5 75 -3 69 2 60 C 6 53 10 53 12 36 Z"
        transform=" translate(12 30)"
        fill={`url(#${id}-4)`}
        stroke="#ffffff"
        strokeOpacity="0.54"
        strokeWidth="0.7"
        strokeLinecap="round"
        opacity="1"
      />
      <ellipse
        cx="16"
        cy="16"
        rx="16"
        ry="16"
        transform=" translate(76 9)"
        fill={`url(#${id}-8)`}
        stroke="#ffffff"
        strokeOpacity="0.85"
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="1"
      />
    </>
  );
}

export default BellArt;
