import React from 'react'
import WelcomeSection from './welcome-chunk/WelcomeSection'
import { ActivityFeed } from './activity-feed-chunk/ActivityFeedChunk'
import EngagementCard from './Engagement-chunk/EngagementCard'
import MostEngagedSection from './Engagement-chunk/MostEngaged'
import MyFavoritesDashboard from './Favourite-card-chunk/Favourites'

export const ReturningUser = () => {
  return (
    <div className='pt-6'>
        <div className='grid grid-cols-[2fr_1fr] gap-x-8'>
          <div>
            <WelcomeSection userName='Zaid' />
            <MostEngagedSection />
          </div>
          <div>
            <ActivityFeed />
          </div>
        </div>
        <div>
          <MyFavoritesDashboard />
        </div>
    </div>
  )
}
