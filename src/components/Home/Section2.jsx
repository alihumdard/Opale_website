import React from "react";

// ── Inline placeholder avatar (base64 gray circle) so no import needed ──
import avatar from "../../assets/images/avatarman.jpg"

// ─── SVG Icons ───────────────────────────────────────────────────────────────
const OnlyFansIcon = () => (
  <svg width="36" height="24" viewBox="0 0 44 29" fill="none">
    <path
      d="M14.659 0c1.92 0 3.829.374 5.598 1.101 1.782.728 3.39 1.793 4.754 3.136 1.365 1.344 2.441 2.939 3.181 4.695.729 1.756 1.11 3.637 1.11 5.536 0 5.853-3.574 11.127-9.045 13.367C14.786 30.074 8.482 28.836 4.295 24.699.107 20.56-1.154 14.338 1.113 8.932 3.381 3.526 8.725 0 14.659 0zm0 18.808a4.31 4.31 0 0 0 1.677-.381 4.22 4.22 0 0 0 1.424-1.07 4.16 4.16 0 0 0 .912-1.829 4.14 4.14 0 0 0-.072-2.08c-.547-1.756-2.141-2.96-3.941-2.96-2.318 0-4.198 1.863-4.198 4.162 0 2.3 1.88 4.158 4.198 4.158z"
      fill="#00AEEF"
    />
    <path
      d="M31.12 10.851c3.724 1.058 8.12 0 8.12 0-1.284 5.498-5.321 8.941-11.151 9.36a13.6 13.6 0 0 1-2.234 3.566 13.8 13.8 0 0 1-3.162 2.784 14 14 0 0 1-3.839 1.73 14.1 14.1 0 0 1-4.195.647l4.384-13.795C23.566.961 25.88 0 36.603 0H44c-1.238 5.354-5.483 9.443-12.84 10.851z"
      fill="#008CCF"
    />
  </svg>
);

const SpinnerIcon = () => (
  <svg className="w-8 h-8 animate-spin text-[#70bdf2]" viewBox="0 0 50 50">
    <circle cx="25" cy="25" r="20" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeDasharray="30 100" />
    <circle cx="25" cy="25" r="20" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeDasharray="30 100" transform="rotate(180 25 25)" className="opacity-40" />
  </svg>
);

// ─── Card 1 — Profile ─────────────────────────────────────────────────────────
const ProfileCard = () => (
  <div className="bg-white rounded-xl p-8 border border-blue-100 flex flex-col items-center text-center relative overflow-hidden h-full">
    {/* glow */}
    <div className="absolute -top-10 -left-10 w-44 h-44 bg-blue-100/60 rounded-full blur-3xl pointer-events-none" />

    {/* Avatar ring */}
    <div className="relative w-44 h-44 flex items-center justify-center mb-6 z-10">
      <svg width="176" height="176" viewBox="0 0 176 176" className="absolute inset-0" fill="none">
        <circle cx="88" cy="88" r="87" stroke="url(#ring)" strokeWidth="2" />
        <defs>
          <linearGradient id="ring" x1="88" y1="0" x2="88" y2="176" gradientUnits="userSpaceOnUse">
            <stop stopColor="#83CFEF" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
      <div className="w-36 h-36 rounded-full overflow-hidden border-2 border-white shadow z-10">
        <img src={avatar} alt="Profile" className="w-full h-full object-cover" />
      </div>
    </div>

    <h4 className="text-xl font-bold text-gray-900 mb-0.5 z-10 relative">@blacchyna</h4>
    <p className="text-sm text-slate-400 font-medium mb-6 z-10 relative">Angela R. White</p>

    {/* Followers count */}
    <div className="flex items-center gap-2 mb-2 z-10 relative">
      <OnlyFansIcon />
      <span
        className="text-4xl font-extrabold leading-none"
        style={{ background: "linear-gradient(98deg,#83CFEF -16%,#4578A5 94%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}
      >
        72.8M
      </span>
    </div>
    <p className="text-[10px] font-bold text-gray-800 uppercase tracking-widest z-10 relative">
      Followers Since Joining
    </p>
  </div>
);

// ─── Reach Boost Card ────────────────────────────────────────────────────────
const ReachBoostCard = () => (
  <div className="bg-white rounded-xl p-6 border border-gray-300 flex flex-col">
    <div className="flex justify-between items-start mb-1">
      <div>
        <div className="flex items-baseline gap-0.5">
          <span className="text-[#4578A5] text-2xl font-extrabold">+</span>
          <span className="text-2xl font-bold text-gray-900 leading-none tracking-tight">141%</span>
        </div>
        <p className="text-sm font-semibold text-gray-700 mt-0.5">Reach Boost</p>
      </div>
      <span className="text-sm font-bold text-[#4578A5] bg-blue-100 px-3 py-1 rounded-full">+2.45%</span>
    </div>

    {/* Wave chart */}
    <div className="relative mt-6 h-28 w-full">
      <div className="absolute top-[-2px] left-0 w-full border-t border-dashed border-slate-300" />
      <svg viewBox="0 0 465 125" className="w-full h-full" preserveAspectRatio="none">
        <defs>
          <linearGradient id="waveFill" x1="233" y1="-51" x2="232" y2="136" gradientUnits="userSpaceOnUse">
            <stop stopColor="#83CFEF" stopOpacity="0.28" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0 123.5C58 123.5 65.4 54.7 123.4 54.7S171.8 0 229.7 0s57 77.3 115 77.3 57.4 47.4 115.3 47.4" fill="url(#waveFill)" />
        <path d="M0 123.5C58 123.5 65.4 54.7 123.4 54.7S171.8 0 229.7 0s57 77.3 115 77.3 57.4 47.4 115.3 47.4" fill="none" stroke="#4578A5" strokeWidth="7" strokeLinecap="round" />
      </svg>
      {/* peak dot */}
      <div className="absolute top-0 left-[49.4%] -translate-x-1/2 -translate-y-1/2 w-5 h-5 bg-white rounded-full border-4 border-[#4578A5] shadow-md z-10" />
    </div>
  </div>
);

// ─── Viral Views Card ─────────────────────────────────────────────────────────
const ViralViewsCard = () => (
  <div className="bg-transparent rounded-xl p-6 border border-gray-300 shadow-sm flex flex-col justify-center">
    <div className="flex justify-between items-start mb-5">
      <div>
        <div className="flex items-baseline gap-0.5">
          <span className="text-[#4578A5] text-2xl font-extrabold">+</span>
          <span className="text-2xl font-bold text-gray-900 leading-none tracking-tight">200k</span>
        </div>
        <p className="text-sm font-semibold text-gray-700 mt-0.5">Viral Views</p>
      </div>
      <span className="text-sm font-bold text-[#4578A5] bg-blue-100 px-3 py-1 rounded-full">+2.45%</span>
    </div>
    <div className="w-full bg-slate-100 rounded-full h-6">
      <div className="h-full rounded-full w-[45%]" style={{ background: "linear-gradient(90deg,#448fc5,#78c0ed)" }} />
    </div>
  </div>
);

// ─── Conversion Lift Card ─────────────────────────────────────────────────────
const ConversionCard = () => (
  <div className="bg-gradient-to-b from-white to-sky-50 rounded-3xl p-6 border border-gray-100 shadow-sm flex flex-col h-full">
    {/* Donut */}
    <div className="flex flex-1 items-center justify-center my-4">
      <div className="relative w-67 h-67">
        <svg viewBox="0 0 100 100" className="w-full h-full -rotate-328">
          <defs>
            <linearGradient id="donut" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3172a3" />
              <stop offset="100%" stopColor="#d2e8f8" />
            </linearGradient>
          </defs>
          <circle cx="50" cy="50" r="40" fill="none" stroke="#f1f5f9" strokeWidth="10" />
          <circle cx="50" cy="50" r="40" fill="none" stroke="url(#donut)" strokeWidth="10" strokeLinecap="round" strokeDasharray="140 251" />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-0.5">
          <span className="text-[#4578A5] text-sm">▲</span>
          <span className="text-[12px] font-bold text-slate-700 text-center leading-tight">Conversion Lift</span>
          <div className="flex items-baseline">
            <span className="text-[#4578A5] font-bold text-3xl">+</span>
            <span className="text-[27px] font-bold text-gray-900 leading-none">2.4%</span>
          </div>
        </div>
      </div>
    </div>

    {/* Legend */}
    <div className="flex flex-col gap-2 pl-1 mt-auto">
      {[["#4578A5", "Boost"], ["#334155", "Total Capacity"]].map(([color, label]) => (
        <div key={label} className="flex items-center gap-1.5">
          <div className="w-4 h-4 rounded-sm" style={{ background: color }} />
          <span className="text-md font-semibold text-gray-900">{label}</span>
        </div>
      ))}
    </div>
  </div>
);

// ─── Main Section ─────────────────────────────────────────────────────────────
const Section2 = () => (
  <section className="w-full pt-8 pb-12 px-4 bg-gradient-to-b from-blue-50/60 to-white flex justify-center font-sans">
    <div className="w-full max-w-6xl">

      {/* Header */}
      <div className="flex flex-col items-center mb-10 gap-2">
        <SpinnerIcon />
        <h3 className="text-xl font-semibold text-gray-900 tracking-wide">AI Growth Analysis Running</h3>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-[1fr_1.4fr_1fr] gap-5 items-stretch">

        {/* Col 1 — Profile */}
        <ProfileCard />

        {/* Col 2 — Reach + Viral */}
        <div className="flex flex-col gap-5">
          <ReachBoostCard />
          <ViralViewsCard />
        </div>

        {/* Col 3 — Conversion */}
        <ConversionCard />
      </div>
    </div>
  </section>
);

export default Section2;