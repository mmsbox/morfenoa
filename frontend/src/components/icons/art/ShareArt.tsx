function ShareArt({ id }: { id: string }) {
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
          <stop offset="0" stopColor="#438aff" stopOpacity="1" />
          <stop offset="1" stopColor="#103bff" stopOpacity="1" />
        </linearGradient>
        <linearGradient id={`${id}-3`} x2=".45" y2="1">
          <stop offset="0" stopColor="#dbfff7" stopOpacity="0.76" />
          <stop offset="1" stopColor="#72dce8" stopOpacity="0.76" />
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
            d="M 0 16 C 0 7 7 0 16 0 C 19 0 20 2 20 5 L 20 13 C 20 16 21 18 25 18 L 79 18 C 83 18 84 16 84 13 L 84 5 C 84 2 85 0 88 0 C 97 0 104 7 104 16 L 104 46 C 104 56 98 62 88 62 L 16 62 C 6 62 0 56 0 46 Z"
            transform=" translate(12 52)"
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
            d="M 0 16 C 0 7 7 0 16 0 C 19 0 20 2 20 5 L 20 13 C 20 16 21 18 25 18 L 79 18 C 83 18 84 16 84 13 L 84 5 C 84 2 85 0 88 0 C 97 0 104 7 104 16 L 104 46 C 104 56 98 62 88 62 L 16 62 C 6 62 0 56 0 46 Z"
            transform=" translate(12 52)"
            fill="black"
          />
        </mask>
      </defs>
      <g mask={`url(#${id}-6)`}>
        <ellipse
          cx="41"
          cy="4"
          rx="41"
          ry="4"
          transform=" translate(23 110)"
          fill="#5475b8"
          fillOpacity="1"
          stroke="none"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.16"
          filter={`url(#${id}-1)`}
        />
        <g className="wj-move wj-rise">
          <path
            d="M 26 2 C 28 0 32 0 34 2 L 59 28 C 61 31 59 34 56 34 L 42 34 L 42 78 L 18 78 L 18 34 L 4 34 C 1 34 -1 31 1 28 Z"
            transform=" translate(34 9)"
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
            cx="41"
            cy="4"
            rx="41"
            ry="4"
            transform=" translate(23 110)"
            fill="#5475b8"
            fillOpacity="1"
            stroke="none"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="0.16"
            filter={`url(#${id}-1)`}
          />
          <g className="wj-move wj-rise">
            <path
              d="M 26 2 C 28 0 32 0 34 2 L 59 28 C 61 31 59 34 56 34 L 42 34 L 42 78 L 18 78 L 18 34 L 4 34 C 1 34 -1 31 1 28 Z"
              transform=" translate(34 9)"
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
        d="M 0 16 C 0 7 7 0 16 0 C 19 0 20 2 20 5 L 20 13 C 20 16 21 18 25 18 L 79 18 C 83 18 84 16 84 13 L 84 5 C 84 2 85 0 88 0 C 97 0 104 7 104 16 L 104 46 C 104 56 98 62 88 62 L 16 62 C 6 62 0 56 0 46 Z"
        transform=" translate(12 52)"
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

export default ShareArt;
