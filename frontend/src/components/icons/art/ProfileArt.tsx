function ProfileArt({ id }: { id: string }) {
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
          <stop offset="0" stopColor="#ffda92" stopOpacity="1" />
          <stop offset="1" stopColor="#ff9222" stopOpacity="1" />
        </linearGradient>
        <linearGradient id={`${id}-3`} x2=".45" y2="1">
          <stop offset="0" stopColor="#dbfff7" stopOpacity="0.64" />
          <stop offset="1" stopColor="#72dce8" stopOpacity="0.64" />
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
            d="M 0 41 C 0 -14 102 -14 102 41 L 102 48 C 102 56 97 60 90 60 L 12 60 C 5 60 0 56 0 48 Z"
            transform=" translate(13 54)"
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
            d="M 0 41 C 0 -14 102 -14 102 41 L 102 48 C 102 56 97 60 90 60 L 12 60 C 5 60 0 56 0 48 Z"
            transform=" translate(13 54)"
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
        <g className="wj-move wj-nod">
          <ellipse
            cx="27"
            cy="27"
            rx="27"
            ry="27"
            transform=" translate(37 10)"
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
          <g className="wj-move wj-nod">
            <ellipse
              cx="27"
              cy="27"
              rx="27"
              ry="27"
              transform=" translate(37 10)"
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
        d="M 0 41 C 0 -14 102 -14 102 41 L 102 48 C 102 56 97 60 90 60 L 12 60 C 5 60 0 56 0 48 Z"
        transform=" translate(13 54)"
        fill={`url(#${id}-3)`}
        stroke="#ffffff"
        strokeOpacity="0.54"
        strokeWidth="0.7"
        strokeLinecap="round"
        opacity="1"
      />
      <path
        d="M 0 16 C 6 3 13 0 28 0 L 68 0 C 83 0 90 3 96 16 C 94 19 90 21 86 21 L 10 21 C 6 21 2 19 0 16 Z"
        transform=" translate(16 93)"
        fill={`url(#${id}-7)`}
        stroke="none"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="1"
      />
    </>
  );
}

export default ProfileArt;
