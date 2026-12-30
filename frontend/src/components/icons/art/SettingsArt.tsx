function SettingsArt({ id }: { id: string }) {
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
          <stop offset="0" stopColor="#eef3ff" stopOpacity="0.78" />
          <stop offset="0.5" stopColor="#c2d2ff" stopOpacity="0.78" />
          <stop offset="1" stopColor="#96b5ff" stopOpacity="0.78" />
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
          <ellipse
            cx="40"
            cy="40"
            rx="40"
            ry="40"
            transform=" translate(24 24)"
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
          <ellipse
            cx="40"
            cy="40"
            rx="40"
            ry="40"
            transform=" translate(24 24)"
            fill="black"
          />
        </mask>
        <linearGradient id={`${id}-7`} x2=".45" y2="1">
          <stop offset="0" stopColor="#438aff" stopOpacity="1" />
          <stop offset="1" stopColor="#103bff" stopOpacity="1" />
        </linearGradient>
      </defs>
      <g mask={`url(#${id}-6)`}>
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
        <g className="wj-move wj-turn">
          <path
            d="M 97.716 40.845 L 109.992 44.424 L 109.992 65.576 L 97.716 69.155 L 95.214 75.195 L 101.364 86.407 L 86.407 101.364 L 75.195 95.214 L 69.155 97.716 L 65.576 109.992 L 44.424 109.992 L 40.845 97.716 L 34.805 95.214 L 23.593 101.364 L 8.636 86.407 L 14.786 75.195 L 12.284 69.155 L 0.008 65.576 L 0.008 44.424 L 12.284 40.845 L 14.786 34.805 L 8.636 23.593 L 23.593 8.636 L 34.805 14.786 L 40.845 12.284 L 44.424 0.008 L 65.576 0.008 L 69.155 12.284 L 75.195 14.786 L 86.407 8.636 L 101.364 23.593 L 95.214 34.805 Z"
            transform=" translate(9 9)"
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
          <g className="wj-move wj-turn">
            <path
              d="M 97.716 40.845 L 109.992 44.424 L 109.992 65.576 L 97.716 69.155 L 95.214 75.195 L 101.364 86.407 L 86.407 101.364 L 75.195 95.214 L 69.155 97.716 L 65.576 109.992 L 44.424 109.992 L 40.845 97.716 L 34.805 95.214 L 23.593 101.364 L 8.636 86.407 L 14.786 75.195 L 12.284 69.155 L 0.008 65.576 L 0.008 44.424 L 12.284 40.845 L 14.786 34.805 L 8.636 23.593 L 23.593 8.636 L 34.805 14.786 L 40.845 12.284 L 44.424 0.008 L 65.576 0.008 L 69.155 12.284 L 75.195 14.786 L 86.407 8.636 L 101.364 23.593 L 95.214 34.805 Z"
              transform=" translate(9 9)"
              fill={`url(#${id}-2)`}
              stroke="none"
              strokeWidth="1"
              strokeLinecap="round"
              opacity="1"
            />
          </g>
        </g>
      </g>
      <ellipse
        cx="40"
        cy="40"
        rx="40"
        ry="40"
        transform=" translate(24 24)"
        fill={`url(#${id}-3)`}
        stroke="#ffffff"
        strokeOpacity="0.54"
        strokeWidth="0.7"
        strokeLinecap="round"
        opacity="1"
      />
      <ellipse
        cx="15"
        cy="15"
        rx="15"
        ry="15"
        transform=" translate(49 49)"
        fill={`url(#${id}-7)`}
        stroke="#ffffff"
        strokeOpacity="0.8"
        strokeWidth="0.8"
        strokeLinecap="round"
        opacity="1"
      />
    </>
  );
}

export default SettingsArt;
