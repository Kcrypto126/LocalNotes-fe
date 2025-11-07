import React, {useState} from 'react'
import WelcomeSection from './welcome-chunk/WelcomeSection'
import { ActivityFeed } from './activity-feed-chunk/ActivityFeedChunk'
import EngagementCard from './Engagement-chunk/EngagementCard'
import MostEngagedSection from './Engagement-chunk/MostEngaged'
import MyFavoritesDashboard from './Favourite-card-chunk/Favourites'
import StepperForm from '~/Components/chunks/draft-chunk/StepperForm'
import { useDraft } from '../../draft-chunk/useDraft'
import PublishedModal from '../../draft-chunk/PublishedModal'
import { useUserStore } from '~/stores/UserStore'


export const ReturningUser = () => {
  const {user} = useUserStore();
  const {success} = useDraft()
  const [openModal, setOpenModal] = useState(false)
  const [showPublishedModal, setShowPublishedModal] = useState(false);
  if (success === true){
    setOpenModal(false)
  }
  const first_name = user?.name.split(" ")[0]
  return (
    <div className='pt-6'>
        <div className='grid grid-cols-[2fr_1fr] gap-x-8'>
          <div>
            <WelcomeSection userName={first_name || ""} openModal={()=>setOpenModal(true)} />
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
         {success === true && showPublishedModal && (
                <PublishedModal
                  isOpen={showPublishedModal}
                  onClose={() => setShowPublishedModal(false)}
                />
          )}
    </div>
  )
}
