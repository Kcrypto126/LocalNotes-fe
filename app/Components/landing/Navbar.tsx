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
        </div>
        <div className="flex items-center gap-x-3">
          <ul className="hidden md:flex items-center gap-x-5 font-semibold text-nowrap">
            <Link to={PATHS.BUSINESS.url} className="text-gray-700 flex-center gap-x-1">
              For Business <Icon icon={"ep:arrow-down"} className="h-4 w-4"></Icon>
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
        </div>
       
        <div
          className={`${active ? "absolute top-12 left-0 right-0 z-10" : "hidden"} md:hidden bg-white`}
        >
          <ul className="flex flex-col py-4 items-center gap-y-3 font-bold text-black/70">
            <li className="cursor-pointer hover:underline hover:underline-offset-8 hover:decoration-[#E76E04] py-2.5">
              <Link to={PATHS.BUSINESS.url} className="text-gray-800 flex-center gap-x-2">
              For Business <Icon icon={"ep:arrow-down"} className="h-4 w-4"></Icon>
              </Link>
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
