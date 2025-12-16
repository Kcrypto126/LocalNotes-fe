import React, { useState } from "react";
import Logo from "~/assets/Logo.png";
import { Icon } from "@iconify/react";
import { Link } from "react-router";
import { PATHS } from "~/router/path";
import { useUserStore } from "~/stores/UserStore";

function Navbar() {
  const [active, setActive] = useState(false);
  const { user } = useUserStore();
  const toggleNavbar = () => {
    setActive(!active);
    console.log(active);
  };

  return (
    <div className="bg-white">
      <nav className="max-w-screen-2xl py-3.5 lg:py-7 mx-auto w-[85%] md:w-11/12 flex items-center justify-between relative">
        <Icon
          icon="icon-park:hamburger-button"
          width="20.44"
          height="20.44"
          className="md:hidden cursor-pointer"
          onClick={toggleNavbar}
        />
        <div className="flex items-center gap-x-8">
          <Link to={"/"}>
            <img src={Logo} alt="" />
          </Link>
          <ul className="hidden md:flex items-center gap-x-5 font-bold text-black/70 text-nowrap">
            <li className="cursor-pointer hover:text-black">Features</li>
            <li className="cursor-pointer hover:text-black">Explore</li>
            <li className="cursor-pointer hover:text-black">Personality</li>
            <Link to={PATHS.BUSINESS.url}>
              <li className="cursor-pointer hover:text-black">For Business</li>
            </Link>
          </ul>
        </div>
        {user !== null ? (
          <div className="hidden md:flex items-center gap-x-5">
          <Link to={PATHS.DASHBOARD.INDEX.url}>
            <div className="bg-primary px-8 py-3 rounded-xl text-nowrap text-white cursor-pointer hover:opacity-90">
              Go to Dashboard
            </div>
          </Link>
        </div>
        ):(
          <div className="hidden md:flex items-center gap-x-5">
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
        <div className="md:hidden">
          <Icon icon="ion:search-outline" width="20.44" height="20.44" />
        </div>

        {/* Mobile Menu */}
        <div
          className={`${active ? "absolute top-12 left-0 right-0 z-10" : "hidden"} md:hidden bg-white`}
        >
          <ul className="flex flex-col py-4 items-center gap-y-3 font-bold text-black/70">
            <li className="cursor-pointer hover:underline hover:underline-offset-8 hover:decoration-[#E76E04] py-2.5">
              Features
            </li>
            <li className="cursor-pointer hover:underline hover:underline-offset-8 hover:decoration-[#E76E04] py-2.5">
              Explore
            </li>
            <li className="cursor-pointer hover:underline hover:underline-offset-8 hover:decoration-[#E76E04] py-2.5">
              Personality
            </li>
            <li className="cursor-pointer hover:underline hover:underline-offset-8 hover:decoration-[#E76E04] py-2.5">
              For Business
            </li>
            {user !== null ? (
              <Link to={PATHS.DASHBOARD.INDEX.url}>
              <div className="bg-primary px-8 rounded-xl text-center text-white cursor-pointer w-3/5 py-3">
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
      </nav>
    </div>
  );
}

export default Navbar;
