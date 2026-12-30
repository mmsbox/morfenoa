function WordArt({ id }: { id: string }) {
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
          <stop offset="0" stopColor="#ff9480" stopOpacity="1" />
          <stop offset="1" stopColor="#ff394d" stopOpacity="1" />
        </linearGradient>
        <linearGradient id={`${id}-4`} x2=".45" y2="1">
          <stop offset="0" stopColor="#dbfff7" stopOpacity="0.58" />
          <stop offset="1" stopColor="#72dce8" stopOpacity="0.58" />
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
          <path
            d="M 9 0 L 77 0 C 83 0 86 3 86 9 L 86 59 L 63 82 L 9 82 C 3 82 0 79 0 73 L 0 9 C 0 3 3 0 9 0 Z"
            transform=" translate(15 32)"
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
          <path
            d="M 9 0 L 77 0 C 83 0 86 3 86 9 L 86 59 L 63 82 L 9 82 C 3 82 0 79 0 73 L 0 9 C 0 3 3 0 9 0 Z"
            transform=" translate(15 32)"
            fill="black"
          />
        </mask>
      </defs>
      <g mask={`url(#${id}-7)`}>
        <ellipse
          cx="38"
          cy="4"
          rx="38"
          ry="4"
          transform=" translate(26 110)"
          fill="#5475b8"
          fillOpacity="1"
          stroke="none"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.16"
          filter={`url(#${id}-1)`}
        />
        <g className="wj-move wj-write">
          <rect
            width="19"
            height="70"
            rx="4"
            transform=" matrix(0.7899922314973651 0.6131168519734338 -0.6131168519734338 0.7899922314973651 98 5) translate(0 0)"
            fill={`url(#${id}-2)`}
            stroke="none"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="1"
          />
        </g>
        <g className="wj-move wj-write">
          <rect
            width="19"
            height="11"
            rx="3"
            transform=" matrix(0.7899922314973651 0.6131168519734338 -0.6131168519734338 0.7899922314973651 98 5) translate(0 0)"
            fill={`url(#${id}-3)`}
            stroke="none"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="1"
          />
        </g>
        <g className="wj-move wj-write">
          <path
            d="M 0 0 L 19 0 L 9 19 Z"
            transform=" matrix(0.7899922314973651 0.6131168519734338 -0.6131168519734338 0.7899922314973651 98 5) translate(0 68)"
            fill="#e48023"
            fillOpacity="1"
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
            cx="38"
            cy="4"
            rx="38"
            ry="4"
            transform=" translate(26 110)"
            fill="#5475b8"
            fillOpacity="1"
            stroke="none"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="0.16"
            filter={`url(#${id}-1)`}
          />
          <g className="wj-move wj-write">
            <rect
              width="19"
              height="70"
              rx="4"
              transform=" matrix(0.7899922314973651 0.6131168519734338 -0.6131168519734338 0.7899922314973651 98 5) translate(0 0)"
              fill={`url(#${id}-2)`}
              stroke="none"
              strokeWidth="1"
              strokeLinecap="round"
              opacity="1"
            />
          </g>
          <g className="wj-move wj-write">
            <rect
              width="19"
              height="11"
              rx="3"
              transform=" matrix(0.7899922314973651 0.6131168519734338 -0.6131168519734338 0.7899922314973651 98 5) translate(0 0)"
              fill={`url(#${id}-3)`}
              stroke="none"
              strokeWidth="1"
              strokeLinecap="round"
              opacity="1"
            />
          </g>
          <g className="wj-move wj-write">
            <path
              d="M 0 0 L 19 0 L 9 19 Z"
              transform=" matrix(0.7899922314973651 0.6131168519734338 -0.6131168519734338 0.7899922314973651 98 5) translate(0 68)"
              fill="#e48023"
              fillOpacity="1"
              stroke="none"
              strokeWidth="1"
              strokeLinecap="round"
              opacity="1"
            />
          </g>
        </g>
      </g>
      <path
        d="M 9 0 L 77 0 C 83 0 86 3 86 9 L 86 59 L 63 82 L 9 82 C 3 82 0 79 0 73 L 0 9 C 0 3 3 0 9 0 Z"
        transform=" translate(15 32)"
        fill={`url(#${id}-4)`}
        stroke="#ffffff"
        strokeOpacity="0.54"
        strokeWidth="0.7"
        strokeLinecap="round"
        opacity="1"
      />
      <path
        d="M 0 23 L 0 6 C 0 2 2 0 6 0 L 23 0 Z"
        transform=" translate(78 91)"
        fill="#46b9c7"
        fillOpacity="1"
        stroke="none"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="1"
      />
      <rect
        width="39"
        height="4"
        rx="2"
        transform=" translate(30 73)"
        fill="#ffffff"
        fillOpacity="1"
        stroke="none"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="1"
      />
      <rect
        width="25"
        height="4"
        rx="2"
        transform=" translate(30 85)"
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

export default WordArt;
