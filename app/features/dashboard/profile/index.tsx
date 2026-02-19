import React, {useState, useEffect} from 'react'
import ProfileList from '~/Components/chunks/profile-chunk/ProfileList'
import ProfileHeader from '~/Components/chunks/profile-chunk/ProfileOverview'
import { useUserStore } from '~/stores/UserStore'
import CreateListForm from '~/Components/chunks/draft-chunk/StepperForm'
import EditListForm from '~/Components/chunks/draft-chunk/EditListForm'
import PublishedModal from '~/Components/chunks/draft-chunk/PublishedModal'
import DraftedModal from '~/Components/chunks/draft-chunk/DraftModal'
import { useListStore } from '~/stores/listStore'

const index = () => {
    const {user} = useUserStore()
    const h= useListStore()
    const [showPublishedModal, setShowPublishedModal] = useState(false);
          const [showDraftedModal, setShowDraftedModal] = useState(false);
        useEffect(() => {
          if (h.success) {
      
            h.closeEditForm();
            
            setShowPublishedModal(true);
            const timer = setTimeout(() => {
              h.setSuccess(false);
            }, 3000);
            
            return () => clearTimeout(timer);
          }
            if (h.draftSuccess) {
      
            h.closeEditForm();
            
       
            setShowDraftedModal(true);
            const timer = setTimeout(() => {
              h.setDraftSuccess(false);
            }, 3000);
            
            return () => clearTimeout(timer);
          }
        }, [h.success, h.setSuccess, h.draftSuccess, h.setDraftSuccess]);
  return (
    <div className='px-[3%]'>
        <div className='my-6'>
        <ProfileHeader
        name={user?.name || ""}
        lists={user?.list_count || ""}
        followers={user?.followed_count || 0}
        following={user?.followers_count || 0}
        likes={user?.total_likes?.toString() || ""}
        bio={user?.bio || ""}
        profile_image_url={user?.profile_image_url || ""}
        externalLinks={[
          { platform: "linkedin", url: "https://linkedin.com" },
          { platform: "facebook", url: "https://facebook.com" },
          { platform: "google", url: "https://google.com" },
        ]}
      />
        </div>
        <div>
            <ProfileList />
        </div>
        {h.showEditForm === true &&  (
      
      <div className='fixed inset-0 bg-black/50 flex items-center justify-center z-50'>
        <EditListForm
        id={h.editFormId || ""}
        isNew={false}
        close={() => h.closeEditForm()}
      />
      </div>
    )}
          {showPublishedModal && (
        <PublishedModal
          onClose={() => {
            setShowPublishedModal(false);
            h.setSuccess(false); 
          }}
        />
      )}
      {showDraftedModal && (
        <DraftedModal
          onClose={() => {
            setShowDraftedModal(false);
            h.setDraftSuccess(false); 
          }}
        />
      )}
    </div>
  )
}

export default index