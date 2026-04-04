import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/images/logo.png";

export default function Navbar() {
  const [langOpen, setLangOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { name: "About", path: "/about" },
    { name: "Blog", path: "/blog" },
    { name: "FAIR B2B Solution", path: "/solution" },
    { name: "Contact", path: "/contact" },
  ];
  const languages = ["English", "Français", "Español", "Deutsch"];

  return (
    <nav 
      className="sticky top-0 z-50 w-full font-[Plus_Jakarta_Sans,sans-serif]"
      style={{ background: "var(--nav-bg-gradient)" }}
    >
      {/* ── Main Container ── */}
      <div className="max-w-[1280px] mx-auto px-6 h-[72px] flex items-center justify-between">
        
        {/* ── Logo ── */}
        <Link to="/" className="flex items-center gap-2 no-underline">
          <img src={logo} className="w-[149px] h-auto" alt="Opale" />
        </Link>

        {/* ── Desktop Nav Links ── */}
        <div className="hidden lg:flex items-center gap-4">
          
          {/* Language Dropdown */}
          <div className="relative">
            <button
              onClick={() => setLangOpen(!langOpen)}
              className="flex items-center gap-1 px-2 py-2 rounded-lg text-[var(--nav-text-primary)] text-[15px] font-medium bg-transparent border-0 cursor-pointer hover:bg-[var(--btn-partner-bg-hover)] transition-colors duration-200"
            >
              English
              <svg
                width="14" height="14" viewBox="0 0 24 24"
                fill="none" stroke="currentColor" strokeWidth="2"
                className={`transition-transform duration-200 ${langOpen ? "rotate-180" : ""}`}
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>

            {langOpen && (
              <div className="absolute top-full mt-1 left-0 bg-white/95 backdrop-blur-md border border-slate-200 rounded-xl p-1.5 min-w-[130px] shadow-lg z-50">
                {languages.map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setLangOpen(false)}
                    className="block w-full text-left px-3 py-2 rounded-lg text-[14px] font-medium text-[var(--nav-text-primary)] bg-transparent border-0 cursor-pointer hover:bg-[var(--btn-partner-bg-hover)] hover:text-[var(--nav-text-hover)] transition-colors duration-150"
                  >
                    {lang}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Nav Items */}
          <div className="flex items-center gap-5 mr-4">
            {navLinks.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className="text-[15px] font-medium text-[var(--nav-text-primary)] no-underline whitespace-nowrap hover:text-[var(--nav-text-hover)] transition-all duration-200"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Buttons Container */}
          <div className="flex items-center gap-3">
            {/* Become a Partner */}
            <a
              href="#"
              className="px-5 py-2.5 rounded-full text-[13px] font-semibold tracking-wide no-underline bg-transparent whitespace-nowrap transition-all duration-200 border border-[var(--btn-partner-border)] text-[var(--btn-partner-text)] hover:bg-[var(--btn-partner-bg-hover)]"
            >
              BECOME A PARTNER
            </a>

            {/* Registration */}
            <a
              href="#"
              className="px-6 py-2.5 rounded-full text-[13px] font-semibold tracking-wide no-underline whitespace-nowrap transition-all duration-200 bg-[var(--btn-reg-bg)] text-[var(--btn-reg-text)] hover:bg-[var(--btn-reg-hover)]"
            >
              REGISTRATION
            </a>
          </div>
        </div>

        {/* ── Mobile Hamburger ── */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 rounded-lg text-[var(--nav-text-primary)] bg-transparent border-0 cursor-pointer"
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {mobileOpen ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </>
            ) : (
              <>
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* ── Mobile Dropdown ── */}
      {mobileOpen && (
        <div 
          className="lg:hidden px-6 pt-3 pb-6 flex flex-col gap-1 shadow-lg"
          style={{ backgroundColor: "var(--nav-bg-mobile)" }}
        >
          {navLinks.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              onClick={() => setMobileOpen(false)}
              className="py-3 px-2 text-[15px] font-medium text-[var(--nav-text-primary)] no-underline border-b border-white/40 last:border-0"
            >
              {item.name}
            </Link>
          ))}
          <div className="flex flex-col gap-3 mt-4">
            <a
              href="#"
              className="py-3 px-4 rounded-full text-[13px] font-semibold text-[var(--btn-partner-text)] no-underline border border-[var(--btn-partner-border)] bg-transparent text-center"
            >
              BECOME A PARTNER
            </a>
            <a
              href="#"
              className="py-3 px-4 rounded-full text-[13px] font-semibold text-[var(--btn-reg-text)] no-underline bg-[var(--btn-reg-bg)] text-center"
            >
              REGISTRATION
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}