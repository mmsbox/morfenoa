function MaterialsArt({ id }: { id: string }) {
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
          <stop offset="0" stopColor="#ffde22" stopOpacity="1" />
          <stop offset="1" stopColor="#ffa900" stopOpacity="1" />
        </linearGradient>
        <linearGradient id={`${id}-4`} x2=".45" y2="1">
          <stop offset="0" stopColor="#60f4c2" stopOpacity="1" />
          <stop offset="1" stopColor="#00afac" stopOpacity="1" />
        </linearGradient>
        <linearGradient id={`${id}-5`} x2=".45" y2="1">
          <stop offset="0" stopColor="#e2eaff" stopOpacity="0.67" />
          <stop offset="1" stopColor="#859aff" stopOpacity="0.67" />
        </linearGradient>
        <filter
          id={`${id}-6`}
          x="-100%"
          y="-300%"
          width="300%"
          height="700%"
          colorInterpolationFilters="sRGB"
        >
          <feGaussianBlur stdDeviation="4.32" />
        </filter>
        <clipPath id={`${id}-7`}>
          <path
            d="M 0 0 L 110 0 L 104 54 C 103 62 99 66 91 66 L 19 66 C 11 66 7 62 6 54 Z"
            transform=" translate(9 46)"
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
          <path
            d="M 0 0 L 110 0 L 104 54 C 103 62 99 66 91 66 L 19 66 C 11 66 7 62 6 54 Z"
            transform=" translate(9 46)"
            fill="black"
          />
        </mask>
      </defs>
      <g mask={`url(#${id}-8)`}>
        <ellipse
          cx="43"
          cy="4"
          rx="43"
          ry="4"
          transform=" translate(21 110)"
          fill="#5475b8"
          fillOpacity="1"
          stroke="none"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.16"
          filter={`url(#${id}-1)`}
        />
        <g className="wj-move wj-pop">
          <ellipse
            cx="19"
            cy="19"
            rx="19"
            ry="19"
            transform=" translate(16 25)"
            fill={`url(#${id}-2)`}
            stroke="none"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="1"
          />
        </g>
        <g className="wj-move wj-pop wj-delay1">
          <path
            d="M 22 0 L 45 50 L 0 50 Z"
            transform=" translate(41 8)"
            fill={`url(#${id}-3)`}
            stroke="none"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="1"
          />
        </g>
        <g className="wj-move wj-pop wj-delay2">
          <rect
            width="34"
            height="36"
            rx="7"
            transform=" matrix(0.9713379748520297 -0.23770262642713458 0.23770262642713458 0.9713379748520297 74 33)"
            fill={`url(#${id}-4)`}
            stroke="none"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="1"
          />
        </g>
      </g>
      <g clipPath={`url(#${id}-7)`}>
        <g filter={`url(#${id}-6)`}>
          <ellipse
            cx="43"
            cy="4"
            rx="43"
            ry="4"
            transform=" translate(21 110)"
            fill="#5475b8"
            fillOpacity="1"
            stroke="none"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="0.16"
            filter={`url(#${id}-1)`}
          />
          <g className="wj-move wj-pop">
            <ellipse
              cx="19"
              cy="19"
              rx="19"
              ry="19"
              transform=" translate(16 25)"
              fill={`url(#${id}-2)`}
              stroke="none"
              strokeWidth="1"
              strokeLinecap="round"
              opacity="1"
            />
          </g>
          <g className="wj-move wj-pop wj-delay1">
            <path
              d="M 22 0 L 45 50 L 0 50 Z"
              transform=" translate(41 8)"
              fill={`url(#${id}-3)`}
              stroke="none"
              strokeWidth="1"
              strokeLinecap="round"
              opacity="1"
            />
          </g>
          <g className="wj-move wj-pop wj-delay2">
            <rect
              width="34"
              height="36"
              rx="7"
              transform=" matrix(0.9713379748520297 -0.23770262642713458 0.23770262642713458 0.9713379748520297 74 33)"
              fill={`url(#${id}-4)`}
              stroke="none"
              strokeWidth="1"
              strokeLinecap="round"
              opacity="1"
            />
          </g>
        </g>
      </g>
      <path
        d="M 0 0 L 110 0 L 104 54 C 103 62 99 66 91 66 L 19 66 C 11 66 7 62 6 54 Z"
        transform=" translate(9 46)"
        fill={`url(#${id}-5)`}
        stroke="#ffffff"
        strokeOpacity="0.54"
        strokeWidth="0.7"
        strokeLinecap="round"
        opacity="1"
      />
      <rect
        width="36"
        height="7"
        rx="3.5"
        transform=" translate(46 69)"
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

export default MaterialsArt;
