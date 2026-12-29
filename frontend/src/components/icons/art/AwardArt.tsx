function AwardArt({ id }: { id: string }) {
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
          <stop offset="0" stopColor="#ff9480" stopOpacity="1" />
          <stop offset="1" stopColor="#ff394d" stopOpacity="1" />
        </linearGradient>
        <linearGradient id={`${id}-4`} x2=".45" y2="1">
          <stop offset="0" stopColor="#ffeca0" stopOpacity="0.84" />
          <stop offset="0.5" stopColor="#ffc22c" stopOpacity="0.84" />
          <stop offset="1" stopColor="#ffd982" stopOpacity="0.84" />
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
          <ellipse
            cx="43"
            cy="43"
            rx="43"
            ry="43"
            transform=" translate(21 8)"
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
          <ellipse
            cx="43"
            cy="43"
            rx="43"
            ry="43"
            transform=" translate(21 8)"
            fill="black"
          />
        </mask>
      </defs>
      <g mask={`url(#${id}-7)`}>
        <ellipse
          cx="39"
          cy="4"
          rx="39"
          ry="4"
          transform=" translate(25 110)"
          fill="#5475b8"
          fillOpacity="1"
          stroke="none"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.16"
          filter={`url(#${id}-1)`}
        />
        <path
          d="M 25 0 L 53 15 L 30 54 L 19 40 L 0 44 Z"
          transform=" translate(11 64)"
          fill={`url(#${id}-2)`}
          stroke="none"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="1"
        />
        <path
          d="M 28 0 L 0 15 L 23 54 L 34 40 L 53 44 Z"
          transform=" translate(64 64)"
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
            cx="39"
            cy="4"
            rx="39"
            ry="4"
            transform=" translate(25 110)"
            fill="#5475b8"
            fillOpacity="1"
            stroke="none"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="0.16"
            filter={`url(#${id}-1)`}
          />
          <path
            d="M 25 0 L 53 15 L 30 54 L 19 40 L 0 44 Z"
            transform=" translate(11 64)"
            fill={`url(#${id}-2)`}
            stroke="none"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="1"
          />
          <path
            d="M 28 0 L 0 15 L 23 54 L 34 40 L 53 44 Z"
            transform=" translate(64 64)"
            fill={`url(#${id}-3)`}
            stroke="none"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="1"
          />
        </g>
      </g>
      <ellipse
        cx="43"
        cy="43"
        rx="43"
        ry="43"
        transform=" translate(21 8)"
        fill={`url(#${id}-4)`}
        stroke="#ffffff"
        strokeOpacity="0.54"
        strokeWidth="0.7"
        strokeLinecap="round"
        opacity="1"
      />
      <g className="wj-move wj-twinkle">
        <path
          d="M 19 0 C 22 13 25 16 38 19 C 25 22 22 25 19 38 C 16 25 13 22 0 19 C 13 16 16 13 19 0 Z"
          transform=" translate(45 32)"
          fill="#ffffff"
          fillOpacity="1"
          stroke="none"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="1"
        />
      </g>
    </>
  );
}

export default AwardArt;
