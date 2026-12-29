function JarArt({ id }: { id: string }) {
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
          <stop offset="0" stopColor="#ffdd00" stopOpacity="1" />
          <stop offset="1" stopColor="#ff9500" stopOpacity="1" />
        </linearGradient>
        <linearGradient id={`${id}-3`} x2=".45" y2="1">
          <stop offset="0" stopColor="#dee8ff" stopOpacity="0.65" />
          <stop offset="0.5" stopColor="#b0c6ff" stopOpacity="0.65" />
          <stop offset="1" stopColor="#7d9fff" stopOpacity="0.65" />
        </linearGradient>
        <filter
          id={`${id}-4`}
          x="-100%"
          y="-300%"
          width="300%"
          height="700%"
          colorInterpolationFilters="sRGB"
        >
          <feGaussianBlur stdDeviation="3.84" />
        </filter>
        <clipPath id={`${id}-5`}>
          <path
            d="M 13 0 L 63 0 C 69 0 69 8 63 8 L 60 8 L 60 13 C 72 18 76 25 76 36 L 76 63 C 76 74 71 79 60 79 L 16 79 C 5 79 0 74 0 63 L 0 36 C 0 25 4 18 16 13 L 16 8 L 13 8 C 7 8 7 0 13 0 Z"
            transform=" matrix(0.984808 0.173648 -0.173648 0.984808 13.99 -9.97) translate(26 35)"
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
            d="M 13 0 L 63 0 C 69 0 69 8 63 8 L 60 8 L 60 13 C 72 18 76 25 76 36 L 76 63 C 76 74 71 79 60 79 L 16 79 C 5 79 0 74 0 63 L 0 36 C 0 25 4 18 16 13 L 16 8 L 13 8 C 7 8 7 0 13 0 Z"
            transform=" matrix(0.984808 0.173648 -0.173648 0.984808 13.99 -9.97) translate(26 35)"
            fill="black"
          />
        </mask>
        <linearGradient id={`${id}-7`} x2=".45" y2="1">
          <stop offset="0" stopColor="#56bfff" stopOpacity="1" />
          <stop offset="0.5" stopColor="#1780ff" stopOpacity="1" />
          <stop offset="1" stopColor="#364afa" stopOpacity="1" />
        </linearGradient>
      </defs>
      <g mask={`url(#${id}-6)`}>
        <ellipse
          cx="34.5"
          cy="4"
          rx="34.5"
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
        <g className="wj-move wj-drop">
          <path
            d="M 24 0 C 27 0 26 18 46 22 C 49 23 49 25 46 26 C 28 29 27 42 26 48 C 25 51 23 51 22 48 C 20 35 14 28 2 26 C -1 25 -1 23 2 22 C 20 18 21 0 24 0 Z"
            transform=" matrix(0.984808 0.173648 -0.173648 0.984808 13.99 -9.97) translate(40 5)"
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
            cx="34.5"
            cy="4"
            rx="34.5"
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
          <g className="wj-move wj-drop">
            <path
              d="M 24 0 C 27 0 26 18 46 22 C 49 23 49 25 46 26 C 28 29 27 42 26 48 C 25 51 23 51 22 48 C 20 35 14 28 2 26 C -1 25 -1 23 2 22 C 20 18 21 0 24 0 Z"
              transform=" matrix(0.984808 0.173648 -0.173648 0.984808 13.99 -9.97) translate(40 5)"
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
        d="M 13 0 L 63 0 C 69 0 69 8 63 8 L 60 8 L 60 13 C 72 18 76 25 76 36 L 76 63 C 76 74 71 79 60 79 L 16 79 C 5 79 0 74 0 63 L 0 36 C 0 25 4 18 16 13 L 16 8 L 13 8 C 7 8 7 0 13 0 Z"
        transform=" matrix(0.984808 0.173648 -0.173648 0.984808 13.99 -9.97) translate(26 35)"
        fill={`url(#${id}-3)`}
        stroke="#ffffff"
        strokeOpacity="0.54"
        strokeWidth="0.7"
        strokeLinecap="round"
        opacity="1"
      />
      <path
        d="M 0 6 C 31 -13 46 18 76 4 L 76 18 C 76 29 71 34 60 34 L 16 34 C 5 34 0 29 0 18 Z"
        transform=" matrix(0.984808 0.173648 -0.173648 0.984808 13.99 -9.97) translate(26 80)"
        fill={`url(#${id}-7)`}
        stroke="none"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="1"
      />
    </>
  );
}

export default JarArt;
