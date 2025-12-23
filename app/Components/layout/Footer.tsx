import React from 'react';
import Logo from "~/assets/Logo.png"
import { Icon } from '@iconify/react';

export default function Footer() {
  return (
    <footer className="bg-white">

      <div className="flex items-center justify-between px-6 py-4">

        <div>
          <img src={Logo} alt="" />
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-black">Follow us</span>
          <div className="flex items-center gap-3">
            <Icon icon="cib:linkedin" width="24" height="24"  style={{color: "#0A66C2"}} />
            <Icon icon="devicon:facebook" width="24" height="24" />
            <Icon icon="flat-color-icons:google" width="24" height="24" />
          </div>
        </div>
      </div>


      <div className="border-t border-gray-700 w-[95%] mx-auto"></div>

      {/* Bottom section */}
      <div className="flex flex-col-reverse lg:flex-row gap-y-3 lg:items-center justify-between px-6 pt-6 pb-12 text-sm w-full">
        <div className="tex-xs text-black">
          © 2025 All Rights Reserved
        </div>
        
        <nav className="flex items-center gap-3 lg:gap-6 w-3/5 lg:w-fit flex-wrap text-black">
          <a href="#" className="">For Business</a>
          <a href="#" className="">Privacy Policy</a>
          <a href="#" className="">Terms of Use</a>
          <a href="#" className="">Site Map</a>
        </nav>
      </div>
    </footer>
  );
}