import React from 'react'
import { Icon } from "@iconify/react";
const mappedItems=[
    {
        id:0,
        icon:"ion:create",
        title:"Create Lists of the Places you love",
        description:"Organize your favorite spots , from hole-in-the-wall lunch places to weekend getaways , into lists that reflect your taste."
    },
    {
        id:1,
        icon:"mdi:share",
        title:"Share Your Lists with Others",
        description:"Let people follow your lists and see the places that matter to you. Whether it’s a guide to solo dates or must-visit art spaces, your lists can inspire others."
    },
    {
        id:2,
        icon:"weui:discover-filled",
        title:"Discover New Places Through People",
        description:"Follow users whose taste you trust and explore the places they’ve listed. No ratings, no algorithms , just people sharing what they genuinely love"
    },
    {
        id:3,
        icon:"mdi:pin",
        title:"Keep Notes, Make Plans",
        description:"Bookmark places, save lists, and plan your next outing , all in one space that feels personal and social."
    },
]
function SectionOne() {
  return (
    <div className='bg-white'>
        <div className='w-[85%] lg:w-11/12 mx-auto max-w-screen-2xl py-12  xl:py-28 2xl:py-44 text-black'>
            <div className='flex flex-col lg:flex-row lg:items-center lg:justify-between gap-y-8'>
                <h1 className='font-medium text-2xl lg:text-[40px] w-full lg:w-1/2'>Ever thought, "I wish I could just keep track of places <span className='text-primary font-bold'>I actually like</span>"?</h1>
                <p className='w-full lg:w-[35%] text-base'>Now you can. On Local Notes, you create lists of your favorite spots, follow others with great taste, and use SmartPick to find new places that match your mood and personality.</p>
            </div>
            <div className='grid grid-cols-1 md:grid-cols:2 lg:grid-cols-4 mt-11 lg:mt-24 gap-5'>
            {mappedItems.map((item)=>(
                <div key={item.id} className='p-7 bg-[#BDBDBD]/10 rounded-3xl'>
                    <div className='bg-light p-2 mb-5 rounded-md w-fit'>
                        <Icon icon={item.icon} width="24" height="24" style={{color:"#E76E04"}} />
                    </div>
                    <h1 className='pt-3 pb-3 font-semibold text-xl'>{item.title}</h1>
                    <p className='font-medium text-sm xl:text-base'>{item.description}</p>
                </div>
            ))}
        </div> 
        </div>
    </div>
  )
}

export default SectionOne