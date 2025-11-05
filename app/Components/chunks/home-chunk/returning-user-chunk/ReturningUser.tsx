import React, {useState} from 'react'
import WelcomeSection from './welcome-chunk/WelcomeSection'
import { ActivityFeed } from './activity-feed-chunk/ActivityFeedChunk'
import EngagementCard from './Engagement-chunk/EngagementCard'
import MostEngagedSection from './Engagement-chunk/MostEngaged'
import MyFavoritesDashboard from './Favourite-card-chunk/Favourites'
import StepperForm from '~/Components/chunks/draft-chunk/StepperForm'


export const ReturningUser = () => {
  const [openModal, setOpenModal] = useState(false)
  return (
    <div className='pt-6'>
        <div className='grid grid-cols-[2fr_1fr] gap-x-8'>
          <div>
            <WelcomeSection userName='Zaid' openModal={()=>setOpenModal(true)} />
            <MostEngagedSection />
          </div>
          <div>
            <ActivityFeed />
          </div>
        </div>
        <div>
          <MyFavoritesDashboard />
        </div>
        {openModal && (
          <div className='fixed inset-0 bg-black/50 flex items-center justify-center z-50'>
            <StepperForm isNew={false} close={()=> setOpenModal(false)}/>
          </div>
        )}
    </div>
  )
}
