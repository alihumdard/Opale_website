import React from 'react';
import avatar from "../../assets/images/avatar.png"
const Section2 = () => {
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
          <h3 className="text-[20px] font-bold text-black dark:text-white tracking-wide">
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
              <div className="absolute inset-[-6px] rounded-full border-[0.5px] border-transparent shadow-sm border-t-[#8dcff7] border-r-[#8dcff7] dark:border-t-blue-500 dark:border-r-blue-500 rotate-316"></div>
              {/* Teal Background for Avatar */}
              <div className="w-28 h-28 rounded-full bg-[#0d8e8b] overflow-hidden flex items-end justify-center shadow-inner relative z-10 border border-white dark:border-slate-800">
                <img 
                  src={avatar} 
                  alt="Profile" 
                  className="w-[110%] h-[110%] object-cover mt-2"
                />
              </div>
            </div>

            <h4 className="text-[20px] font-bold text-black dark:text-white mb-1 relative z-10">@blacchyna</h4>
            <p className="text-[15px] text-slate-500 dark:text-gray-400 mb-6 font-medium relative z-10">Angela R. White</p>
            
            <div className="flex items-center justify-center gap-2 text-[#00AFF0] text-[32px] font-extrabold tracking-tight mb-2 relative z-10">
              {/* OnlyFans SVG Icon */}
             <svg width="44" height="29" viewBox="0 0 44 29" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M14.6591 0C16.5793 0 18.4879 0.373608 20.2577 1.10117C22.0391 1.82873 23.6469 2.89405 25.0119 4.23697C26.3768 5.58105 27.4526 7.17613 28.1929 8.93199C28.9216 10.6879 29.3033 12.5687 29.3033 14.4679C29.3033 20.3208 25.7291 25.5954 20.2577 27.8348C14.7863 30.0741 8.48199 28.8365 4.29458 24.699C0.107179 20.5603 -1.15367 14.3384 1.11354 8.93199C3.38076 3.52559 8.725 0 14.6591 0ZM14.6591 18.8079C15.2259 18.809 15.8042 18.6968 16.3363 18.4794C16.8684 18.2619 17.3542 17.9415 17.7591 17.539C18.1755 17.1353 18.4995 16.6564 18.7193 16.1301C18.939 15.6027 19.0546 15.0382 19.043 14.4679C19.043 12.7121 17.9789 11.1297 16.3363 10.4577C14.6937 9.78563 12.8082 10.157 11.5474 11.3981C10.2865 12.6404 9.91643 14.5072 10.5989 16.1289C11.2698 17.7506 12.8777 18.8079 14.6591 18.8079Z" fill="#00AEEF"/>
<path d="M31.1196 10.851C34.8443 11.9094 39.2399 10.851 39.2399 10.851C37.956 16.3488 33.9189 19.7923 28.0889 20.211C27.5221 21.5007 26.7702 22.7014 25.8564 23.7771C24.9541 24.8517 23.8784 25.7897 22.6985 26.5612C21.507 27.3327 20.2115 27.9284 18.8466 28.3309C17.4932 28.7335 16.0704 28.9371 14.6592 28.9359L19.0431 15.1412C23.566 0.961246 25.8795 0 36.6025 0H43.9594C42.7217 5.35435 38.4765 9.44328 31.1196 10.851Z" fill="#008CCF"/>
</svg>

              {/* Agar aap isay kisi grid ya flex box mein use kar rahe hain */}
<div className="flex h-[20px] w-[125px] items-center justify-center text-center">
  <span className="bg-[linear-gradient(98.42deg,#83CFEF_-16.58%,#4578A5_94.3%)] bg-clip-text font-sans text-[40px] font-extrabold capitalize leading-[90px] tracking-[1px] text-transparent">
    16.2M
  </span>
</div>

            </div>
            <p className="text-[10px] font-bold text-black dark:text-gray-500 uppercase tracking-wide relative z-10">Followers Since Joining</p>
          </div>


          {/* ================= MIDDLE COLUMN: METRICS ================= */}
          <div className="flex flex-col gap-6">
            
            {/* Top Metric - Reach Boost */}
            <div className="bg-white dark:bg-[#1e293b] rounded-[24px] p-6 border border-gray-100 dark:border-slate-800 shadow-[0_4px_20px_rgb(0,0,0,0.03)] dark:shadow-none flex-1 flex flex-col justify-between transition-colors">
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-baseline gap-0.5">
                    <span className="text-[#38bdf8] text-lg font-bold">+</span>
                    <h4 className="text-[26px] font-bold text-[#111827] dark:text-white leading-none">141%</h4>
                  </div>
                  <p className="text-[11px] font-bold text-[#64748b] dark:text-gray-400 mt-1.5">Reach Boost</p>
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
                    <h4 className="text-[26px] font-bold text-[#111827] dark:text-white leading-none">200k</h4>
                  </div>
                  <p className="text-[11px] font-bold text-[#64748b] dark:text-gray-400 mt-1.5">Viral Views</p>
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

export default Section2;