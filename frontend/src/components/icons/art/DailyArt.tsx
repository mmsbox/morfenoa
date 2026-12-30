function DailyArt({ id }: { id: string }) {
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
          <stop offset="0" stopColor="#438aff" stopOpacity="1" />
          <stop offset="1" stopColor="#103bff" stopOpacity="1" />
        </linearGradient>
        <linearGradient id={`${id}-4`} x2=".45" y2="1">
          <stop offset="0" stopColor="#438aff" stopOpacity="1" />
          <stop offset="1" stopColor="#103bff" stopOpacity="1" />
        </linearGradient>
        <linearGradient id={`${id}-5`} x2=".45" y2="1">
          <stop offset="0" stopColor="#f4f7ff" stopOpacity="0.88" />
          <stop offset="0.5" stopColor="#d5e4ff" stopOpacity="0.88" />
          <stop offset="1" stopColor="#a7c5ff" stopOpacity="0.88" />
        </linearGradient>
        <filter
          id={`${id}-6`}
          x="-100%"
          y="-300%"
          width="300%"
          height="700%"
          colorInterpolationFilters="sRGB"
        >
          <feGaussianBlur stdDeviation="4.32" />
        </filter>
        <clipPath id={`${id}-7`}>
          <path
            d="M 0 4 C 0 1 1 0 4 0 L 92 0 C 95 0 96 1 96 4 L 96 56 C 96 66 91 71 81 71 L 15 71 C 5 71 0 66 0 56 Z"
            transform=" translate(16 43)"
          />
        </clipPath>
        <mask
          id={`${id}-8`}
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="128"
          height="128"
        >
          <rect width="128" height="128" fill="white" />
          <path
            d="M 0 4 C 0 1 1 0 4 0 L 92 0 C 95 0 96 1 96 4 L 96 56 C 96 66 91 71 81 71 L 15 71 C 5 71 0 66 0 56 Z"
            transform=" translate(16 43)"
            fill="black"
          />
        </mask>
        <linearGradient id={`${id}-9`} x2=".45" y2="1">
          <stop offset="0" stopColor="#ffde22" stopOpacity="1" />
          <stop offset="1" stopColor="#ffa900" stopOpacity="1" />
        </linearGradient>
      </defs>
      <g mask={`url(#${id}-8)`}>
        <ellipse
          cx="42"
          cy="4"
          rx="42"
          ry="4"
          transform=" translate(22 110)"
          fill="#5475b8"
          fillOpacity="1"
          stroke="none"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.16"
          filter={`url(#${id}-1)`}
        />
        <rect
          width="96"
          height="45"
          rx="15"
          transform=" translate(16 22)"
          fill={`url(#${id}-2)`}
          stroke="none"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="1"
        />
        <rect
          width="12"
          height="24"
          rx="6"
          transform=" translate(37 11)"
          fill={`url(#${id}-3)`}
          stroke="none"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="1"
        />
        <rect
          width="12"
          height="24"
          rx="6"
          transform=" translate(79 11)"
          fill={`url(#${id}-4)`}
          stroke="none"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="1"
        />
      </g>
      <g clipPath={`url(#${id}-7)`}>
        <g filter={`url(#${id}-6)`}>
          <ellipse
            cx="42"
            cy="4"
            rx="42"
            ry="4"
            transform=" translate(22 110)"
            fill="#5475b8"
            fillOpacity="1"
            stroke="none"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="0.16"
            filter={`url(#${id}-1)`}
          />
          <rect
            width="96"
            height="45"
            rx="15"
            transform=" translate(16 22)"
            fill={`url(#${id}-2)`}
            stroke="none"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="1"
          />
          <rect
            width="12"
            height="24"
            rx="6"
            transform=" translate(37 11)"
            fill={`url(#${id}-3)`}
            stroke="none"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="1"
          />
          <rect
            width="12"
            height="24"
            rx="6"
            transform=" translate(79 11)"
            fill={`url(#${id}-4)`}
            stroke="none"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="1"
          />
        </g>
      </g>
      <path
        d="M 0 4 C 0 1 1 0 4 0 L 92 0 C 95 0 96 1 96 4 L 96 56 C 96 66 91 71 81 71 L 15 71 C 5 71 0 66 0 56 Z"
        transform=" translate(16 43)"
        fill={`url(#${id}-5)`}
        stroke="#ffffff"
        strokeOpacity="0.54"
        strokeWidth="0.7"
        strokeLinecap="round"
        opacity="1"
      />
      <g className="wj-move wj-twinkle">
        <path
          d="M 19 0 C 22 13 25 16 38 19 C 25 22 22 25 19 38 C 16 25 13 22 0 19 C 13 16 16 13 19 0 Z"
          transform=" translate(45 58)"
          fill={`url(#${id}-9)`}
          stroke="none"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="1"
        />
      </g>
    </>
  );
}

export default DailyArt;
