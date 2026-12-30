function SourceArt({ id }: { id: string }) {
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
          <stop offset="0" stopColor="#ff9480" stopOpacity="1" />
          <stop offset="1" stopColor="#ff394d" stopOpacity="1" />
        </linearGradient>
        <linearGradient id={`${id}-4`} x2=".45" y2="1">
          <stop offset="0" stopColor="#eef3ff" stopOpacity="0.75" />
          <stop offset="0.5" stopColor="#c2d2ff" stopOpacity="0.75" />
          <stop offset="1" stopColor="#96b5ff" stopOpacity="0.75" />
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
          <rect width="80" height="89" rx="11" transform=" translate(19 27)" />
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
            width="80"
            height="89"
            rx="11"
            transform=" translate(19 27)"
            fill="black"
          />
        </mask>
      </defs>
      <g mask={`url(#${id}-7)`}>
        <ellipse
          cx="37"
          cy="4"
          rx="37"
          ry="4"
          transform=" translate(27 110)"
          fill="#5475b8"
          fillOpacity="1"
          stroke="none"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.16"
          filter={`url(#${id}-1)`}
        />
        <rect
          width="78"
          height="93"
          rx="12"
          transform=" translate(29 15)"
          fill={`url(#${id}-2)`}
          stroke="none"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="1"
        />
        <g className="wj-move wj-mark">
          <path
            d="M 0 0 L 24 0 L 24 52 L 12 44 L 0 52 Z"
            transform=" translate(68 6)"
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
            cx="37"
            cy="4"
            rx="37"
            ry="4"
            transform=" translate(27 110)"
            fill="#5475b8"
            fillOpacity="1"
            stroke="none"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="0.16"
            filter={`url(#${id}-1)`}
          />
          <rect
            width="78"
            height="93"
            rx="12"
            transform=" translate(29 15)"
            fill={`url(#${id}-2)`}
            stroke="none"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="1"
          />
          <g className="wj-move wj-mark">
            <path
              d="M 0 0 L 24 0 L 24 52 L 12 44 L 0 52 Z"
              transform=" translate(68 6)"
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
        width="80"
        height="89"
        rx="11"
        transform=" translate(19 27)"
        fill={`url(#${id}-4)`}
        stroke="#ffffff"
        strokeOpacity="0.54"
        strokeWidth="0.7"
        strokeLinecap="round"
        opacity="1"
      />
      <rect
        width="45"
        height="4"
        rx="2"
        transform=" translate(35 63)"
        fill="#ffffff"
        fillOpacity="1"
        stroke="none"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.9"
      />
      <rect
        width="41"
        height="4"
        rx="2"
        transform=" translate(35 76)"
        fill="#ffffff"
        fillOpacity="1"
        stroke="none"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.9"
      />
      <rect
        width="29"
        height="4"
        rx="2"
        transform=" translate(35 89)"
        fill="#ffffff"
        fillOpacity="1"
        stroke="none"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.9"
      />
    </>
  );
}

export default SourceArt;
