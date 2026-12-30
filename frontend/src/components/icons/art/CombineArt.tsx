function CombineArt({ id }: { id: string }) {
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
          <stop offset="0" stopColor="#b4ffeb" stopOpacity="0.61" />
          <stop offset="1" stopColor="#1ed9bc" stopOpacity="0.61" />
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
            cx="36"
            cy="36"
            rx="36"
            ry="36"
            transform=" translate(48 37)"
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
            cx="36"
            cy="36"
            rx="36"
            ry="36"
            transform=" translate(48 37)"
            fill="black"
          />
        </mask>
      </defs>
      <g mask={`url(#${id}-6)`}>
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
        <g className="wj-move wj-join">
          <ellipse
            cx="36"
            cy="36"
            rx="36"
            ry="36"
            transform=" translate(8 19)"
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
          <g className="wj-move wj-join">
            <ellipse
              cx="36"
              cy="36"
              rx="36"
              ry="36"
              transform=" translate(8 19)"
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
        cx="36"
        cy="36"
        rx="36"
        ry="36"
        transform=" translate(48 37)"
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

export default CombineArt;
