import React, { useState, useEffect } from 'react'
import WelcomeSection from './welcome-chunk/WelcomeSection'
import { ActivityFeed } from './activity-feed-chunk/ActivityFeedChunk'
import EngagementCard from './Engagement-chunk/EngagementCard'
import MostEngagedSection from './Engagement-chunk/MostEngaged'
import MyFavoritesDashboard from './Favourite-card-chunk/Favourites'
import CreateListForm from '~/Components/chunks/draft-chunk/StepperForm'
import { useDraft } from '../../draft-chunk/useDraft'
import PublishedModal from '../../draft-chunk/PublishedModal'
import { useUserStore } from '~/stores/UserStore'
import { useListStore } from '~/stores/listStore'
import DraftedModal from '../../draft-chunk/DraftModal'

export const ReturningUser = () => {
  const { user } = useUserStore();
  const { success, setSuccess, draftSuccess,setDraftSuccess } = useListStore();
  const [openModal, setOpenModal] = useState(false);
  const [showPublishedModal, setShowPublishedModal] = useState(false);
    const [showDraftedModal, setShowDraftedModal] = useState(false);


  useEffect(() => {
    if (success) {

      setOpenModal(false);
      
 
      setShowPublishedModal(true);
      const timer = setTimeout(() => {
        setSuccess(false);
      }, 3000);
      
      return () => clearTimeout(timer);
    }
      if (draftSuccess) {

      setOpenModal(false);
      
 
      setShowDraftedModal(true);
      const timer = setTimeout(() => {
        setDraftSuccess(false);
      }, 3000);
      
      return () => clearTimeout(timer);
    }
  }, [success, setSuccess, draftSuccess, setDraftSuccess]);

  const first_name = user?.name.split(" ")[0];

  return (
    <div className='pt-6'>
      <div className='grid grid-cols-1 lg:grid-cols-[2fr_1fr] 3xl:grid-cols-[3fr_1fr] gap-y-8 gap-x-8 w-full max-h-[830px]'>
        <div>
          <WelcomeSection userName={first_name || ""} openModal={() => setOpenModal(true)} />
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
          <CreateListForm isNew={false} close={() => setOpenModal(false)} />
        </div>
      )}

     
      {showPublishedModal && (
        <PublishedModal
          onClose={() => {
            setShowPublishedModal(false);
            setSuccess(false); 
          }}
        />
      )}
      {showDraftedModal && (
        <DraftedModal
          onClose={() => {
            setShowDraftedModal(false);
            setDraftSuccess(false); 
          }}
        />
      )}
    </div>
  );
};