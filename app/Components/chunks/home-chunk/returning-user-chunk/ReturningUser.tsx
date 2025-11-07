import React, { useState, useEffect } from 'react'
import WelcomeSection from './welcome-chunk/WelcomeSection'
import { ActivityFeed } from './activity-feed-chunk/ActivityFeedChunk'
import EngagementCard from './Engagement-chunk/EngagementCard'
import MostEngagedSection from './Engagement-chunk/MostEngaged'
import MyFavoritesDashboard from './Favourite-card-chunk/Favourites'
import StepperForm from '~/Components/chunks/draft-chunk/StepperForm'
import { useDraft } from '../../draft-chunk/useDraft'
import PublishedModal from '../../draft-chunk/PublishedModal'
import { useUserStore } from '~/stores/UserStore'
import { useListStore } from '~/stores/listStore'

export const ReturningUser = () => {
  const { user } = useUserStore();
  const { success, setSuccess } = useListStore();
  const [openModal, setOpenModal] = useState(false);
  const [showPublishedModal, setShowPublishedModal] = useState(false);

  // ✅ Handle success state in useEffect
  useEffect(() => {
    if (success) {
      // Close the creation modal
      setOpenModal(false);
      
      // Show the published modal
      setShowPublishedModal(true);
      
      // Optional: Reset success after 3 seconds
      const timer = setTimeout(() => {
        setSuccess(false);
      }, 3000);
      
      return () => clearTimeout(timer);
    }
  }, [success, setSuccess]);

  const first_name = user?.name.split(" ")[0];

  return (
    <div className='pt-6'>
      <div className='grid grid-cols-[2fr_1fr] gap-x-8'>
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

      {/* Creation Modal */}
      {openModal && (
        <div className='fixed inset-0 bg-black/50 flex items-center justify-center z-50'>
          <StepperForm isNew={false} close={() => setOpenModal(false)} />
        </div>
      )}

      {/* Published Success Modal */}
      {showPublishedModal && (
        <PublishedModal
          isOpen={showPublishedModal}
          onClose={() => {
            setShowPublishedModal(false);
            setSuccess(false); // Reset success state when closing
          }}
        />
      )}
    </div>
  );
};