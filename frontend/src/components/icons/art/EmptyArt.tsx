function EmptyArt({ id }: { id: string }) {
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
          <stop offset="0" stopColor="#ac87ff" stopOpacity="1" />
          <stop offset="1" stopColor="#7051ed" stopOpacity="1" />
        </linearGradient>
        <linearGradient id={`${id}-3`} x2=".45" y2="1">
          <stop offset="0" stopColor="#eef3ff" stopOpacity="0.68" />
          <stop offset="0.5" stopColor="#c2d2ff" stopOpacity="0.68" />
          <stop offset="1" stopColor="#96b5ff" stopOpacity="0.68" />
        </linearGradient>
        <filter
          id={`${id}-4`}
          x="-100%"
          y="-300%"
          width="300%"
          height="700%"
          colorInterpolationFilters="sRGB"
        >
          <feGaussianBlur stdDeviation="4.32" />
        </filter>
        <clipPath id={`${id}-5`}>
          <path
            d="M 12 0 L 76 0 C 83 0 83 9 76 9 L 72 9 L 72 15 C 82 18 88 25 88 35 L 88 62 C 88 73 83 78 72 78 L 16 78 C 5 78 0 73 0 62 L 0 35 C 0 25 6 18 16 15 L 16 9 L 12 9 C 5 9 5 0 12 0 Z"
            transform=" translate(20 36)"
          />
        </clipPath>
        <mask
          id={`${id}-6`}
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="128"
          height="128"
        >
          <rect width="128" height="128" fill="white" />
          <path
            d="M 12 0 L 76 0 C 83 0 83 9 76 9 L 72 9 L 72 15 C 82 18 88 25 88 35 L 88 62 C 88 73 83 78 72 78 L 16 78 C 5 78 0 73 0 62 L 0 35 C 0 25 6 18 16 15 L 16 9 L 12 9 C 5 9 5 0 12 0 Z"
            transform=" translate(20 36)"
            fill="black"
          />
        </mask>
      </defs>
      <g mask={`url(#${id}-6)`}>
        <ellipse
          cx="36"
          cy="4"
          rx="36"
          ry="4"
          transform=" translate(28 110)"
          fill="#5475b8"
          fillOpacity="1"
          stroke="none"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.16"
          filter={`url(#${id}-1)`}
        />
        <g className="wj-move wj-drift">
          <ellipse
            cx="32"
            cy="32"
            rx="32"
            ry="32"
            transform=" translate(32 7)"
            fill="none"
            stroke={`url(#${id}-2)`}
            strokeWidth="4"
            strokeLinecap="round"
            opacity="1"
            strokeDasharray="6 5"
          />
        </g>
      </g>
      <g clipPath={`url(#${id}-5)`}>
        <g filter={`url(#${id}-4)`}>
          <ellipse
            cx="36"
            cy="4"
            rx="36"
            ry="4"
            transform=" translate(28 110)"
            fill="#5475b8"
            fillOpacity="1"
            stroke="none"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="0.16"
            filter={`url(#${id}-1)`}
          />
          <g className="wj-move wj-drift">
            <ellipse
              cx="32"
              cy="32"
              rx="32"
              ry="32"
              transform=" translate(32 7)"
              fill="none"
              stroke={`url(#${id}-2)`}
              strokeWidth="4"
              strokeLinecap="round"
              opacity="1"
              strokeDasharray="6 5"
            />
          </g>
        </g>
      </g>
      <path
        d="M 12 0 L 76 0 C 83 0 83 9 76 9 L 72 9 L 72 15 C 82 18 88 25 88 35 L 88 62 C 88 73 83 78 72 78 L 16 78 C 5 78 0 73 0 62 L 0 35 C 0 25 6 18 16 15 L 16 9 L 12 9 C 5 9 5 0 12 0 Z"
        transform=" translate(20 36)"
        fill={`url(#${id}-3)`}
        stroke="#ffffff"
        strokeOpacity="0.54"
        strokeWidth="0.7"
        strokeLinecap="round"
        opacity="1"
      />
      <rect
        width="58"
        height="3"
        rx="1.5"
        transform=" translate(35 103)"
        fill="#ffffff"
        fillOpacity="1"
        stroke="none"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.65"
      />
    </>
  );
}

export default EmptyArt;
