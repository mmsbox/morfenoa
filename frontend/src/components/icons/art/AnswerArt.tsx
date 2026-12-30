function AnswerArt({ id }: { id: string }) {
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
          <stop offset="0" stopColor="#ffb900" stopOpacity="1" />
          <stop offset="1" stopColor="#fb8900" stopOpacity="1" />
        </linearGradient>
        <linearGradient id={`${id}-4`} x2=".45" y2="1">
          <stop offset="0" stopColor="#eef3ff" stopOpacity="0.56" />
          <stop offset="0.5" stopColor="#c2d2ff" stopOpacity="0.56" />
          <stop offset="1" stopColor="#96b5ff" stopOpacity="0.56" />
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
          <rect width="108" height="68" rx="13" transform=" translate(10 42)" />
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
          <rect
            width="108"
            height="68"
            rx="13"
            transform=" translate(10 42)"
            fill="black"
          />
        </mask>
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
        <g className="wj-move wj-idea">
          <ellipse
            cx="27"
            cy="27"
            rx="27"
            ry="27"
            transform=" translate(37 7)"
            fill={`url(#${id}-2)`}
            stroke="none"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="1"
          />
        </g>
        <g className="wj-move wj-idea">
          <rect
            width="20"
            height="15"
            rx="5"
            transform=" translate(54 55)"
            fill={`url(#${id}-3)`}
            stroke="none"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="1"
          />
        </g>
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
          <g className="wj-move wj-idea">
            <ellipse
              cx="27"
              cy="27"
              rx="27"
              ry="27"
              transform=" translate(37 7)"
              fill={`url(#${id}-2)`}
              stroke="none"
              strokeWidth="1"
              strokeLinecap="round"
              opacity="1"
            />
          </g>
          <g className="wj-move wj-idea">
            <rect
              width="20"
              height="15"
              rx="5"
              transform=" translate(54 55)"
              fill={`url(#${id}-3)`}
              stroke="none"
              strokeWidth="1"
              strokeLinecap="round"
              opacity="1"
            />
          </g>
        </g>
      </g>
      <rect
        width="108"
        height="68"
        rx="13"
        transform=" translate(10 42)"
        fill={`url(#${id}-4)`}
        stroke="#ffffff"
        strokeOpacity="0.54"
        strokeWidth="0.7"
        strokeLinecap="round"
        opacity="1"
      />
      <path
        d="M 0 3 L 47 35 C 50 37 54 37 57 35 L 104 3 L 96 0 L 8 0 Z"
        transform=" translate(12 45)"
        fill="#ffffff"
        fillOpacity="1"
        stroke="none"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.35"
      />
      <path
        d="M 0 0 L 46 31 C 49 33 53 33 56 31 L 102 0"
        transform=" translate(13 49)"
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.85"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="1"
      />
    </>
  );
}

export default AnswerArt;
