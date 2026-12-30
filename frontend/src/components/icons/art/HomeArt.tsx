function HomeArt({ id }: { id: string }) {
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
          <stop offset="0" stopColor="#438aff" stopOpacity="1" />
          <stop offset="1" stopColor="#103bff" stopOpacity="1" />
        </linearGradient>
        <linearGradient id={`${id}-4`} x2=".45" y2="1">
          <stop offset="0" stopColor="#eef3ff" stopOpacity="0.66" />
          <stop offset="0.5" stopColor="#c2d2ff" stopOpacity="0.66" />
          <stop offset="1" stopColor="#96b5ff" stopOpacity="0.66" />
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
            d="M 0 34 C 0 31 1 29 4 27 L 36 3 C 40 0 46 0 50 3 L 82 27 C 85 29 86 31 86 34 L 86 63 C 86 72 81 77 73 77 L 13 77 C 5 77 0 72 0 63 Z"
            transform=" translate(21 37)"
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
            d="M 0 34 C 0 31 1 29 4 27 L 36 3 C 40 0 46 0 50 3 L 82 27 C 85 29 86 31 86 34 L 86 63 C 86 72 81 77 73 77 L 13 77 C 5 77 0 72 0 63 Z"
            transform=" translate(21 37)"
            fill="black"
          />
        </mask>
        <linearGradient id={`${id}-8`} x2=".45" y2="1">
          <stop offset="0" stopColor="#438aff" stopOpacity="1" />
          <stop offset="1" stopColor="#103bff" stopOpacity="1" />
        </linearGradient>
      </defs>
      <g mask={`url(#${id}-7)`}>
        <ellipse
          cx="34"
          cy="4"
          rx="34"
          ry="4"
          transform=" translate(30 110)"
          fill="#5475b8"
          fillOpacity="1"
          stroke="none"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.16"
          filter={`url(#${id}-1)`}
        />
        <g className="wj-move wj-rise">
          <ellipse
            cx="20"
            cy="20"
            rx="20"
            ry="20"
            transform=" translate(69 9)"
            fill={`url(#${id}-2)`}
            stroke="none"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="1"
          />
        </g>
        <path
          d="M 3 35 L 45 3 C 49 0 55 0 59 3 L 101 35 C 109 42 100 54 92 48 L 52 18 L 12 48 C 4 54 -5 42 3 35 Z"
          transform=" translate(12 18)"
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
            cx="34"
            cy="4"
            rx="34"
            ry="4"
            transform=" translate(30 110)"
            fill="#5475b8"
            fillOpacity="1"
            stroke="none"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="0.16"
            filter={`url(#${id}-1)`}
          />
          <g className="wj-move wj-rise">
            <ellipse
              cx="20"
              cy="20"
              rx="20"
              ry="20"
              transform=" translate(69 9)"
              fill={`url(#${id}-2)`}
              stroke="none"
              strokeWidth="1"
              strokeLinecap="round"
              opacity="1"
            />
          </g>
          <path
            d="M 3 35 L 45 3 C 49 0 55 0 59 3 L 101 35 C 109 42 100 54 92 48 L 52 18 L 12 48 C 4 54 -5 42 3 35 Z"
            transform=" translate(12 18)"
            fill={`url(#${id}-3)`}
            stroke="none"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="1"
          />
        </g>
      </g>
      <path
        d="M 0 34 C 0 31 1 29 4 27 L 36 3 C 40 0 46 0 50 3 L 82 27 C 85 29 86 31 86 34 L 86 63 C 86 72 81 77 73 77 L 13 77 C 5 77 0 72 0 63 Z"
        transform=" translate(21 37)"
        fill={`url(#${id}-4)`}
        stroke="#ffffff"
        strokeOpacity="0.54"
        strokeWidth="0.7"
        strokeLinecap="round"
        opacity="1"
      />
      <path
        d="M 0 40 L 0 16 C 0 -5 32 -5 32 16 L 32 40 Z"
        transform=" translate(48 74)"
        fill={`url(#${id}-8)`}
        stroke="none"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="1"
      />
    </>
  );
}

export default HomeArt;
