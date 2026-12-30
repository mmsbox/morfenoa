function ReunionArt({ id }: { id: string }) {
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
          <stop offset="0" stopColor="#ffca2d" stopOpacity="1" />
          <stop offset="1" stopColor="#ff6930" stopOpacity="1" />
        </linearGradient>
        <linearGradient id={`${id}-3`} x2=".45" y2="1">
          <stop offset="0" stopColor="#eef3ff" stopOpacity="0.58" />
          <stop offset="0.5" stopColor="#c2d2ff" stopOpacity="0.58" />
          <stop offset="1" stopColor="#96b5ff" stopOpacity="0.58" />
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
            d="M 0 0 L 78 0 C 78 26 63 34 48 46 C 63 58 78 66 78 92 L 0 92 C 0 66 15 58 30 46 C 15 34 0 26 0 0 Z"
            transform=" translate(25 18)"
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
            d="M 0 0 L 78 0 C 78 26 63 34 48 46 C 63 58 78 66 78 92 L 0 92 C 0 66 15 58 30 46 C 15 34 0 26 0 0 Z"
            transform=" translate(25 18)"
            fill="black"
          />
        </mask>
        <linearGradient id={`${id}-7`} x2=".45" y2="1">
          <stop offset="0" stopColor="#ffde22" stopOpacity="1" />
          <stop offset="1" stopColor="#ffa900" stopOpacity="1" />
        </linearGradient>
        <linearGradient id={`${id}-8`} x2=".45" y2="1">
          <stop offset="0" stopColor="#438aff" stopOpacity="1" />
          <stop offset="1" stopColor="#103bff" stopOpacity="1" />
        </linearGradient>
        <linearGradient id={`${id}-9`} x2=".45" y2="1">
          <stop offset="0" stopColor="#438aff" stopOpacity="1" />
          <stop offset="1" stopColor="#103bff" stopOpacity="1" />
        </linearGradient>
      </defs>
      <g mask={`url(#${id}-6)`}>
        <ellipse
          cx="36"
          cy="4"
          rx="36"
          ry="4"
          transform=" translate(28 110)"
          fill="#5475b8"
          fillOpacity="1"
          stroke="none"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.16"
          filter={`url(#${id}-1)`}
        />
        <ellipse
          cx="28"
          cy="28"
          rx="28"
          ry="28"
          transform=" translate(56 12)"
          fill={`url(#${id}-2)`}
          stroke="none"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="1"
        />
      </g>
      <g clipPath={`url(#${id}-5)`}>
        <g filter={`url(#${id}-4)`}>
          <ellipse
            cx="36"
            cy="4"
            rx="36"
            ry="4"
            transform=" translate(28 110)"
            fill="#5475b8"
            fillOpacity="1"
            stroke="none"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="0.16"
            filter={`url(#${id}-1)`}
          />
          <ellipse
            cx="28"
            cy="28"
            rx="28"
            ry="28"
            transform=" translate(56 12)"
            fill={`url(#${id}-2)`}
            stroke="none"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="1"
          />
        </g>
      </g>
      <path
        d="M 0 0 L 78 0 C 78 26 63 34 48 46 C 63 58 78 66 78 92 L 0 92 C 0 66 15 58 30 46 C 15 34 0 26 0 0 Z"
        transform=" translate(25 18)"
        fill={`url(#${id}-3)`}
        stroke="#ffffff"
        strokeOpacity="0.54"
        strokeWidth="0.7"
        strokeLinecap="round"
        opacity="1"
      />
      <path
        d="M 0 26 C 15 22 19 5 26 0 C 33 5 37 22 52 26 Z"
        transform=" translate(38 81)"
        fill={`url(#${id}-7)`}
        stroke="none"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="1"
      />
      <rect
        width="88"
        height="10"
        rx="5"
        transform=" translate(20 12)"
        fill={`url(#${id}-8)`}
        stroke="none"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="1"
      />
      <rect
        width="88"
        height="10"
        rx="5"
        transform=" translate(20 106)"
        fill={`url(#${id}-9)`}
        stroke="none"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="1"
      />
    </>
  );
}

export default ReunionArt;
