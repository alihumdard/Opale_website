import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400 p-10 mt-12 border-t border-slate-100 dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="col-span-1 border-b md:border-0 pb-6 md:pb-0">
          <p className="text-2xl font-bold text-slate-800 dark:text-white mb-4">pale</p>
          <p className="text-sm">Connecting global markets with the best of Chinese manufacturing.</p>
        </div>
        <div>
          <h4 className="font-bold text-slate-800 dark:text-white mb-4">Services</h4>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-blue-500 cursor-pointer">Product Sourcing</li>
            <li className="hover:text-blue-500 cursor-pointer">Quality Check</li>
            <li className="hover:text-blue-500 cursor-pointer">Shipping</li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-slate-800 dark:text-white mb-4">Company</h4>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-blue-500 cursor-pointer">About Us</li>
            <li className="hover:text-blue-500 cursor-pointer">Contact</li>
            <li className="hover:text-blue-500 cursor-pointer">Privacy Policy</li>
          </ul>
        </div>
      </div>
      <div className="mt-12 text-center text-xs border-t border-slate-200 dark:border-slate-800 pt-6">
        <p>&copy; 2026 Pale Project. All rights reserved.</p>
      </div>
    </footer>
  );
}
