function HintArt({ id }: { id: string }) {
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
          <stop offset="0" stopColor="#4283ff" stopOpacity="1" />
          <stop offset="1" stopColor="#1428e9" stopOpacity="1" />
        </linearGradient>
        <linearGradient id={`${id}-3`} x2=".45" y2="1">
          <stop offset="0" stopColor="#ffaf9c" stopOpacity="1" />
          <stop offset="1" stopColor="#ff5148" stopOpacity="1" />
        </linearGradient>
        <linearGradient id={`${id}-4`} x2=".45" y2="1">
          <stop offset="0" stopColor="#ffdf34" stopOpacity="1" />
          <stop offset="1" stopColor="#ff9800" stopOpacity="1" />
        </linearGradient>
        <linearGradient id={`${id}-5`} x2=".45" y2="1">
          <stop offset="0" stopColor="#e4eeff" stopOpacity="0.49" />
          <stop offset="0.5" stopColor="#bdd1ff" stopOpacity="0.49" />
          <stop offset="1" stopColor="#91baff" stopOpacity="0.49" />
        </linearGradient>
        <filter
          id={`${id}-6`}
          x="-100%"
          y="-300%"
          width="300%"
          height="700%"
          colorInterpolationFilters="sRGB"
        >
          <feGaussianBlur stdDeviation="3.84" />
        </filter>
        <clipPath id={`${id}-7`}>
          <ellipse
            cx="43"
            cy="43"
            rx="43"
            ry="43"
            transform=" translate(8 24)"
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
          <ellipse
            cx="43"
            cy="43"
            rx="43"
            ry="43"
            transform=" translate(8 24)"
            fill="black"
          />
        </mask>
      </defs>
      <g mask={`url(#${id}-8)`}>
        <ellipse
          cx="32"
          cy="4"
          rx="32"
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
        <rect
          width="48"
          height="17"
          rx="8.5"
          transform=" matrix(0.707107 0.707107 -0.707107 0.707107 85 80)"
          fill={`url(#${id}-2)`}
          stroke="none"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="1"
        />
        <g className="wj-move wj-orbit">
          <ellipse
            cx="21"
            cy="21"
            rx="21"
            ry="21"
            transform=" translate(68 10)"
            fill={`url(#${id}-3)`}
            stroke="none"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="1"
          />
        </g>
        <g className="wj-move wj-orbit">
          <path
            d="M 48 2 C 75 -8 57 14 26 23 C -5 32 -7 22 10 13"
            transform=" translate(58 17)"
            fill="none"
            stroke={`url(#${id}-4)`}
            strokeWidth="5"
            strokeLinecap="round"
            opacity="1"
          />
        </g>
      </g>
      <g clipPath={`url(#${id}-7)`}>
        <g filter={`url(#${id}-6)`}>
          <ellipse
            cx="32"
            cy="4"
            rx="32"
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
          <rect
            width="48"
            height="17"
            rx="8.5"
            transform=" matrix(0.707107 0.707107 -0.707107 0.707107 85 80)"
            fill={`url(#${id}-2)`}
            stroke="none"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="1"
          />
          <g className="wj-move wj-orbit">
            <ellipse
              cx="21"
              cy="21"
              rx="21"
              ry="21"
              transform=" translate(68 10)"
              fill={`url(#${id}-3)`}
              stroke="none"
              strokeWidth="1"
              strokeLinecap="round"
              opacity="1"
            />
          </g>
          <g className="wj-move wj-orbit">
            <path
              d="M 48 2 C 75 -8 57 14 26 23 C -5 32 -7 22 10 13"
              transform=" translate(58 17)"
              fill="none"
              stroke={`url(#${id}-4)`}
              strokeWidth="5"
              strokeLinecap="round"
              opacity="1"
            />
          </g>
        </g>
      </g>
      <ellipse
        cx="43"
        cy="43"
        rx="43"
        ry="43"
        transform=" translate(8 24)"
        fill={`url(#${id}-5)`}
        stroke="#ffffff"
        strokeOpacity="0.54"
        strokeWidth="0.7"
        strokeLinecap="round"
        opacity="1"
      />
    </>
  );
}

export default HintArt;
