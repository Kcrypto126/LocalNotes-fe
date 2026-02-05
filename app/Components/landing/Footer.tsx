import React from 'react';
import Logo from "~/assets/LogoWhite.png"
import { Icon } from '@iconify/react';

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      {/* Main footer content */}
      <div className="w-11/12 mx-auto py-6 flex flex-col lg:flex-row items-start lg:items-center justify-between">
        {/* Top section - Social links only */}
        <div className="flex items-center justify-start gap-6 mb-6">
          <a href="#" className="text-white hover:text-gray-300 transition-colors">
            Twitter
          </a>
          <a href="#" className="text-white hover:text-gray-300 transition-colors">
            LinkedIn
          </a>
          <a href="#" className="text-white hover:text-gray-300 transition-colors">
            Email
          </a>
        </div>

        
      
        <div className="flex items-center justify-between gap-4">
          {/* Right side - Links */}
          <nav className="flex items-center gap-6 order-2 md:order-1">
            <a href="#" className="text-white hover:text-gray-300 transition-colors text-sm">
              Privacy
            </a>
            <a href="#" className="text-white hover:text-gray-300 transition-colors text-sm">
              Terms of Use
            </a>
          </nav>

          {/* Left side - Copyright */}
          <div className="text-white text-sm order-1 md:order-2">
            ©localnote 2025
          </div>
        </div>
      </div>
      <div className="border-t border-gray-800 pb-6 mx-auto w-11/12"></div>
    </footer>
  );
}