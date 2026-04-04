import { useState } from "react";

export default function Section4() {
  const [email, setEmail] = useState("");

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <section className="relative w-full py-10 flex flex-col items-center justify-center overflow-hidden px-4 bg-gradient-to-t from-white to-blue-50">
      {/* Background blobs */}
      <div className="pointer-events-none absolute inset-0" />

      {/* Decorative SVGs */}
      <div className="absolute bottom-[50%] left-[15%] opacity-80 text-6xl transform -rotate-12 pointer-events-none">
        <svg
          width="23"
          height="23"
          viewBox="0 0 23 23"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            opacity="0.4"
            d="M5.19353 0.61084C7.37136 -0.646532 10.1566 0.0997817 11.414 2.27761L13.1215 5.23512L16.079 3.5276C18.2568 2.27037 21.0408 3.01636 22.2982 5.19402C23.5555 7.37181 22.81 10.1566 20.6323 11.414L17.6748 13.1215L19.3823 16.079C20.6395 18.2569 19.8928 21.0413 17.715 22.2987C15.5372 23.5559 12.7532 22.81 11.4959 20.6323L9.78835 17.6748L6.83084 19.3823C4.653 20.6397 1.86772 19.8933 0.610352 17.7155C-0.646888 15.5377 0.0998362 12.7532 2.27761 11.4959L5.23512 9.78835L3.5276 6.83084C2.27026 4.65305 3.01581 1.86825 5.19353 0.61084Z"
            fill="#83CFEF"
          />
        </svg>
      </div>
      <div className="absolute top-[0%] right-[4%] opacity-80 text-6xl transform -rotate-12 pointer-events-none">
        <svg
          width="288"
          height="288"
          viewBox="0 0 288 288"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g opacity="0.7">
            <mask id="path-1-inside-1_65_1227" fill="white">
              <path d="M222.227 7.66162C249.546 23.4342 258.906 58.3667 243.134 85.6856L221.715 122.784L258.815 144.204C286.134 159.977 295.494 194.91 279.721 222.229C263.949 249.547 229.017 258.907 201.698 243.135L164.597 221.715L143.178 258.815C127.405 286.134 92.4721 295.494 65.1531 279.721C37.8343 263.949 28.4746 229.016 44.2472 201.697L65.6667 164.597L28.5688 143.179C1.2499 127.406 -8.11074 92.4739 7.66162 65.1549C23.4343 37.8359 58.3675 28.4756 85.6865 44.2482L122.784 65.6667L144.203 28.568C159.976 1.24935 194.908 -8.11072 222.227 7.66162Z" />
            </mask>
            <path
              d="M222.227 7.66162L222.727 6.7956V6.7956L222.227 7.66162ZM243.134 85.6856L244 86.1856L244 86.1856L243.134 85.6856ZM221.715 122.784L220.849 122.284L220.349 123.15L221.215 123.65L221.715 122.784ZM258.815 144.204L259.315 143.338V143.338L258.815 144.204ZM279.721 222.229L280.587 222.729V222.729L279.721 222.229ZM201.698 243.135L201.198 244.001V244.001L201.698 243.135ZM164.597 221.715L165.097 220.849L164.231 220.349L163.731 221.215L164.597 221.715ZM65.1531 279.721L64.6531 280.587V280.587L65.1531 279.721ZM44.2472 201.697L43.3812 201.197L44.2472 201.697ZM65.6667 164.597L66.5327 165.097L67.0327 164.231L66.1667 163.731L65.6667 164.597ZM7.66162 65.1549L6.7956 64.6549V64.6549L7.66162 65.1549ZM122.784 65.6667L122.284 66.5327L123.15 67.0327L123.65 66.1667L122.784 65.6667ZM144.203 28.568L143.337 28.068L143.337 28.068L144.203 28.568ZM222.227 7.66162L221.727 8.52765C248.567 24.0241 257.764 58.345 242.268 85.1856L243.134 85.6856L244 86.1856C260.048 58.3884 250.524 22.8443 222.727 6.7956L222.227 7.66162ZM243.134 85.6856L242.268 85.1856L220.849 122.284L221.715 122.784L222.581 123.284L244 86.1856L243.134 85.6856ZM221.715 122.784L221.215 123.65L258.315 145.07L258.815 144.204L259.315 143.338L222.215 121.918L221.715 122.784ZM258.815 144.204L258.315 145.07C285.156 160.567 294.352 194.888 278.855 221.729L279.721 222.229L280.587 222.729C296.636 194.931 287.112 159.387 259.315 143.338L258.815 144.204ZM279.721 222.229L278.855 221.729C263.359 248.569 229.038 257.765 202.198 242.269L201.698 243.135L201.198 244.001C228.995 260.049 264.539 250.526 280.587 222.729L279.721 222.229ZM201.698 243.135L202.198 242.269L165.097 220.849L164.597 221.715L164.097 222.581L201.198 244.001L201.698 243.135ZM164.597 221.715L163.731 221.215L142.312 258.315L143.178 258.815L144.044 259.315L165.463 222.215L164.597 221.715ZM143.178 258.815L142.312 258.315C126.815 285.155 92.4938 294.352 65.6531 278.855L65.1531 279.721L64.6531 280.587C92.4504 296.636 127.995 287.112 144.044 259.315L143.178 258.815ZM65.1531 279.721L65.6531 278.855C38.8126 263.359 29.6168 229.038 45.1133 202.197L44.2472 201.697L43.3812 201.197C27.3325 228.994 36.856 264.538 64.6531 280.587L65.1531 279.721ZM44.2472 201.697L45.1133 202.197L66.5327 165.097L65.6667 164.597L64.8006 164.097L43.3812 201.197L44.2472 201.697ZM65.6667 164.597L66.1667 163.731L29.0688 142.313L28.5688 143.179L28.0688 144.045L65.1667 165.463L65.6667 164.597ZM28.5688 143.179L29.0688 142.313C2.22818 126.816 -6.96857 92.4956 8.52765 65.6549L7.66162 65.1549L6.7956 64.6549C-9.25291 92.4522 0.271624 127.996 28.0688 144.045L28.5688 143.179ZM7.66162 65.1549L8.52765 65.6549C24.0241 38.8142 58.3458 29.6177 85.1865 45.1142L85.6865 44.2482L86.1865 43.3822C58.3892 27.3334 22.8444 36.8576 6.7956 64.6549L7.66162 65.1549ZM85.6865 44.2482L85.1865 45.1142L122.284 66.5327L122.784 65.6667L123.284 64.8006L86.1865 43.3822L85.6865 44.2482ZM122.784 65.6667L123.65 66.1667L145.069 29.068L144.203 28.568L143.337 28.068L121.918 65.1667L122.784 65.6667ZM144.203 28.568L145.069 29.068C160.566 2.22764 194.886 -6.96855 221.727 8.52765L222.227 7.66162L222.727 6.7956C194.93 -9.25289 159.386 0.271068 143.337 28.068L144.203 28.568Z"
              fill="url(#paint0_linear_65_1227)"
              mask="url(#path-1-inside-1_65_1227)"
            />
          </g>
          <defs>
            <linearGradient
              id="paint0_linear_65_1227"
              x1="222.228"
              y1="7.66239"
              x2="65.1543"
              y2="279.722"
              gradientUnits="userSpaceOnUse"
            >
              <stop stop-color="#83CFEF" />
              <stop offset="1" stop-color="#4B7789" stop-opacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center w-full max-w-2xl mx-auto gap-6">
        {/* Heading */}
        <h2 className="text-4xl xl:text-4xl md:text-5xl font-semibold text-gray-900 tracking-tight">
          You Could Gain
        </h2>

        {/* Stat badge + label */}
        <div className="flex items-center gap-4 flex-wrap justify-center">
          <svg
            width="185"
            height="50"
            viewBox="0 0 185 51"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect
              x="0.5"
              y="0.5"
              width="184"
              height="50"
              rx="25"
              fill="#83CFEF"
              fillOpacity="0.1"
              stroke="url(#paint0_linear_65_1193)"
            />
            <text
              x="50%"
              y="50%"
              dominantBaseline="middle"
              textAnchor="middle"
              fill="#83CFEF"
              fontSize="26"
              fontWeight="bold"
              style={{ fontFamily: "sans-serif" }}
            >
              + 420 - 500
            </text>
            <defs>
              <linearGradient
                id="paint0_linear_65_1193"
                x1="0"
                y1="25.5"
                x2="185"
                y2="25.5"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#83CFEF" stopOpacity="0" />
                <stop offset="0.485577" stopColor="#83CFEF" />
                <stop offset="1" stopColor="#83CFEF" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>

          <span className="text-gray-800 text-base xl:text-xl md:text-lg font-medium">
            New Paid Subscribers / month
          </span>
        </div>

        {/* Email input */}
        <div className="w-full mt-2">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter Your Email"
            className="bsolute box-border text-center text-lg w-[630px] h-[67px] left-[calc(50%-315px+1px)] top-[2594px] bg-white border border-[#83CFEF] shadow-[0px_4px_54.5px_rgba(131,207,239,0.3)] rounded-[16px]"
            style={{ backdropFilter: "blur(8px)" }}
          />
        </div>

        {/* CTA Button */}
        <div
          class="relative flex justify-center items-center w-[300px] h-[50px] mx-auto
bg-[linear-gradient(180deg,#4578A5_0%,#83B6C2_100%)] 
shadow-[0px_42px_107px_rgba(131,207,239,0.34),0px_34px_32px_rgba(131,207,239,0.28),0px_10px_13px_rgba(131,207,239,0.22),0px_3px_5px_rgba(131,207,239,0.15),inset_0px_1px_18px_2px_#83CFEF,inset_0px_1px_4px_2px_#FFEDDB] 
rounded-[12px] px-[30px] py-[8px] gap-[21px] isolate"
        >
          <div
            class="absolute w-[322px] h-[337px] left-[-252.5px] top-[-98.5px] 
  border-[10px] border-[#83CFEF] opacity-30 blur-[20px] mix-blend-plus-lighter rounded-full"
          ></div>

          <div
            class="absolute w-[114px] h-[120px] left-[-109.5px] top-[5.5px] 
  bg-[#83CFEF] opacity-70 blur-[27px] rounded-full"
          ></div>

          <span
            class="relative z-[1] text-white text-[18px] font-semibold text-center leading-[28px] capitalize 
  drop-shadow-[0px_-1px_0px_#4A6F93]"
          >
            Unlock Full Growth Report
          </span>
        </div>
      </div>

      {/* Back-top button */}
      <div className="relative bottom-8 flex flex-col items-center gap-2 mt-32 z-10">
        <button
          onClick={scrollToTop}
          className="w-8 h-8 rounded-full flex items-center justify-center text-white shadow-md transition-all duration-200 hover:opacity-90 active:scale-95"
          style={{
            background: "linear-gradient(135deg, #5b9ec9 0%, #4578A5 100%)",
          }}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-5 h-5"
          >
            <polyline points="17 11 12 6 7 11" />
            <polyline points="17 18 12 13 7 18" />
          </svg>
        </button>
        <span className="text-gray-700 text-md font-semibold">Back-top</span>
      </div>
    </section>
  );
}
