import { useState } from "react";

const SendIcon = () => (
  <svg
    width="40"
    height="40"
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12.3338 10.5333L26.4838 5.81668C32.8338 3.70001 36.2838 7.16668 34.1838 13.5167L29.4671 27.6667C26.3005 37.1833 21.1005 37.1833 17.9338 27.6667L16.5338 23.4667L12.3338 22.0667C2.81712 18.9 2.81712 13.7167 12.3338 10.5333Z"
      stroke="url(#paint0_linear_65_1178)"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M16.8496 22.7499L22.8163 16.7666"
      stroke="url(#paint1_linear_65_1178)"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <defs>
      <linearGradient
        id="paint0_linear_65_1178"
        x1="19.9977"
        y1="5.19507"
        x2="19.9977"
        y2="34.8042"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#83CFEF" />
        <stop offset="1" stopColor="#4578A5" />
      </linearGradient>
      <linearGradient
        id="paint1_linear_65_1178"
        x1="19.8329"
        y1="16.7666"
        x2="19.8329"
        y2="22.7499"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#83CFEF" />
        <stop offset="1" stopColor="#4578A5" />
      </linearGradient>
    </defs>
  </svg>
);

const NetworkIcon = () => (
  <svg
    width="40"
    height="40"
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M28.2666 10.2834C31.5999 12.6001 33.8999 16.2834 34.3666 20.5334"
      stroke="#F1F1F1"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M5.81641 20.6167C6.24974 16.3834 8.51641 12.7 11.8164 10.3667"
      stroke="#F1F1F1"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M13.6504 34.8999C15.5837 35.8832 17.7837 36.4332 20.1004 36.4332C22.3337 36.4332 24.4337 35.9332 26.3171 35.0166"
      stroke="#F1F1F1"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M20.1001 12.8333C22.6591 12.8333 24.7335 10.7589 24.7335 8.19998C24.7335 5.64106 22.6591 3.56665 20.1001 3.56665C17.5412 3.56665 15.4668 5.64106 15.4668 8.19998C15.4668 10.7589 17.5412 12.8333 20.1001 12.8333Z"
      stroke="#F1F1F1"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M8.05033 33.2C10.6092 33.2 12.6837 31.1256 12.6837 28.5667C12.6837 26.0078 10.6092 23.9333 8.05033 23.9333C5.49141 23.9333 3.41699 26.0078 3.41699 28.5667C3.41699 31.1256 5.49141 33.2 8.05033 33.2Z"
      stroke="#F1F1F1"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M31.9497 33.2C34.5087 33.2 36.5831 31.1256 36.5831 28.5667C36.5831 26.0078 34.5087 23.9333 31.9497 23.9333C29.3908 23.9333 27.3164 26.0078 27.3164 28.5667C27.3164 31.1256 29.3908 33.2 31.9497 33.2Z"
      stroke="#F1F1F1"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const BoltIcon = () => (
  <svg
    width="40"
    height="40"
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M10.1498 22.1332H15.2998V34.1332C15.2998 36.9332 16.8165 37.4999 18.6665 35.3999L31.2832 21.0666C32.8332 19.3166 32.1832 17.8666 29.8332 17.8666H24.6832V5.86658C24.6832 3.06658 23.1665 2.49991 21.3165 4.59991L8.69984 18.9332C7.16651 20.6999 7.81651 22.1332 10.1498 22.1332Z"
      stroke="url(#paint0_linear_65_1180)"
      strokeWidth="3"
      strokeMiterlimit="10"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <defs>
      <linearGradient
        id="paint0_linear_65_1180"
        x1="19.9973"
        y1="3.33179"
        x2="19.9973"
        y2="36.668"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#83CFEF" />
        <stop offset="1" stopColor="#4578A5" />
      </linearGradient>
    </defs>
  </svg>
);

const DashedArrow = ({ flip = false }) => (
  <div
    className={`hidden md:flex items-center justify-center w-24 flex-shrink-0 ${flip ? "scale-x-[-1]" : ""}`}
  >
    <svg viewBox="0 0 100 30" className="w-full" fill="none">
      <path
        d="M5 15 Q30 5 50 15 Q70 25 90 15"
        stroke="#93c5fd"
        strokeWidth="2"
        strokeDasharray="6 4"
        fill="none"
      />
      <polygon points="90,10 100,15 90,20" fill="#93c5fd" />
    </svg>
  </div>
);

const cards = [
  {
    id: 1,
    icon: <SendIcon />,
    title: "Lorem Ipsum",
    desc: "An enim nullam tempor sapien gravida donec enim ipsum",
    active: false,
  },
  {
    id: 2,
    icon: <NetworkIcon />,
    title: "Lorem Ipsum",
    desc: "An enim nullam tempor sapien gravida donec enim ipsum",
    active: true,
  },
  {
    id: 3,
    icon: <BoltIcon />,
    title: "Lorem Ipsum",
    desc: "An enim nullam tempor sapien gravida donec enim ipsum",
    active: false,
  },
];

export default function Section3() {
  const [activeCard, setActiveCard] = useState(2);

  return (
    <section className="relative w-full flex flex-col items-center justify-center px-6 py-22 overflow-hidden bg-gradient-to-b from-white to-blue-50">
      {/* Background blobs */}
      <div
        className="pointer-events-none absolute top-0 left-0 w-72 h-72 rounded-full opacity-40"
        style={{
          background:
            "radial-gradient(circle, #bfdbfe 0%, #e0f2fe 60%, transparent 100%)",
          filter: "blur(40px)",
          transform: "translate(-30%, -20%)",
        }}
      />
      <div
        className="pointer-events-none absolute top-0 right-0 w-80 h-72 rounded-full opacity-30"
        style={{
          background:
            "radial-gradient(circle, #bae6fd 0%, #e0f7fa 70%, transparent 100%)",
          filter: "blur(50px)",
          transform: "translate(20%, -10%)",
        }}
      />
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 w-96 h-48 rounded-full opacity-20"
        style={{
          background: "radial-gradient(circle, #93c5fd 0%, transparent 80%)",
          filter: "blur(60px)",
          transform: "translateX(-50%)",
        }}
      />

      {/* Heading */}
      <div className="relative z-10 text-center mb-16 max-w-3xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-5 tracking-tight">
          How Do We Do It
        </h2>
        <p className="text-gray-800 md:text-lg leading-tight">
          Our Promoting Team operates across social networks to promote your
          profiles, build your online reputation, and run targeted marketing
          campaigns.
        </p>
      </div>

      {/* Cards Row */}
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-6 md:gap-0 w-full xl:max-w-5xl">
        {cards.map((card, idx) => {
          const isActive = activeCard === card.id;
          return (
            <div key={card.id} className="flex items-center">
              {/* Card */}
              <div
                onClick={() => setActiveCard(card.id)}
                className={`
                  relative flex flex-col items-center text-center cursor-pointer
                  rounded-2xl px-6 py-10 w-63
                  transition-all duration-300
                  ${
                    isActive
                      ? "bg-white shadow-2xl border border-sky-300 scale-105"
                      : "bg-white/60 border border-gray-200 hover:shadow-lg hover:scale-102"
                  }
                `}
                style={
                  isActive
                    ? {
                        boxShadow: "0px 10px 57.2px rgba(131, 207, 239, 0.65)",
                      }
                    : {}
                }
              >
                {/* Icon circle */}
                <div
                  className={`
                    flex items-center justify-center w-16 h-16 rounded-full mb-6 transition-all duration-300
                    ${
                      isActive
                        ? "bg-gradient-to-br from-blue-200 to-[#4578A5] text-white shadow-lg"
                        : "bg-blue-50 text-blue-400"
                    }
                  `}
                >
                  {card.icon}
                </div>

                <h3 className="text-lg font-semibold text-black mb-2">
                  {card.title}
                </h3>
                <p className="text-sm text-gray-800 leading-tight">
                  {card.desc}
                </p>
              </div>

              {/* Arrow between cards */}
              {idx < cards.length - 1 && <DashedArrow flip={idx === 1} />}
            </div>
          );
        })}
      </div>

      {/* Decorative SVGs added by user request */}
      <div className="absolute top-10 right-[0.5%] opacity-80 text-6xl transform -rotate-12 pointer-events-none">
        <svg
          width="198"
          height="145"
          viewBox="0 0 198 145"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g opacity="0.6" filter="url(#filter0_f_65_1072)">
            <path
              d="M191.546 27.8838C180.367 36.8451 169.72 35.6536 161.95 34.7917C154.979 34.0185 151.708 33.8157 147.272 37.3648C142.848 40.9138 142.316 44.146 141.556 51.13C140.706 58.8999 139.54 69.547 128.361 78.5083C117.181 87.4697 106.534 86.2782 98.7642 85.4163C91.7929 84.6431 88.5227 84.4403 84.0864 87.9893C79.6627 91.5384 79.1304 94.7705 78.3699 101.742C77.5206 109.512 76.3545 120.159 65.175 129.12C53.9956 138.082 43.3485 136.89 35.5786 136.028C28.6073 135.255 25.337 135.052 20.9007 138.601L8.22559 122.77C19.4051 113.809 30.0522 115 37.822 115.862C44.7934 116.635 48.0636 116.838 52.4999 113.289C56.9235 109.74 57.4559 106.508 58.2164 99.5364C59.0656 91.7665 60.2317 81.1194 71.4112 72.1581C82.5907 63.1967 93.2379 64.3882 101.008 65.2501C107.979 66.0233 111.249 66.2261 115.686 62.6771C120.122 59.128 120.642 55.8959 121.402 48.9118C122.251 41.142 123.417 30.4948 134.597 21.5335C145.776 12.5722 156.423 13.7636 164.193 14.6255C171.165 15.3987 174.435 15.6015 178.871 12.0525L191.546 27.8838Z"
              fill="white"
              fillOpacity="0.27"
            />
            <path
              d="M178.53 11.6285C182.03 16.0005 181.372 22.6085 176.179 24.7061C168.273 27.8994 160.992 27.0861 155.27 26.4514C148.299 25.6782 145.029 25.4754 140.592 29.0244C136.169 32.5735 135.636 35.8057 134.876 42.7897C134.027 50.5595 132.861 61.2067 121.681 70.168C110.502 79.1293 99.8544 77.9379 92.0845 77.076C85.1132 76.3028 81.8431 76.1 77.4068 79.649C72.9831 83.1981 72.4508 86.4302 71.6902 93.4016C70.841 101.171 69.6749 111.819 58.4954 120.78C47.3159 129.741 36.6688 128.55 28.8989 127.688C26.8684 127.463 25.1519 127.286 23.6291 127.236C18.0307 127.053 11.3838 126.717 7.88289 122.345C4.38247 117.973 5.04093 111.365 10.2339 109.267C18.1394 106.074 25.421 106.887 31.1424 107.522C38.1138 108.295 41.3839 108.498 45.8202 104.949C50.2438 101.4 50.7762 98.1674 51.5367 91.1961C52.3859 83.4262 53.5521 72.7791 64.7316 63.8177C75.9111 54.8564 86.5582 56.0479 94.328 56.9098C101.299 57.683 104.57 57.8858 109.006 54.3367C113.442 50.7877 113.962 47.5555 114.722 40.5715C115.572 32.8016 116.738 22.1545 127.917 13.1932C139.097 4.23184 149.744 5.42331 157.514 6.28522C159.544 6.51042 161.261 6.68723 162.783 6.73704C168.382 6.92017 175.029 7.25594 178.53 11.6285Z"
              fill="url(#paint0_linear_65_1072)"
            />
          </g>
          <defs>
            <filter
              id="filter0_f_65_1072"
              x="0.000195503"
              y="1.23978e-05"
              width="197.246"
              height="144.301"
              filterUnits="userSpaceOnUse"
              colorInterpolationFilters="sRGB"
            >
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend
                mode="normal"
                in="SourceGraphic"
                in2="BackgroundImageFix"
                result="shape"
              />
              <feGaussianBlur
                stdDeviation="2.85"
                result="effect1_foregroundBlur_65_1072"
              />
            </filter>
            <linearGradient
              id="paint0_linear_65_1072"
              x1="93.2063"
              y1="3.71216"
              x2="93.2063"
              y2="130.261"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="white" stopOpacity="0" />
              <stop offset="1" stopColor="#83CFEF" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="absolute top-[25%] left-[6%] opacity-80 text-6xl transform -rotate-12 pointer-events-none">
        <svg
          width="190"
          height="190"
          viewBox="0 0 151 151"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g filter="url(#filter0_f_65_1079)">
            <path
              d="M111.758 11.6737C124.501 19.0309 128.868 35.3256 121.511 48.0686L111.52 65.3739L128.825 75.3651C141.568 82.7223 145.934 99.0166 138.577 111.76C131.22 124.503 114.926 128.869 102.183 121.511L84.8773 111.52L74.8861 128.825C67.5288 141.569 51.2334 145.935 38.4903 138.578C25.7475 131.22 21.3818 114.925 28.7389 102.182L38.7301 84.8771L21.4257 74.8864C8.68261 67.5292 4.31661 51.2351 11.6738 38.492C19.0311 25.749 35.3252 21.3829 48.0683 28.7401L65.3727 38.7309L75.3639 21.4256C82.7211 8.68282 99.0154 4.31684 111.758 11.6737Z"
              fill="url(#paint0_linear_65_1079)"
            />
          </g>
          <defs>
            <filter
              id="filter0_f_65_1079"
              x="-0.000391006"
              y="-2.47955e-05"
              width="150.251"
              height="150.252"
              filterUnits="userSpaceOnUse"
              colorInterpolationFilters="sRGB"
            >
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend
                mode="normal"
                in="SourceGraphic"
                in2="BackgroundImageFix"
                result="shape"
              />
              <feGaussianBlur
                stdDeviation="4.05"
                result="effect1_foregroundBlur_65_1079"
              />
            </filter>
            <linearGradient
              id="paint0_linear_65_1079"
              x1="111.759"
              y1="11.6742"
              x2="38.4911"
              y2="138.578"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#83CFEF" />
              <stop offset="1" stopColor="white" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </section>
  );
}
