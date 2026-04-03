import React from 'react';

const Section3 = () => {
  return (
    <section className="py-16 px-4 bg-[#f7fafd] dark:bg-[#0f172a] transition-colors duration-300 font-sans flex justify-center">
      <div className="max-w-[1050px] w-full">
        
        {/* Section Header (Loader & Title) */}
        <div className="flex flex-col items-center mb-10">
          <div className="w-10 h-10 mb-3 relative flex justify-center items-center">
            {/* Spinning semi-circle loader matching design */}
            <svg className="w-8 h-8 animate-spin text-[#70bdf2]" viewBox="0 0 50 50">
              <circle cx="25" cy="25" r="20" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeDasharray="30 100" />
              <circle cx="25" cy="25" r="20" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeDasharray="30 100" transform="rotate(180 25 25)" className="opacity-50" />
            </svg>
          </div>
          <h3 className="text-[18px] font-extrabold text-[#111827] dark:text-white tracking-wide">
            AI Growth Analysis Running
          </h3>
        </div>

        {/* 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* ================= CARD 1: PROFILE ================= */}
          <div className="bg-white dark:bg-[#1e293b] rounded-[24px] p-8 border border-gray-100 dark:border-slate-800 shadow-[0_4px_20px_rgb(0,0,0,0.03)] dark:shadow-none flex flex-col items-center text-center relative overflow-hidden transition-colors">
            
            {/* Top-Left Subtle Glow */}
            <div className="absolute top-0 left-0 w-40 h-40 bg-gradient-to-br from-[#dcf0fe] to-transparent dark:from-blue-900/30 rounded-full blur-[40px] -translate-x-10 -translate-y-10"></div>
            
            {/* Avatar with half-border */}
            <div className="relative mb-6 z-10">
              {/* The half-circle border effect */}
              <div className="absolute inset-[-6px] rounded-full border-[3px] border-transparent border-t-[#8dcff7] border-r-[#8dcff7] dark:border-t-blue-500 dark:border-r-blue-500 rotate-12"></div>
              {/* Teal Background for Avatar */}
              <div className="w-28 h-28 rounded-full bg-[#0d8e8b] overflow-hidden flex items-end justify-center shadow-inner relative z-10 border border-white dark:border-slate-800">
                <img 
                  src="https://i.pravatar.cc/200?img=11" 
                  alt="Profile" 
                  className="w-[110%] h-[110%] object-cover mt-2"
                />
              </div>
            </div>

            <h4 className="text-[20px] font-bold text-[#111827] dark:text-white mb-1 relative z-10">@Username</h4>
            <p className="text-[12px] text-[#9ca3af] dark:text-gray-400 mb-6 font-medium relative z-10">Bio Snippet</p>
            
            <div className="flex items-center justify-center gap-2 text-[#00AFF0] text-[32px] font-extrabold tracking-tight mb-2 relative z-10">
              {/* OnlyFans SVG Icon */}
              <svg className="w-8 h-8" viewBox="0 0 100 100" fill="currentColor">
                 <circle cx="50" cy="50" r="45" />
                 <path d="M48 25 C35 25 25 35 25 48 C25 56 29 63 35 67 L35 75 L45 70 C46 70.1 47 70.2 48 70.2 C61 70.2 71 60 71 48 C71 35 61 25 48 25 Z" fill="white" className="dark:fill-[#1e293b]" />
                 <circle cx="48" cy="48" r="12" fill="currentColor" />
              </svg>
              72.6k
            </div>
            <p className="text-[10px] font-bold text-[#6b7280] dark:text-gray-500 uppercase tracking-wide relative z-10">Followers Since Joining</p>
          </div>


          {/* ================= MIDDLE COLUMN: METRICS ================= */}
          <div className="flex flex-col gap-6">
            
            {/* Top Metric - Reach Boost */}
            <div className="bg-white dark:bg-[#1e293b] rounded-[24px] p-6 border border-gray-100 dark:border-slate-800 shadow-[0_4px_20px_rgb(0,0,0,0.03)] dark:shadow-none flex-1 flex flex-col justify-between transition-colors">
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-baseline gap-0.5">
                    <span className="text-[#38bdf8] text-lg font-bold">+</span>
                    <h4 className="text-[26px] font-extrabold text-[#111827] dark:text-white leading-none">141%</h4>
                  </div>
                  <p className="text-[11px] font-extrabold text-[#64748b] dark:text-gray-400 mt-1.5">Reach Boost</p>
                </div>
                <span className="text-[10px] font-bold text-[#38bdf8] bg-[#eef7ff] dark:bg-blue-900/30 px-2.5 py-1 rounded-full">+2.45%</span>
              </div>
              
              {/* Custom SVG Wave Chart */}
              <div className="w-full h-[90px] relative mt-4">
                <svg viewBox="0 0 300 100" className="w-full h-full overflow-visible" preserveAspectRatio="none">
                  {/* Horizontal Dashed Line */}
                  <line x1="0" y1="35" x2="300" y2="35" stroke="#e2e8f0" strokeWidth="1.5" strokeDasharray="4 4" className="dark:stroke-slate-700" />
                  
                  {/* Wave Gradient Fill */}
                  <path d="M10,100 C60,100 100,35 150,35 C200,35 240,100 290,100" fill="url(#wave-grad)" opacity="0.4" />
                  
                  {/* Wave Stroke Path */}
                  <path d="M10,100 C60,100 100,35 150,35 C200,35 240,100 290,100" fill="none" stroke="url(#line-grad)" strokeWidth="4" strokeLinecap="round" />
                  
                  <defs>
                    <linearGradient id="wave-grad" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="#70bdf2" stopOpacity="0.6" />
                      <stop offset="100%" stopColor="#70bdf2" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="line-grad" x1="0" x2="1" y1="0" y2="0">
                      <stop offset="0%" stopColor="#e0f2fe" />
                      <stop offset="50%" stopColor="#70bdf2" />
                      <stop offset="100%" stopColor="#e0f2fe" />
                    </linearGradient>
                  </defs>
                </svg>
                {/* Center Peak Dot */}
                <div className="absolute top-[28px] left-[50%] -translate-x-1/2 w-[14px] h-[14px] bg-white dark:bg-[#1e293b] rounded-full border-[3px] border-[#70bdf2] shadow-sm z-10"></div>
              </div>
            </div>

            {/* Bottom Metric - Viral Views */}
            <div className="bg-white dark:bg-[#1e293b] rounded-[24px] p-6 border border-gray-100 dark:border-slate-800 shadow-[0_4px_20px_rgb(0,0,0,0.03)] dark:shadow-none flex-1 flex flex-col justify-center transition-colors">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <div className="flex items-baseline gap-0.5">
                    <span className="text-[#38bdf8] text-lg font-bold">+</span>
                    <h4 className="text-[26px] font-extrabold text-[#111827] dark:text-white leading-none">200k</h4>
                  </div>
                  <p className="text-[11px] font-extrabold text-[#64748b] dark:text-gray-400 mt-1.5">Viral Views</p>
                </div>
                <span className="text-[10px] font-bold text-[#38bdf8] bg-[#eef7ff] dark:bg-blue-900/30 px-2.5 py-1 rounded-full">+2.45%</span>
              </div>
              
              {/* Progress Bar */}
              <div className="w-full bg-[#f1f5f9] dark:bg-slate-800 rounded-full h-3">
                <div className="bg-gradient-to-r from-[#448fc5] to-[#78c0ed] h-full rounded-full w-[45%]"></div>
              </div>
            </div>

          </div>


          {/* ================= CARD 3: CONVERSION LIFT ================= */}
          <div className="bg-white dark:bg-[#1e293b] rounded-[24px] p-8 border border-gray-100 dark:border-slate-800 shadow-[0_4px_20px_rgb(0,0,0,0.03)] dark:shadow-none flex flex-col transition-colors relative">
            
            {/* Center Circular Chart */}
            <div className="flex-1 flex items-center justify-center relative mb-4 mt-2">
              <div className="relative w-[180px] h-[180px]">
                <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                  {/* Background Track Circle */}
                  <circle cx="50" cy="50" r="40" fill="none" stroke="#f1f5f9" strokeWidth="12" className="dark:stroke-slate-800" />
                  
                  {/* Active Progress Circle */}
                  <circle 
                    cx="50" 
                    cy="50" 
                    r="40" 
                    fill="none" 
                    stroke="url(#donut-gradient)" 
                    strokeWidth="12" 
                    strokeLinecap="round" 
                    strokeDasharray="140 250" 
                  />
                  <defs>
                    <linearGradient id="donut-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#3172a3" />
                      <stop offset="100%" stopColor="#d2e8f8" />
                    </linearGradient>
                  </defs>
                </svg>
                
                {/* Center Text */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pt-2">
                  <span className="text-[#38bdf8] text-[10px] mb-0.5">▲</span>
                  <span className="text-[10px] font-extrabold text-[#64748b] dark:text-gray-400 mb-1">Conversion Lift</span>
                  <div className="flex items-baseline gap-0.5">
                    <span className="text-[#38bdf8] font-bold text-xl">+</span>
                    <span className="text-[26px] font-extrabold text-[#111827] dark:text-white leading-none">2.4%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Legends */}
            <div className="flex flex-col gap-2 mt-auto pl-2">
              <div className="flex items-center gap-2.5">
                <div className="w-3 h-3 rounded-[3px] bg-[#619ecb]"></div>
                <span className="text-[12px] font-semibold text-[#111827] dark:text-gray-300">Boost</span>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-3 h-3 rounded-[3px] bg-[#334155] dark:bg-slate-600"></div>
                <span className="text-[12px] font-semibold text-[#111827] dark:text-gray-300">Total Capacity</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Section3;