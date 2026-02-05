import React from 'react';
import UiButton from '~/Components/UI/UiButton';
import { Icon } from '@iconify/react';
import bg from "~/assets/illustrations/dashboard-bg.svg"

interface WelcomeSectionProps {
  userName: string;
  openModal?:()=> void;
}

const WelcomeSection: React.FC<WelcomeSectionProps> = ({ userName, openModal }) => {
  return (
    <div 
      className="bg-[#E76E04]/10 p-6 rounded-xl relative overflow-clip"
    >
      <div className="flex align-items-center mb-3">
        <h1 className="madimi-one-regular text-[40px]">Welcome {userName}</h1>
        <Icon icon="ph:sparkle" width="24" height="24"  style={{color: "#000"}} />
      </div>
      
      <p className="lead text-xl text-black/66">Ready to discover new spots?</p>
      <p className="mb-9 text-xl text-black/66">
        Your experience could be just what someone else needs—let’s hear it!
      </p>
      <UiButton onClick={openModal} children={"Create New List"}  frontIcon={<Icon icon="mdi:plus" width="24" height="24"  style={{color: "#fff"}} />} className='bg-primary rounded-md text-white font-semibold inline-flex' />
      <img src={bg} alt="" className='absolute -top-10 right-0 z-1'/>
    </div>
  );
};

export default WelcomeSection;