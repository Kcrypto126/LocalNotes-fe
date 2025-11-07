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
        lists={5}
        followers={381}
        following={28}
        likes="15.6K"
        bio="Hello everyone! I am a person who is passionate about traveling and always looking for opportunities to explore the world around me..."
        achievements={[
          { title: "Most Followed", year: "2024" },
          { title: "Top Contributor", year: "2025" },
          { title: "Community Choice", year: "2023" },
        ]}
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