import React from "react";

const EducationCircuit = () => {
  return (
    <svg
      className="absolute inset-0 w-full h-full z-0 lg:opacity-25 opacity-10"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient
          id="circuitGradient"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#10b981" stopOpacity="0.6" />
          <stop offset="50%" stopColor="#059669" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#047857" stopOpacity="0.2" />
        </linearGradient>

        <pattern
          id="educationCircuit"
          x="0"
          y="0"
          width="400"
          height="400"
          patternUnits="userSpaceOnUse"
        >
          <circle
            cx="200"
            cy="200"
            r="8"
            fill="url(#circuitGradient)"
            opacity="0.9"
          >
            <animate
              attributeName="r"
              values="8;10;8"
              dur="3s"
              repeatCount="indefinite"
            />
          </circle>

          <circle cx="100" cy="100" r="5" fill="#10b981" opacity="0.7">
            <animate
              attributeName="fill"
              values="#10b981;#059669;#10b981"
              dur="2s"
              repeatCount="indefinite"
            />
          </circle>
          <circle cx="300" cy="100" r="5" fill="#10b981" opacity="0.7">
            <animate
              attributeName="fill"
              values="#10b981;#059669;#10b981"
              dur="2s"
              repeatCount="indefinite"
              begin="0.5s"
            />
          </circle>
          <circle cx="100" cy="300" r="5" fill="#10b981" opacity="0.7">
            <animate
              attributeName="fill"
              values="#10b981;#059669;#10b981"
              dur="2s"
              repeatCount="indefinite"
              begin="1s"
            />
          </circle>
          <circle cx="300" cy="300" r="5" fill="#10b981" opacity="0.7">
            <animate
              attributeName="fill"
              values="#10b981;#059669;#10b981"
              dur="2s"
              repeatCount="indefinite"
              begin="1.5s"
            />
          </circle>

          <path
            d="M50 200 L70 185 L90 200 L70 215 Z"
            fill="#059669"
            opacity="0.6"
            transform="rotate(15 70 200)"
          />
          <path
            d="M350 200 L330 185 L310 200 L330 215 Z"
            fill="#059669"
            opacity="0.6"
            transform="rotate(-15 330 200)"
          />

          <path d="M200 50 L185 65 L215 65 Z" fill="#10b981" opacity="0.7" />
          <rect
            x="185"
            y="65"
            width="30"
            height="5"
            rx="2"
            fill="#10b981"
            opacity="0.7"
          />

          <path
            d="M150 150 L250 150"
            stroke="#10b981"
            strokeWidth="2"
            strokeDasharray="4,4"
            opacity="0.4"
            fill="none"
          >
            <animate
              attributeName="stroke-dashoffset"
              values="0;20"
              dur="2s"
              repeatCount="indefinite"
            />
          </path>
          <path
            d="M150 250 L250 250"
            stroke="#10b981"
            strokeWidth="2"
            strokeDasharray="4,4"
            opacity="0.4"
            fill="none"
          >
            <animate
              attributeName="stroke-dashoffset"
              values="0;20"
              dur="2s"
              repeatCount="indefinite"
              begin="1s"
            />
          </path>

          <path
            d="M200 200 L100 100"
            stroke="url(#circuitGradient)"
            strokeWidth="2"
            strokeDasharray="5,5"
            opacity="0.5"
            fill="none"
          >
            <animate
              attributeName="stroke-dashoffset"
              values="0;20"
              dur="1.5s"
              repeatCount="indefinite"
            />
          </path>
          <path
            d="M200 200 L300 100"
            stroke="url(#circuitGradient)"
            strokeWidth="2"
            strokeDasharray="5,5"
            opacity="0.5"
            fill="none"
          >
            <animate
              attributeName="stroke-dashoffset"
              values="0;20"
              dur="1.5s"
              repeatCount="indefinite"
              begin="0.3s"
            />
          </path>
          <path
            d="M200 200 L100 300"
            stroke="url(#circuitGradient)"
            strokeWidth="2"
            strokeDasharray="5,5"
            opacity="0.5"
            fill="none"
          >
            <animate
              attributeName="stroke-dashoffset"
              values="0;20"
              dur="1.5s"
              repeatCount="indefinite"
              begin="0.6s"
            />
          </path>
          <path
            d="M200 200 L300 300"
            stroke="url(#circuitGradient)"
            strokeWidth="2"
            strokeDasharray="5,5"
            opacity="0.5"
            fill="none"
          >
            <animate
              attributeName="stroke-dashoffset"
              values="0;20"
              dur="1.5s"
              repeatCount="indefinite"
              begin="0.9s"
            />
          </path>

          <rect
            x="150"
            y="150"
            width="100"
            height="100"
            rx="10"
            stroke="#10b981"
            strokeWidth="1.5"
            fill="none"
            opacity="0.3"
          />

          <circle cx="200" cy="50" r="3" fill="#10b981" opacity="0.8">
            <animate
              attributeName="cy"
              values="50;55;50"
              dur="2s"
              repeatCount="indefinite"
            />
          </circle>
          <circle cx="350" cy="200" r="3" fill="#10b981" opacity="0.8">
            <animate
              attributeName="cx"
              values="350;345;350"
              dur="2s"
              repeatCount="indefinite"
            />
          </circle>

          <path
            d="M100 150 L100 250"
            stroke="#059669"
            strokeWidth="2"
            opacity="0.4"
            fill="none"
          />
          <path
            d="M300 150 L300 250"
            stroke="#059669"
            strokeWidth="2"
            opacity="0.4"
            fill="none"
          />

          <rect
            x="95"
            y="145"
            width="10"
            height="10"
            rx="2"
            fill="#10b981"
            opacity="0.6"
          />
          <rect
            x="295"
            y="145"
            width="10"
            height="10"
            rx="2"
            fill="#10b981"
            opacity="0.6"
          />
          <rect
            x="95"
            y="245"
            width="10"
            height="10"
            rx="2"
            fill="#10b981"
            opacity="0.6"
          />
          <rect
            x="295"
            y="245"
            width="10"
            height="10"
            rx="2"
            fill="#10b981"
            opacity="0.6"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#educationCircuit)" />
    </svg>
  );
};

export default EducationCircuit;
