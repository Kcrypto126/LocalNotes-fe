import React from 'react';
import bgOne from "~/assets/illustrations/BG 4.svg"
import bgTwo from "~/assets/illustrations/BG 3.svg"
import { Link } from 'react-router';
import { PATHS } from '~/router/path';
export default function Start() {
  return (
    <div className="relative min-h-[80vh] lg:min-h-[70vh] bg-footer overflow-hidden flex flex-col justify-center bg-light">
        <img src={bgOne} alt="" className='absolute top-0 right-0'/>
        <img src={bgTwo} alt="" className='absolute -bottom-[11.5%] lg:bottom-0 left-0'/>
      <div className="relative z-10  px-6 text-center ">
        <div className="max-w-lg mx-auto">
          <h1 className="text-4xl md:text-5xl font-semibold text-gray-900 mb-8">
            Start Your First List
          </h1>
          
          <p className="text-base md:text-xl text-gray-700 leading-relaxed mb-8 lg:mb-12 w-[95] lg:w-1/2 mx-auto">
            Everyone's list started with one spot. Add yours ,whether it's the best jollof joint, rooftop view, or date night secret.
          </p>
          
          <Link to={PATHS.SIGNUP.url} className="bg-primary text-white max-md:w-full font-regular px-8 py-4 rounded-xl transform hover:scale-105 transition-all duration-200 text-lg">
            Create Your First List
          </Link>
        </div>
      </div>
    </div>
  );
}