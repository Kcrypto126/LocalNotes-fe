import React from 'react'
import ProfileList from '~/Components/chunks/profile-chunk/ProfileList'
import ProfileHeader from '~/Components/chunks/profile-chunk/ProfileOverview'
import { useUserStore } from '~/stores/UserStore'

const index = () => {
    const {user} = useUserStore()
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
    </div>
  )
}

export default index