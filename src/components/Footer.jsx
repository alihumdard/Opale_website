export default function Footer() {
  return (
    <footer className="w-full bg-black text-white px-8 md:px-12 py-6">
      {/* Top row: nav links + instagram icon */}
      <div className="flex items-center justify-between">
        <nav className="flex items-center gap-8">
          <a href="#" className="text-white text-sm font-medium hover:opacity-70 transition-opacity">Contact</a>
          <a href="#" className="text-white text-sm font-medium hover:opacity-70 transition-opacity">Inscription</a>
          <a href="#" className="text-white text-sm font-medium hover:opacity-70 transition-opacity">Blog</a>
        </nav>

        {/* Instagram icon */}
        <a href="#" className="text-white hover:opacity-70 transition-opacity" aria-label="Instagram">
          <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="0.8" fill="white" stroke="none" />
          </svg>
        </a>
      </div>

      {/* Divider */}
      <hr className="border-gray-700 my-5" />

      {/* Bottom row: copyright + legal links */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 text-sm text-white/80">
        <div className="leading-relaxed">
          <p>© 2025 Opale. All rights reserved</p>
          <p>Developed by Ciméa.</p>
        </div>

        <nav className="flex items-center gap-6">
          <a href="#" className="underline underline-offset-2 hover:opacity-70 transition-opacity text-white text-sm">T&Cs</a>
          <a href="#" className="underline underline-offset-2 hover:opacity-70 transition-opacity text-white text-sm">Legal Notice</a>
          <a href="#" className="underline underline-offset-2 hover:opacity-70 transition-opacity text-white text-sm">Privacy Policy</a>
        </nav>
      </div>
    </footer>
  );
}