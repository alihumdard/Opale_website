import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout() {
  // Sidebar se related saari state aur useEffect yahan se hata di gayi hai.

  return (
    <div className="flex h-screen w-full overflow-hidden transition-colors duration-300 selection:bg-blue-500/30 bg-white dark:bg-[#0f172a] relative">
      {/* Background Blobs shifted to Layout for global appearance */}
      <div className="absolute top-[-10%] left-[-10%] w-[800px] h-[800px] bg-[#c2dcee] rounded-full filter blur-[150px] opacity-40 pointer-events-none z-0"></div>
      <div className="absolute top-[-10%] right-[-10%] w-[800px] h-[800px] bg-[#c2dcee] rounded-full filter blur-[150px] opacity-40 pointer-events-none z-0"></div>

      <div className="relative flex h-full flex-1 flex-col overflow-hidden z-10">
        <Navbar />

        {/* Content Area */}
        <main className="custom-scrollbar relative flex-1 overflow-y-auto scroll-smooth">
          <div className="mx-auto min-h-[calc(100vh-4rem)] w-full">
            <Outlet />
          </div>
          <Footer />
        </main>
      </div>
    </div>
  );
}
