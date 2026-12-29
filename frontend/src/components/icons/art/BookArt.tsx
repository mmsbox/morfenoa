function BookArt({ id }: { id: string }) {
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
          <stop offset="0" stopColor="#526fff" stopOpacity="1" />
          <stop offset="1" stopColor="#1124df" stopOpacity="1" />
        </linearGradient>
        <linearGradient id={`${id}-3`} x2=".45" y2="1">
          <stop offset="0" stopColor="#ffdc33" stopOpacity="1" />
          <stop offset="1" stopColor="#ffae00" stopOpacity="1" />
        </linearGradient>
        <linearGradient id={`${id}-4`} x2=".45" y2="1">
          <stop offset="0" stopColor="#ff9e89" stopOpacity="1" />
          <stop offset="1" stopColor="#ff584e" stopOpacity="1" />
        </linearGradient>
        <linearGradient id={`${id}-5`} x2=".45" y2="1">
          <stop offset="0" stopColor="#84f4d3" stopOpacity="1" />
          <stop offset="1" stopColor="#19d5b4" stopOpacity="1" />
        </linearGradient>
        <linearGradient id={`${id}-6`} x2=".45" y2="1">
          <stop offset="0" stopColor="#dce5ff" stopOpacity="0.76" />
          <stop offset="0.5" stopColor="#a7bbff" stopOpacity="0.76" />
          <stop offset="1" stopColor="#7896ff" stopOpacity="0.76" />
        </linearGradient>
        <filter
          id={`${id}-7`}
          x="-100%"
          y="-300%"
          width="300%"
          height="700%"
          colorInterpolationFilters="sRGB"
        >
          <feGaussianBlur stdDeviation="4.8" />
        </filter>
        <clipPath id={`${id}-8`}>
          <rect width="91" height="94" rx="15" transform=" translate(10 20)" />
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
          <rect
            width="91"
            height="94"
            rx="15"
            transform=" translate(10 20)"
            fill="black"
          />
        </mask>
      </defs>
      <g mask={`url(#${id}-9)`}>
        <ellipse
          cx="41"
          cy="4"
          rx="41"
          ry="4"
          transform=" translate(18 110)"
          fill="#5475b8"
          fillOpacity="1"
          stroke="none"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.16"
          filter={`url(#${id}-1)`}
        />
        <rect
          width="94"
          height="98"
          rx="16"
          transform=" translate(17 13)"
          fill={`url(#${id}-2)`}
          stroke="none"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="1"
        />
        <g className="wj-move wj-tabs">
          <rect
            width="30"
            height="18"
            rx="6"
            transform=" translate(89 30)"
            fill={`url(#${id}-3)`}
            stroke="none"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="1"
          />
        </g>
        <g className="wj-move wj-tabs wj-delay1">
          <rect
            width="30"
            height="18"
            rx="6"
            transform=" translate(89 51)"
            fill={`url(#${id}-4)`}
            stroke="none"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="1"
          />
        </g>
        <g className="wj-move wj-tabs wj-delay2">
          <rect
            width="30"
            height="18"
            rx="6"
            transform=" translate(89 72)"
            fill={`url(#${id}-5)`}
            stroke="none"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="1"
          />
        </g>
      </g>
      <g clipPath={`url(#${id}-8)`}>
        <g filter={`url(#${id}-7)`}>
          <ellipse
            cx="41"
            cy="4"
            rx="41"
            ry="4"
            transform=" translate(18 110)"
            fill="#5475b8"
            fillOpacity="1"
            stroke="none"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="0.16"
            filter={`url(#${id}-1)`}
          />
          <rect
            width="94"
            height="98"
            rx="16"
            transform=" translate(17 13)"
            fill={`url(#${id}-2)`}
            stroke="none"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="1"
          />
          <g className="wj-move wj-tabs">
            <rect
              width="30"
              height="18"
              rx="6"
              transform=" translate(89 30)"
              fill={`url(#${id}-3)`}
              stroke="none"
              strokeWidth="1"
              strokeLinecap="round"
              opacity="1"
            />
          </g>
          <g className="wj-move wj-tabs wj-delay1">
            <rect
              width="30"
              height="18"
              rx="6"
              transform=" translate(89 51)"
              fill={`url(#${id}-4)`}
              stroke="none"
              strokeWidth="1"
              strokeLinecap="round"
              opacity="1"
            />
          </g>
          <g className="wj-move wj-tabs wj-delay2">
            <rect
              width="30"
              height="18"
              rx="6"
              transform=" translate(89 72)"
              fill={`url(#${id}-5)`}
              stroke="none"
              strokeWidth="1"
              strokeLinecap="round"
              opacity="1"
            />
          </g>
        </g>
      </g>
      <rect
        width="91"
        height="94"
        rx="15"
        transform=" translate(10 20)"
        fill={`url(#${id}-6)`}
        stroke="#ffffff"
        strokeOpacity="0.54"
        strokeWidth="0.7"
        strokeLinecap="round"
        opacity="1"
      />
      <rect
        width="1"
        height="92"
        rx="0.5"
        transform=" translate(25.5 21)"
        fill="#ffffff"
        fillOpacity="1"
        stroke="none"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.66"
      />
    </>
  );
}

export default BookArt;
