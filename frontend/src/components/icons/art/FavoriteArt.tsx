function FavoriteArt({ id }: { id: string }) {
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
          <stop offset="0" stopColor="#ff9480" stopOpacity="1" />
          <stop offset="1" stopColor="#ff394d" stopOpacity="1" />
        </linearGradient>
        <linearGradient id={`${id}-3`} x2=".45" y2="1">
          <stop offset="0" stopColor="#fbf5ff" stopOpacity="0.6" />
          <stop offset="0.5" stopColor="#d7d9ff" stopOpacity="0.6" />
          <stop offset="1" stopColor="#afbfff" stopOpacity="0.6" />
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
            d="M 43 11 C 28 -9 0 0 0 23 C 0 46 22 63 40 76 C 42 77 44 77 46 76 C 64 63 86 46 86 23 C 86 0 58 -9 43 11 Z"
            transform=" translate(8 36)"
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
            d="M 43 11 C 28 -9 0 0 0 23 C 0 46 22 63 40 76 C 42 77 44 77 46 76 C 64 63 86 46 86 23 C 86 0 58 -9 43 11 Z"
            transform=" translate(8 36)"
            fill="black"
          />
        </mask>
      </defs>
      <g mask={`url(#${id}-6)`}>
        <ellipse
          cx="35.5"
          cy="4"
          rx="35.5"
          ry="4"
          transform=" translate(21 110)"
          fill="#5475b8"
          fillOpacity="1"
          stroke="none"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.16"
          filter={`url(#${id}-1)`}
        />
        <g className="wj-move wj-beat">
          <path
            d="M 43 11 C 28 -9 0 0 0 23 C 0 46 22 63 40 76 C 42 77 44 77 46 76 C 64 63 86 46 86 23 C 86 0 58 -9 43 11 Z"
            transform=" translate(34 13)"
            fill={`url(#${id}-2)`}
            stroke="none"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="1"
          />
        </g>
      </g>
      <g clipPath={`url(#${id}-5)`}>
        <g filter={`url(#${id}-4)`}>
          <ellipse
            cx="35.5"
            cy="4"
            rx="35.5"
            ry="4"
            transform=" translate(21 110)"
            fill="#5475b8"
            fillOpacity="1"
            stroke="none"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="0.16"
            filter={`url(#${id}-1)`}
          />
          <g className="wj-move wj-beat">
            <path
              d="M 43 11 C 28 -9 0 0 0 23 C 0 46 22 63 40 76 C 42 77 44 77 46 76 C 64 63 86 46 86 23 C 86 0 58 -9 43 11 Z"
              transform=" translate(34 13)"
              fill={`url(#${id}-2)`}
              stroke="none"
              strokeWidth="1"
              strokeLinecap="round"
              opacity="1"
            />
          </g>
        </g>
      </g>
      <path
        d="M 43 11 C 28 -9 0 0 0 23 C 0 46 22 63 40 76 C 42 77 44 77 46 76 C 64 63 86 46 86 23 C 86 0 58 -9 43 11 Z"
        transform=" translate(8 36)"
        fill={`url(#${id}-3)`}
        stroke="#ffffff"
        strokeOpacity="0.54"
        strokeWidth="0.7"
        strokeLinecap="round"
        opacity="1"
      />
    </>
  );
}

export default FavoriteArt;
