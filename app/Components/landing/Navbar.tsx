import React, { useEffect, useState } from "react";
import Logo from "~/assets/Logo.png";
import { Icon } from "@iconify/react";
import { Link } from "react-router";
import { PATHS } from "~/router/path";
import { useUserStore } from "~/stores/UserStore";

function Navbar() {
  const [active, setActive] = useState(false);
  const { user } = useUserStore();
  const [isScrolled, setIsScrolled] = useState(false);
  const toggleNavbar = () => {
    setActive(!active);
    
  };
  useEffect(()=>{
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 75);
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  },[])

  return (
    <div className={`sticky top-0 right-0 z-50 ${isScrolled ? " bg-white/70 backdrop-blur-md border-b border-b-gray-200" : "bg-white"} relative`}>
      <nav className="lg:max-w-screen-2xl py-3.5 mx-auto  w-11/12 flex lg:items-center justify-between ">
        <div className="w-fit ">
          <Link to={"/"}>
            <img src={Logo} alt="" />
          </Link>
        </div>
        <Icon
          icon="icon-park:hamburger-button"
          width="20.44"
          height="20.44"
          className="md:hidden cursor-pointer w-fit"
          onClick={toggleNavbar}
        />
        <div className="hidden md:flex items-center gap-x-3">
          <ul className="flex items-center gap-x-5 font-semibold text-nowrap">
            <Link to={PATHS.BUSINESS.url} className="text-gray-700 flex-center gap-x-1">
              For Business 
              </Link>
          </ul>
          {user !== null ? (
          <div className="hidden md:flex items-center gap-x-5">
          <Link to={PATHS.DASHBOARD.INDEX.url}>
            <div className="bg-primary px-8 py-3 rounded-xl text-nowrap text-white cursor-pointer hover:opacity-90">
              Go to Dashboard
            </div>
          </Link>
        </div>
        ):(
          <div className="flex items-center gap-x-5">
          <Link to={PATHS.SIGNIN.url}>
            <div className="font-bold text-black cursor-pointer hover:text-black/70">
              Log In
            </div>
          </Link>
          <Link to={PATHS.SIGNUP.url}>
            <div className="bg-primary px-8 py-3 rounded-xl text-nowrap text-white cursor-pointer hover:opacity-90">
              Sign Up
            </div>
          </Link>
        </div>
        )}
        </div>
       
      </nav>
        <div
          className={`${active ? "absolute top-12 left-0 right-0 z-10" : "hidden"} ${isScrolled ? " bg-white/70 backdrop-blur-md border-b border-b-gray-200" : "bg-white"} md:hidden`}
        >
          <ul className="flex flex-col py-4 items-center gap-y-3 font-bold text-black/70">
            <li className="cursor-pointer hover:underline hover:underline-offset-8 hover:decoration-[#E76E04] py-2.5">
              <Link to={PATHS.BUSINESS.url} className="text-gray-800 flex-center gap-x-2">
              For Business 
              </Link>
            </li>
            {user !== null ? (
              <Link to={PATHS.DASHBOARD.INDEX.url}>
              <div className="bg-primary px-8 rounded-xl text-center text-white cursor-pointer py-3">
                Go to Dashboard
              </div>
            </Link>
            ):(
              <div className="flex flex-col py-4 items-center gap-y-3">
              <Link to={PATHS.SIGNIN.url}>
              <div className="font-bold text-black cursor-pointer py-2.5">
                Log In
              </div>
            </Link>
            <Link to={PATHS.SIGNUP.url}>
              <div className="bg-primary px-8 rounded-xl text-center text-white cursor-pointer w-3/5 py-3">
                Sign Up
              </div>
            </Link>
              </div>
            )}
          </ul>
        </div>
    </div>
  );
}

export default Navbar;
