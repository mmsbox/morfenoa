function NextQuizArt({ id }: { id: string }) {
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
          <stop offset="0" stopColor="#b7ecff" stopOpacity="1" />
          <stop offset="1" stopColor="#ecfff8" stopOpacity="1" />
        </linearGradient>
        <linearGradient id={`${id}-3`} x2=".45" y2="1">
          <stop offset="0" stopColor="#ffde22" stopOpacity="1" />
          <stop offset="1" stopColor="#ffa900" stopOpacity="1" />
        </linearGradient>
        <linearGradient id={`${id}-4`} x2=".45" y2="1">
          <stop offset="0" stopColor="#64ebc9" stopOpacity="1" />
          <stop offset="1" stopColor="#00b99f" stopOpacity="1" />
        </linearGradient>
        <linearGradient id={`${id}-5`} x2=".45" y2="1">
          <stop offset="0" stopColor="#438aff" stopOpacity="1" />
          <stop offset="1" stopColor="#103bff" stopOpacity="1" />
        </linearGradient>
        <linearGradient id={`${id}-6`} x2=".45" y2="1">
          <stop offset="0" stopColor="#c6e2ff" stopOpacity="0.83" />
          <stop offset="1" stopColor="#6281ff" stopOpacity="0.83" />
        </linearGradient>
        <filter
          id={`${id}-7`}
          x="-100%"
          y="-300%"
          width="300%"
          height="700%"
          colorInterpolationFilters="sRGB"
        >
          <feGaussianBlur stdDeviation="4.32" />
        </filter>
        <clipPath id={`${id}-8`}>
          <path
            d="M 0 0 L 42 13 L 42 108 L 0 99 Z"
            transform=" translate(24 13)"
          />
        </clipPath>
        <mask
          id={`${id}-9`}
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="128"
          height="128"
        >
          <rect width="128" height="128" fill="white" />
          <path
            d="M 0 0 L 42 13 L 42 108 L 0 99 Z"
            transform=" translate(24 13)"
            fill="black"
          />
        </mask>
      </defs>
      <g mask={`url(#${id}-9)`}>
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
        <rect
          width="76"
          height="96"
          rx="9"
          transform=" translate(27 16)"
          fill={`url(#${id}-2)`}
          stroke="none"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="1"
        />
        <g className="wj-move wj-sun">
          <ellipse
            cx="12.5"
            cy="12.5"
            rx="12.5"
            ry="12.5"
            transform=" translate(68 33)"
            fill={`url(#${id}-3)`}
            stroke="none"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="1"
          />
        </g>
        <path
          d="M 0 17 C 20 6 34 0 50 2 C 61 3 69 9 74 14 L 74 47 L 0 47 Z"
          transform=" translate(28 63)"
          fill={`url(#${id}-4)`}
          stroke="none"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="1"
        />
        <path
          d="M 0 99 L 0 6 C 0 2 2 0 6 0 L 76 0 C 80 0 82 2 82 6 L 82 99"
          transform=" translate(24 13)"
          fill="none"
          stroke={`url(#${id}-5)`}
          strokeWidth="6"
          strokeLinecap="round"
          opacity="1"
        />
      </g>
      <g clipPath={`url(#${id}-8)`}>
        <g filter={`url(#${id}-7)`}>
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
          <rect
            width="76"
            height="96"
            rx="9"
            transform=" translate(27 16)"
            fill={`url(#${id}-2)`}
            stroke="none"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="1"
          />
          <g className="wj-move wj-sun">
            <ellipse
              cx="12.5"
              cy="12.5"
              rx="12.5"
              ry="12.5"
              transform=" translate(68 33)"
              fill={`url(#${id}-3)`}
              stroke="none"
              strokeWidth="1"
              strokeLinecap="round"
              opacity="1"
            />
          </g>
          <path
            d="M 0 17 C 20 6 34 0 50 2 C 61 3 69 9 74 14 L 74 47 L 0 47 Z"
            transform=" translate(28 63)"
            fill={`url(#${id}-4)`}
            stroke="none"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="1"
          />
          <path
            d="M 0 99 L 0 6 C 0 2 2 0 6 0 L 76 0 C 80 0 82 2 82 6 L 82 99"
            transform=" translate(24 13)"
            fill="none"
            stroke={`url(#${id}-5)`}
            strokeWidth="6"
            strokeLinecap="round"
            opacity="1"
          />
        </g>
      </g>
      <path
        d="M 0 0 L 42 13 L 42 108 L 0 99 Z"
        transform=" translate(24 13)"
        fill={`url(#${id}-6)`}
        stroke="#ffffff"
        strokeOpacity="0.54"
        strokeWidth="0.7"
        strokeLinecap="round"
        opacity="1"
      />
      <ellipse
        cx="4"
        cy="4"
        rx="4"
        ry="4"
        transform=" translate(53 64)"
        fill="#ffffff"
        fillOpacity="1"
        stroke="none"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="1"
      />
    </>
  );
}

export default NextQuizArt;
