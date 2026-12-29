function RandomPickArt({ id }: { id: string }) {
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
          <stop offset="0" stopColor="#f4f5ff" stopOpacity="0.8" />
          <stop offset="0.5" stopColor="#b8cfff" stopOpacity="0.8" />
          <stop offset="1" stopColor="#7eabff" stopOpacity="0.8" />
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
          <rect
            width="86"
            height="86"
            rx="18"
            transform=" matrix(0.9780309147241483 0.20845989984609956 -0.20845989984609956 0.9780309147241483 24 12) translate(0 0)"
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
          <rect
            width="86"
            height="86"
            rx="18"
            transform=" matrix(0.9780309147241483 0.20845989984609956 -0.20845989984609956 0.9780309147241483 24 12) translate(0 0)"
            fill="black"
          />
        </mask>
      </defs>
      <g mask={`url(#${id}-6)`}>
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
        <rect
          width="84"
          height="84"
          rx="18"
          transform=" matrix(0.9838436927881214 -0.17902957342582418 0.17902957342582418 0.9838436927881214 22 25)"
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
          <rect
            width="84"
            height="84"
            rx="18"
            transform=" matrix(0.9838436927881214 -0.17902957342582418 0.17902957342582418 0.9838436927881214 22 25)"
            fill={`url(#${id}-2)`}
            stroke="none"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="1"
          />
        </g>
      </g>
      <rect
        width="86"
        height="86"
        rx="18"
        transform=" matrix(0.9780309147241483 0.20845989984609956 -0.20845989984609956 0.9780309147241483 24 12) translate(0 0)"
        fill={`url(#${id}-3)`}
        stroke="#ffffff"
        strokeOpacity="0.54"
        strokeWidth="0.7"
        strokeLinecap="round"
        opacity="1"
      />
      <ellipse
        cx="8"
        cy="8"
        rx="8"
        ry="8"
        transform=" matrix(0.9780309147241483 0.20845989984609956 -0.20845989984609956 0.9780309147241483 24 12) translate(14 14)"
        fill="#ffffff"
        fillOpacity="1"
        stroke="none"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.95"
      />
      <ellipse
        cx="8"
        cy="8"
        rx="8"
        ry="8"
        transform=" matrix(0.9780309147241483 0.20845989984609956 -0.20845989984609956 0.9780309147241483 24 12) translate(56 14)"
        fill="#ffffff"
        fillOpacity="1"
        stroke="none"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.95"
      />
      <ellipse
        cx="8"
        cy="8"
        rx="8"
        ry="8"
        transform=" matrix(0.9780309147241483 0.20845989984609956 -0.20845989984609956 0.9780309147241483 24 12) translate(35 35)"
        fill="#ffffff"
        fillOpacity="1"
        stroke="none"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.95"
      />
      <ellipse
        cx="8"
        cy="8"
        rx="8"
        ry="8"
        transform=" matrix(0.9780309147241483 0.20845989984609956 -0.20845989984609956 0.9780309147241483 24 12) translate(14 56)"
        fill="#ffffff"
        fillOpacity="1"
        stroke="none"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.95"
      />
      <ellipse
        cx="8"
        cy="8"
        rx="8"
        ry="8"
        transform=" matrix(0.9780309147241483 0.20845989984609956 -0.20845989984609956 0.9780309147241483 24 12) translate(56 56)"
        fill="#ffffff"
        fillOpacity="1"
        stroke="none"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.95"
      />
    </>
  );
}

export default RandomPickArt;
