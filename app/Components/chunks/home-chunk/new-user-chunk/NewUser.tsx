import React from 'react'
import WelcomeSection from '../returning-user-chunk/welcome-chunk/WelcomeSection'
import CreateListForm from '~/Components/chunks/draft-chunk/StepperForm'
import { useUserStore } from '~/stores/UserStore'
import ColorPersonalityQuiz from '../../personality-picker/ColorPersonalityQuiz'

function NewUser() {
    const {user} = useUserStore()
    const userName = user?.name.split(" ")
    const firstName =userName ? userName[0] : undefined 
  return (
    <div className='pt-6'>
        <WelcomeSection userName={firstName ? firstName : ""} />
        <CreateListForm title='How it Works' isNew={true}/>
        {user?.has_completed_walkthrough === false && 
          <ColorPersonalityQuiz />
        }
    </div>
  )
}

export default NewUser